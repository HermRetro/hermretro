/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 529c202b49a7a3695853ed47f5f6a72e45d4341f666cc61f11da1ffc82b91698
 * body: sha256 4b24e59ee6303a83a8e2743af7c27ac31edc92aac52e6d78638eece8527d3583
 */
var Pk=Object.defineProperty;var o=(e,t)=>Pk(e,"name",{value:t,configurable:!0});import{atom as be,Button as j,Codicon as G,CopyButton as Qo,Dialog as ht,DialogContent as gt,DialogFooter as Lt,DialogHeader as lt,DialogTitle as ct,host as O,Input as Ca,ListRow as Nf,MessageTextContent as ni,
PALETTE_AREA as Bf,randomUuid as qn,ROUTES_AREA as Rf,SandboxedFrame as Mf,ScrollArea as Pf,SegmentedControl as _f,SIDEBAR_NAV_AREA as Tf,Tip as Et,useQuery as Ne,useQueryClient as Ue,useTheme as If,useValue as ce}from"@hermes/plugin-sdk";
import{createContext as Ft,createElement as RB,memo as vr,useCallback as De,useContext as He,useEffect as T,useId as Ka,useLayoutEffect as fe,useMemo as ue,useRef as F,useState as K,useSyncExternalStore as Df}from"react";
import{Fragment as Ve,jsx as a,jsxs as f}from"react/jsx-runtime";function _k(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(_k,"createEv\
ents");var ri=_k(),Vo=o((e,t)=>ri.on(e,t),"on"),$n=o((e,t)=>ri.emit(e,t),"emit");function An(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(An,"createRegistration");var $="hermretro",Jo="/hermretro",kt="demo",po={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Me="hermretro",Of=`hermes plugins enable ${$}`,Xo=`/settings?tab=plugins&agent=${$}&profi\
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
plugin.${$}.reset_plan`,skins_folder:`plugin.${$}.skins_folder`,status:`plugin.${$}.status`,studio_claude_sign_in:`plugin.${$}.studio_claude_sign_in`,studio_profile:`plugin.${$}.studio_profile`}),Gf=xe.
asset,Lf=xe.asset_info,Ff=xe.asset_restore,zf=xe.assets,jf=xe.benchmark,Uf=xe.benchmark_batch_delete,Wf=xe.benchmark_compare,qf=xe.benchmark_cover,$f=xe.benchmark_export,Hf=xe.benchmark_keep,Yf=xe.benchmark_lineup_delete,
Qf=xe.benchmark_lineup_save,Vf=xe.benchmark_play,Jf=xe.benchmark_prompt_delete,Xf=xe.benchmark_prompt_save,Zf=xe.benchmark_rate,em=xe.benchmark_run,Ra=xe.benchmark_run_start,tm=xe.benchmark_run_stop,nm=xe.
benchmark_runs,rm=xe.benchmark_setup_save,om=xe.benchmark_timeline,kd=xe.benchmark_transcript,sm=xe.build,im=xe.build_restore,am=xe.builds,lm=xe.capture_image,cm=xe.captures,dm=xe.device_install,oi=xe.
doctor,Hn=xe.first_run,pm=xe.game_build_status,um=xe.game_check_updates,si=xe.game_delete,fm=xe.game_go_back,mm=xe.game_image,uo=xe.game_inspect,ii=xe.game_install,hm=xe.game_jobs,ai=xe.game_share,fo=xe.
game_share_setup,gm=xe.game_thumb,Ad=xe.game_update,OB=xe.game_updates,bm=xe.games,Yn=xe.install,xm=xe.page_art,on=xe.player,ym=xe.plugin_setting,Ma=xe.presentations,wm=xe.releases,li=xe.remove_tools,
vm=xe.reset,Sd=xe.reset_plan,km=xe.skins_folder,Nt=xe.status,ci=xe.studio_claude_sign_in,Pa=xe.studio_profile;var Tk=An(),mo,Ik=0,_a,zt=be(0),Ta=be(0),es=new Map,Qn=new Map;function Am(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Am,"newDiscovery");function ts(){try{
return O.state.profile?.get?.()??null}catch{return null}}o(ts,"activeProfile");var Xt=o(()=>O.activeConnectionId?.()??O.state.connectionId?.get()??null,"ambientConnection");function _e(){let e=Xt(),t=ts();
if(mo?.connectionId!==e||mo?.profile!==t){let n=mo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?es.set(n.key,s):es.delete(n.key)}mo=
{connectionId:e,profile:t,key:r,id:++Ik,stamp:Symbol(),discovery:Am(es.get(r))},n&&_a?.(n)}return mo}o(_e,"routingVisit");var Oa={get:_e,listen(e){let t=O.state.connectionId?.listen?.(e),n=O.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Sm(e,t){_a=t;let n=Tk(e,()=>{let r=mo;mo=void 0,_a=void 0,es.clear();for(let{pending:s}of Qn.values())for(let i of s)i();Qn.clear(),r&&t(r)});n.add(O.state.
connectionId?.listen?.(_e)),n.add(O.state.profile?.listen?.(_e))}o(Sm,"watchRouting");var bt=o(()=>_e().discovery,"currentRouting");function Em({owner:e=_e(),rescan:t=!1}={}){if(e!==_e())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Am(null,t?0:r,n),_a?.(e),e.discovery}o(Em,"forgetRoute");var Ed=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Ia=o((e,t)=>Ed(t?.connectionId??
e.connectionId,tt(t)??e.profile),"targetRouteKey"),Da=o((e,t)=>(Qn.get(e)?.deletedAt??0)>t,"deletedAfter"),En=o((e,t,n=0)=>!Da(Ia(e,t),n),"routeStillPresent");async function Cd(e,t,n={},r,s=zt.get()){
let i=Ia(e,t),l=o(()=>!Da(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Qn.get(i)??{deletedAt:0,pending:new Set};Qn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let m=t?O.requestProfile(t,Nt,n,r):O.request(Nt,n,r);u=await Promise.race([m,d])}catch(m){if(l())throw m}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Qn.get(i)===c&&Qn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Cd,"readRouteStatus");function Cm(e,t){let n=_e(),r=Ed(t?.connectionId??e.connectionId,tt(t)??Me),s=Qn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=zt.
get()+1,Qn.set(r,s);let i=o((c,d)=>c?.route&&Ed(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of es)i(d)&&es.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();zt.set(s.deletedAt)}o(Cm,"forgetDeletedStudio");var Sn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Km(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ta.set(Ta.get()+1))}o(Km,"setAmbientStudio");function xt(){
let{selection:e,ambientStudio:t}=bt();return e?.profile===Me?e:t||ts()===Me?{route:null,profile:null}:null}o(xt,"studioTarget");var Nm=3e4;function tt(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(tt,"routeProfile");async function Dk(e,t){if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return[];let n=await O.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(tt(s)===Me)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(Dk,"profileRoutes");async function*Bm(e,t,n){let r=zt.get(),s=new Set;
for(;t();){let i=zt.get(),l=await Dk(e,t),c=n?l.filter(d=>tt(d)===Me):l.filter(d=>(d?.profile??tt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Ia(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:m}=await Cd(e,d,{},void 0,r),h=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;m()&&h&&(yield{data:u,route:d,profile:tt(
d),stillPresent:m,revision:r})}catch{}if(n&&!Da(p,r))return}}if(!c.some(d=>Da(Ia(e,d),i)))return}}o(Bm,"probeRoutes");async function Kd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Kd(e),"resume")}}o(Kd,"nextCandidate");function Rm(e,t){return Kd(Bm(e,t,!1))}o(Rm,"findRoute");function Mm(e,t){return Kd(Bm(e,t,!0))}o(Mm,"readStudioRoute");var Fa=Ft(()=>!0);function ye(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ye,"describeRequestError");var Pm=be(
null);function Tm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ts(),connectionId:Xt()}}o(Tm,"backendTarget");async function Nd(e,t,n,r,s=null,i=null){let l=Tm(
s,i);return t===Nt?{...await Cd(e,s,n,r),profile:i,target:l}:{data:s?await O.requestProfile(s,t,n,r):await O.request(t,n,r),profile:i,target:l}}o(Nd,"requestBackend");function jt(e,t={},n){let r=_e(),
s=r.discovery;return Im(r,s,()=>bt()===s,e,t,n)}o(jt,"callBackend");function _m(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(_m,"keepFallbackProbe");async function Ok(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Nm)return;t.scannedAt=Date.now(),_m(t,Rm(e,()=>bt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
_m(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Ok,"discoverFallback");async function Im(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Me)try{return await Nd(e,r,s,i,l.route,l.profile)}catch(d){if(!ye(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Nd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Nt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ye(d).notLoaded||!n()||!t.selection?.route&&(await Ok(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Nd(e,r,s,i,p.route,p.profile)}catch(u){throw ye(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Im,"callDiscoveredBackend");async function Gk(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Im(e,t,n,Nt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Me){
let p=t.adoption??={first:Mm(e,()=>bt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Me&&(t.scan=null,t.selection={route:u.route,profile:Me}),t.selection.route===u.route))return{data:{...u.data,via_profile:Me,doctorTarget:Tm(u.
route,Me)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(Gk,"fetchStatus");var Cn=[$,"status"],
ho=[$,"doctor"],Lk=An(),Ga;function Bd(e,t){return!t?.doctorTarget||En(e,t.doctorTarget.route,t.routeRevision)}o(Bd,"statusTargetPresent");function Rd(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Rd,"statusMatchesSelectio\
n");function Dm(e){Sm(e,n=>{Ga?.cancelQueries({queryKey:Cn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Lk(e,()=>{Ga=void 0}).add(zt.listen(()=>{Ga?.invalidateQueries(
{queryKey:Cn,predicate:o(({queryKey:n,state:r})=>!Bd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Dm,"startBackend");function La({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(La,"cancelQuery");async function Fk(e,t,n){let r=_e();if(r.profile!==t||r.connectionId!==n)return La(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>bt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await Gk(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Fk,"fetchStatusForQuery");async function di(e,t,n){
if(!t())return La(e),null;try{let r=await n();return t()?r:null}finally{t()||La(e)}}o(di,"fetchWhileCurrent");async function zk(e,t){if(e?.route)return O.requestProfile(e.route,oi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return di(t,()=>e.profile===ts()&&e.connectionId===Xt(),()=>O.request(oi,{},6e4))}o(zk,"fetchDoctor");function Md(e,t=ts()){let n=e?.doctorTarget;return{queryKey:[
...ho,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>zk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Md,"doctorQueryOptions");function jk(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:Cn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(jk,"lastStatu\
s");function Om({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=Ue();T(()=>{Ga=s},[s]);let i=ce(O.state.gateway);ce(O.state.connectionId??Pm),ce(O.state.profile??Pm),ce(zt);let l=_e(),{connectionId:c,
profile:d}=l,p=ce(O.state.focusedSessionId),u=i==="open",m=o(()=>l===_e(),"isCurrentGateway"),h=[...Cn,p??null,d,c],g=Ne({queryKey:h,queryFn:o(v=>Fk(v,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>jk(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,A=o(()=>m()&&n&&u&&x&&!g.isError&&Bd(l,b)&&(!y||Rd(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),w=!!(y&&Bd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),E=Ne({...Md(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&w,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
k="checking";return u?g.isError?k=ye(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?k="error":x&&(k="ok"):k="offline",{backend:k,canOpenPlayer:A,connected:u,doctor:E,gateway:i,isCurrentGateway:m,
status:g,statusKey:h}}o(Om,"useBackend");async function yt(e,t={},n){let r=bt().selection?.route;return r?O.requestProfile(r,e,t,n):O.request(e,t,n)}o(yt,"callStudio");function za(e,t){let n=_e();return r=>n!==
_e()||!t()?(La(r),null):yt(on,{id:e},3e4)}o(za,"studioPlayerRequest");async function Pd(e=yt,{catalog:t=!1}={}){let n=await e(bm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Pd,"readGamesShelf");async function Te(e,t={},n,r){let s=xt();if(!s)throw new Sn;return s.route?r?O.requestProfile(s.route,
e,t,n,r):O.requestProfile(s.route,e,t,n):O.request(e,t,n)}o(Te,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=ye(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function We(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(We,"stored");function ve(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ve,"remember");var pi=null;function Gm(e){return pi=e,()=>{pi===e&&(pi=null)}}o(Gm,"lendGo");async function Td(e,t){try{return await O.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Td,"insertText");
async function Uk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Td(t,n))return!0}return!1}o(Uk,"insertWhenMount\
ed");function ja(e,t){return{target:{profile:e?Me:null,chatRoute:e},canUseBackend:t}}o(ja,"studioChat");var _d=o(()=>O.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Id(e,t,{
fresh:n=!1,target:r=xt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);O.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Td(null,t)){_d();return}if(!s())return;
let c=O.state.focusedSessionId.get();if(c&&await Td(c,t)){_d();return}}if(!s())return;if(typeof O.newChat=="function")try{if(await(i?O.newChat(r.chatRoute??i):O.newChat()),await Uk(e,"new",t,s)){_d();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);O.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Id,"sendPromptToChat");var Bt=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function qt(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?Id(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Bt(t)){if(n&&$n("games.chatPromptRequested",{game:t,prompt:n}),pi){pi("build",t.id);return}ve(e,"page","build")&&ve(e,"buildSelected",t.id),O.
navigate(Jo)}}}o(qt,"openGameChat");var Lm=5e3,Fm="modelCatalogs",Wk=4,Dd=new Map,Od=null,ui=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ua=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Gd=o((e,t)=>Ua(e).find(n=>n?.slug===
t.slug),"rowOf");function zm(e){Od=e??null,Dd.clear()}o(zm,"keepCatalogs");function jm(){let e=We(Od,Fm);return Array.isArray(e)?e.filter(Array.isArray):[]}o(jm,"saved");var Um=o(e=>Dd.get(e)??{providers:jm().
find(([t])=>t===e)?.[1]},"settledOn");function Wm(e,t){let n=ui(e),r=ui(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Wm,"keepListed");function qk(e,t){let n=Um(e),r=Ua(t).map(s=>s.total_models>ui(s).length?Wm(Gd(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Dd.set(e,{providers:r}),ve(Od,Fm,[...jm().filter(([s])=>s!==e).slice(1-Wk),[e,r]])}o(qk,"settle");var $k=o((e,t)=>Ua(
t).length?{...t,providers:t.providers.map(n=>Wm(Gd(e,n),n))}:t,"keepModels"),Hk=o((e,t)=>Ua(t).some(n=>ui(Gd(e,n)).some(r=>!ui(n).includes(r))),"leavesOut");function Wa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Um(l),since:null},u=await r(),m=p.since!==null,h=m&&c-p.
since<Lm;return m&&!h&&!Hk(p.first,u)?(s?.promise===i&&qk(l,u),{answer:u,source:l,since:null}):{answer:$k(p.answer,u),source:l,since:h?p.since:Date.now(),first:h?p.first:m?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Lm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Wa,"catalogRead");var Rt=be(null),qa=new Set,fi=new Map;function $a(e,t=()=>{}){let n=[...qa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o($a,"afterSaves");var Ct=o((e,t=()=>{})=>{if(Rt.get()!==e&&!fi.has(e)){let n=o(s=>()=>{fi.delete(e),s()},
"settled"),r=$a(n(()=>Rt.set(e)),n(t));r&&fi.set(e,r)}},"claimLive"),Zt=o(e=>{fi.get(e)?.(),fi.delete(e),Rt.get()===e&&Rt.set(null)},"releaseLive"),ns=o((e,t)=>Rt.get()===e?$a(t):t(),"leaveLive");var rs=be({});function qm({gameId:e,...t}){rs.set({...rs.get(),[e]:t})}o(qm,"notePresented");function $m(e=null,t=void 0){let n=be(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Te(
Ma,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ye(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:rs.get(),since:n,
capture:s,startedChat:e}}o($m,"selectionState");async function Ld(e,t){let n=$m(e,t);return await n.capture(),n}o(Ld,"playerSelection");function Hm(){let e=be($m()),t=be(null),n=null,r=o(i=>ns(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Ld():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Hm,"createBuildPlayerVisit");var Ym=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Qm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Vm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Jm=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Xm="96px",Zm=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Xm}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Xm}) +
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
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var os=[],zd=new Set,eh=o(()=>{for(let e of zd)e()},"changed");function jd(){return os.length?os[os.length-1].id:null}o(jd,"wantedBackground");function th(e){return zd.add(e),()=>zd.delete(e)}o(th,"on\
BackgroundChange");function kr({id:e}){return fe(()=>{let t={id:e};return os.push(t),eh(),()=>{os.splice(os.indexOf(t),1),eh()}},[e]),null}o(kr,"Background");var ss=be(null);function mi(e,t){if(e!==_e())return;let n=ss.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&ss.set({owner:e,ids:t,token:Symbol()}):n&&ss.set(null)}o(mi,"rec\
ordProviders");function is(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(is,"confirmedProvider");function nh(e,t){if(!t||t.owner!==_e())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,is(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(nh,"selectedCatalog");function Ud(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Ud,"allowedDraft");function rh(e,t){let n=ss.
get();if(!(!n&&!e?.token)&&(n?.owner!==_e()||n.token!==e?.token||!Ud(e,t)))throw new Error("Choose an available model from your selected providers.")}o(rh,"requireDraftRoute");var oh=o(()=>xt()?.route?.connectionId??Xt(),"answering");function Ar(e,t=!0,n={}){let r=ce(ss),s=ce(O.state.gateway);ce(zt),ce(Ta);let i=xt(),l=oh(),c=Wa(Ue(),[$,"models",l,e??"profile"],()=>l,()=>Te(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ne({...c,queryFn:o(u=>di(u,()=>oh()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=ue(()=>e?d.data:nh(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===_e()?{...d,data:p}:d}o(Ar,"useModelOptions");var Yk="/settings?tab=providers";function Qk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Qk,"noProviderReady");function sh(){
let e=Ar(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!Qk(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"\
warning",size:14}),f("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Me} profile yet.`}),` ${Se} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Me}.`]}),f(j,{onClick:o(()=>O.navigate?.(Yk),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(sh,"ProviderNotice");var ih="buildStartWith",go=be(!1),Wd=null,ah=null;function lh(e){ah=e}o(lh,"setStartPlanListener");function ch(e){Wd=e??null;try{go.set(Wd?.storage?.get(ih,null)==="plan")}catch{}}o(ch,"restoreStartPl\
an");function dh(){let e=o(t=>{go.set(t),ve(Wd,ih,t?"plan":"build"),ah?.(t)},"choose");return[ce(go),e]}o(dh,"useStartPlan");var Vn=be({idea:"",plan:!1,rev:0}),hi=be(!1),ph="buildNewGame",qd=null,Vk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function Jk(e){
ve(qd,ph,e.idea||e.plan!==go.get()?{idea:e.idea,plan:e.plan}:null)}o(Jk,"save");function uh(e){qd=e??null,ch(e),lh(t=>{Vn.get().idea||gi({plan:t})});try{let t=qd?.storage?.get(ph,null);Vn.set({...Vk(t&&
typeof t=="object"?t:{plan:go.get()}),rev:Vn.get().rev})}catch{}}o(uh,"restoreNewGameDraft");function gi(e){let t=Vn.get(),n={...t,...e,rev:t.rev+1};Vn.set(n),Jk(n)}o(gi,"editNewGameDraft");function fh(e){
Vn.get().rev===e&&gi({idea:"",plan:go.get()})}o(fh,"clearNewGameDraft");var Xk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ha({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=ce(Vn),i=s.idea,l=s.plan?"plan":"build",c=o(g=>gi({idea:g}),
"setIdea"),d=o(g=>gi({plan:g==="plan"}),"setMode"),p=ce(hi),u=F(null);fe(()=>{let g=u.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[i]),fe(()=>{let g=u.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let m=o(async()=>{if(!t||hi.get()||!i.trim()||r)return;let{rev:g}=Vn.get();hi.set(!0);try{await t({idea:i,name:"",plan:l==="plan"})===!0&&fh(
g)}finally{hi.set(!1)}},"start"),h=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"\
making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:p,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),m())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:u,rows:3,value:i}),f("div",{className:"\
cs-b-comp-row",children:[n,a("span",{className:"cs-grow"}),a("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||p||r||!i.trim(),onClick:o(()=>{m()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[a(G,{name:"arrow-up",size:14},"ico\
n"),a("span",{className:"cs-sr",children:p?"Starting…":"Start"},"label")]})]})]}),t&&a(sh,{},"providers"),a("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:Xk.map(
g=>f("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:g.title}),a("span",{children:g.text}),a("em",{children:g.ends})]})]},g.id))})]})}o(Ha,"BuildNewGame");function Ya(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ya,"backgroundOf");var Zk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,eA=/^#[0-9a-f]{6}$/i;var Sr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),bi=o(e=>typeof e=="string"&&e.length<=4e6&&Zk.test(e)?e:"","cleanImage"),mh=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&eA.test(t)):null,"cleanColors");function hh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Sr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Sr(
n,600)]))}o(hh,"cleanMetadata");function tA(e,t){let n=mh(e?.colors),r=mh(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Sr(e?.id,200),name:Sr(e?.name,120),role:Sr(e?.role,40),
metadata:hh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:bi(e?.image)}}o(tA,"cleanMark");var $d=o(e=>Array.isArray(e)?e.slice(0,20).map(tA).filter(t=>t.id):[],"cleanMarks");function gh(e){
return{target:{name:Sr(e?.target?.name,120),role:Sr(e?.target?.role,40),metadata:hh(e?.target?.metadata)},note:Sr(e?.note,2e3),image:bi(e?.image)}}o(gh,"cleanNote");var bh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},xh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},yh=o(e=>Object.hasOwn(xh,e)?xh[e]:e.length===1?e.toUpperCase():e,"cap"),nA=new Set(["shift","control","alt","meta","tab","escape"]);function Hd(e){
let t=new Map;for(let[r,s]of Object.entries(bh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!nA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(bh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(yh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Hd,"bindingsFor");var wh=Hd(),xi=wh.buttons;function vh(e,t=wh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?yh(n):null}
o(vh,"gameKey");var dt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Mt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),mM=Object.freeze(["full","screen","device"]),hM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),bo=160,sn=144,kh=850/1440,Ah=.621177;var oA="input, textarea, select, [contenteditable]",sA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",iA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Sh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),aA=2500;function lA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ya(e.parentElement,getComputedStyle).css,ink:t.color}}o(lA,"appColours");function cA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(cA,"themeCss");function Yd(e,t){let n=e.target;return!vh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(oA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(sA):!e.key.startsWith("Arrow")||!n?.closest?.(iA)}o(Yd,"forwardsGameKey");function Kn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=K(!1),[
d,p]=K(Sh),[u,m]=K([]),h=F(new Map),g=F(0),b=F({}),x=F(),y=F(!s),A=F(!1),w=F(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let E=De(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),k=De((B,I={})=>E({cs:"cmd",...I,type:B}),[]),v=De(()=>k(b.current.visible?dt.RELEASE:dt.HOLD),[]),C=F(""),M=De(B=>{let I=t.current?cA(lA(t.current)):"";I&&!(B&&I===C.current)&&(C.current=I,k(dt.THEME,
{css:I}))},[]),P=De(()=>{for(let{key:B,code:I}of w.current.values())k(dt.KEY,{key:B,code:I,down:!1});w.current.clear()},[]),N=De(()=>{x.current=void 0,p(Sh),m([]),w.current.clear(),A.current=!1;for(let B of h.
current.values())B();h.current.clear()},[]);T(N,[i,N]),T(()=>{if(!s)return;let B=o(I=>{y.current=!!(s.current&&I.target&&s.current.contains(I.target)),y.current||P()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let S=De((B,I,D=aA)=>new Promise(z=>{let W=++g.
current;h.current.set(W,(X=I)=>z(X)),k(B,{id:W}),e.setTimeout(()=>{h.current.has(W)&&(h.current.delete(W),z(I))},D)}),[]);T(()=>{let B=o((z,W)=>{let X=h.current.get(z);X&&(h.current.delete(z),X(W))},"\
answer"),I={[Mt.LISTENING]:z=>{N(),A.current=z.saves===!0,v(),M(!1)},[Mt.FOCUS]:z=>c(!!z.value),[Mt.SNAP]:z=>B(z.id,bi(z.url)),[Mt.STATE]:z=>{M(!1),x.current=Hd(z.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[Mt.MARKS]:z=>m($d(z.marks)),[Mt.TAKEN]:z=>B(z.id,{image:bi(z.image),marks:$d(z.marks)}),
[Mt.FLUSHED]:z=>B(z.id,z.kept===!0),[Mt.NOTE]:z=>{b.current.onAnnotate?.(gh(z))},[Mt.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},D=o(z=>{let W=t.current,
X=z.data;W&&z.source===W.contentWindow&&X&&typeof X=="object"&&I[X.cs]?.(X)},"onMessage");return window.addEventListener("message",D),()=>window.removeEventListener("message",D)},[]),T(()=>{if(!n)return;
let B=o(I=>{let D=I.type==="keydown",z=I.code||I.key,W=w.current.get(z);if(!D&&W){w.current.delete(z),k(dt.KEY,{...W,down:!1});return}!t.current||!y.current||!Yd(I,x.current)||(I.preventDefault(),I.repeat||
(D&&w.current.set(z,{key:I.key,code:I.code}),k(dt.KEY,{key:I.key,code:I.code,down:D})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",P),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",P),P()}},[n]),T(()=>{if(typeof MutationObserver!="function")return;let B=new MutationObserver(
()=>M(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[]),T(v,[n,i]),T(()=>{let B=o(()=>A.current?
{kept:S(dt.FLUSH,!1),resume:o(()=>k(dt.RESUME),"resume")}:null,"save");return qa.add(B),()=>qa.delete(B)},[]);let L=De(B=>k(dt.PRESS,{action:B}),[]),_=De(()=>S(dt.SNAP,""),[]),R=De(()=>S(dt.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:L},marks:u,snap:_,send:k,press:L,takeMarks:R}}o(Kn,"usePlayerBridge");function dA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(dA,"createSlots");var Qd=dA();
function Er({name:e,props:t={},slots:n=Qd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Er,"Slot");var Eh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Xe({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Eh,pathLength:100}),a("path",{className:"run",d:Eh,pathLength:100})]}),a("span",{children:e})]})}
o(Xe,"Working");var $t=Ft(null),tp=Ft(!1),Jn=new Map,Nn=new Map,Va=new Set,Cr=new Set,Xd=be(0),Ch=200,Vd=32*1024*1024,pA=15e3,yi={state:"loading"},Kh={state:"none"},Qa=0,Jd=0,Zd=!1,Nh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),ep=o(e=>Jn.get(e)??Nn.get(e),"findAsset"),Bh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>pA,"expired");function np(e){let t=Nn.get(e);t&&(Qa-=t.bytes,Nn.delete(e),Va.delete(e))}o(np,"dropCac\
hedAsset");function uA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Nn.size<Ch&&Qa+r<=Vd;if(!(r>Vd||!e.listeners.size&&!s))for(e.bytes=r,Nn.set(e.
key,e),e.listeners.size||Va.add(e.key),Qa+=r;Nn.size>Ch||Qa>Vd;)np(Va.values().next().value??Nn.keys().next().value)}o(uA,"keepCachedAsset");async function fA(e){let{path:t,version:n,root:r}=e,s=Kh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Te(Gf,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Jn.get(e.key)===e&&!(!e.listeners.size&&(Jn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),uA(e);for(let i of e.listeners)i(s)}}o(fA,"loadAsset");
function mA(){for(Zd=!1;Jd<4&&Cr.size;){let e=Cr.values().next().value;if(Cr.delete(e),!e.listeners.size){Jn.delete(e.key);continue}Jd+=1,fA(e).finally(()=>{Jd-=1,Rh()})}}o(mA,"pumpAssets");function Rh(){
!Zd&&Cr.size&&(Zd=!0,queueMicrotask(mA))}o(Rh,"scheduleAssetPump");function rp(e,t,n,r){let s=Nh(e,t,n),i=ep(s),l=Bh(i);if(i?l?(np(s),i.result=yi,i.failedAt=0,Cr.add(i)):Nn.delete(s)&&(Nn.set(s,i),Va.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:yi,failedAt:0},Cr.add(i)),Jn.set(s,i),i.listeners.add(r),Rh(),l)for(let c of i.listeners)c(i.result);else i.result!==yi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Jn.get(s)!==i||(Cr.delete(i)||i.result!==yi)&&Jn.delete(s)})}}o(rp,"subscribeAsset");function Ja(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Nn)n(s)&&np(r);for(let[r,s]of Jn)n(s)&&(Jn.delete(r),Cr.delete(s));Xd.set(Xd.get()+1)}o(Ja,"forgetAsset");
function op(){return ce(Xd)}o(op,"usePutBack");function Pt(e,t){let n=op(),r=He($t),s=He(tp),i=e?Nh(e,t,r):null,l=i&&!s?Bh(ep(i)):!1,c=De(d=>e&&!s?rp(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Df(c,()=>i?ep(
i)?.result??yi:Kh)}o(Pt,"useAsset");function Kr(e,t){let n=He($t),r=Pt(e,t),{state:s,asset:i}=r,l=F(null);fe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Kr,"useAssetPreview");var sp=be(!1);function _t(){return!!sp.get()}o(_t,"isUpdating");function Xa(){return!!ce(sp)}o(Xa,"useUpdating");function an(e){sp.set(!!e)}o(an,"setUpdating");var ln="hermretro is updating. You can s\
tart again in a moment.";var Nr=o(e=>e.key??e.path,"attachmentKey");function ip(e,t){let n=new Set(e.map(Nr));return[...e,...t.filter(r=>!n.has(Nr(r)))]}o(ip,"mergeAttachments");var Mh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ap=new Set(["openai-codex","openai-api"]),xo=o((e,t)=>ap.has(e)&&t?.fast===!0,"hasFastMode"),wi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!xo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var vi="chromatic_present_game",yo="chromatic_rom_build",Ph=new Set([yo,"chromatic_web_preview"]),Za="chromatic_build_report",Br="delegate_task";var el=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],cp="async_delegation_complete",hA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ze=o(e=>typeof e=="string"?e:"","text"),cn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Xn=o((e,t=220)=>{let n=Ze(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function ki(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(ki,"helperStatus");var Th=o(e=>e.status!=="working","settled");function gA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(gA,"withTail");
function bA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(bA,"activityOf");function Ih(e={},t,n=Date.now()){let r=t.payload??{},s=Ze(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Th(i))return e;let c=t.type==="subagent.complete",d=c?ki(Ze(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ze(r.tool_name)?{name:r.tool_name,text:Xn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Xn(r.text)?{text:Xn(r.
text)}:null,m=cn(r.duration_seconds),h={id:s,parentId:Ze(r.parent_id)||i?.parentId||null,depth:cn(r.depth)??i?.depth??1,goal:Ze(r.goal)||i?.goal||"",model:Ze(r.model)||i?.model||null,delegationId:Ze(r.
delegation_id)||i?.delegationId||null,childSession:Ze(r.child_session_id)||i?.childSession||null,taskIndex:cn(r.task_index)??i?.taskIndex??0,taskCount:cn(r.task_count)??i?.taskCount??1,status:d,activity:bA(
i?.activity??null,t.type,p,u),tail:p?gA(i?.tail??[],p):i?.tail??[],summary:c&&Xn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[s]:h},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Ih,"reduceHelpers");function Dh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ze(s?.subagent_id),l=r[i];
if(!i||l&&Th(l))continue;let c=ki(Ze(s.status)),d=cn(s.started_at),p=Ze(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ze(s.parent_id)||l?.parentId||null,depth:cn(s.depth)??l?.depth??1,goal:Ze(s.goal)||l?.goal||"",model:Ze(s.model)||l?.model||null,delegationId:Ze(s.delegation_id)||l?.delegationId||null,childSession:Ze(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Dh,"rosterHelpers");function _h(e,t){return{
index:cn(e.task_index)??t,status:ki(Ze(e.status)||(e.error?"failed":"completed"),!0),summary:Xn(e.summary||e.error,400)||null,duration:cn(e.duration_seconds),subagentId:Ze(e.subagent_id)||null,model:Ze(
e.model)||null}}o(_h,"outcomeOf");var lp=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Oh(e){if(!e||typeof e!="object")return null;let t=lp(e.results),n=Ze(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Xn(d,400)):[],s=lp(e.refused).map(_h),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ze(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:lp(e.units).
map(d=>({delegationId:Ze(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>cn(p)!=null):[]})),results:t.map(_h)}}o(Oh,"delegationOf");var xA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},yA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,wA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function vA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(vA,"metadataOf");function kA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(wA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:ki(l[2],!0),summary:Xn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:ki(t,!0),summary:Xn(
r,400)||null,duration:s?Number(s):null}]:[]}o(kA,"noticeTasks");function tl(e){return e?.display_kind?e.display_kind===cp:hA.test(Ze(e?.text??e?.content))}o(tl,"isHelperNotice");function nl(e,t=Ze(e?.
text)||Ze(e?.content)){let n=vA(e),r=Ze(e?.display_text)||Ze(n.display_text),s=yA.exec(r.trim()),i=kA(t),l=cn(n.task_count)??(i.length||1),d=(cn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?xA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ze(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Xn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(nl,"helperNotice");function rl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(rl,"noticesOf");function ol(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(ol,"noticedTask");var AA=new Set(["added","changed","removed"]),SA=new Set(["passed","failed","not run","blocked","needs review"]),EA=100,CA=9,KA=160,Ht=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),as=o((e,t,n)=>Array.isArray(e)?e.map(r=>Ht(r,n)).filter(Boolean).slice(0,t):[],"lines");function dp(e,t,n=null){let r=Ht(e,KA);return r?{reason:r,notVerified:as(t,8,300),notCurrent:Ht(n,300)}:null}
o(dp,"normalizeUnfinished");function pp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(pp,"mergeUnfinished");function up(e){if(!e||typeof e!="object")return null;let t=Ht(e.title,60),n=Ht(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Ht(s?.id,CA),text:Ht(s?.text,100),result:SA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,EA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:AA.has(s?.kind)?s.kind:"changed",text:Ht(s?.text,140),asset:Ht(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Ht(s?.
check,80),question:Ht(s?.question,140),works:Ht(s?.works,32),issues:as(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:as(e.tested,6,100),untested:as(e.untested,6,100),
checks:r,difficulty:Ht(e.difficulty,240),notes:as(e.notes,3,200),suggestions:as(e.suggestions,4,60),unfinished:dp(e.unfinished,e.notVerified)}}o(up,"normalizeReport");var Ai=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Gh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ai)],failed:t.filter(r=>r.result==="failed").map(
Ai),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Ai(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Gh,"reportLines");var ls=o((e,t)=>String(e??"")===Za?up(t):null,"rep\
ortOf");function Bn(e){if(e&&typeof e=="object")return e._multimodal?Bn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Bn,"toolResultObject");function Fh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Fh,"toolBuildRef");function zh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(zh,"jsonValue");function Lh(e){let t=zh(e);return t&&typeof t=="object"?t:null}o(Lh,"callArgs");function dn(e,t,n){let r=Lh(n);if(t==="to\
ol_call"){let s=zh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Lh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(dn,"unwrapCalls");function sl(e){let t=Bn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(sl,"toolFailed");function NA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(NA,
"engineError");var BA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],RA=16;function wo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of BA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,RA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(wo,"stepArgs");function il(e,t,n=!0){let r=Bn(t),s=n&&e===yo?Fh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Za&&i.ok===!0?up(i.report):null,
u=String(e??"")===vi&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===Br?Oh(i):null;return{error:(c(i.error)??NA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?dp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}o(il,"stepInfo");function Zn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Zn,"withInfo");var al=be(null),fp=o(()=>al.get(),"buildShowing"),Rr=be({});function ds(e,t){let n=Rr.get();Rr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(ds,"injectBuildDraft");var Ge=be({}),ll=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Mr=be(new Set),Yt=new Map,Si=o(e=>Yt.has(e),"isBuildSession"),cs=new Map,jh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...el],ps=be(null),cl=o((e,{key:t,id:n,origin:r})=>ps.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),dl=o(()=>ps.set(null),
"closeHelperPanel"),Uh=o(()=>typeof qn=="function"?qn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function mp(){let e=xt()?.route;if(!e||
typeof O.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Xt(),tt(e)??"default"]),n=cs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>O.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{cs.get(t)===r&&cs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ye(s).message)});cs.set(t,r),await r}o(mp,"retainChatRoute");function pl(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(pl,"detachedChat");function Wh(){for(let n of cs.values())n.then(r=>r?.()).catch(
()=>{});cs.clear(),Yt.clear();let e=Ge.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=pl(s);Ge.set(n)}}o(Wh,"releaseBuildChats");async function nt(e,t={},n){
let r=xt();if(!r)throw new Sn;let{route:s}=r;return s?O.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):O.request(e,t,n)}o(nt,"chatRequest");function qh(e=[]){let t=new Set(e);for(let[n,r]of Yt)t.
has(r)&&Yt.delete(n);for(let n of t)Ge.get()[n]&&Le(n,r=>({...pl(r),busy:!1,missing:!0,deleted:!0}))}o(qh,"forgetDeletedChats");function Le(e,t){let n=Ge.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ge.set({...n,[e]:s})}o(Le,"patchChat");function $h(e,t){return rh(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&ap.has(e?.provider)?{fast:e.fast}:
{}}}o($h,"newChatChoice");var Hh=new Map;async function ul(e,t){let n=Ge.get()[e];return n?.runtime?(Le(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:er(e)):{ok:!1}}o(ul,"pic\
kBuildModel");async function er(e,{confirmed:t=!1}={}){let n=Ge.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Le(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await nt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Le(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Le(e,c=>Zn(c,{model:r.model,provider:r.provider}))}r.effort&&(await nt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Le(e,l=>Zn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await nt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Le(e,l=>Zn(l,{fast:s}))),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,m=c&&c!==r?c:null;return m?{...u,heldPick:m}:u});let i=Ge.get()[e];return i?.
heldPick&&!i.busy&&er(e),{ok:!0}}catch(s){let{message:i}=ye(s);return Hh.set(e,Date.now()),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),O.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(er,"applyBuildPick");async function Yh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ge.get()[e];if((Hh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await er(e)}return{ok:!0}}o(Yh,"settleBuildPick");function Qh(e){Le(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Qh,"cancelBuildPick");var MA=200;function PA(e){let t=rl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Br&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!ol(t,
s,i)))}))}o(PA,"helpersMayRun");async function Vh(e){let t=Ge.get()[e];if(!(!t?.runtime||!PA(t.items??[])))try{let n=await nt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Le(e,
r=>({...r,helpers:Dh(r.helpers,n.subagents)}))}catch{}}o(Vh,"refreshHelpers");async function fl(e,t){let n=Ge.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>nt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ye(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&O.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(fl,"stopHelpers");async function Jh(e,t,n=null){let r=Ge.get()[e]?.runtime;return r?nt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:MA,...n?{cursor:n}:{}}):
null}o(Jh,"readHelperTranscript");var _A=new Set(["signature","projection","data","type"]);function hp(e,t){if(Array.isArray(e))e.forEach(n=>hp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))_A.has(n)||hp(r,t)}}o(hp,"nestedReasoning");function TA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),hp(s,r);return n.join(`

`)}o(TA,"detailsText");function Xh(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Xh,"displayRows");function Zh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??TA(n?.reasoning_details)}o(Zh,"storedThough\
t");function gp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(gp,"settledThoughts");function eg(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(eg,"thoughtBeforeWords");function IA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(IA,"messageText");function DA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(DA,"matchingStep");function tr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Xh(n),c=new Map,d=!1,p=null,u=0,m=0,h=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,w,E,k)=>{let v={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:wo(y.args),report:ls(y.name,y.args),state:y.name===yo?"unknown":"done",startedAt:A},C=i[i.length-1];return r&&Object.assign(v,{sent:y.args,call:`${E}:${w}`,member:k}),C?.kind==="to\
ols"?C.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=IA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,E=w===null?null:w*1e3;if(y.role==="user"){if(!A.trim())continue;if(tl({...y,text:A})){let v=nl(y,A);b(),i.push({kind:"user",text:v.title,at:E,notice:v});continue}let k=y.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:E,followup:k})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++m,at:E,took:E&&h?(E-h)/1e3:null});let k=Zh(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:E}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:E});for(let v of Array.isArray(y.tool_calls)?y.tool_calls:[]){let C=v?.id??null,M=v?.function?.name??v?.name,P=g?.get(
C)??0,N=dn(C,M,v?.function?.arguments??v?.args).map((S,L)=>x(S,E,C,P,L));g?.set(C,P+1),C&&c.set(C,{name:M,steps:N,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,v=y.name??
y.tool_name,C=c.get(k),M=dn(k,v,y.args),P=A||y.content,N=Bn(P),S=sl({result:N}),L=M.length===1&&(!C||C.steps.length===1),_=C?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
R;_&&(L||S)?R=C.steps.filter(B=>!C.finished.has(B)):R=M.map((B,I)=>{let D=DA(C,B,I,M.length)??x(B,E,k,(g?.get(k)??0)-1);return D.args=D.args??wo(B.args),r&&(D.sent=D.sent??B.args),D});for(let B of R)B.
finishedAt=E,E&&B.startedAt&&(B.duration=Math.max(0,(E-B.startedAt)/1e3)),L&&typeof k=="string"&&w!==null&&(B.resultCall={id:k,timestamp:w}),P&&(r&&(B.returned=P),B.info=il(B.name,P,L)??B.info,S?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||N?.ok===!0||N?.structuredContent?.success===!0)&&(B.state="done")),C?.steps.includes(B)&&C.finished.add(B);C&&(_||C.finished.size===C.steps.length)&&c.
delete(k)}E&&(p=E),s&&(h=E)}if(t)for(let[y,{steps:A,finished:w}]of c)for(let E of A.filter(k=>!w.has(k)))Object.assign(E,{state:"running",callId:y,turn:null});else b();return i}o(tr,"historyItems");async function ml(e,t){let n=await Te(am,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(ml,"requestBuildSnapshots");function hl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(hl,"snapshotFor");var OA=400;async function tg(e){let t=(await nt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(tg,"thoughtsShown");async function GA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===yo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await ml(t,e).catch(()=>!1);return new Set(
r.filter(i=>hl(i,s)))}o(GA,"confirmedBuilds");function ng(e,t,n,r){return[r.some(s=>s.held)?tg(n).then(s=>({shown:s,confirmed:new Set})):null,GA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(ng,"historyAnswers");function rg(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ge.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,OA);Promise.all(t).then(r)})}o(rg,"answersSo\
on");function og(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:gp(r,t)}o(
og,"answered");async function sg(e,t){if(!Ge.get()[e]?.items.some(r=>r.held))return;let n=await tg(t);n!==null&&Le(e,r=>({...r,items:gp(r.items,n)}))}o(sg,"settleThoughts");var us=o(e=>e.items[e.items.length-1],"lastItem");function at(e){let t=us(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(at,"sea\
lText");function ig(e,t,n,r){let s=us(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...at(e).items,{kind:t,open:!0,text:n,at:r}]}}o(ig,"appendTe\
xt");function bp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(bp,"updateTool");function vo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(vo,"touched");function LA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Br&&r.state==="running"))return!0}return!1}o(LA,"waitsOnHelpers");function Ei(e,t){return e.activity===t?e:{...e,activity:t}}o(Ei,"withActi\
vity");function fs(e,t,n=Date.now()){let r=at(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
fs,"endTurn");function gl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(gl,"lostTurns");function ag(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>tl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(ag,"queuedTurns");var xp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function lg(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&us(e)?.kind===
"end"))return e;if(el.includes(t.type)){let i=Ih(e.helpers,t,s);return i===e.helpers?e:LA(e)?vo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||us(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===cp){let d=nl(n);e={...at(e),items:[...at(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...at(e),items:[...at(e).items,d],queued:c}}return{...at(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return at(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?vo(Ei({...ig(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?vo(Ei(i?ig(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?vo({...e,items:eg(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?vo(Ei(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Ei(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?at(e):{...at(e),items:[...at(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?vo(Ei(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&bp(e,n.tool_id,p=>p)!==e)return e;let i=at(e),l=dn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:wo(p.args),report:ls(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=us(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return vo(bp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=dn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??wo(n.args),report:p.report??ls(p.name,i[0]?.args),state:sl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:il(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=bp(e,n.tool_id,l);return{...c!==
e?c:{...at(e),items:[...at(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:wo(p.args),report:ls(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&us(e)?.kind==="end")return e;let i=at(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),fs(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...at(e),waiting:!0,lastEventAt:s,items:[...at(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Zn(e,n);if(!Array.isArray(n.pending))return i;let l=gl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,m)=>u.id!==c[m].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...at(e),items:[...at(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?fs(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(lg,"reduceChat");var nr=null;function cg(){nr??=new Map}o(cg,"startPromptChecks");function dg(){for(let e of nr.values())clearTimeout(e);nr=null}o(dg,"stopPromptChecks");function FA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(FA,"toolRunning");function zA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(zA,"mergeOpenRequests");async function jA(e,t){if(nr!==t)return;
t.delete(e);let n=Ge.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await nt("session.resume",{session_id:e,omit_messages:!0});if(nr!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Le(e,i=>{let l=zA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?fs(l,"complete"):
l}),nr===t&&!Ge.get()[e]?.busy&&Ge.get()[e]?.heldPick&&er(e)}catch{if(nr!==t)return;Le(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}nr===t&&Ge.get()[e]?.busy&&ms(e,FA(Ge.get()[e])?2500:4e3)}}o(jA,"\
checkOpenRequests");function ms(e,t=1200){let n=nr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{jA(e,n)},t))}o(ms,"schedulePromptCheck");var Ci={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function bl(e,t){let n=Ge.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ge.get()[e]?.openId===r,"active");Le(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await mp(),!s())return;let i=await nt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Yt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ge.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=tr(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Le(e,g=>({...Zn(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:ag(d,p),lost:gl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&ms(e),Vh(e);let h=ng(e,t,l,u);for(let g of h)g.then(b=>{s()&&Le(e,x=>({...x,items:og(x.items,b)}))});if(m){if(await rg(e,h),!s())return;Le(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ye(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Le(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(bl,"openBuildChat");
async function Ki(e){if(!Ge.get()[e]?.opening){for(let[n,r]of Yt)r===e&&Yt.delete(n);Le(e,pl),await bl(e)}}o(Ki,"reopenBuildChat");async function yp(e,t,n){await mp();let r=$h(t,n),s=await nt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Yt.set(l,i),Le(i,d=>({...Zn(d,c),runtime:l,title:e,items:[]})),i}o(yp,"createBuildChat");async function ko(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(_t())return O.notify({kind:"warning",message:ln}),!1;if(!Ge.get()[e]?.runtime&&(await bl(e),_t()))return O.notify({kind:"warning",message:ln}),
!1;let c=Ge.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Yh(e):{ok:!0},p=Ge.get()[e];if(i&&(p?.assetChange!==i||!ll(p)))return!1;let u=Date.now(),m=!!p?.runtime,h=!!p?.lost?.length,g=!!p?.busy||h,
b=Uh(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Le(e,A=>({...A,
busy:m&&!h,activity:m&&!h?"thinking":A.activity,turnStartedAt:m&&!h?A.busy&&A.turnStartedAt?A.turnStartedAt:u:A.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...at(A).items,x]}));function y(A){let w={
kind:"error",text:A};l||(w.resend={text:t,shown:n,attachments:r}),Le(e,E=>{let k=fs({...E,items:[...E.items,w]},"error");return{...k,failedTurn:[{...x,followup:!1},w,k.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;ms(e);try{let A=r.
length?`${r.map(Mh).join(`
`)}
${t}`:t,w=await nt("prompt.submit",{session_id:p.runtime,submission_id:b,text:A});g&&(w?.status==="queued"||w?.status==="streaming")&&Le(e,E=>{let k=E.items.findIndex(N=>N.submission===b);if(k===-1)return E;
let v={...E.items[k],followup:!1},C=E.items.filter(N=>N.submission!==b);if(w.status==="queued")return{...E,items:C,queued:[...E.queued??[],v]};let M=C.findIndex((N,S)=>S>=k&&N.kind==="end"),P=M===-1?k:
M+1;return{...E,items:[...C.slice(0,P),v,...C.slice(P)]}})}catch(A){let{message:w}=ye(A);return y(w),/not.?found|4007|unknown session/i.test(w)&&Ki(e),!s}return!0}o(ko,"sendBuildChat");async function wp(e){
let t=Ge.get()[e];t?.runtime&&await nt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(wp,"stopBuildChat");async function pg(e){let t=Ge.get()[e];if(!(!t?.runtime||t.resuming)){if(_t()){O.
notify({kind:"warning",message:ln});return}Le(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await nt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of gl(s)){if(_t()){Le(e,c=>({...c,resuming:!1})),O.notify({kind:"warning",message:ln});return}await nt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Le(e,l=>({...l,lost:[],resuming:!1})),i||await ko(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Le(e,r=>({...r,resuming:!1,lostFailure:ye(n).message}))}}}o(pg,"resumeBuildChat");async function vp(e,t,n){let r=Ge.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await nt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ye(l).notLoaded)throw l;if((await nt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=nt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=nt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ci[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Le(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){O.notify({kind:"error",
message:`Could not answer Hermes: ${ye(l).message}`})}}o(vp,"answerBuildPrompt");function Rn(e){let t=xt();t&&typeof O.openSession=="function"&&O.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>O.notify({kind:"error",message:`Could not open the chat: ${ye(n).message}`}))}o(Rn,"openInFullChat");var kp=o(e=>ll(e)&&!e.assetChange,"canSendAssetChange");async function ug(e,t,n,r){if(!kp(Ge.get()[e]))return!1;let s={path:r[0].path,text:n};Le(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ge.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Ja(s.path),Le(e,m=>({...m,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ge.
listen(d);try{return c=await ko(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(ug,"sendAssetChange");async function fg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Te(im,{game:e,...t},6e4)}catch(d){return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ye(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return O.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return O.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return O.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ye(d).message}`}),!0}return O.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(fg,"restoreProjectBuild");function mg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(mg,"ago");function pn(e,t=1e3){let[n,
r]=K(()=>Date.now());return T(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(pn,"useNow");function hs(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(hs,"spanWords");function Ni(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Ni,"clock");function gs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(gs,"timeOfDa\
y");function bs({since:e}){let t=pn(!!e);return e?Ni(t-e):""}o(bs,"Elapsed");function hg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(bs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(hg,"BuildPill");var UA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function gg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=K(!1),[d,p]=K(null),[u,m]=K(null),[h,g]=K(!1),b=F(null);T(()=>{
if(!l){m(null);return}let k=!0;p(null),ml(n.id,r).then(M=>k&&p(M)).catch(()=>k&&p(!1));let v=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),C=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",C),()=>{k=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(k=>({build:k,snapshot:hl(k,d),key:k.key})),A=y.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(y.map(k=>k.snapshot?.
id)),E=[];for(let k of Array.isArray(d)?d:[]){let v=String(k.id),C=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,M=k.reason==="before-restore"||Number.isFinite(k.backup?.at),P=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,N=new Date(P);(M||C&&!w.has(v))&&Number.isFinite(P)&&Number.isFinite(N.getTime())&&E.push({key:`snapshot:${v}`,snapshot:{id:v},at:P,savedAt:UA.format(N),backup:M})}return y.
push(...E.sort((k,v)=>v.at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(G,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:v,key:C,savedAt:M,
backup:P})=>{let N=k===x,S=k===A,L=!k||k.state!=="failed"&&!(S&&N&&n.state!=="changed"),_=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,R=k?.title??(P?"Before-restore backup":"Saved snaps\
hot"),B=k?`build #${k.n}`:`${R.toLowerCase()} from ${M}`,I=k?[k.endAt?gs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):P?`${M} · ${v.id}`:M;return f("div",{className:N?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":N?"":" old"}`,children:`#${k.n}`}):a(G,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:R}),a("small",{children:I})]}),u?.key===
C?f("span",{className:"cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${B}`,disabled:h||t||!_||!L,onClick:o(async()=>{g(!0);try{await i(v,B,k?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:h?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:o(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[k?a(j,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,L?a(Et,{label:t?`Wait until ${Se} finishes`:v?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!v,onClick:o(
()=>m({key:C,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(gg,"BuildsMenu");var xl=new Map,Bi;function WA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Bi??=new IntersectionObserver(n=>{for(let r of n)xl.get(r.target)?.(r.isIntersecting)}),xl.set(e,t),Bi.
observe(e),()=>{xl.delete(e),Bi.unobserve(e),xl.size||(Bi.disconnect(),Bi=null)}}o(WA,"observe");function xs(e=!0){let t=F(null),[n,r]=K(!1);return T(()=>e&&t.current?WA(t.current,r):void 0,[e]),[t,n]}
o(xs,"useOnScreen");var qA={get:o(()=>null,"get")};function bg(e,t){let n=ce(O.state.profile??qA),r=bt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ne({queryKey:[$,"gameImage",r,i,s],queryFn:o(async()=>{let c=await yt(
mm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(bg,"useGameImageQuery");function Pr(e,t){return bg(e,t).image}o(Pr,"useGameImage");function _r(e){let[t,n]=xs(!!e?.imageVersion),{image:r,pending:s}=bg(
e,n);return[t,r,s]}o(_r,"useVisibleGameImage");function ys({game:e,...t}){let[n,r,s]=_r(e);return a(Qt,{...t,image:r,imageRef:n,pending:s})}o(ys,"Cartridge");function Qt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,m=e?.cover,h=F(!1);return h.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!m?f("span",{className:"nocover",children:[a(G,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",
size:22})})},"hov"):null]})}o(Qt,"CartridgeButton");function Kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Kt,"watchSize");function Vt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(Vt,"formatBytes");var Ap=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ri(e){return`Build ${Ap(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Ri,"buildPrompt");var Sp={gbstudio:"GB Studio",gbdk:"GBDK"},Mi={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function xg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Sp[e.kind]??e.kind??null:null,e.rom?.size?Vt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${mg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(xg,"gameMeta");function yg(e){return`The last build of ${Ap(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(yg,"fixPrompt");function wg({game:e}){let[t,n]=_r(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}o(wg,"SwitcherThumb");function vg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Mi[i.state]??Mi.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(vg,"switcherEntries");var Ep=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),$A=o(e=>(Mi[e.state]??Mi.unbuilt)[1],"libraryWhen");function kg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,m]=K(!1),[h,g]=K("menu");T(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),p())},[d?.seq]);let[b,x]=K(""),[y,A]=K(null),w=F(null),E=F(null),k=e.filter(Y=>Y.key!==n),v=k.filter(Y=>Y.state?.waiting).length,C=k.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,M=k.some(Y=>Y.state?.unread),P=b.trim().toLowerCase(),N=P?t.filter(Y=>Y.title.toLowerCase().includes(P)):t,S=o(()=>{m(!1),g("menu"),x(""),A(null)},"close");T(()=>{if(!u)return;let Y=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),Q=o(q=>{w.current&&!w.current.contains(q.target)?S():y&&!q.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),H=o(q=>{if(q.key==="Escape")q.preventDefault(),y?A(null):h==="library"?(g("menu"),x("")):(S(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(q.key==="ArrowDown"||q.key==="\
ArrowUp"){let ae=Y(),de=ae.indexOf(document.activeElement);q.preventDefault(),ae[(de+(q.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",Q),
window.addEventListener("keydown",H),()=>{document.removeEventListener("mousedown",Q),window.removeEventListener("keydown",H)}},[u,h,!!y]),T(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(Q=>Q.
getAttribute("aria-current")==="true")??Y[0])?.focus?.()}},[u,h,y?.key]);let L=o(Y=>{S(),s(Y)},"pick"),_=o((Y,Q,H)=>{if(!Y.stored)return;let q=E.current?.getBoundingClientRect?.();A({key:Y.key,x:q?Q-q.
left:16,y:q?H-q.top:16})},"openMenuAt"),R=y?e.find(Y=>Y.key===y.key):null,B=R?f("div",{"aria-label":`${R.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:o(()=>{S(),i(R.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!R.
state?.busy,onClick:o(()=>{S(),R.pending?c(R.pending):l(R.game)},"onClick"),role:"menuitem",title:R.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(G,{name:"close",size:12}),
R.pending?"Discard":"Stop editing"]})]}):null,D=e.filter(Y=>Y.game).map(Y=>Y.title),z=D.length?D.length===1?`${D[0]} is already open above.`:D.length===2?`${D[0]} and ${D[1]} are already open above.`:
`${D.length} games you’re editing are already open above.`:null,W=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>L("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,Q)=>f("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.
state?.waiting?" wait":""}`,onClick:o(()=>L(Y.key),"onClick"),onContextMenu:o(H=>{Y.stored&&(H.preventDefault(),_(Y,H.clientX,H.clientY))},"onContextMenu"),onKeyDown:o(H=>{if(Y.stored&&(H.key==="Conte\
xtMenu"||H.shiftKey&&H.key==="F10")){H.preventDefault();let q=H.currentTarget.getBoundingClientRect();_(Y,q.left+40,q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(wg,{game:Y.game}),
f("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),Ep(Y.state),Q<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",Q+1]}):null]},Y.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],X=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(Y=>x(Y.target.value),"onChange"),onKeyDown:o(Y=>{Y.key==="Enter"&&N[0]&&(Y.preventDefault(),L(N[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:N.map(Y=>f("button",{className:"cs-b-game",onClick:o(()=>L(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(wg,{game:Y}),f("span",{className:"nm",children:[a("b",{children:Y.
title}),a("small",{children:$A(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),N.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:P?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(G,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>m(!0),"onClick"),title:k.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${v} needs you`}):C?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:E,role:"menu",children:[...h==="library"?X:W,B]}):null]})}o(kg,"BuildSwitcher");var Cp=126,Ag=560;function HA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(HA,"shelfOrder");function YA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(YA,"labelNote");function QA(e,t,n){let r=Math.max(1,Math.floor((e+26)/Cp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(QA,"shelfFit");function Sg({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=K({width:5*Cp,height:Ag});T(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let m=o(()=>l({width:Math.min(u.clientWidth-48,8*Cp),height:u.clientHeight}),
"measure");return m(),Kt(m,u)},[]);let c=HA(e);if(!c.length||i.height<Ag)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,QA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ys,{game:u.game,label:`${u.title}, ${u.sub}`,note:YA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[Ep(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Sg,"CartShelf");var Ao=new Map;function Kp(e,t){e===t||!Ao.has(e)||(Ao.set(t,Ao.get(e)),Ao.delete(e))}o(Kp,"moveKeptState");function Pi(e,t){let[n,r]=K(()=>e!=null&&Ao.has(e)?Ao.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&Ao.set(e,c),c}),"set")]}o(Pi,"useKeptState");var wt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ws=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),vs=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function yl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||wt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}o(yl,"AttachmentCh\
ip");var ks=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Eg=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Cg=new WeakMap;function Tr(e,t){let n=t?t.join(","):"plain",r=Cg.get(e);if(r||(r=new Map,Cg.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Eg.has(u)){let m=d[Eg.get(u)];c[p]=m>>16&
255,c[p+1]=m>>8&255,c[p+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Tr,"paintSheet");function Np(e){return e<16?0:e/2-8}o(Np,"spriteOriginX");function rr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Np(r);for(let u of n??[]){let m=p+(Number(u.x)||0),h=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-m-8:m,x=s-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(rr,"drawSpriteFrame");function wl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(wl,"spriteAnimations");function As(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(As,"spriteFrameMs");function _i({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Kr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Ir,{animate:n==="lg",loaded:i})})}o(_i,"AssetThumb");function VA({loaded:e,animate:t=!1}){let n=F(null),r=So(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=K(0),p=As(s.animSpeed);T(()=>{if(!l)return;let b=setInterval(()=>d(x=>(x+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,m=l?
!!i.flip:!!s.standing?.flip,h=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return fe(()=>{let b=n.current,x=b?.getContext?.("2d");if(!x||!r)return;let y=4;b.width=h*y,b.height=g*
y,x.imageSmoothingEnabled=!1,x.clearRect(0,0,b.width,b.height);let A=Tr(r,s.palette??null);u?.length?rr(x,A,u,{flip:m,height:g,left:0,scale:y,top:0,width:h}):x.drawImage(A,0,0,s.frameWidth??h,s.frameHeight??
g,0,0,h*y,g*y)},[r,u,m,h,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${h} / ${g}`}})}o(VA,"SpriteImage");function Ir({loaded:e,animate:t=!1}){return e.
sprite?a(VA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Ir,"SheetFrame");function Ss({asset:e}){let{state:t,asset:n}=Pt(e.path,e.version);return t==="ok"?a(Ir,{loaded:n}):null}
o(Ss,"AssetImage");function Kg({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(_i,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Kg,"AssetStrip");var Bp=new WeakMap;
function So(e,t=null){let[n,r]=K(()=>(t&&Bp.get(t))??null);return T(()=>{let s=(t&&Bp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Bp.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(So,"useImage");function Ng({image:e,frame:t,scale:n}){let r=F(null);return fe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Ng,"FrameCanvas");var vl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Bg=/(^|\s)@([^\s@]{0,40})$/;function Rg({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(JA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:vl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}o(Rg,"MentionPicker");function Es(e,t){let[n,r]=K(null);return T(()=>{if(!e){r(!1);
return}let s=!0;return Te(zf,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Es,"useProjectAssets");function JA({asset:e}){let{state:t,
asset:n}=Pt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Ir,{loaded:n}):null})}o(JA,"AssetTile");function Mg(e,t){Kp(`draft:${e}`,`draft:${t}`),Kp(`attached:${e}`,`attached:${t}`)}o(Mg,"moveBuildDraft");function kl(e,t,n=""){let r=Rr.get(),s=r[e];Rr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(kl,"attachToBuild");function Pg({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:m=null,draftKey:h=null}){let[g,b]=Pi(
h&&`draft:${h}`,""),[x,y]=Pi(h&&`attached:${h}`,[]),[A,w]=K(null),[E,k]=K(0),v=ce(Rr)[i??""]??null,C=F(null),M=Es(A&&d?d.id:null,A?"open":"closed"),P=(A?.query??"").toLowerCase(),N=Array.isArray(M)?M.
filter(B=>!P||String(B.name).toLowerCase().includes(P)||String(B.file??"").toLowerCase().includes(P)).slice(0,8):M===!1?[]:null;T(()=>{v&&!v.used&&(Rr.set({...Rr.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&y(B=>ip(B,v.attach)),v.text&&b(B=>B.trim()?`${B.trimEnd()}
${v.text}`:v.text),ks(()=>C.current?.focus?.()))},[v?.seq,i]),fe(()=>{let B=C.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[g]);let S=o((B,I)=>{let D=d?Bg.exec(
B.slice(0,I??B.length)):null;D?(w({start:(I??B.length)-D[2].length-1,query:D[2]}),k(0)):w(null)},"track"),L=o(B=>{if(!B||!A||t)return;let I=C.current,D=I?.selectionStart??g.length,z=`${g.slice(0,A.start)}${g.
slice(D)}`.replace(/^\s+$/,"");b(z),y(W=>ip(W,[{path:B.path,name:B.name}])),w(null),ks(()=>{I?.focus?.(),I?.setSelectionRange?.(A.start,A.start)})},"choose"),_=o(()=>{let B=C.current,I=B?.selectionStart??
g.length,D=g.slice(0,I),z=D&&!/\s$/.test(D)?" @":"@",W=`${D}${z}${g.slice(I)}`;b(W),w({start:I+z.length-1,query:""}),k(0),ks(()=>{B?.focus?.(),B?.setSelectionRange?.(I+z.length,I+z.length)})},"openPic\
ker"),R=o(async()=>{let B=g.trim();!B&&!x.length||t||p&&!await r(B,x)||(b(""),y([]),w(null),p||r(B,x))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(Et,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,m,A&&d&&!t?a(Rg,{index:E,items:N,onHover:k,onPick:L,query:A.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(B=>a(yl,{item:B,disabled:t,onRemove:o(I=>y(D=>D.filter(z=>Nr(z)!==Nr(I))),"onRemove")},Nr(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(B=>{b(B.target.value),S(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(A&&d){let I=N?.length??0;if(B.key==="Escape"){B.preventDefault(),w(null);return}if(I&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),k(D=>(D+(B.key==="ArrowDown"?1:I-1))%I);return}if(I&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),L(N[Math.min(E,I-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),R())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(Et,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:_,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(Et,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:R,type:"button",children:[
a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Pg,"BuildComposer");var Dr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Or=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Gr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Dr,["ultra","Ultra","Maximum reasoning"]]:Dr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Gr,"effort\
Levels");var Cs=o(e=>Dr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function pt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(pt,"modelName");
var Ks=o(e=>{let{name:t,tags:n}=pt(e);return[t,...n].join(" ")},"modelTitle"),_g=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Lr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Lr,
"providerMarks");var XA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},ZA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},eS=new Map(Object.entries(ZA).flatMap(([e,t])=>t.map(n=>[n,e]))),Tg=o(e=>XA[eS.get(String(e??"").toLowerCase())]??null,"providerBrand");var tS=[`${$}-session`,"page-art"];function un(e=null){let{data:t}=Ne({queryKey:tS,queryFn:o(()=>e(xm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(un,"usePageArt");function Al(e){let t=un()?.logos,n=Tg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Al,"useProvider\
Logo");function en({slug:e,letters:t,className:n,fallback:r}){let s=Al(e),i=If().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(en,"ProviderMark");var Dg="buildModel",Rp=be({saves:0,unsaved:null});function nS(e){let t=We(e,Dg);return t&&typeof t=="object"?t:{}}o(nS,"saved");function Pp(e,t){Rp.set({saves:Rp.get().saves+1,unsaved:ve(e,Dg,t)?null:
t})}o(Pp,"saveDraftModel");var rS=o((e,t)=>!e||!Or(e)&&Gr(e).some(([n])=>n===t),"effortAllowed");function Ig({effort:e,...t},n){return e&&rS(n,e)?{...t,effort:e}:t}o(Ig,"withEffort");var Sl=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),El=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Mp=o((e,t,n)=>El(e,t)?.capabilities?.[n]??null,"modelCaps"),Cl=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function _p(e,t){let{unsaved:n}=ce(Rp),r=Ar(null,t),s=n??nS(e),i=[s,r.data].find(u=>Ud(r.data,u)),l=Sl(r.data),c=Mp(l,i?.provider,i?.model),d=Ig({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Cl(u,r)||Pp(e,Ig(u,Mp(l,u.provider,u.model)))},"update"),r]}o(_p,"useDraftPick");function Kl(e){let[t,n,r]=_p(
e,!0),s=ue(()=>Sl(r.data),[r.data]),i=El(s,t.provider)?.slug??t.provider,l=Mp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:xo(i,l),effortOpen:Cl(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...wi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Kl,"useNewChatModel");var Eo="*starred",Fr=o((e,t)=>`${e}:${t}`,"starKey");function Og(e,t,n,r){return ue(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||pt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Eo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Fr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Og,"useModelRows");function Gg({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Eo,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(en,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}o(Gg,"ProviderRail");function oS({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=pt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(en,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(G,{name:i?"star-full":"star-empty",size:12})})]})}o(oS,"ModelRow");function Lg({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:m,onStar:h,empty:g,withProvider:b}){let x=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),m(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(oS,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:m,onStar:h,row:A,starred:u.has(Fr(A.provider,A.model)),withProvider:b},Fr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Lg,"ModelList");
var Ti=o(e=>()=>{e(),O.navigate?.("/settings?tab=providers")},"connectProvider");function Nl(e){let[t,n]=K(()=>{let s=We(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),ve(e,"buildModelStars",[...i])},
"toggle")]}o(Nl,"useModelStars");function Bl(e,t,n=null){let[r,s]=K(null),[i,l]=K(""),c=r===Eo||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Og(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(m=>{s(m),l("")},"openTab"),query:i,setQuery:l}}o(Bl,"useModelBrowse");function sS({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Eo)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(sS,"listHead");function iS({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Eo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(iS,"\
listEmpty");function Rl({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:m,known:h,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:w,openTab:E,query:k,setQuery:v}=e,C=t.find(M=>M.slug===y)??null;return[a(Gg,{marks:n,onConnect:d,onTab:E,providers:t,tab:w?null:y},"rail"),a(Lg,{empty:iS(e,u,m,h),full:x,groups:A,
head:sS(e,C,g,p),many:b,marks:n,onChoose:c,onStar:o(M=>s(Fr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&y===Eo},"list")]}o(
Rl,"ModelBrowser");var Tp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Ml(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Tp[e.key]&&r.length?r[(s+Tp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Ml,"moveFocus");function Ii(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Tp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Ii,"radioProps");var aS="Quicker replies. Uses more of your plan";function Fg({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Or(e),l=Gr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:pt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],m)=>f("button",{...Ii(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&s(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Fg,"EffortColumn");function zg({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],aS]].map(([c,d,p,u],m)=>a("button",{...Ii(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}o(zg,"SpeedBar");var lS=560,cS=500,dS=440;function pS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(pS,"panelArea");function jg({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[x,y]=K(!1),[A,w]=Nl(e),E=F(null),k=F(null),v=i?.data,C=ue(()=>Sl(v),[v]),M=b?null:v,
P={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},N=ue(()=>Lr(C),[C]),S=El(C,P.provider),L=S?.
slug??P.provider,_=!!(v&&P.provider&&!S&&Array.isArray(v.providers)),R=S?.capabilities?.[P.model]??null,B=Bl(C,A,S?.slug),I=!B.needle&&B.activeTab===L&&xo(L,R),D=P.model?pt(P.model).name:"Default mode\
l",[z,W]=K(null),X=!!(z&&z.width<cS),Y=!!(z&&z.width<dS);fe(()=>{if(!x||!E.current?.getBoundingClientRect){W(null);return}let q=o(()=>{if(!E.current)return null;let re=E.current.getBoundingClientRect().
left,{start:Ae,end:U,clip:Z}=pS(E.current),oe=Math.min(lS,U-Ae-24),ke=Math.max(Ae+12-re,Math.min(0,U-12-re-oe));return W(he=>he&&he.left===ke&&he.width===oe?he:{left:ke,width:oe}),Z},"measure"),ae=q(),
de=typeof ResizeObserver=="function"&&ae?new ResizeObserver(()=>q()):null;return de?.observe(ae),window.addEventListener("resize",q),()=>{de?.disconnect(),window.removeEventListener("resize",q)}},[x]),
T(()=>{if(!x)return;B.openTab(null),ks(()=>k.current?.focus?.());let q=o(de=>{E.current&&!E.current.contains(de.target)&&y(!1)},"away"),ae=o(de=>{de.key==="Escape"&&(de.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",q),window.addEventListener("keydown",ae),()=>{document.removeEventListener("mousedown",q),window.removeEventListener("keydown",ae)}},[x]),T(()=>{s&&y(!0)},
[s?.message]);let Q=o(q=>{y(!1),!m&&(b||q.model!==P.model||q.provider!==L)&&l(wi(P.fast,q),q)},"choose"),H=o(()=>y(!1),"close");return f("div",{className:"cs-b-mp",ref:E,children:[f("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${_?" warn":""}`,disabled:m,onClick:o(()=>y(!x),"onClick"),title:P.model?`${P.model} · ${S?.name??P.provider??""}`:"Model and \
effort",type:"button",children:[_?a(G,{name:"warning",size:12}):a(en,{className:"cs-b-mp-mark",letters:N.get(S?.slug)??_g(L),slug:L}),a("span",{className:"cs-b-mp-name",children:_?`${P.provider} is si\
gned out`:D}),_?null:a("span",{className:"cs-b-mp-dot",children:"·"}),_?null:a("span",{className:"cs-b-mp-effortname",children:Cs(P.effort)}),!_&&P.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(G,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,
a(G,{name:"chevron-down",size:11})]}),x?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${X?" narrow":""}${Y?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:
void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(j,{onClick:p,size:"sm",children:"Use it"}),a(j,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(Rl,{browse:B,failed:i?.isError,known:!!v,marks:N,narrow:X,onChoose:Q,onConnect:Ti(H),onStar:w,picked:o(q=>q.model===P.model&&
q.provider===L,"picked"),providers:C,search:k,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Fg,{caps:R,disabled:m||h,narrow:X,onEffort:c,shown:P})]}),
a(zg,{disabled:m||!!s,fast:P.fast,held:r,narrow:X,onFast:o(q=>d(q,{model:P.model,provider:P.provider}),"onFast"),onManage:Ti(H),speed:I})]}):null]})}o(jg,"ModelPicker");function Ug({ctx:e,stored:t,chat:n,
disabled:r}){let s=Ar(n?.runtime??null);return a(jg,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Qh(
t),"onCancelConfirm"),onConfirm:o(()=>{er(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{ul(t,{effort:i})},"onEffort"),onFast:o(i=>{ul(t,{fast:i})},"onFast"),onPick:o((i,l)=>{ul(t,{...i,fastOk:xo(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Ug,"ChatModelPicker");function Ip({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(jg,{ctx:e,draft:!0,disabled:i,effortLocked:!Cl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Ip,"DraftModelPicker");var Dp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Wg=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Op=o((e,t,n="a file")=>r=>{let s=wt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
uS={music:"music",sound:"sound","music sound":"music and sound"},fS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?uS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),mS={...Dp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:fS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Wg(e)} guide`,`Read the ${Wg(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Op("Writing","Wro\
te"),patch:Op("Editing","Edited"),read_file:Op("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=wt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Di=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Dp))t===null&&Di.add(e);var Gp=new Set(["rom_build","web_build","web_preview","present_game"]),Lp=/\.(png|gif|jpe?g|webp)$/i,
mt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Tt(e){let t=mt(e.name),n=mS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Tt,"stepWords");function qg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(mt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(qg,"stepDetail");function $g(e,t){return typeof e!="string"||!Lp.test(e)?null:ws(e)?e.replace(/^file:\/\//,""):vs(t,e)}o($g,"image\
Path");function Hg(e,t){return e.state!=="done"||!mt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>$g(n,t)).filter(n=>n&&or(n)==="Playtest frame")}o(Hg,"capturedFrames");function Yg(e,t){
let n=[],r=o(s=>{let i=$g(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Yg,"stepImages");function or(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(or,"assetKind");var hS=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Qg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(hS)){let i=s[2].trim().replace(/^file:\/\//,""),l=ws(i)?
i:vs(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Qg,"replySegments");function Oi(e,t){return e.flatMap(n=>Qg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:or(r.path),step:"In th\
e reply",at:n.at??null})))}o(Oi,"replyAssets");function gS({asset:e,line:t,onOpen:n,featured:r}){let s=Ka(),{state:i,code:l,asset:c}=Kr(e.path,e.version);if(i==="none")return ni?a(ni,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Ir,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(gS,"ReplyImage");var tn=vr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Qg(e.text,t),i=Oi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(h=>h.path===c.path),u=a(gS,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(ni?a(ni,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var zr=Ft({aside:null,quiet:!1,tail:null}),Gi=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Mn=Object.fromEntries(Gi),Co=["style","title","cover"],Pl="Approved: ",bS=new RegExp(`^${Pl}(${Gi.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),Vg=o(e=>bS.test(e),"isApproval");function Jg(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o(Jg,"planStep");var Xg=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function sr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(sr,"deriveTurns");function Li(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let M of C.tools){let P=mt(M.name),N=P==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;N&&(l=N,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!Di.has(P)&&!(P==="clarify"&&d)&&n.push({type:"step",tool:M})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(i=C);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
C=>C.type!=="text"),m=u===-1||u>=p?p:u,h=Math.max(m,n.slice(0,p).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,p),x=[...n.slice(m,h),...n.slice(p)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),y=x.filter(C=>C.type==="step").map(C=>C.tool),A=[],w=[];for(let C of y){let M=Hg(C,t),P=new Map;for(let N of Yg(C,t)){let S=A.findIndex(R=>R.path===N),L=yS.test(mt(C.name))&&(S===-1||A[S].
looked);S!==-1&&A.splice(S,1);let _={path:N,version:C.id,kind:or(N),step:Tt(C)[1],at:C.startedAt??null,looked:L};A.push(_),P.set(N,_),!M.length&&!L&&_.kind==="Playtest frame"&&w.push(_)}for(let N of M)
w.push(P.get(N))}let E=y.filter(C=>Gp.has(mt(C.name))),k=E[E.length-1]??null,v=[...y].reverse().find(C=>mt(C.name)==="present_game"&&C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:w,built:E.some(C=>C.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:zp(Fp(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:pp(l?.unfinished,v?.info?.unfinished),running:y.find(C=>C.state==="running")??null}}o(Li,"turnPart\
s");var xS=new Set(["rom_build","web_build"]);function Fp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)xS.has(mt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(Fp,"lastCompile");function zp(e){return e?e.state==="done"?"built":e.state:null}o(zp,"compileState");function Zg(e){return mt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Zg,"isGameBuild");function _l(e){let t=[];return e.forEach((n,r)=>{let s=Fp(n),i=zp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind===
"tools")for(let g of h.tools){mt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:mt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])or(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),m=Vg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!pp(l?.unfinished,c),buildRef:Zg(s)?s.info?.buildRef??
null:null,resultCall:Zg(s)?s.resultCall??null:null,thumb:p})}),t}o(_l,"buildHistory");function eb(e){let t=zp(Fp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Gp.has(mt(r.name))))}o(eb,"turnBuilt");var yS=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Tl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Oi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Tl,"madeAssets");var wS={failed:"error",stopped:"debug-stop",unknown:"question"},vS=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Ko=vr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Tt(t),d=t.state==="running",p=qg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(G,{name:wS[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:mt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Kg,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:hs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),vS);var kS=[];function tb(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Ko,{assets:kS,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(tn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Di.has(mt(l.name))));return s(),n}o(tb,"workBlo\
cks");var AS=o(e=>e.name===Br&&(!e.args?.action||e.args.action==="spawn"),"spawns"),rb=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(AS):[]),"spawnSteps"),Il=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),nb=o((e,t)=>!!Il(e)&&Il(e).slice(0,400)===Il(t).slice(0,400),"sameGoal");function ob(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Il(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(ob,"helperOf");function SS(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(C=>C.index===g)??null,x=i?.results.find(C=>C.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",w=o(C=>y?C.id===y:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?nb(C.goal,A):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&nb(C.goal,A)),"matc\
hes"),E=b?null:t.find(C=>!n.has(C.id)&&w(C))??null;E&&n.add(E.id);let k=i?ol(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:A};m.push(ob(`${e.id}:${g}`,g,A,{found:E,task:k,result:x,id:y,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}o(SS,"spawnHelpers");function ES(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(ES,"noticedHelper");function CS(e){let t=e.flatMap(rb).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(CS,"namedIds");function Dl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:CS(e),notices:rl(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=rb(d).reverse().map(u=>SS(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>ob(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:ES(i,d.user.notice)}:null;(u.length||m)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(h=>h.stepId),notice:m})}return c}o(
Dl,"helperGroups");var KS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Ol(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&KS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Ol,"findHelper");function sb(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(sb,
"withoutHelperSteps");var NS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function BS(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return NS.find(([l])=>l.test(i))?.[1]??null}o(BS,"helperProvider");var RS=o(()=>null,"NO\
NE"),Fi=Ft(RS);function Gl(e){let n=Ar(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ue(()=>{let i={model:r,provider:s};return l=>BS(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(Gl,"useHelperProviders");var ib=o(e=>He(Fi)(e),"useHelperProvider");function No({status:e,model:t=null}){let n=ib(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(en,{className:"cs-b-hp-logo",slug:n,fallback:a(G,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(No,"HelperAvatar");var ab="buildHelperWidth",Ll=320,pb=420,lb=16,cb=o(e=>Number.isInteger(e)&&e>=Ll?e:null,"saved"),db=o((e,t)=>Math.round(Math.max(Ll,Math.min(e,t-pb))),"fitWidth");function ub(e){let[t,n]=K(()=>cb(We(e,
ab))),r=De((s,i=!0)=>{let l=cb(s);n(l),i&&ve(e,ab,l)},[]);return[t,r]}o(ub,"useHelperWidth");var fb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function MS(e){let[t,n]=K({now:null,max:null});return fe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Ll,i.clientWidth-pb);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Kt(l,s,i)},[]),t}o(MS,"useBounds");function mb({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=K(!1),l=MS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Ll,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?lb:p.key==="ArrowRight"?-lb:0;if(u&&!r.current){p.preventDefault();let{
room:m,width:h}=d(p.currentTarget),g=db(h+u,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=db(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(mb,"PanelEdge");var Fl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function hb({name:e,text:t},n){let r=Tt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(wt(t))?`${r} · ${t}`:r}o(hb,"toolLine");function gb(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?hb(t,!t.done):t?.text??""}o(gb,"helperLine");function bb(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>hb(n,t&&r===e.tail.length-1))}o(bb,"helperTail");function ir(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(ir,"helperElapsed");function xb(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>ir(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&ir(l,t)!=null?l.startedAt+ir(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(xb,"groupElapsed");var jr=o(e=>e==null?"":hs(e),"elapsedWords");var PS=2500,_S=10;function TS(e,t,n,r){let[s,i]=K([]);return T(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let m=!0;try{for(let h=0;h<_S;h++){let g=await Jh(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(h){m=!ye(h).notLoaded}!l&&r&&m&&(c=setTimeout(u,
PS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(TS,"useHelperTranscript");function yb({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=He($t),l=e?.items,c=e?.helpers,d=ue(()=>sr(
l??[]),[l]),p=ue(()=>Ol(Dl(d,c),n),[d,c,n]),u=p?.status==="working",m=pn(u),h=Gl(e),g=TS(t,e?.runtime??null,p?.id??null,u),b=ue(()=>tr(g,u).filter(E=>E.kind!=="user"),[g,u]),x=F(null),y=F(!0);if(fe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),T(()=>{p||dl()},[p]),!p)return null;let A=Fl[p.status],w=jr(ir(p,m));return a(Fi.Provider,{value:h,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(mb,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(No,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${pt(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:dl,type:"button",children:a(G,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
E=>{let k=E.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...tb(b,i),!u&&p.summary&&!b.some(E=>E.kind==="assistant")?a(tn,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(No,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(j,{onClick:o(()=>{fl(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:dl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(yb,"HelperPanel");async function Pn(e){let t=await Te(sm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Pn,"buildRpc");var jp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],IS=["Right","Left","Up","Down"],DS=/^(.*?)\s*\b(right|left|up|down)$/i,zi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function wb(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>jp.some(([p])=>p===d.kind)).map(d=>i(zi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...jp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(wb,"pieceSections");function zl(e){let t=[];for(let n of e){let r=n.name.match(DS),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(zl,"spriteStates");var jl=o(e=>IS.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Ns=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function vb(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(vb,"livelyState");var kb=o(e=>jp.find(([t])=>t===e)?.[1]??null,"sectionName");function Bs({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return fe(()=>{let u=c.current,m=u?.getContext?.("2d");if(!m||!e)return;
u.width=d*s,u.height=p*s,m.imageSmoothingEnabled=!1,m.clearRect(0,0,u.width,u.height);let h=Tr(e,i);l&&(m.globalAlpha=.28,rr(m,h,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),m.globalAlpha=1),rr(m,
h,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Bs,"SpriteFrameCanvas");function ar(e=t=>t.parentElement){let t=F(null),[n,r]=K(typeof IntersectionObserver!="function");return T(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(ar,"useInList");function OS({piece:e}){let{asset:t}=Pt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??wt(e.path)})}o(OS,"PieceName");function Up({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Ss,{asset:e}):null})}o(Up,"PieceThumb");function GS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=ar();return T(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(G,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Up,{near:l||
t,piece:e}),l||t?a(OS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??wt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(GS,"P\
ieceRow");function LS({sprite:e,state:t,position:n}){let r=Ns(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Bs,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(LS,"StateRow");function Ab({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
GS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,m)=>a(LS,{position:m,sprite:r,state:u},`${c.key}:${m}`)):[]]})])})}o(Ab,"PieceList");var FS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Sb({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:FS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(Sb,"ArtRail");var Ur=Ft(()=>{});function Wp({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Wp,"artMarks");function Ul({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=ar(),
l=He(Ur),c=zi(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[f("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Ss,{asset:c}):null,...Wp({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Ul,"ArtTile");function Wl(e,t){let n=He($t),[r,s]=K(null);return T(()=>{if(!e){s(null);return}let i=!0;return Te(Lf,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Wl,"useAssetInfo");function Eb(e,t){let n=He($t),r=op(),[s,i]=K({}),l=e.join(`
`);return T(()=>{let c=!0;i({});let d=e.map(p=>rp(p,t,n,({asset:u})=>{if(!u)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[p]:m})),m.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Eb,"useImages");function Cb({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Ns(e,jl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return f("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Bs,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(Cb,"StateTile");function Kb({asset:e,awake:t}){let n=He(Ur),r=zi(e),[s,i]=K(t);t&&!s&&i(!0);let l=Wl(s?e.path:null,e.modifiedAt),{asset:c}=Pt(t?r.path:null,r.version),d=So(c?.dataUrl,c),p=l?.sprite??null,u=ue(()=>zl(
wl(p)),[p]),m=t&&u.some(b=>Object.values(b.byDirection).some(x=>x.frames.length>1)),[h,g]=K(0);return T(()=>{if(!m)return;let b=setInterval(()=>g(x=>x+1),As(p?.animSpeed));return()=>clearInterval(b)},
[m,p?.animSpeed]),a("div",{className:"cs-b-pm-states",children:u.length?u.map((b,x)=>a(Cb,{colors:l?.palette?.colors??null,image:d,onOpen:o(y=>n({assets:[r],index:0,opener:y,state:b.name}),"onOpen"),sprite:p,
state:b,tick:h},x)):a(Ul,{asset:e,awake:t})})}o(Kb,"SpriteSet");function Nb({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=ar();return a("div",{className:"cs-b-pm-set",ref:s,children:[f("b",{children:[a("span",{children:e.name},"name"),...Wp({fresh:n,noted:r})]},"nam\
e"),i?a(Kb,{asset:e,awake:t},"states"):null]})}o(Nb,"SpriteRow");var qp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],zS=["all","new","noted"],Bb=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Rb=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function jS(e,t,n){let r=(e||[]).filter(s=>qp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(qp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(jS,"artFilters");function Mb({game:e,notes:t,since:n}){let r=Es(e?.
id,e?.sourceDigest),[s,i]=K("all"),[l,c]=ar(()=>null),d=F(null),p=jS(r,t,n),u=new Set(p.new.map(h=>h.path)),m=o(h=>({asset:h,awake:c,fresh:u.has(h.path),noted:!!t[h.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),T(()=>{d.current&&(d.current.scrollTop=0)},[s]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?f("div",{className:"cs-b-pm-art",children:[a(Sb,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:qp.flatMap(([h,g])=>{
let b=p[s].filter(x=>x.kind===h);return b.length?[zS.includes(s)?a("small",{children:g},`h:${h}`):null,...b.map(x=>a(h==="sprite"?Nb:Ul,m(x),x.path))]:[]})})]}):null]})}o(Mb,"ArtCard");var Rs={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function fn({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(G,{name:"link-external",size:12})]})}o(fn,"ExternalLink");function Pb({command:e}){return f("div",{style:{...Fd.row,gap:4},children:[a("code",{className:"font-mono",style:Fd.code,children:e}),
a(Qo,{appearance:"icon",label:"Copy command",text:e})]})}o(Pb,"CommandLine");async function _n(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
O.notify({kind:"info",message:s?n:t})}}o(_n,"revealOrCopy");function _b({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(fn,{ctx:e,href:Rs.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(_b,"Footer");function ql({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(ql,"PageHead");function Ms({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=K(!1);return a(Et,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(G,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ms,"AsyncButton");function At({children:e}){return a("p",{className:"cs-lede",children:e})}o(At,"Lede");function Tb({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Tb,"Chip");
function Wr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Wr,"Small");function Ib({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Ib,"Facts");function $p(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o($p,"playableSha");function US(e){return e?.web?.buildId??$p(e)}o(US,"playableIdentity");function Ps(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=US(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Ps,"playableUpdate");function Ob(e,t){return t?.isError?ye(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(Ob,"playerFailure");function Tn({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Ob(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Tn,"PlayerNotice");function Db({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Xe,{children:`Starting the player for ${e.title}…`})})}o(Db,"Starting");
var WS=8e3;function qS(e,t){let[n,r]=K(null);return T(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),WS);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(qS,"useFrameShown");function In({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:m=null}){let h=qS(c??null,s),g=null;if(e){let b=n?.data;Ob(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(At,{children:b.error}),Bt(e)?null:a(Ms,{icon:"comme\
nt-discussion",run:o(()=>qt(p,e,Ri(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(Db,{game:e},"starting"),a(Mf,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Db,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Xe,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}o(In,"PlayerStage");function qr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(At,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(qr,"PlayerAway");function Gb({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(Gb,"Screen");function Dn(e,t=!1){return!!(e?.webExport&&$p(e)||t&&e?.rom)}o(Dn,"canPlayInBuild");function $S({game:e}){let[t,n]=_r(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Gb,{className:"cs-b-p\
c-img",game:e,image:n})})}o($S,"PlayScreen");function Bo({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a($S,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Bo,"PlayCard");var HS={done:"Done",now:"Building",next:"Next"};function YS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Tt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(YS,"doing");function QS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ys,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Dn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Er,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(QS,"Ready");function Lb({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(QS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:YS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(G,{name:"check",
size:12}):null,a("em",{children:HS[p.state]})]},u))})]})}o(Lb,"BuildProgress");function VS(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(VS,"sections");function Fb({plan:e}){let t=Co.map(n=>[n,e.approved.includes(n)?Xg(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...VS(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Mn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Se}`})]})]})}o(Fb,"PlanSheet");function zb({plan:e,work:t,onWork:n}){let r=Gi.findIndex(([s])=>s===Jg(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Gi.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(G,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(zb,"PlanTrack");var JS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function jb({questions:e,onSend:t}){let[n,r]=K(0),[s,i]=K(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;T(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((m,h)=>h===n?p:m);i(
u),c?t(JS(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,m)=>m===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(jb,"QuestionForm");function XS({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Mn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Mn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(XS,"SkipDialog");function Ub({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=K(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Mn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(XS,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Ub,"Revie\
wBar");var ZS={...xi,"D-pad":["←","↑","↓","→"]},Wb=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function eE({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Wb(ZS[t.
button]??[])}),a("td",{children:Wb([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(eE,"Controls");var qb=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function $b({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),qb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?qb("Controls",a(eE,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o($b,"BriefCard");var tE="ABCDEFGHIJKL";function nE({stage:e,option:t}){return e==="cover"?a(Qt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(nE,"Pictu\
re");function Hb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Mn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(nE,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:tE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Hb,"OptionsCard");function Hp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Hp,"LevelCard");function Yb({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a($b,{brief:c}):null:l==="art"?a(Mb,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Hp,{tuning:c.tuning}):null:c.options?.length?a(Hb,{onPick:Co.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Yb,"StageCard");function Qb({children:e}){let t=F(null);return T(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Qb,"PlanTa\
il");function rE(e,t,n){let r=Co.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Mn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Pl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Pl}${s}.`}o(rE,"approvalMessage");function oE(e,t,n){let[r,s]=K(null),i=e?JSON.stringify(e):null,l=o(()=>i?Pn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return T(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(oE,"usePlan");function Vb({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[m,h]=oE(p,u,p&&u?r?.items?.length??0:0),[g,b]=K(!1),[x,y]=K(null),[A,w]=K({}),E=m?.shown??null;if(T(()=>{y(null),w({})},
[E]),T(()=>{p&&!u&&c()},[u]),!m)return null;let k=m,v=Co.includes(E)?k.cards[E]?.options??[]:[],C=!!E&&!u,M=Object.keys(A).length,P=C&&E==="art",N=C&&E==="level"?k.cards.level?.tuning??[]:[],S=o(async _=>{
let R=await Pn({action:"approve",...p,pick:x,rest:_,review:k.review,stage:E}).catch(()=>null);R?.ok?s(rE(k,x,_)):O.notify({kind:"error",message:R?.error??"Could not approve it."}),h()},"approve"),L=null;
return k.building?L=a(Lb,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):C&&!(l&&N.length)&&(L=a(Yb,{game:t,notes:A,onPick:y,pick:x,plan:k,since:Rb(r?.items)})),{ask:k.questions.length&&!u?
a(jb,{onSend:o(_=>{s(_)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:P?A:null,onNotes:P?w:null,placeholder:C?"Or say what to change…":null,review:C?a(Ub,{notes:M,onApprove:o(_=>{S(_)},"onApprove"),onNotes:o(()=>{s(Bb(A)),w({})},"onNotes"),plan:k,ready:!v.
length||x!=null}):null,sheet:a(Fb,{plan:k}),track:a(zb,{onWork:o(()=>b(!g),"onWork"),plan:k,work:g}),view:{aside:N.length?a(Hp,{tuning:N}):null,quiet:!g,tail:L?a(Qb,{children:L},k.building?"build":E):
null}}}o(Vb,"usePlanSession");var Jb=0,ji=Ft(!0),$r=Ft({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Xb=be(null),ex=be(null),tx=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function sE(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||O.state.gateway.get()!=="open"||!t.isActive()||tx(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?O.requestProfile(i.route,on,c,d):O.request(on,c,d),"queryFn")}).catch(
()=>{})}o(sE,"recoverOpen");function nx(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[$,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:tx(l)+ +(l.state.fetchStatus!=="idle")}]));ex.set({target:t,isCurrent:n,attempts:i})}
o(nx,"recoverPlayerOpens");function Zb(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Zb,"unavailable");function _s({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=He(ji)&&d,m=Ue(),h=ce(ex);ce(O.state.connectionId??Xb),ce(O.state.profile??Xb);let g=_e(),[b,x]=K(null),[y,A]=K(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Zb(s,null),
key:++Jb})),[w,E]=K(null),k=b?.key===y.key?b:null,v=Zb(s,k),C=l&&u?Ps(s,k):null,P=y.visit!==g&&(!k||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==v||C&&C!==y.build,N=P&&r&&!!k&&w!==y.key,S=P&&!N?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:C,key:++Jb}:y;S!==y&&A(S),T(()=>{N&&$a(()=>E(y.key))},[N,y.key,c,t,n,C]);let L=ue(
()=>[$,"player",...e?[e]:[],S.id,S.reload,S.key],[e,S]),_=Ne({queryKey:L,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:R,buildId:B,romSha256:I,builtAt:D}=_.
data??{};return T(()=>{if(!r||!u||!h)return;let z=m.getQueryCache().find({queryKey:L,exact:!0}),W=h.attempts.get(z);W&&(h.attempts.delete(z),sE(m,z,S.id,W,h))},[r,u,h,m,L,S.id]),T(()=>{r&&R&&x({key:S.
key,url:R,buildId:B,romSha256:I,builtAt:D})},[S.key,r,R,B,I,D]),{player:_,opened:`${S.target}:${S.id}:${S.reload}`}}o(_s,"usePlayerQuery");var iE={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Yp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Yp,"targetKind");function $l(e,t){let n=Yp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":iE[n]??"Part of the screen"}o($l,"targetLabel");function rx(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(rx,"targetRect");async function Hr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await yt(lm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o(Hr,"saveCapture");function aE(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(aE,"annotationText");async function Hl(e,t,n,r=()=>!0){if(!t||Bt(t)||!r())return;let{path:s,failure:i}=await Hr(t,typeof n.image=="string"?n.image:"");r()&&(await qt(e,t,aE(t,n,s),r),i&&O.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Hl,"annotateGame");async function Yl(e,t,n,r=()=>!0){if(!t||Bt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Hr(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await qt(e,t,c,r),l&&O.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Yl,"askAboutGame");function ox(e){let[t,n]=K({}),r=e.frame.annotating;return T(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:De((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(dt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(dt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(dt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(dt.MARK_REMOVE,{id:s}),"remove")}}o(ox,"useA\
nnotate");function sx(e){let t=rx(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(sx,"markPosition");function lE(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Yp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(lE,"markDetail");async function ix({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){O.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Hr(t,d.image)),!!l())){if(!i()){c(u);return}cE({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(ix,"sendMarks");function cE({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${$l(u.
name,u.role)}`,image:u.image,detail:lE(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);kl(e,d,p),l&&O.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(cE,"attachMarks");var ax="[role^=menuitem]";function Qp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=K(!1),d=F(null),p=F(null),u=o((m=!0)=>{c(!1),m&&p.current?.focus()},"close");return T(()=>{if(!l)
return;let m=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),h=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(ax)?.focus(),window.addEventListener("po\
interdown",m,!0),window.addEventListener("keydown",h,!0),()=>{window.removeEventListener("pointerdown",m,!0),window.removeEventListener("keydown",h,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(m=>m.key==="Tab"?u(!1):Ml(m,m.currentTarget,ax),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria\
-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:o(()=>{u(),s(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(G,{name:m.icon,size:13}):null,a("span",{children:m.label}),m.checked?a(G,{name:"check",size:12}):null]},m.id))}):null]})}o(Qp,"BarMe\
nu");var Yr=Object.freeze(["fit",2,3,4]),Ql=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),dE=o(e=>({width:bo*e,height:sn*e}),"screenAt"),pE=o(e=>{let t=bo*e/Ah;return{width:t,height:t/kh}},"deviceAt");function uE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(uE,"largestStep");function lx(e,t,n){let r=e==="device"?pE:dE,s=uE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Yr.filter(l=>l==="fit"||l<=s)}}o(lx,"playerSize");function On({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(On,"BarButton");function cx({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:m,onMore:h,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
Qp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(On,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(On,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:u}),a(On,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(On,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(On,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Qp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Yr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Ql(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{Yr.includes(y)?r({scale:y}):y==="ask"?p():h(y)},"onPick")}),a(On,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(On,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(cx,"ControlBar");function dx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(On,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(On,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(dx,"AnnotateBar");function fE({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(fE,"Colors");function mE({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:$l(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:sx(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(fE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(mE,"MarkCard");function px({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(mE,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}o(
px,"AnnotatePanel");var hE=12,ux=o(e=>String(e).trim().toLowerCase(),"keyOf"),gE={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},fx={failed:0,untested:1,review:1,todo:2};function bE(e){
let t=o((s,i)=>(s??[]).map(l=>({key:ux(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${ux(s.id)}`,text:Ai(s),state:gE[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>fx[s.state]-fx[i.state])}o(bE,"reportChecks");var Vp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function mx(e,t,n={}){
let r=n[t]??Vp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of bE(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(mx,"checklist");function hx(e,t,n,r){let s=e[t]??Vp(),i={...s.ticks};return r?i[n]=!0:delete i[n],bx(
{...e,[t]:{...s,ticks:i}})}o(hx,"withTick");function gx(e,t,n,r){let s=e[t]??Vp(),i={...s.ticks};return delete i[n],bx({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(gx,"withReport");function bx(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,hE).map(n=>[n,e[n]]))}o(bx,"trim");function xx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(xx,"promptFor");function yx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(yx,"messageFor");var wx="playtest",xE=40,vx=o(e=>{let t=e.storage.get(wx,null);return t&&typeof t=="object"?t:{}},"readAll"),lr=new Map,Jp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function kx(e,t,n){for(let[
r,s]of[...lr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(lr.delete(r),lr.set(Jp(e,t,n,d,p),s))}}o(kx,"bindPlaytest");function yE(e){let t=lr.get(e)??be({entries:[],sending:!1});return lr.delete(
e),lr.set(e,t),lr.size>6&&lr.delete(lr.keys().next().value),t}o(yE,"sessionFor");function wE(e,t,n,r){let s=vx(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?hx(i,n,c.key,!0):gx(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(wx,Object.fromEntries([...l.slice(-(xE-1)),[t,i]]))}o(wE,"remember");function Ax({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=K(()=>yE(s)),{entries:p,sending:u}=ce(d),m=F(!1);T(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=p.map(([,w])=>w).filter(w=>w.text.trim()),g=vx(e)[t.id],
b=ue(()=>mx(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,E)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);E?v.set(w,E):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,E=o(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:p,sending:!0});
try{for(let[M,P]of h.entries()){if(!P.image)continue;if(!E())return!1;let{path:N,failure:S}=await Hr(t,P.image);if(!N)return O.notify({kind:"warning",message:"Could not attach frame: "+S}),!1;let L="F\
rame "+(M+1);k.push({path:N,name:L,image:P.image,detail:L+" for item "+(M+1)+": "+N})}if(!E())return!1;let v=yx(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0,onBound:Mg})?(d.set({entries:[],
sending:!1}),n&&wE(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:h,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(Ax,"usePlaytest");var Ui=o((e,t)=>({x:Math.max(0,Math.min(bo-1,Math.floor(e))),y:Math.max(0,Math.min(sn-1,Math.floor(t)))}),"position");function Xp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
bo*100+"%",top:(e.y+.5)/sn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(Xp,"Pin");function Sx({capture:e,cancel:t}){let[n,r]=K(e.pin),s=F(null);return T(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Ui(80,72);r(Ui(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ui(80,72):Ui(bo*(c.clientX-d.left)/d.width,sn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Xp,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ui(80,72)),children:[a(G,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Sx,"PinEditor");var Gn={key:null,text:"Report issue"},Ex={text:"",image:"",pin:null},vE=o(e=>e.state!=="done"&&e.state!=="reported","available");function Cx({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Xp,{point:e.pin})]}):null}o(Cx,"Thumbnail");function kE({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Cx,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Gn),children:a(G,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(G,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(G,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(G,{name:"send",size:14}),
"Send feedback"]})]})]})}o(kE,"Review");function AE({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(vE(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(G,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(AE,"CheckList");function Kx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:m,
drafts:h,items:g,pending:b,update:x,send:y,sending:A}=Ax(e),[w,E]=K("question"),[k,v]=K(null),[C,M]=K(!1),P=F(null),[N,S]=K(!1),L=F(null),_=F(null),R=b.filter(ne=>!h.get(ne.key)?.text.trim()),B=k??R[0]??
b[0]??Gn,I=B===Gn,D=h.get(B.key)??Ex,z=I?{text:Gn.text,replies:[]}:xx(B,s),W=w==="review"&&m.length>0,X=w==="list"||!W&&!k&&!b.length&&g.length>0,Y=b.findIndex(ne=>ne.key===B.key),Q=!C&&!I&&b.slice(Y+
1).find(ne=>!h.get(ne.key)?.text.trim()),H=m.length,q=A||N,ae=c&&I&&!X&&!W;fe(()=>{ae&&(P.current=h.get(null))},[ae]);let de=o((ne,le=!1)=>{v(ne),M(le),E("question"),d(!0)},"select"),re=o(()=>{E("revi\
ew"),d(!0)},"showReview"),Ae=o(ne=>{v(B);let le={item:I?null:B,question:z.text,...D,...ne},me=le.choice==="Other"?"":le.choice;le.text=[me,le.note?.trim()].filter(Boolean).join(" · "),x(B.key,le)},"c\
hange"),U=o(()=>{Q?de(Q):H?re():(v(null),d(!1))},"next"),Z=o(async(ne,le=B)=>{let me=p.current,qe=h.get(le.key);S(!0);try{let Re=ne&&qe?.image||await t.snap();if(!me||p.current!==me)return;if(!Re){O.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let ze=o(ie=>x(le.key,{...Ex,item:le===Gn?null:le,question:le===Gn?Gn.text:z.text,...qe,image:Re,pin:ie}),"apply");v(le),ne?l({
image:Re,pin:qe?.pin,apply:ze}):ze(null)}finally{S(!1)}},"capture"),oe=o(()=>{de(Gn),n&&!h.get(null)?.image&&Z(!1,Gn)},"reportIssue"),ke=o(()=>{x(null,P.current),v(null),C?re():d(!1)},"cancelIssue"),he=o(
async()=>{await y()&&(v(null),E("question"),d(!1))},"submit");T(()=>{if(!c||!_.current)return;let ne=_.current,le=ne.closest(".cs-ip"),me=ne.closest(".cs-b-tx"),qe=le.offsetHeight;return Kt(Re=>{let ze=le.
offsetHeight-qe;if(qe=le.offsetHeight,!Re.some(ie=>ie.target===ne)){if(ze<=0)return;let ie=ne.getBoundingClientRect(),ge=me.getBoundingClientRect();if(ie.top-ze>=ge.bottom||ie.bottom-ze<=ge.top)return}
ne.scrollIntoView?.({block:"nearest"})},ne,le)},[c]);let Oe=I||D.choice==="Other"||D.addNote||D.image||C;T(()=>{c&&Oe&&!q&&!W&&!X&&L.current?.focus()},[c,Oe,q,W,X,B.key]);let J=H?f("button",{type:"but\
ton",className:"cs-b-link",onClick:re,children:[a(G,{name:"note",size:14})," Review (",H,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-\
pm-btn","aria-label":"Playtest",onClick:()=>de(null),children:[a(G,{name:"checklist",size:14}),"Playtest",R.length?a("span",{className:"cs-pt-badge",children:R.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),J,f("button",{type:"button",className:"cs-ip-btn",disabled:q,onClick:oe,children:[a(G,{name:"flag",size:14}),"Report issue"]})]});
let se=o(()=>{R.length?de(R[0]):g.length?E("list"):d(!1)},"back"),V=o(ne=>{x(ne.item?.key??null,null),H===1&&de(ne.item??Gn)},"remove");return f("fieldset",{ref:_,className:"cs-pt-panel",disabled:q,"a\
ria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:W?"Review feedback":X?"All checks":I?"Report issue":"Playtest"}),W&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!X&&!W&&Y>=0?f("span",{className:"cs-pt-progress",children:[Y+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!W&&!X&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>E("list"),children:["All checks (",g.length,")"]}):null,W?null:J,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(G,{name:"\
chevron-down",size:14})})]}),W?a(kE,{answers:m,edit:ne=>de(ne,!0),remove:V,send:he,enabled:u,back:se}):X?a(AE,{items:g,choose:ne=>de(ne)}):f(Ve,{children:[I?null:f(Ve,{children:[a("div",{className:"cs\
-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((ne,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":D.choice===ne,onClick:()=>Ae(
{choice:ne,outcome:ne==="Other"?null:le===0?"works":"issue"}),children:ne},ne))})]}),Oe?f("div",{className:"cs-pt-entry",children:[a(Cx,{answer:D}),a("textarea",{ref:L,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:D.note??"",onChange:ne=>Ae({note:ne.target.value,addNote:!0})}),D.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>Ae({image:"",pin:null}),children:a(G,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
Z(!0)},children:[a(G,{name:"location",size:14}),D.pin?"Edit pin":"Pinpoint"]}),D.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{Z(!1)},
children:a(G,{name:"device-camera",size:14})}),!Oe&&D.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>Ae({addNote:!0}),children:[a(G,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),I?a("button",{type:"button",className:"cs-ip-btn",onClick:ke,children:"Cancel"}):D.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(B.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:U,children:"Skip"}),D.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:U,children:[Q?"Save & next":"Review",a(G,{
name:"arrow-right",size:14})]}):null]})]})]})}o(Kx,"PlaytestPanel");var SE=["Left","Up","Down","Right"],EE=["A","B","Start","Select"];function CE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of SE){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===xi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...EE.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(CE,"rows");function Nx({controls:e,bindings:t=xi,frameRef:n,active:r,stacked:s}){
let[i,l]=K([]);return T(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Mt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Mt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(G,{name:"record-keys",size:16}),"PC controls"]}),CE(e,t).map(({label:c,button:d,keys:p,pad:u})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(m=>a("div",{className:u?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Nx,"PcControls");var Mx="inlinePlayer",Bx={view:"screen",scale:"fit",finish:"",panel:!1},Zp=be(null);function Px(e){let t={...Bx,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Yr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Bx.finish,panel:t.panel===!0}}o(Px,"clean");var Rx=o(e=>Zp.get()??Px(e.storage.get(Mx,null)),"current");function Vl(e){
let t=ce(Zp)??Rx(e),n=De(r=>{let s=Px({...Rx(e),...r});e.storage.set(Mx,s),Zp.set(s)},[]);return[t,n]}o(Vl,"usePlayerPrefs");async function KE({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Hr(e,n);s()&&(i?kl(t,[{key:i,path:i,name:"this frame"}],r):(ds(t,r),O.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(KE,"attachFrame");async function _x({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await KE({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(_x,"askAboutMoment");var NE=300,BE=220,Tx=176,eu=16,RE=40,ME=760,PE=.74;function _E(e,t,n){let[r,s]=K({width:0,height:sn});return fe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let m=Math.round(window.innerHeight*(t?.38:PE));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*eu-RE,x=Math.min(m,3*sn);m=Math.max(x,Math.min(b,4*sn))}s({width:i.clientWidth,height:m})},"measure"),u=Kt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(_E,"useRoom");function TE(e){let[t,n]=K(!1);return T(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(TE,"useFullScreen");function Ts({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=ce(Rt),m=u===p,h=He(Fa);T(()=>{(u===null||u==="page")&&Ct(p)},[u,p]),T(()=>()=>Zt(p),[p]);let[g,b]=K(0),[x,y]=Vl(e),A=h(),w=He(ji)&&A,{key:E,canUseBackend:k}=He($r),
{player:v,opened:C}=_s({scope:"build",id:t.id,reload:g,game:t,queryFn:za(t.id,h),enabled:m,canRequest:A,followBuild:!0,target:E}),M=F(null),P=F(null),N=De(Be=>{P.current=Be,d(Be)},[d]),S=F(null),L=`${C}\
:${v.data?.buildId??v.data?.romSha256}`,_=m&&v.data?.url?`${L}:${v.data.url}`:null,R=F([]);T(()=>{let Be=R.current.filter(Fe=>Fe.frame===P.current);if(R.current=w?[]:Be,w)for(let Fe of Be)Fe.submit()},
[_,w]);let[B,I]=K(null),D=B&&B.frame===_&&m?B:null,z=Kn({ctx:e,frameKey:_,frameRef:P,scopeRef:M,visible:m&&!D}),W=ox(z),{aside:X}=He(zr),[Y,Q]=K(()=>!X&&x.panel),[H,q]=K(!1),ae=Y&&!D&&!W.active,de=_E(
M,ae,x.view),re=TE(S),Ae=!!X&&!W.active&&!Y,U=de.width<(W.active?ME:Tx+320+2*eu),Z=Jp(E,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),oe=F(x.panel);T(()=>{oe.current!==x.panel&&(oe.current=x.panel,Q(
x.panel))},[x.panel]),T(()=>I(null),[_,Z]),T(()=>{if(!W.active)return;let Be=o(Fe=>{Fe.key==="Escape"&&!Fe.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.addEventListener("k\
eydown",Be),()=>window.removeEventListener("keydown",Be)},[W.active]);let ke=v.data?.skins??[],he=F(null),Oe=o(Be=>ke.some(Fe=>Fe.id===Be),"has"),J=he.current?.frame===_?he.current.id:null,se=Oe(x.finish)?
x.finish:J??v.data?.skin??"";Oe(se)&&(he.current={frame:_,id:se});let V=ue(()=>`view=${x.view}&color=${se}`,[_]),ne=!!v.data?.url&&z.frame.ready,le=o(()=>{z.send(dt.VIEW,{view:x.view}),z.send(dt.FINISH,
{id:se})},"sync");T(()=>{ne&&le()},[ne,x.view,se]);let me=U?0:Ae?BE:W.active?NE:Tx,qe=re?{width:screen.width,height:screen.height}:{width:Math.max(160,de.width-me-2*eu),height:Math.max(sn,de.height)},
Re=lx(x.view,x.scale,qe);T(()=>{Ae&&M.current?.scrollIntoView?.({block:"end"})},[Ae,Re.height]);let ze={onAsk:o(()=>{_x({bridge:z,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:W.start,onShot:o(
()=>z.press("screenshot"),"onShot")},ie=o(async()=>{let Be=P.current;if(Be){q(!0);try{await ix({bridge:z,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:k,sameFrame:o(()=>P.current===Be,"\
sameFrame"),defer:o(Fe=>R.current.push({frame:Be,submit:Fe}),"defer")})}finally{q(!1)}}},"done"),ge=a(Nx,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:P,active:ne&&!D&&!z.frame.paused,stacked:ae&&
!U},L),Ie=W.active?a(px,{annotate:W,layout:U?"tabs":"side"}):Ae?f("div",{className:"cs-ip-aside",children:[ge,X]}):ge,Ee=v.data?.url&&a(Kx,{bridge:z,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&ne,frameRef:P,
game:t,note:r,onSend:l,open:Y,ready:ne,report:s,sessionKey:Z,setOpen:Q,onPin:o(Be=>I({...Be,frame:_}),"onPin")},Z),$e=W.active?a(dx,{busy:H,count:W.marks.length,onCancel:W.cancel,onDone:o(()=>{ie()},"\
onDone"),title:t.title}):a(cx,{...ze,fits:Re.fits,finish:se,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Be=>Be==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:ne,setPrefs:y,skins:ke,title:t.title}),pe=m?f("div",{className:D?"cs-ip-stage marking":"cs-ip-stage",children:[a(Tn,{game:t,onRefresh:o(
()=>b(Be=>Be+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:D?!0:void 0,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${Re.
width}px`,height:`${Re.height}px`},children:a(In,{ctx:e,frameKey:L,frameRef:N,game:t,player:v,query:V,ready:ne,visible:!0})})}),D?a(Sx,{capture:D,cancel:o(()=>I(null),"cancel")}):null]}):a(qr,{onBring:o(
()=>Ct(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${U?" narrow":""}${ae?" testing":""}`,ref:M,children:[D?null:$e,f("div",{className:"\
cs-ip-body",children:[pe,U?null:Ie]}),U?Ie:null,a("div",{hidden:!!(D||W.active||!m),children:Ee})]})}o(Ts,"InlinePlayer");var IE=new Set(["project_create","project_create_blank","project_select"]);function Ix(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(IE.has(mt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Ix,"rootOf");var Jl=/\s*\((recommended|suggested)\)\s*$/i;function DE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=K({}),[l,c]=K({}),[d,p]=K(!1),u=r.every(b=>s[b.qid]),m=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),h=F(null);T(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),w=r.find(k=>!s[k.qid])??r[r.length-1],E=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=E.length&&(x.preventDefault(),m(w.qid,E[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await vp(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,x)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let w=Jl.test(y),E=y.replace(Jl,"");return f("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>m(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:E}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(w=>({...w,[b.qid]:A})),m(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(j,{onClick:o(()=>Rn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(DE,"BuildQuestions");function Dx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ci[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(j,
{onClick:o(()=>{vp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ci[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:o(()=>Rn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(DE,{item:t,stored:e})]})}o(Dx,"BuildPromptCard");function Ox({chat:e,onStop:t}){let n=pn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=s?[...s.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Se} is ${Tt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ni(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:o(()=>Rn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Ox,"BuildStatus");var OE=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Gx(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(OE)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(Gx,"readingPlace");var Xl=new Map;function Lx(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Xl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Xl.delete(e)}o(Lx,"keepPlace");function tu(e,t,n){let r=t.findIndex(s=>s.key===Xl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(tu,"placeLimit");function Fx(e,t){let n=Xl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Fx,"returnToPlace");function zx(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(zx,"firstSend");function jx(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(jx,"settleEntries");var GE={added:"+",changed:"~",removed:"−"};function Ux(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(ws(r)?r:vs(t,r));return s?{path:s,version:n,kind:or(s),step:e.text}:null}o(Ux,"changeImage");
function Wx(e,t){let n=Tl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Ux(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Lp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(m=>m.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:wt(u),unlisted:!0,image:Ux({asset:u,text:wt(u)},t,c)}))],edited:l,primary:i}}o(Wx,"buildCardArt");function LE({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Kr(t?e:null,c),u=Kr(e,d),m=He($t),[h,g]=K(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let E=await Te(Ff,{path:e,root:m,version:p.asset.versionId},2e4);if(!E?.ok)throw new Error(E?.error??"It could not be put back.");Ja(e,E.path),g("undone")}catch(E){g(null),
O.notify({kind:"error",message:`Could not undo ${x}: ${ye(E).message}`})}},"undo"),A=o((E,k,v)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>i?.({path:e,version:v?d:c,kind:or(e),step:k},C.currentTarget),"onClick"),type:"button",children:a(Ir,{loaded:E})}),"side"),w=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&h!=="undone"?a(j,{disabled:h==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(j,{onClick:o(()=>l?.(`I put back the earlier version of ${wt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(LE,"BeforeAfter");function qx({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:GE[e.kind]??"~"}),e.image?a(_i,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(qx,"ChangeRow");function FE({change:e,onOpen:t}){let{state:n}=Kr(e.image.path,
e.image.version);return n==="none"?null:a(qx,{change:e,onOpen:t})}o(FE,"UnlistedRow");function zE({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?FE:
qx,{change:n,onOpen:t},r))})}o(zE,"ChangeList");function $x({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}o($x,"Mark");function nu({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a($x,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(nu,"Lines");function Is({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Is,"Section");function Hx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:m,onSend:h,playLabel:g}){let[b,x]=K(!1),y=s?.state==="failed",{changes:A,edited:w}=e,{tested:E,failed:k,untested:v}=Gh(l),C=l?.notes??
[],M=l?.difficulty,P=i.unfinished,N=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?wt(t):"Done"),S=l?.summary,L=[...new Set([t,...w])].filter(Boolean),_=[[E.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([D])=>D),R=S||A.length||_.length||M||P||n,B=L.map(D=>a(LE,
{actions:d&&!u,alone:!s&&D===t,from:i.startedAt,onOpen:m,onSend:h,path:D,to:i.endedAt},D)),I=p&&!y;return f("div",{className:y?"cs-b-bc bad":I?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...I?B:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:I?N:void 0,children:N}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?gs(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,P?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...I?[]:B,_.length?a("ul",{className:"cs-b-bc-counts",
children:_.map(([D,z,W,X])=>f("li",{children:[a($x,{icon:z,tone:W}),a("b",{children:D}),a("span",{children:X})]},X))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,R?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(G,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,P?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[P.reason,P.notCurrent,...P.notVerified].
filter(Boolean).map((D,z)=>a("p",{children:D},z))]}):null,A.length?a(Is,{heading:A.every(D=>D.kind==="added")?"Made":"Changed",wide:!0,children:a(zE,{changes:A,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,E.length?a(Is,{heading:"Play-tested",wide:!0,children:a(nu,{icon:"check",lines:E,tone:"ok"})}):null,k.length?a(Is,{heading:"Failed",wide:!0,children:a(nu,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(Is,{heading:"Not tested",children:a(nu,{icon:"circle-large",lines:v,one:!0})}):null,C.length?a(Is,{heading:"You might notice",children:C.map((D,z)=>a("p",{children:D},
z))}):null,M?a(Is,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(Hx,"BuildCard");function Yx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>ds(e,n),"onClick"),type:"button",children:n},n))})}o(Yx,"NextSteps");function Qx({frames:e,onOpen:t}){let[n,r]=K(0),[s,i]=K(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Pt(c.path,c.version),p=l===e.length-1;return T(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(_i,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(G,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Qx,"FrameReplay");function Vx({helper:e,now:t}){let n=ir(e,t),r=bb(e),s=[e.model?["Model",pt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",jr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Vx,"HelperCard");function Zl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=gb(e),time:c=null}){let[d,p]=K(!1),u=Fl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(No,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??jr(ir(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
G,{name:"chevron-right",size:12})})]}),d&&s?a(Vx,{helper:e,now:t}):null]})}o(Zl,"HelperRow");function jE({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(jE,"Summary");function Jx({helpers:e,stored:t,picked:n=null}){
let[r,s]=K(!1),i=e.some(d=>d.status==="working"),l=pn(i),c=e.map(d=>a(Zl,{helper:d,now:l,onOpen:o(()=>cl(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(No,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(jE,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:jr(xb(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Jx,"HelperGroup");function Xx({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Zl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>cl(n,e.helper):null,time:gs(t),title:s})})}o(Xx,"HelperNotice");function Zx({helpers:e,stored:t}){let[n,r]=K(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await fl(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(j,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Zx,"HelperWaiting");var UE="800px 0px",ey=new WeakMap;function WE(e,t){let n=e.closest(".cs-b-tx"),r=ey.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:UE})},ey.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(WE,"whenNear");function ty(){let e=F(null),[t,n]=K(
typeof IntersectionObserver!="function");return T(()=>t||!e.current?void 0:WE(e.current,()=>n(!0)),[t]),[e,t]}o(ty,"useNearView");var qE=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function ny(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
qE()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(ny,"useFoldBody");var ec="cs-b-fold";function $E({text:e}){let t=F(null),[n,r]=K(!1),[s,i]=K(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>Kt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(ec,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o($E,"Thought");function tc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(G,{name:t?"thinking":"comment",size:12})}),t?a($E,{text:e.text.trim()}):
a(tn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(tc,"Said");function HE({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Jl,"")},r))}):null]})}o(HE,"Answered");function Ro({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ni(e-t):""}),n]})}o(Ro,
"TraceRow");function YE({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Ss,{asset:n})},`${n.path}\
#${n.version}`))})}o(YE,"AssetStack");function Wi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Ka(),[u,m]=Pi(c&&`fold:${c}`,null),h=u?.live===
t?u.shown:t&&!d,g=ny(h&&e.entries.length>0),b=F(null),x=F(!1);fe(()=>{let N=b.current?.parentElement.nextElementSibling;!h&&x.current&&(x.current=!1,b.current.focus()),N&&(N.inert=!h)},[h]);let y=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(G,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),E=n&&r?hs(r-n):null,k=t?e.running?Tt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(N=>N.type==="thought")?"Thought":"Activity",C=new Map;for(let N of e.assets){let S=C.get(N.version)??
[];S.push(N),C.set(N.version,S)}let M=Tl(e,i),P=g.drawn?e.entries.map((N,S)=>N.type==="step"?a(Ro,{at:N.tool.startedAt,since:n,children:a(Ko,{assets:C.get(N.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:N.tool})},N.tool.id??`step${S}`):a(Ro,{at:N.item.at,since:n,children:N.type==="asked"?a(HE,{item:N.item}):a(tc,{item:N.item,onOpenAsset:l,root:i,thought:N.type==="thought"})},`${N.type}${S}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(bs,{since:n})}):E?a("span",{className:"cs-b-dur",children:E}):null,a(G,{name:h?"chevron-down":"chevron-right",size:12})]}),M.length&&!h?f("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(N=>l?.(M[0],N.currentTarget),"onClick"),type:"button",children:[a(YE,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:P})})}):null]})}o(Wi,"Worked");function ry({user:e,notice:t=null,stored:n}){return e.notice?a(Xx,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(yl,{item:r},Nr(r)))}):null,a("span",{children:e.text})]})}o(ry,"UserMessage");function QE({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:w=null,pickedHelper:E=null}){let k=w?.helpers??[],v=sb(Li(e,d),w?.stepIds??
[]),C=k.filter(se=>se.status==="working"&&(se.waited||!t)),M=e.user,P=v.end,N=P?.at??null,S=t||e.items.length>0,L=M?.at??P?.startedAt??null,_=He(zr).quiet,R=t||!_&&v.entries.length>0,B=P?.status==="co\
mplete"&&l?.state==="failed"?"error":P?.status??null,I=v.report,D=!t&&(l||I),z=t?null:Wx(v,d),W=l?.state==="failed"?null:z?.primary,X=v.frames,Y=X.at(-1)??null,Q=[...v.assets];for(let se of[...X,...Oi(
v.replies,d),...z?.changes.map(V=>V.image)??[]])se&&!Q.some(V=>V.path===se.path&&V.version===se.version)&&Q.push(se);let H=F(null);H.current=Q;let q=De((se,V)=>{let ne=H.current,le=ne.findIndex(me=>me.
path===se.path&&me.version===se.version);le===-1?x([...ne,se],ne.length,V):x(ne,le,V)},[x]),ae=m&&!s,[de,re]=ty(),Ae=!t&&l?.state!=="failed"&&!W&&Y?a(Qx,{frames:X,onOpen:q}):null,U=W?l?[]:[W]:Ae?X.map(
se=>se.path):[],Z=null,oe=null;i&&c&&(s?oe=D?a("span",{children:`Playable again when ${Se} finishes`}):null:ae?Z=a(Ts,{onSend:y,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:I,stored:u},
`player:${c.id}`):Dn(c)?Z=a(Bo,{game:c,onPlay:h,state:"ready"}):Z=a(Bo,{game:c,state:"unplayable"}));let ke=ae||D||W?null:Z,he=D||W?a(Hx,{art:z,primary:W,replay:Ae,play:ae?null:Z,at:N,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:q,onSend:y,parts:{...v,startedAt:L??null,endedAt:P?.at??null},playLabel:oe,report:I}):Ae,Oe=v.outro.map((se,V)=>a(tn,{item:se,featuredPaths:U,onOpenAsset:q,root:d},`o${V}`)),
J=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:de,children:[M?a(ry,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(se=>se.kind==="user"&&se.followup).map((se,V)=>a(
ry,{user:se},se.submission??`followup${V}`)),S?f("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${pt(M.
model).name}${M.effort?` · ${Cs(M.effort)}`:""}`}):null,...v.intro.map((se,V)=>a(tn,{item:se,featuredPaths:U,onOpenAsset:q,root:d},`i${V}`)),R?a(Wi,{endedAt:P?.at??null,folded:_,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:q,parts:v,root:d,startedAt:L??n??(t?Date.now():null),status:B},"worked"):null,k.length?a(Jx,{helpers:k,picked:E,stored:u},"helpers"):null,C.length?a(Zx,{helpers:C,stored:u},"w\
aiting"):null,...Oe,he,ae?Z:null,ke&&v.note?f("div",{className:"cs-b-bc",children:[ke,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):ke,...v.errors.map(
(se,V)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:se.
text}),A&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(se.text)&&a(j,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(Ba(/api key/i.
test(se.text)?"keys":"accounts",void 0,Xt())),"onClick"),children:"Reconnect provider"}),A&&!s&&se.resend?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>y(se.resend.text,se.resend.shown,se.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${V}`)),v.buildFailed&&!t&&!D?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(G,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,P?.status==="interrupted"&&A&&!s?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!s&&!t?a(Yx,{stored:u,suggestions:I?.suggestions}):null]}):null]});return a(tp.Provider,{value:!re,children:J})}o(QE,"TurnView");var VE=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),oy=vr(QE,(e,t)=>VE(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ds=40,sy=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function iy({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:m}){
let h=He(zr),g=t?.items??[],b=ue(()=>sr(g),[g]),x=F(new Map),y=ue(()=>{let U=new Map;for(let Z of _l(b)){let oe=JSON.stringify(Z),ke=x.current.get(Z.key),he=ke&&ke.sig===oe?ke.build:Z;x.current.set(Z.
key,{sig:oe,build:he}),U.set(Z.index,he)}return U},[b]),A=F(new Map),w=ue(()=>{let U=new Map;for(let[Z,oe]of Dl(b,t?.helpers)){let ke=JSON.stringify(oe),he=A.current.get(Z);A.current.set(Z,he&&he.sig===
ke?he:{sig:ke,bundle:oe}),U.set(Z,A.current.get(Z).bundle)}return U},[b,t?.helpers]),E=ce(ps),k=ue(()=>E?.stored===n?Ol(w,E):null,[w,E,n]),v=He($t),C=F(null),M=F(!0),[P,N]=K(!1),[S,L]=K(()=>tu(n,b,Ds)??
Ds),_=F(!1),R=!!t?.busy;fe(()=>{let U=tu(n,b,Ds);_.current=U!==null,M.current=U===null,L(U??Ds),N(U!==null)},[n]),fe(()=>{zx(g)||jx(C.current)},[n,S]);let B=F(null);fe(()=>{let U=C.current;U&&(_.current?
(_.current=!1,Fx(n,U),D()):B.current!=null?(U.scrollTop=U.scrollHeight-B.current,B.current=null):M.current?U.scrollTop=U.scrollHeight:N(!0))},[g,t?.queued,S]);let I=F(null),D=o(()=>{I.current=Gx(C.current)},
"noteReading");T(()=>{let U=C.current,Z=U?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let oe=new ResizeObserver(()=>{let he=I.current;B.current==null&&(M.current?U.scrollTop=U.scrollHeight:
he?.node.isConnected&&(U.scrollTop+=he.node.getBoundingClientRect().top-U.getBoundingClientRect().top-he.offset,M.current=!!he.closing&&sy(U),N(Oe=>Oe&&!M.current)))}),ke=o(he=>{M.current=!1,I.current=
{...he.detail,node:he.target,offset:he.target.getBoundingClientRect().top-U.getBoundingClientRect().top}},"hold");return oe.observe(Z),U.addEventListener(ec,ke),()=>{oe.disconnect(),U.removeEventListener(
ec,ke)}},[n]);let z=o(()=>{let U=C.current;U&&(M.current=sy(U),D(),Lx(n,U,M.current),M.current&&P&&N(!1))},"onScroll"),W=o(()=>{let U=C.current;M.current=!0,N(!1),U?.scrollTo?.({behavior:"smooth",top:U.
scrollHeight})},"jump"),[X,Y]=K(null);T(()=>{if(!u)return;let U=b.findIndex(oe=>oe.key===u.key);if(U===-1)return;if(U<b.length-S){L(b.length-U);return}let Z=C.current?.querySelector?.(`[data-turn="${u.
key}"]`);Z&&(m(null),M.current=!1,Z.scrollIntoView?.({block:"start"}),D(),Y({node:Z}))},[u,S,b,m]),T(()=>{if(!X)return;let{node:U}=X;U.setAttribute("data-flash","true");let Z=setTimeout(()=>U.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(Z),U.removeAttribute("data-flash")}},[X]);let Q=He(Ur),H=De((U,Z,oe)=>Q({assets:U,index:Z,opener:oe}),[Q]),q=ue(()=>{for(let U=b.length-1;U>=0;U-=1)if(eb(b[U]))
return U;return-1},[b]),ae=Math.max(0,b.length-S),de=b.length-1,re=ue(()=>{let U=[],Z=null;return b.forEach((oe,ke)=>{U[ke]=Z,oe.user?.model&&(Z={model:oe.user.model,effort:oe.user.effort??""})}),U},[
b]),Ae=Gl(t);return a(Fi.Provider,{value:Ae,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:z,ref:C,children:f("div",{className:"cs-b-col",children:[ae>0?a("d\
iv",{className:"cs-b-earlier",children:a(j,{onClick:o(()=>{let U=C.current;B.current=U?U.scrollHeight-U.scrollTop:null,L(Z=>Z+Ds)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ae,Ds)}\
 earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ae).map((U,Z)=>{let oe=ae+Z;return a(oy,{build:y.get(oe)??null,chatBusy:R,ctx:e,game:oe===q?r:null,isLast:oe===de,helpers:w.get(U.key)??
null,pickedHelper:w.get(U.key)?.helpers.includes(k)?k:null,latestBuild:oe===q,live:R&&oe===de,turnStartedAt:R&&oe===de?t?.turnStartedAt??null:null,previousModel:re[oe]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:H,onPlay:i,onSend:d,playerOpen:oe===q&&s,root:v,stored:n,turn:U},U.key)}),...xp(t).map((U,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:U.text})]},`q${Z}`)),t?.lost?.length&&!R?a(JE,{chat:t,stored:n},"lost"):null,q===-1&&(s||Dn(
r))&&b.length&&!R?a("div",{className:"cs-b-her",children:s?a(Ts,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(Bo,{game:r,onPlay:i,state:"ready"})}):null,h.tail]})}),
P?f("button",{className:"cs-b-jump",onClick:W,type:"button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(iy,"Transcript");function JE({chat:e,stored:t}){let n=xp(e).length,r=Xa();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),a("b",{children:`${Se} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:o(
()=>{pg(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(JE,"LostTurnCard");function ay({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=He($r),d=ce(t),p=De(k=>t.set(k?l:null),[t,l]),{openFor:u,since:m,capture:h}=ce(e),g=ce(m),b=ce(rs),x=b[l],y=x?.fromHistory?x:null;
T(()=>{h()},[h,y]),T(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),v=x&&x.seq>(k.seen[l]?.seq??0),C=k.startedChat&&[x?.sessionId,x?.conversationId].some(P=>P===k.startedChat||Yt.get(P)===k.startedChat),
M=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;k.since===m&&v&&(C||M)&&e.set({...k,openFor:l,seen:b})},[e,l,b,x,y,m,g,s?.busy,s?.opening]);let A=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&w&&l&&u===l&&Dn(r,d===l)),onBound:o(k=>kx(c,l,k),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:rs.get()})),"onClosePlayer")}}o(ay,"useInlinePlayer");function ly(e,t,n){let[r]=K(()=>t!==null?t:We(e,"buildSelected","new")||"new"),s=t??r;return T(()=>{if(t===null){n(s);return}ve(e,"buildSelected",t)},[e,n,s,t]),s}o(ly,"useBuildSelection");function cy({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:m}){let h=ce(Ge),g=ce(Mr),[b,x]=K({
bound:{},released:{}}),y=ly(n,u,c),A=ue(()=>r.map(ie=>{let ge=ie.session&&b.released[ie.id]!==ie.session.storedId?ie.session:null,Ie=b.bound[ie.id],Ee=ge?.storedId,$e=(!Ee||Ee===Ie?.replaces?Ie?.stored:
null)??Ee??null;return{...ie,session:ge,title:ie.displayTitle||ie.title,buildSession:$e}}),[r,b.bound,b.released]),w=ue(()=>[...Array.isArray(d)?d:[],...i.filter(ie=>!(d??[]).some(ge=>ge.storedId===ie.
storedId))].filter(ie=>!A.some(ge=>ge.buildSession===ie.storedId)),[d,i,A]),E=y.startsWith("pending:")?y.slice(8):null,k=E?A.find(ie=>ie.buildSession===E):null;T(()=>{k&&c(k.id)},[k?.id]),T(()=>{w.some(
ie=>h[ie.storedId]?.busy===!1)&&l()},[w.map(ie=>h[ie.storedId]?.busy).join(",")]);let v=k??A.find(ie=>ie.id===y)??null,C=w.find(ie=>ie.storedId===E)??null,M=y!=="new"&&!v&&!C,P=s&&M&&!E&&m.includes(y),
N=s&&M&&(E?!h[E]?.busy:!P),S=M&&(!s||!E),L=o(ie=>{e&&p.choose(ie===y?null:()=>c(ie))},"select");T(()=>{N&&L("new")},[N,y]),T(()=>(al.set(v?.id??null),()=>al.set(null)),[v?.id]);let _=!!(v?.session&&v.
session.thisProfile===!1),R=_?null:v?.buildSession??C?.storedId??null,B=R?h[R]:null,[I,D]=K({}),z=v&&R&&I[v.id]===R?R:null,W=!!(v&&!_&&(!R||z));T(()=>{D(ie=>{let ge=Object.entries(ie).filter(([Ie,Ee])=>A.
some($e=>$e.id===Ie&&$e.buildSession===Ee));return ge.length===Object.keys(ie).length?ie:Object.fromEntries(ge)})},[A]);let[X,Y,Q]=_p(n,y==="new"||W),H=g.has(v?.id),q=!!(B?.opening||R&&!W&&!B?.runtime&&
!B?.failure&&!B?.missing&&!B?.deleted);T(()=>{R&&B?.runtime&&sg(R,B.runtime)},[R]),T(()=>{!R||B?.runtime||B?.opening||B?.failure||B?.deleted||(v?.session?.storedId===R&&v.session.exists===!1?Le(R,ie=>ie.
missing?ie:{...ie,missing:!0}):bl(R,v?.id))},[R,B?.runtime]),T(()=>{R&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Le(R,ie=>({...ie,seenAt:Date.now()}))},[R,B?.lastCompleteAt,B?.busy]);let ae=ay(
p,v,B,!S&&!_),de=o(()=>_t()?(O.notify({kind:"warning",message:ln}),!0):!1,"refuseWhileUpdating"),re=o(async({idea:ie,name:ge,plan:Ie})=>{if(de())return!1;let Ee=null;try{Ee=await yp(ge.trim()||"New ga\
me",X,Q.data);let $e=await Pn({action:"start",stored:Ee,name:ge.trim()||null,plan:Ie}),pe=await Ld(Ee,$e?.pending?.createdAt);if(!await ko(Ee,ie.trim(),ie.trim(),[],{mustLand:!0}))return Pn({action:"c\
ancel",stored:Ee}).catch(()=>{}),_t()||O.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Be={storedId:Ee,name:ge.trim()||null,createdAt:Date.
now()/1e3};return t(Fe=>[...Fe,Be]),p.accept(pe,()=>c(`pending:${Ee}`)),l(),!0}catch($e){return O.notify({kind:"error",message:`Could not start the conversation: ${ye($e).message}`}),Ee&&Pn({action:"c\
ancel",stored:Ee}).catch(()=>{}),!1}},"startGame"),Ae=o(async ie=>{try{await Pn({action:"cancel",stored:ie.storedId})}catch(ge){O.notify({kind:"error",message:`Could not discard it: ${ye(ge).message}`});
return}t(ge=>ge.filter(Ie=>Ie.storedId!==ie.storedId)),L("new"),l()},"discard"),U=W?null:R,Z=U?B:null,oe=Z?.unsettled?null:Z?.items??null,ke=b.bound[v?.id],he=ke&&ke.stored===R?ke.replaces??v.id:R??v?.
id??"",Oe=F(null);(!Z?.busy||Oe.current===null)&&(Oe.current=oe);let J=ue(()=>_l(sr(Oe.current??[])),[Oe.current]),se=o(async(ie,ge=[],Ie=ie,Ee)=>{if(de())return!1;let $e=p.state.get().capture();if(!W)
return $e&&await $e,R?ko(R,ie,Ie,ge,Ee):!1;let{id:pe,title:Be}=v;if(Mr.get().has(pe))return!1;Mr.set(new Set([...Mr.get(),pe]));try{let Fe=await yp(Be,X,Q.data);return de()?!1:(await Promise.all([Pn({
action:"bind",game:pe,stored:Fe,...z?{replace:z}:{}}),$e]),ae.onBound(Fe),Ee?.onBound?.(R??pe,Fe),x(kn=>({...kn,bound:{...kn.bound,[pe]:{stored:Fe,replaces:R}}})),l(),await ko(Fe,ie,Ie,ge,Ee))}catch(Fe){
return O.notify({kind:"error",message:`Could not start the conversation: ${ye(Fe).message}`}),!1}finally{Mr.set(new Set([...Mr.get()].filter(Fe=>Fe!==pe)))}},"send"),V=o(()=>{v&&R&&B?.missing&&!Mr.get().
has(v.id)&&D(ie=>({...ie,[v.id]:R}))},"startOver"),ne=o(async ie=>{let ge=ie?.buildSession;if(ge){try{await Pn({action:"unbind",game:ie.id,stored:ge})}catch(Ie){O.notify({kind:"error",message:`Could n\
ot stop editing ${ie.title}: ${ye(Ie).message}`});return}nt("session.set_hidden",{session_id:ge,hidden:!1}).catch(Ie=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ye(
Ie).message)),x(Ie=>{let Ee={...Ie.bound};return delete Ee[ie.id],{...Ie,bound:Ee,released:{...Ie.released,[ie.id]:ge}}}),y===ie.id&&L("new"),l()}},"stopEditing"),le=F({key:"",value:{}}),me=ue(()=>{let ie={};
for(let[Ie,Ee]of Object.entries(h))ie[Ie]={busy:!!Ee?.busy,waiting:!!Ee?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:Ie!==R&&(Ee?.lastCompleteAt??0)>(Ee?.seenAt??
0)};let ge=JSON.stringify(ie);return ge!==le.current.key&&(le.current={key:ge,value:ie}),le.current.value},[h,R]),qe=v?.title??C?.name??(S?"Build":"New game"),Re=ue(()=>vg(A,w,me,y),[A,w,me,y]),ze=ue(
()=>A.filter(ie=>!ie.buildSession&&ie.id!==y),[A,y]);return T(()=>{if(!e)return;let ie=o(ge=>{if(!(ge.ctrlKey||ge.metaKey)||ge.altKey||ge.shiftKey||!/^[1-9]$/.test(ge.key))return;let Ie=Re[Number(ge.key)-
1];Ie&&(ge.preventDefault(),L(Ie.key))},"onKey");return window.addEventListener("keydown",ie),()=>window.removeEventListener("keydown",ie)},[Re,e]),{builds:J,composerKey:he,discard:Ae,draftOptions:Q,draftPick:X,
elsewhere:_,entries:Re,fresh:W,game:v,inlinePlayer:ae,library:ze,opening:q,pendingItem:C,refuseWhileUpdating:de,select:L,selected:y,send:se,setDraftPick:Y,shownChat:Z,shownStored:U,startGame:re,startingGame:H,
startOver:V,stopEditing:ne,stored:R,title:qe,unreadable:P,waitingForSelection:S}}o(cy,"useBuildConversation");function dy({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Eb(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let m=e.background?
i[e.background]:null;m&&u.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-Np(h.canvasWidth),x=((Number(h.y)||0)+
1)*8-h.canvasHeight;rr(u,Tr(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:x*t,width:h.canvasWidth}),n&&h.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(dy,"SceneCanvas");function py({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(py,"CoverInGame");function uy({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}o(uy,"HintBar");function ru({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=K(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(ru,"NoteBar");var mn={width:160,height:144};function fy({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=F(null),{asset:d}=Pt(e.path,e.version),p=So(d?.dataUrl,d),{canvasWidth:u,canvasHeight:m}=t;
return fe(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=mn.width*l,h.height=mn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),p&&g.drawImage(p,0,0,mn.width,mn.height,
0,0,mn.width*l,mn.height*l),n&&i)){let b=Math.floor((mn.width-u)/2),x=Math.floor((mn.height-m)/2);rr(g,Tr(n,r),i,{flip:s?.flip,height:m,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(fy,"OnBackground");function XE({background:e,on:t,onPick:n}){let[r,s]=ar();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Up,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(XE,"BackgroundChoice");function my({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(XE,{background:r,on:r===t,onPick:n},r.key))]})}o(my,"BackgroundStrip");var ZE=[["½×",.5],["1×",1],["2×",2]];function eC({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(eC,"Scrubber");function hy({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(G,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(G,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(G,{name:"debug-step-over",size:14})}),a(eC,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:ZE.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(hy,"PlaybackBar");var tC={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function gy(e,t){let n=F(e);n.current=e,T(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=tC[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(gy,"usePopupKeys");var by=[1,2,3,4,6,8,12,16],qi=o(e=>by.find(t=>t>e)??16,"zoomIn"),$i=o(e=>[...by].reverse().find(t=>t<e)??1,"zoomOut");function xy(e){let[t,n]=K({width:0,height:0});return fe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Kt(s,r)},[]),t}o(xy,"useBoxSize");function yy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(yy,"fitScale");function wy({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Ng,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(wy,"ImageStage");function nC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t($i(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(qi(e)),"onClick"),type:"button",children:"+"})]})}o(nC,"ZoomControl");function vy({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=F(null);return T(
()=>{let u=l.current;if(!u||!d)return;let m=o(h=>{h.preventDefault(),i(h.deltaY<0?qi(s):$i(s))},"onWheel");return u.addEventListener("wheel",m,{passive:!1}),()=>u.removeEventListener("wheel",m)},[d,s]),
f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let m=l.current;u.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:m.scrollLeft,top:m.scrollTop},m.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let m=l.current;p.current&&m&&(m.scrollLeft=p.current.left-
(u.clientX-p.current.x),m.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(G,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(G,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(nC,{scale:s,setZoom:i}):null,c?f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}o(vy,"StageViewport");function ky(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(ky,"isCurr\
ent");var Ln="On a background";function nc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(nc,"Segment");function Ay({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Es(
i?.id,i?.sourceDigest),m=s?.lastAssetChange,[h,g]=K(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=ue(()=>wb(e,e[t],u,h.paths),[e,t,u,h.paths]),x=b.flatMap(
([,Ke])=>Ke),[y,A]=K(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(Ke=>Ke.key===y.key)??x.find(Ke=>Ke.path===y.path)??null,E=y.path,{state:k,asset:v}=Pt(E,h.paths.
has(E)?null:y.version),C=So(v?.dataUrl,v),M=s?.lastCompleteAt??0,P=Wl(E,M),N=P?.kind??(v?.sprite?"sprite":v?.kind)??"image",S=N==="sprite"?P?.sprite??null:null,L=ue(()=>zl(wl(S)),[S]),_=P?.scenes??[],
R=x.filter(Ke=>Ke.kind==="background"),B=N==="sprite"?["Alone",...S&&R.length?[Ln]:[],..._.length?["In game"]:[]]:N==="cover"?["Image","In game"]:N==="background"?["Image",..._.length?["In game"]:[]]:
[],[I,D]=K(null),z=B.includes(I)?I:B[0]??"Image",[W,X]=K(null),[Y,Q]=K(null),[H,q]=K(0),[ae,de]=K(!0),[re,Ae]=K(1),[U,Z]=K("fit"),[oe,ke]=K(null),[he,Oe]=K(0),J=F(null),se=F(null),V=F(null),ne=xy(V),le=L[W]??
L.find(Ke=>Ke.name===y.state)??L[vb(L)]??null,me=jl(le),qe=me.includes(Y)?Y:me[0]??"",Re=Ns(le,qe),ze=Re?.frames??[],ie=ze.length?H%ze.length:0,ge=(z==="Alone"||z===Ln)&&ze.length>1,Ie=z==="Alone"&&ze.
length>1,Ee=P?.palette?.colors??null,$e=R.find(Ke=>Ke.key===oe)??R[0]??null,pe=_[he]??_[0]??null,Be=s?.assetChange?.path===E,Fe=!!c,Jt=ky(v,P)&&(Fe||!!(d&&kp(s))),Qe=w?.name??v?.name??wt(E),Ce=S?.name||
Qe,it=N==="sprite"?[Ce,L.length>1?le?.name:""].filter(Boolean).join(" "):Qe;T(()=>{D(null),Z("fit"),q(0),X(null),Oe(0),de(!0)},[E,y.version]),T(()=>q(0),[W,qe]),T(()=>{if(!ge||!ae)return;let Ke=setInterval(
()=>q(ei=>(ei+1)%ze.length),As(S?.animSpeed)/re);return()=>clearInterval(Ke)},[ge,ae,ze.length,S?.animSpeed,re]),fe(()=>{let Ke=r??document.activeElement,ei=J.current;return ei?.focus({preventScroll:!0}),
()=>{let ti=document.activeElement;Ke?.isConnected&&(ei?.contains(ti)||ti===document.body)&&Ke.focus({preventScroll:!0})}},[r]);let rt=[C?.naturalWidth??0,C?.naturalHeight??0,48];z===Ln?rt=[mn.width,mn.
height,48]:z==="In game"&&pe?rt=[(Number(pe.width)||20)*8,(Number(pe.height)||18)*8,48]:Re&&(rt=[S.canvasWidth,S.canvasHeight,140]);let Gt=U==="fit"?yy(ne,...rt):U,Wn=z!=="In game"||N!=="cover",Sa=o(Ke=>{
D(Ke),Z("fit")},"showView"),Ho=o(Ke=>A({key:Ke.key,path:Ke.path,version:Ke.version}),"pick"),Yo=o(Ke=>Ho(x[(x.indexOf(w)+Ke+x.length)%x.length]),"stepPiece"),Ea=o(Ke=>{de(!1),q((ie+Ke+ze.length)%ze.length)},
"stepFrame"),wr=x.length>1&&w;gy({background:B.includes(Ln)?()=>Sa(z===Ln?"Alone":Ln):null,close:p,note:Jt?()=>se.current?.focus():null,piece:wr?Yo:null,play:ge?()=>de(Ke=>!Ke):null,side:Ie?Ea:wr?Yo:null,
zoom:Wn?Ke=>Z(Ke>0?qi(Gt):$i(Gt)):null},se);let we;k==="loading"||!C&&k!=="none"?we=a("span",{className:"cs-b-th lg loading"}):C?z===Ln?we=a(fy,{animation:Re,background:$e,colors:Ee,image:C,scale:Gt,sprite:S,
tiles:ze[ie]}):z==="In game"&&N==="cover"?we=a(py,{game:i,image:C}):z==="In game"&&pe?we=a(dy,{highlight:S?.id??null,refresh:M,scale:Gt,scene:pe}):Re?we=a(Bs,{colors:Ee,flip:Re.flip,image:C,scale:Gt,sprite:S,
tiles:ze[ie]}):we=a(wy,{image:C,scale:Gt}):we=a("p",{className:"cs-small",children:"This picture could not be loaded."});let et=null;z==="In game"&&N!=="cover"&&_.length>1?et=a(nc,{labels:_.map(Ke=>Ke.
name),onPick:Oe,value:_.indexOf(pe)}):z!=="In game"&&me.length>1&&(et=a(nc,{labels:me,onPick:o(Ke=>Q(me[Ke]),"onPick"),value:me.indexOf(qe)}));let Zs=z!=="In game"&&L.length>1?a(nc,{className:"cs-v-st\
ates",labels:L.map(Ke=>Ke.name||Ce),onPick:X,value:L.indexOf(le)}):null,co=o(Ke=>{let{[E]:ei,...ti}=l;return c(Ke?{...ti,[E]:{name:Qe,text:Ke}}:ti),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:p,children:f("div",{"aria-label":it,"aria-modal":"true",className:"cs-v",onClick:o(Ke=>Ke.stopPropagation(),"onClick"),ref:J,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[
a("span",{className:"cs-v-crumb",children:N==="sprite"?`Sprites / ${Ce}`:kb(N)??vl[N]??"Image"}),a("h2",{className:"cs-v-name",title:E,children:it}),a("span",{className:"cs-grow"}),a("button",{"aria-l\
abel":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(G,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Ab,{notes:l,onPick:Ho,sections:b,selected:w,sprite:S&&L.length?
{colors:Ee,direction:qe,image:C,info:S,onState:X,stateIndex:L.indexOf(le),states:L}:null}),f("div",{className:"cs-v-main",children:[B.length>1||et||Zs?f("div",{className:"cs-v-views",children:[B.length>
1?a(nc,{labels:B,onPick:o(Ke=>Sa(B[Ke]),"onPick"),value:B.indexOf(z)}):null,Zs,a("span",{className:"cs-grow"}),et]}):null,a(vy,{dark:z===Ln,frameTag:Ie?`Frame ${ie+1} / ${ze.length}`:null,onStep:wr?Yo:
null,scale:Gt,setZoom:Z,stageRef:V,working:Be,zoomable:Wn,children:we}),z===Ln?a(my,{backgrounds:R,onPick:o(Ke=>ke(Ke.key),"onPick"),picked:$e}):null,Ie?a(hy,{frame:ie,frames:ze.length,onFrame:o(Ke=>{
de(!1),q(Ke)},"onFrame"),onPlaying:de,onSpeed:Ae,onStep:Ea,playing:ae,speed:re}):null,Fe?a(ru,{action:"Save note",disabled:!Jt,initial:l[E]?.text??"",inputRef:se,onSubmit:co,placeholder:"Note on this \
piece"},E):a(ru,{action:"Send",disabled:!Jt,inputRef:se,onSubmit:o(Ke=>!!Ke&&d(Ke,Ke,[{path:E,name:v?.name??wt(E)}]),"onSubmit"),placeholder:"Ask for a change"},E),a(uy,{hints:[wr?["↑ ↓","Pieces"]:
null,Ie?["← →","Frames"]:wr?["← →","Pieces"]:null,ge?["Space","Play"]:null,Wn?["+ −","Zoom"]:null,B.includes(Ln)?["B","Background"]:null,Jt?["N",Fe?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}o(Ay,"AssetPopup");function Sy({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=ce(ps),[A,w]=ub(e),[E,k]=K(null),[v,C]=K(null),M=cy({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:s,pendingGames:i,playerVisit:h,
selection:r,unavailable:u}),{builds:P,composerKey:N,discard:S,draftOptions:L,draftPick:_,elsewhere:R,entries:B,fresh:I,game:D,inlinePlayer:{onClosePlayer:z,onFrame:W,onPlay:X,playerOpen:Y},library:Q,opening:H,
pendingItem:q,refuseWhileUpdating:ae,select:de,selected:re,send:Ae,setDraftPick:U,shownChat:Z,shownStored:oe,startGame:ke,startingGame:he,startOver:Oe,stopEditing:J,stored:se,title:V,unreadable:ne,waitingForSelection:le}=M,
[me,qe]=K(null);T(()=>qe(null),[oe,D?.id]);let Re=o((Qe,Ce,it,rt)=>Ae(Qe,it??[],Ce??Qe,rt),"sendFromTurn"),ze=a(kg,{entries:B,library:Q,onRequestSeen:o(()=>C(null),"onRequestSeen"),request:v,onDiscard:o(
Qe=>S(Qe),"onDiscard"),onOpenChat:Rn,onSelect:de,onStop:J,selected:re,title:V}),ie=Vb({chat:Z,ctx:e,game:D,hardwareOn:g,onLibraryChanged:m,onPlay:X,pending:q,playing:Y,send:o(Qe=>Ae(Qe),"send")}),ge=re===
"new"?a("header",{className:"cs-b-head",children:ze}):f("header",{className:"cs-b-head",children:[ze,ie?ie.track:a(hg,{builds:P,chat:Z,game:D}),ie?null:a("span",{className:"cs-grow"}),D&&!R?a(Er,{name:"\
build.gameActions",props:{ctx:e,game:D,busy:!!(x||Z?.busy)}}):null,D&&!R?a(gg,{builds:P,busy:!!(Z?.busy||Z?.opening||Z?.missing||Z?.failure||he||x),game:D,stored:oe,onRestore:o((Qe,Ce,it)=>!ae()&&fg(D.
id,Qe,Ce,it,(rt,Gt)=>Ae(rt,[],Gt,{mustLand:!0}),m),"onRestore"),onShow:o(Qe=>k({key:Qe,stored:oe}),"onShow")},D.id):null,q&&!Z?.busy?a(j,{onClick:o(()=>{S(q)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),Ie=Z?.runtime&&Z.busy?Z.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered):null,Ee=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:H?"Opening the conversation…":`Tell ${Se} what to make or change in ${V}.`}),H?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):
null]})}),$e=p||(ne?"Could not read the selected game.":null),pe=$e?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:$e},"library-error"):null,Be;le?Be=$e?null:a("div",{className:"\
cs-b-empty",children:a(Xe,{quiet:!0,children:"Reading your games…"})}):R?Be=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${D.session.
profileName?`“${D.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Z?.missing?Be=f("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),D?a(j,{disabled:he,onClick:Oe,size:"sm",children:"Start a new conversation"}):null]}):Z?.failure?Be=
f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Z.failure}`}),a(j,{onClick:o(()=>{Ki(oe)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!Z?.items?.length||Z.unsettled)&&!Z?.busy?Be=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Ee,(Y||Dn(D))&&!H?a("div",{className:"cs-b-her",children:Y?a(
Ts,{ctx:e,game:D,onSend:Re,note:null,onClose:z,onFrame:W,stored:oe},`player:${D.id}`):a(Bo,{game:D,onPlay:X,state:"ready"})}):null]})}):Be=a(iy,{chat:Z,ctx:e,empty:Ee,game:D,onClosePlayer:z,onFrame:W,
onPlay:X,onSend:Re,focusTurn:E?.stored===oe?E:null,onFocusHandled:k,playerOpen:Y,stored:oe},oe??"none");let Fe=!le&&a(Pg,{busy:!!Z?.busy,game:D,fresh:I,disabled:!!(!b||x||he||R||Z?.opening||Z?.missing||
Z?.failure||!I&&!Z?.runtime),onSend:Ae,onStop:o(()=>{wp(oe)},"onStop"),picker:R||Z?.missing?null:I?a(Ip,{ctx:e,disabled:he||x,onPick:U,options:L,pick:_}):oe?a(Ug,{chat:Z,ctx:e,disabled:!Z?.runtime,stored:oe}):
null,placeholder:x?"hermretro is updating. You can send again in a moment.":he?"Starting the conversation…":Z?.busy?`Reply to ${Se}…`:ie?.placeholder??`Tell ${Se} what to change in ${V}…`,status:Z?
a(Ox,{chat:{...Z,stored:oe},onStop:o(()=>{wp(oe)},"onStop")}):null,ask:Ie&&oe?a(Dx,{item:Ie,stored:oe},Ie.requestId??"prompt"):ie?.ask??null,review:ie?.review??null,stored:oe,draftKey:se??D?.id??null},
`composer:${N}`),kn=re==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(kr,{id:"platformer"},"level"),ge,pe,a(Ha,{draftFocus:t,onStart:ke,updating:x,picker:a(Ip,{ctx:e,onPick:U,options:L,
pick:_,up:!1})},"new"),a(Sg,{entries:B,onAll:o(Qe=>C(Ce=>({view:Qe,seq:(Ce?.seq??0)+1})),"onAll"),onSelect:de,others:Q},"shelf")]}):f("div",{className:"cs-b-chat",children:[ge,pe,f("div",{className:"c\
s-b-body",children:[...ie?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(zr.Provider,{value:ie.view,children:Be},"body"),Fe]},"main"),ie.sheet]},"plan")]:[Be,
Fe],me?a(Ay,{...me,chat:Z,game:D,notes:ie?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:ie?.onNotes,onSend:oe?(...Qe)=>ug(oe,...Qe):null},"popup"):null]})]}),Jt=re!=="new"&&Z&&y?.stored===oe?a(yb,{
chat:Z,onWidth:w,picked:y,stored:oe,width:A},`helper:${oe}:${y.key}`):null;return a($t.Provider,{value:Ix(D,Z?.items??[]),children:a(Ur.Provider,{value:qe,children:f("div",{className:"cs-b","data-help\
er":Jt?"true":void 0,style:Jt?fb(A):void 0,children:[kn,Jt]})})})}o(Sy,"BuildPage");async function rC(e){if(_t())throw new Error(ln);let{data:t}=await jt(Pa,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(rC,"createStudioProf\
ile");var ou=null;function su(e){return ou??=rC(e).finally(()=>{ou=null}),ou}o(su,"createStudioProfileOnce");var oc=[$,"install"],Hi="installStartPending",Ey="start_admitted",oC=6e4,sC=new Set(["idle","running","done","failed","cancelled","interrupted"]),gn="The install status could not be confirmed.",iC="Th\
e game tools are being installed.";function Os(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&sC.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Os,"confirmedInstall");function hn(e){return e.storage.get(Hi,null)}o(hn,"pendingStart");function Ky(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Ky,"validAdmission");function Qr(e,t){return Ky(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Qr,"sameAdmission");function iu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(iu,"installBusy");async function Cy(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await jt(Yn,s,3e4);if(Os(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ye(s);n={error:i,unsupported:l}}let r=e.getQueryData(oc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||gn}}o(Cy,"fetchInstall");function rc(e,t){return e&&t?.ok===!0&&Qr(e.admission,t.expired_admission)}o(rc,"expired");function au({ctx:e,
enabled:t,polling:n}){let r=Ue(),s=F(!1),[i,l]=K(null),c=hn(e),d=Ne({queryKey:oc,queryFn:o(()=>Cy(r,hn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let E=w?.state?w.state.data:w;return hn(e)||E?.ok===
!1||iu(E)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Os(d.data),u=iu(d.data),m=c&&!rc(c,d.data),h=i===!0||!!m&&Qr(i,c.admission),g=d.isError?ye(d.error).message:d.data?.error,b=m&&(c.error||
gn)||!p&&(g||d.data&&gn)||null,x=!m&&!u&&p;return T(()=>{rc(c,d.data)&&Qr(c.admission,hn(e)?.admission)&&e.storage.set(Hi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
hn(e)||_t())return null;s.current=!0,l(!0);let w=null;try{let{data:E}=await jt(Yn,{action:"prepare_start"},3e4);if(E?.ok!==!0||!Ky(E.admission))return{ok:!1,error:E?.error||gn};if(hn(e)||_t())return null;
if(e.storage.set(Hi,{admission:E.admission}),!Qr(E.admission,hn(e)?.admission))return{ok:!1,error:gn};w=E.admission}catch(E){return{ok:!1,error:ye(E).message||gn}}finally{s.current=!1,l(w)}try{let E;try{
E=(await jt(Yn,{action:Ey,admission:w},oC)).data}catch(C){E={error:ye(C).message}}let k=Qr(w,E?.admission)&&Os(E,!0),v=E?.ok===!1&&(Qr(w,E.admission)&&typeof E.code=="string"&&!!E.code&&E.code!=="UNAV\
AILABLE"||E.error===`Unknown action '${Ey}'.`);if(!Qr(w,hn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:oc}),!Qr(w,hn(e)?.admission))return null;r.setQueryData(oc,E)}if(k||v)e.storage.
set(Hi,null);else{let C=E?.error||gn;e.storage.set(Hi,{admission:w,error:C}),E={...E,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),E}finally{l(E=>E===w?null:E)}},"start"),starting:h,unavailable:b,
confirmIdle:o(async()=>{let w=hn(e),E=await Cy(r,w),k=hn(e);return s.current||iu(E)?iC:w&&!rc(w,E)||k&&!rc(k,E)?k?.error||w?.error||gn:Os(E)?null:E.error},"confirmIdle"),updateBlock:b||(p?null:gn)}}o(
au,"useInstall");function aC(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(aC,"nodeState");var Ny=["firmware","devmode","devicecli","hardware"],lC=["profile","toolchain",...Ny],cC={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Gs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Yi(e){let[t,n]=K(()=>({...We(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return ve(e,"setup",l),l}),"update")]}o(Yi,"useSetupMemory");function dC(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(dC,
"toolchainState");function Qi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?aC(s.node).ok?dC(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return lC.map(c=>({id:c,title:cC[c],hardware:Ny.includes(c),manual:c in Gs,state:l[c],
complete:l[c]==="done"}))}o(Qi,"computeSteps");var Ls={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var pC=66e4;function uC(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(uC,"needsClaude");function fC(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(fC,"signInError");function lu({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=K([]),l=F(null);fe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await yt(ci,{},pC);if(u?.claude_login?.signed_in!==!0)throw new Error(fC(u));let m=l.current;if(m?.scope!==p)return;O.notify({kind:"success",message:"Si\
gned in to Claude"}),await m.onSignedIn()}catch(u){l.current?.scope===p&&O.notify({kind:"error",message:Je(u,"sign in to Claude")})}finally{i(u=>u.filter(m=>m!==p))}},"signIn")}}o(lu,"useClaudeSignIn");
function mC(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ls[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ls[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>O.navigate(Xo),"onClick"),children:"Repair"}}}o(mC,"ban\
nerParts");function cu({step:e,profile:t,signIn:n}){let{text:r,button:s}=mC(e,uC(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("span",{children:r}),
a(j,{...s,size:"sm",variant:"outline"})]})}o(cu,"RepairBanner");var By=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Ry=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Fs="Restart Hermes to load the updated plugin.";function hC(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(hC,"requireAnswer");function Mo({owner:e,route:t,revision:n}){return e===_e()&&En(e,t,n)}o(Mo,"bindingCurrent");function Vr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Vr,"repairable");async function My(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Mo(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await O.requestProfile(s,t,n,r):await O.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(My,"readAt");async function ut(e,t,n,r){
return hC(await My(e,t,n,r))}o(ut,"requestAt");async function sc(e){return!!(await ut(e,Nt,{sync:!1})).restart_needed}o(sc,"restartNeeded");async function Vi(e){let t=zt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await ut(n,Hn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ye(c).notLoaded)throw c}let i=((typeof O.profileRoutes=="function"?await O.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(tt(d)===Me)-+(tt(c)===Me)),l=!1;for(let c of i){if(r&&tt(c)!==Me)continue;let d={owner:e,revision:t,route:c},
p;try{p=await ut(d,Hn)}catch(u){if(ye(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&tt(c)===Me};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>tt(d)===Me),null,...i.filter(d=>tt(d)!==Me)]){let d={owner:e,revision:t,route:c};try{let p=await ut(d,Nt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=tt(c)??p.profile?.name??e.profile,m=i.find(h=>h.connectionId===(e.connectionId??"local")&&h.targetProfile===u&&h.profile===(c?.profile??e.profile));return{...d,activationRoute:m,
data:{state:"legacy",status:p}}}}catch(p){if(!ye(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Vi,"readFirstRun");async function du(e,t=!1){let n=await Vi(
_e());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await My(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(du,"studioModels");var Ji={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},gC={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Py(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(Py,"componentState");function bC(e,t,n){return e.state==="offline"?"Offline":e.state===
"error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state===
"done"?"Verifying":n===null?"Installing":"Installing "+n+"%"}o(bC,"statusLabel");function pu({flow:e,onBuild:t}){let[n,r]=K(!1),[s,i]=K(!1),[l,c]=K(""),d=F(null),{data:p,progress:u,retry:m}=e,h=Object.
keys(Ji).find(v=>Py(u,v)==="failed"),g=Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,b=e.state==="error"||e.state==="offline",x=bC(e,h,g);T(()=>{if(!n)return;let v=o(C=>{d.current?.contains(
C.target)||r(!1)},"close");return document.addEventListener("pointerdown",v),()=>document.removeEventListener("pointerdown",v)},[n]);let y=o(async v=>{i(!0),c("");try{await v(),e.reload()}catch(C){c(C.
message)}finally{i(!1)}},"act"),A=o((v,C,M=!1)=>a("button",{type:"button",disabled:s||M,onClick:o(()=>{y(C)},"onClick"),children:v},v),"action"),w=u?.state==="cancelled",E=h&&u.run.components[h].error,
k=l||e.error||m&&(E||!w&&u.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:o(v=>{v.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(b||m),onClick:o(()=>r(
!n),"onClick"),children:[a(G,{name:b||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(G,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[a("progress",{max:100,value:g??void 0,"aria-label":"Game tools installed"}),...Object.entries(Ji).map(([v,C])=>{let M=Py(u,v);return f("div",{children:[C,a("span",{"data-state":M,children:gC[M]})]},
v)}),k&&a("p",{role:"alert",children:k}),b?a("button",{type:"button",onClick:e.reload,children:"Check again"}):m?A(h&&!w?"Retry "+Ji[h]:"Resume install",()=>e.request("retry_install")):u?.state==="run\
ning"&&u.run_id===p.operation&&A("Pause",e.cancel,!!u.cancel_requested_at),Vr(p)&&A("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(pu,"InstallStatus");var ic=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Jr="update",bn="updatePending",xC=3e5;function nn(e,t,n,r){return e.route?O.requestProfile(
e.route,t,n,r):O.request(t,n,r)}o(nn,"requestOn");async function uu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=O.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return null;let s=(await O.profileRoutes().catch(()=>[])??[]).find(i=>tt(i)===t);return s?{route:s,profile:t}:
null}o(uu,"installTarget");async function ac(e=!1){let t=_e(),n=xt();if(n)return{route:n.route,profile:Me,owner:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await O.profileRoutes()??[]).find(i=>tt(i)===Me&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Me,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(ac,"studioReloadTarget");var yC=new Set(["starting","working","waiting","streaming"]);async function xn(e){
if(!e)return[];let t=await nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>yC.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(xn,"busyChats");function zs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(zs,"busySentence");function _y(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===$||n?.key===$)??null}o(_y,"pluginRow");async function lc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(lc,"refreshDesktopHalf");async function wC(e){if(e.owner&&e.owner!==_e())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof O.profileRoutes!="function")return!1;
let i=tt(t)??e.profile??s.profile;if(t=(await O.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&tt(c)===i),!t||s!==_e())return!1}let n=o(s=>O.requestProfile(t,"plugins.manage",{action:"\
toggle",name:$,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(wC,"reloadStudio");async function Ty({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Me&&e.profile!==Me){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await nn(e,Pa,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await wC(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Ty,"loadIntoStudio");async function cc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:m=2e3,checkTries:h=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await nn(e,"plugins.manage",{action:"update",name:$,...n},xC)}catch(w){let E=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:E}):{kind:"partial",error:`Hermes's answer was lost (${E}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await Ty({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:m,checkTries:h});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await lc()}}o(cc,"runUpdate");async function dc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Ty({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await lc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(dc,"runReload");async function vC(e){let{status:t}=e.data,n=tt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Me)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Fs);let s={profile:n,route:r},i=await dc({install:null,studio:s,busy:o(()=>xn(s),"busy"),loadedNow:o(()=>{if(!Mo(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await ut({...e,route:r},Yn,{action:"status"});return Os(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:gn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(zs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Fs)}o(vC,"activate");function Iy({binding:e,reload:t}){let[n,r]=K(!1),[s,i]=K(""),l=o(async()=>{r(!0);try{await vC(e),Mo(e)&&t()}catch(c){Mo(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>O.navigate(Zo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(Iy,"LegacyGateway");var pc=o(e=>"pendingProviderDefault:"+e,"key");function Dy(e,t,n,r,s){let i=We(e,pc(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:We(e,"buildModel")};if(!ve(e,pc(t),c))throw new Error("Could not save model preferences.");return l}o(Dy,"stagePre\
ference");function Xr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=We(e,pc(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(We(e,"buildModel"))===JSON.stringify(r.before)&&Pp(e,r.
pick),ve(e,pc(t),null))}o(Xr,"reconcilePreference");function cr({id:e,label:t}){let n=Al(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(cr,"ProviderLogo");function Oy({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=K(null),d=e.map(w=>({...w,studio:is(t,w.provider)})).filter(w=>w.studio?.authenticated&&w.studio.models?.length),p=l?
d.find(w=>w.provider===l.provider):d[0],u=p?.studio,m=l?u?.models.includes(l.model)?l.model:"":u?.models[0],h=u?.capabilities?.[m],g=!m||Or(h)?[]:Gr(h),b=l?.effort??"",x=m&&(!b||g.some(([w])=>w===b)),
y=o(()=>{if(!x)return;let w={provider:p.provider,model:m,...b?{effort:b}:{}};c(w),n(w)},"submit"),A=o(w=>{let E=d.find(k=>k.provider===w);c({provider:w,model:E.studio.models[0]})},"chooseProvider");return f(
Ve,{children:[a("h2",{children:"Model defaults"}),d.length?f(Ve,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:p?.provider??"",onChange:w=>A(w.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(w=>f("option",{value:w.provider,children:[w.label," · ",w.profile]},w.provider))]})]}),u&&f("label",{className:"cs-fr-field",
children:["Default model",f("select",{value:m,onChange:w=>c({provider:p.provider,model:w.target.value}),children:[!m&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(w=>a("op\
tion",{value:w,children:Ks(w)},w))]})]}),!!m&&(!!g.length||!x)&&f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([w,E])=>a("button",{"aria-pressed":w===b,onClick:()=>c({provider:p.provider,model:m,effort:w}),children:E},w))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(Oy,"ProviderDefaults");var js={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},fu=o(e=>`${js[e.kind]}\
 · ${e.profile}`,"sourceLabel"),Us=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Gy=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function uc({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=K(null),[d,p]=K({}),[u,m]=K({}),[h,g]=K(null),[b,
x]=K(null),[y,A]=K(""),[w,E]=K(""),[k,v]=K(!1),[C,M]=K(0),[P,N]=K(null),[S,L]=K(!1),[_,R]=K(!1),B=F(null);T(()=>{if(!s)return;let Q=!0;return c(null),g(null),p({}),m({}),A(""),N(null),E(""),L(!1),R(!1),
n().then(H=>{if(H)throw new Error(Fs);return Q&&t("manage_providers")}).then(H=>{if(H){if(!H.visit)throw new Error(Fs);if(!Q){i&&Gy(t,H.visit);return}return Xr(e,H),B.current=H.visit,L(!0),t("discover\
_providers",{visit:H.visit,connections:!0}).then(q=>{Q&&(Array.isArray(q.connections)&&g({...q,session:H.session}),x(q.model_revision),c(q.providers))})}}).catch(H=>{Q&&E(H.message)}),()=>{Q=!1,i&&B.current&&
Gy(t,B.current),B.current=null}},[t,C,s]);let I=o(Q=>Q.sources.find(H=>H.id===u[Q.provider])??Q.sources.find(H=>H.kind!=="unavailable")??Q.sources[0],"sourceFor"),D=(l??[]).filter(Q=>d[Q.provider]).map(
I).filter(Q=>Q.kind!=="unavailable"),z=D.flatMap(Q=>Q.models.map(H=>({source:Q.id,model:H}))),W=z.find(Q=>JSON.stringify(Q)===y),X=o(async Q=>{let H=B.current;if(H){v(!0),E("");try{Q==="skip_providers"?
await t(Q,{visit:H}):await t(Q,{visit:H,source:P?.source,sources:D.map(q=>q.id),default_model:W?{...W,revision:b}:null},Q==="provider_sign_in"?315e3:void 0),B.current===H&&(B.current=null,L(!1)),r()}catch(q){
E(q.message),N(q.code==="SIGN_IN_REQUIRED"?q:null),q.code==="PROVIDERS_REOPENED"&&R(!0)}finally{v(!1)}}},"perform"),Y=o(()=>{N(null),_||E("")},"revise");return{rows:l,picked:d,model:y,setModel:A,error:w,
busy:k,login:P,opened:S,sourceFor:I,selected:D,opts:z,choice:W,perform:X,inventory:h,visit:B,request:t,onDone:r,toggle:o(Q=>{Y(),p({...d,[Q]:!d[Q]})},"toggle"),pickSource:o((Q,H)=>{Y(),m({...u,[Q]:H})},
"pickSource"),reload:o(()=>{Y(),M(Q=>Q+1)},"reload")}}o(uc,"useProviderPicker");var mu="claude-subscription-directsdk-experimental",gu=o(e=>js[e.method]??js[e.kind]??"Hermes","label"),bu=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),Ly=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),kC=o(e=>Ly(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function fc(e){let t=e.method==="shared_oauth"?"default":$;O.navigate(
Ba(kC(e),t,Xt()))}o(fc,"openProvider");function Fy(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o(Fy,"sourceFor");function AC({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=K(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return f(Ve,{children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),f("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=Fy(d,{...n,...t}),u=t[d.provider]===p.id;return f("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(cr,{id:d.provider,label:d.label}),f("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:bu(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:m=>r(d,m.
target.value,!0),children:d.sources.map(m=>f("option",{value:m.id,children:[bu(m)," · ",gu(m)]},m.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:gu(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&f("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(AC,"Selecti\
on");function hu({row:e,action:t,skip:n,status:r,retry:s}){return f("div",{className:"cs-fr-row cs-fr-act",children:[a(cr,{id:e.provider,label:e.label}),f("div",{children:[a("strong",{children:e.label}),
a("small",{children:[gu(e),bu(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),f("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(hu,"Account");function mc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Ue(),u="providerSelection:"+s.session,[m,h]=K(s),[g,b]=K(()=>We(e,u,{})??{}),[x,y]=K({}),[A,w]=K(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[E,k]=K([]),[
v,C]=K(null),[M,P]=K([]),[N,S]=K(!1),[L,_]=K(!1),[R,B]=K(""),I=F(!1),[D,z]=K(0),W=l.current,X=o(()=>l.current===W&&!!W,"current"),Y=o((J,se={},V)=>{if(!X())throw new Error("Provider setup changed.");return i(
J,{visit:W,connections:!0,...se},V)},"call"),Q=o(async J=>{if(!(I.current||!X())){I.current=!0,_(!0),B("");try{await J()}catch(se){X()&&B(se.message)}finally{I.current=!1,_(!1)}}},"run"),H=m.providers,
q=H.map(J=>({...J,...Fy(J,{...x,...g})})).filter(J=>J.id===g[J.provider]&&J.kind!=="unavailable"),ae=o((J,se,V=!1)=>{V&&y({...x,[J.provider]:se});let ne={...g};se&&(!V||g[J.provider])?ne[J.provider]=se:
delete ne[J.provider],b(ne),ve(e,u,ne)},"change"),de=o(async()=>{let J=await Y("discover_providers");return X()&&h(J),J},"scan"),re=o(async(J=!1)=>{let se=await du(s.session,J);return X()&&(P(se),z(V=>V+
1)),se},"catalog");T(()=>{A==="accounts"&&Q(()=>re())},[]),T(()=>{if(!D||L||A!=="defaults"&&A!=="accounts")return;let J=!0,se=setTimeout(async()=>{if(!(!X()||I.current))try{let V=await du(s.session);J&&
X()&&!I.current&&P(V)}catch{}},5e3);return()=>{J=!1,clearTimeout(se)}},[D,L,A,W]);let Ae=o(async J=>{try{let se=_e(),V=J?Dy(e,s.session,W,J,N):null,ne=await Y("finish_providers",{preference_id:V,default_model:J&&
!N?{provider:J.provider,model:J.model,revision:m.model_revision}:null});X()&&V&&Xr(e,{session:s.session,provider_finish:{visit:W,id:V}}),X()&&ne.provider_ids&&mi(se,ne.provider_ids)}catch(se){throw J&&
se.code==="IMPORT_CONFLICT"&&S(!0),se}X()&&(ve(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[$,"models"]}),c())},"done"),U=o(async(J,se=!1)=>{if(["native","existing"].includes(J.kind)&&(se&&J.
plugin===mu&&await n(ci,{},66e4),!is(await re(J.kind==="native"),J.provider)?.authenticated))throw new Error("Sign in to "+J.label+" in HermRetro.");let V=se&&J.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await Y(V,{sources:[J.id],source:J.id,stage:!0,profile:J.profile,studio_provider:J.provider},se?315e3:void 0),X()&&(b(ne=>{let le={...ne};return delete le[J.provider],ve(e,u,le),le}),h(
ne=>({...ne,connections:[...ne.connections.filter(le=>le.provider!==J.provider),J]})),k(ne=>ne.filter(le=>le.id!==J.id)))},"connect"),Z=o(async()=>{await de(),S(!1),w("defaults"),await re(!0)},"defaul\
ts"),oe=o(async()=>{if(!q.length)return Ae();w("connect"),k(q);let J=[];for(let se of q)if(!["plugin","native","sign_in"].includes(se.kind))try{await U(se)}catch(V){J.push(se.label+" · "+V.message)}J.
length?B(J.join(" ")):q.some(se=>["plugin","native","sign_in"].includes(se.kind))?await de():await Z()},"start"),ke=o(async J=>{await Y("enable_provider_plugin",{sources:[J.id]},24e4);let se=await de();
if(C(null),!X())return;let V={...g},ne=!1,le=E.map(me=>{if(me.kind!=="plugin")return me;let qe=se.providers.find(ze=>ze.provider===me.provider)?.sources??[];if(me!==J&&qe.some(ze=>ze.id===me.id))return me;
let Re=qe.filter(ze=>me.plugin_source&&ze.plugin_source===me.plugin_source);return Re.length!==1||["plugin","unavailable"].includes(Re[0].kind)?(delete V[me.provider],ne=!0,me):(V[me.provider]=Re[0].id,
{...me,...Re[0]})});if(b(V),ve(e,u,V),ne)throw w("select"),new Error("Review the changed provider connections.");k(le)},"enable"),he=o(J=>{if(J.kind==="existing")return{label:"Check again",run:o(()=>Q(
()=>U(J)),"run")};if(J.kind==="plugin")return{label:"Enable plugin",run:o(()=>C(J),"run")};if(J.kind==="native"&&J.plugin!==mu)return{label:"Open Hermes",run:o(()=>fc(J),"run")};let se=["native","sign\
_in"].includes(J.kind);return{label:se?"Sign in":"Import",run:o(()=>Q(()=>U(J,se)),"run")}},"actionFor"),Oe=o(()=>{ve(e,u,{}),d("skip_providers")},"skip");return f("section",{className:"cs-fr-provider\
s","aria-label":"Model providers",onKeyDown:J=>{J.key!=="Escape"&&J.stopPropagation()},children:[a("fieldset",{disabled:L||t.busy||!X(),children:v?f(Ve,{children:[a("h2",{children:"Enable provider plu\
gin?"}),f("div",{className:"cs-fr-one",children:[a(cr,{id:v.provider,label:v.label}),f("div",{children:[a("strong",{children:v.plugin}),f("small",{children:[v.profile," → HermRetro"]})]})]}),f("div",
{className:"cs-fr-actions",children:[a("button",{onClick:()=>C(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>Q(()=>ke(v)),children:"Enable in HermRetro"})]})]}):A==="sele\
ct"?f(Ve,{children:[a(AC,{rows:H,sources:x,warnings:m.skipped_profiles??[],selected:g,change:ae}),f("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!H.length&&
!q.length,onClick:()=>Q(oe),children:Us(H,q)}),a("button",{onClick:()=>Q(de),children:"Refresh"}),a("button",{onClick:()=>fc({}),children:"Hermes Accounts"}),m.connections.length?a("button",{onClick:()=>w(
"accounts"),children:"Back"}):a("button",{onClick:Oe,children:r?"Close":"Skip for now"})]})]}):A==="connect"?f(Ve,{children:[a("h2",{children:"Connect providers"}),f("div",{className:"cs-fr-list",children:[
m.connections.filter(J=>!E.some(se=>se.provider===J.provider)).map(J=>a(hu,{row:J,status:"Imported"},J.provider)),E.map(J=>a(hu,{row:J,action:he(J),retry:J.kind==="native"?()=>Q(()=>U(J)):null,skip:()=>{
ae(J,null),k(E.filter(se=>se!==J))}},J.id))]}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!E.length,
onClick:()=>Q(Z),children:"Choose defaults"}),a("button",{onClick:()=>Q(()=>Ae()),children:"Finish later"}),R&&a("button",{onClick:()=>fc(E[0]??{}),children:"Hermes Accounts"})]})]}):A==="accounts"?f(
Ve,{children:[a("h2",{children:"Model providers"}),a("div",{className:"cs-fr-list",children:m.connections.map(J=>{let V=is(M,J.provider)?.authenticated?"Connected":"Check connection",ne=o(()=>J.plugin===
mu?Q(async()=>{await n(ci,{},66e4),await re(!0)}):fc(J),"reconnect");return a(hu,{row:J,status:V,action:{label:Ly(J)?"Manage key":J.method==="local"?"Manage endpoint":"Sign in again",run:ne}},J.provider)})}),
f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Import providers"}),a("button",{onClick:()=>Q(()=>re(!0)),children:"Refresh"}),a("button",{className:"cs-fr-p\
rimary",onClick:()=>Q(Z),children:"Choose defaults"}),a("button",{onClick:()=>Q(()=>Ae()),children:r?"Done":"Continue"})]})]}):a(Oy,{localOnly:N,connections:m.connections,models:M,save:J=>Q(()=>Ae(J)),
refresh:()=>Q(()=>re(!0)),back:()=>w(m.connections.length?"accounts":"select")})}),L&&a("small",{role:"status",children:"Checking providers…"}),(R||t.error)&&a("p",{role:"alert",children:R||t.error}),
R&&a("button",{disabled:L,onClick:t.reload,children:"Rescan providers"})]})}o(mc,"ProviderConnections");function hc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){un(n);let[l,c]=K(""),d=uc({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(mc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:m,setModel:h,error:g,busy:b,login:x,sourceFor:y,selected:A,opts:w,choice:E,perform:k,toggle:v,pickSource:C,reload:M,opened:P}=d,N=(p??[]).filter(S=>S.label.
toLowerCase().includes(l.trim().toLowerCase()));return f("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(S=>c(S.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:N.map(S=>{let L=y(S),_=!!u[S.provider];return f("div",{className:"cs-fr-row","data-picked":_||void 0,children:[a(cr,{id:S.provider,label:S.
label}),f("div",{children:[a("strong",{children:S.label}),S.sources.length>1?a("select",{"aria-label":`Source for ${S.label}`,disabled:b,value:L.id,onChange:o(R=>C(S.provider,R.target.value),"onChange"),
children:S.sources.map(R=>a("option",{value:R.id,children:R.profile},R.id))}):a("small",{children:L.profile})]}),a("small",{title:L.reason||void 0,children:js[L.kind]}),a("button",{type:"button",disabled:b||
L.kind==="unavailable","aria-label":`${_?"Remove":"Add"} ${S.label}`,"aria-pressed":_,onClick:o(()=>v(S.provider),"onClick"),children:L.kind==="unavailable"?"–":_?"✓":"+"})]},S.provider)})}),p&&!N.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!g&&a("p",{role:"status",children:"Finding providers…"}),!!w.length&&f("label",{className:"cs-fr-model",
children:["Default model",f("select",{value:E?m:"",disabled:b,onChange:o(S=>h(S.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...w.map(S=>a("option",{value:JSON.
stringify(S),children:S.model},JSON.stringify(S)))]})]}),g&&a("p",{role:"alert",children:g}),f("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:b||!P,onClick:o(
()=>{k("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:b||!P||p.length>0&&!A.length,onClick:o(()=>{k("import_providers")},"onClick"),
children:Us(p,A)}),g&&a("button",{type:"button",disabled:b,onClick:M,children:"Refresh"}),a("button",{type:"button",disabled:b||!P,onClick:o(()=>{k("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(hc,"ProviderPicker");var Po=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
max-height:30vh}}`;var SC=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],zy={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function EC({
manifest:e,begin:t,busy:n}){return f("div",{className:"cs-fr-intro",children:[...SC.map(([r,s])=>f("section",{children:[a("h2",{children:r}),a("p",{children:s})]},r)),f("div",{className:"cs-fr-spec",children:[
e&&a("span",{children:`${Vt(e.bytes,{approx:!0})} download · ${Vt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:n,onClick:t,children:"Setup HermRetro"})]})]})}o(
EC,"Welcome");function xu({flow:e,ctx:t}){let[n,r]=K(!1),[s,i]=K(""),l=o(async g=>{if(!n){r(!0),i("");try{await g(),e.reload()}catch(b){i(b.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,
u=Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,m=p?.active?.length?p.active:p?.current?[p.current]:[],h=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scene":c,
children:[a("style",{children:Po}),a(Xe,{quiet:!0,children:zy.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:h&&u!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,u))/100)}:
void 0,children:[a("style",{children:Po}),a(kr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Ry}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:By,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(EC,{manifest:d.manifest,busy:n,begin:o(()=>l(()=>e.
request("begin")),"begin")}):c==="legacy"?a(Iy,{binding:e.binding,reload:e.reload}):h&&d.provider_decision==="pending"?a(hc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.
reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:zy[c]??(h?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),
h&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),Vr(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onCli\
ck"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&
a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&a("p",{role:"alert",children:s}),h&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"stat\
us",children:e.retry?p.error||"Installation paused":m.length?`Installing ${m.map(g=>Ji[g]??g).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u===null?"":
`${u}%`}),a("progress",{max:100,value:u??void 0,"aria-label":"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume inst\
all"}):p.state==="running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(xu,"FirstRunScreen");var CC=new Set(["failed","cancelled","interrupted"]),jy="Restart Hermes to finish.",Xi=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),KC={state:"checking"},Ws=null;function Zi(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Zi,"canDraft");function yu(e,t,n){let r=!!(Zi(
t)&&t.studio_route&&t.build_ready&&!Xi(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&mi(e,t.provider_ids),{buildReady:r,arrived:r}}o(yu,"buildAccess");function wu(e){let t=ce(O.state.
gateway),n=ce(zt),r=ce(Oa),s=F(null),[i,l]=K(null),[c,d]=K(0),p=De(()=>d(k=>k+1),[]),u=De(async(k,v={},C)=>{let M=s.current;if(!M||M.owner!==r)throw new Error("Reconnect to the current studio.");let{session:P,
operation:N,snapshot:S}=M.data;if(k==="maintain"&&(!M.data.studio_route||!M.data.completed||(await xn(M)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return ut(
M,Hn,{session:P,operation:N,snapshot:S,...v,action:k},C)},[r]),m=De(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return sc(s.current)},[r]),h=F(null),g=F(null),
b=F(null);T(()=>{let k=!0,v,C,M=o(S=>{k&&l({owner:r,revision:n,...S})},"publish"),P=o(S=>{k&&(v=setTimeout(N,S))},"later");async function N(){let S=!1,L=!1;try{let _=C?{...C,data:await ut(C,Hn)}:await Vi(
r);if(!k)return;s.current=_;let R=_.data;if(Xr(e,R),C){let W=C.data;if(_.data.installation===W.installation&&_.data.state===W.state&&_.data.snapshot===W.snapshot&&_.data.studio_route===W.studio_route&&
_.data.session===W.session&&_.data.operation===W.operation){M({state:"error",data:R,...yu(r,R),error:C.problem||"Studio verification could not be confirmed."}),P(4e3);return}C=null}let B=R.state;if((B!==
"ready"||!R.studio_route)&&(Ws=null),B==="ready"&&R.studio_route){mi(r,R.provider_ids),Ws={owner:r,revision:n,data:R},M({data:R,state:B,arrived:!!(R.session&&h.current===R.session)}),P(3e4);return}if([
"welcome","conflict","legacy","repair_profile"].includes(B)){M({data:R,state:B,shown:_}),P(4e3);return}if(!R.completed&&R.session&&R.provider_decision!=="legacy"&&(h.current=R.session),B==="recover"||
B==="installing"&&R.profile_state==="missing"){M({data:R,state:"profile"}),await u("profile"),P(0);return}if(B==="verify"||B==="connect"){if(_.stale){M({data:R,state:"error",error:jy}),P(1800);return}
M({data:R,state:"connect"}),R.studio_route&&(S=!0,await u("verify")),P(R.studio_route?0:1800);return}if(!["installing","repair"].includes(B))throw new Error("Reconnect to the updated HermRetro plugin.");
let I=(await ut(_,Yn,{action:"status"})).install;if(!k)return;if(!I||typeof I.state!="string")throw new Error("The installer could not be reached.");let D=I.state==="running"||I.elsewhere||I.worker_left;
if(!D&&B==="repair"&&!R.repair_paused&&g.current!==R.operation){g.current=R.operation;let W=await u("retry_install",{automatic:!0});g.current=W.operation??R.operation,P(0);return}if(!D&&B==="installin\
g"&&(!R.admitted||I.run_id!==R.operation)&&(I=(await u("install")).install,!k))return;let z=!D&&(CC.has(I.state)||B==="repair");if(_.stale&&I.state==="done"&&!D&&!z&&!Xi(R)){M({data:R,state:"error",error:jy}),
P(1500);return}if(M({data:R,state:"installing",progress:I,retry:z,...yu(r,R)}),Zi(R)&&R.image_decision==="pending"){L=!0,await u("skip_image"),P(0);return}if(Zi(R)&&R.studio_route&&R.build_ready===!1&&
!Xi(R)&&I.state!=="done"&&I.run_id===R.operation&&!I.worker_left&&b.current!==R.operation&&["gbdk","cli"].every(W=>I.run?.components?.[W]?.state==="done")){await u("verify_build"),b.current=R.operation,
P(0);return}if(z){P(4e3);return}I.state==="done"&&R.studio_route&&!Xi(R)&&!D?(S=!0,await u("verify"),P(0)):P(R.build_ready===!1&&!Xi(R)?500:1500)}catch(_){if(_.code==="SETUP_CHANGED"||_.code==="INSTAL\
L_IN_PROGRESS")P(1500);else if(k){Ws=null;let R=s.current,B=R?.owner===r&&R.revision===n?R.data:null,I=yu(r,B,_.code);l(D=>D?.owner===r&&D.revision===n&&!S&&!L&&D.state==="installing"&&D.data.session===
B?.session&&D.data.operation===B?.operation&&D.data.installation===B?.installation&&D.data.snapshot===B?.snapshot&&D.buildReady===I.buildReady?D:{owner:r,revision:n,state:"error",error:_.message,data:B,
...I}),S&&(!_.answered||I.buildReady)&&(C={...R,problem:_.message}),(!S||C)&&P(4e3)}}}return o(N,"tick"),t==="open"&&N(),()=>{k=!1,clearTimeout(v)}},[t,r,n,c,u]);let x=i?.owner===r&&i.revision===n,y=!i&&
Ws?.owner===r&&Ws.revision===n,A=x?i:y?{data:Ws.data,state:"ready"}:KC,w=!x&&i?.state==="ready",E=x?s.current:null;return{...A,reconciling:w,state:t==="open"||A.state==="ready"?A.state:"offline",request:u,
reload:p,restartNeeded:m,binding:E,read:E?(k,v,C)=>ut(E,k,v,C):null,adopt:o(()=>ut(A.shown,Hn,{action:"adopt",session:A.data.session,snapshot:A.data.snapshot,adoptable:A.data.adoptable}),"adopt"),cancel:o(
async()=>{let k=s.current;if(!k||A.progress?.run_id!==k.data.operation)throw new Error("This install changed.");await ut(k,Yn,{action:"cancel",run_id:k.data.operation}),p()},"cancel")}}o(wu,"useFirstR\
un");function vu(e,t,n){let[r,s]=K(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Id(e,t,n)}finally{s(!1)}}},"send")}}o(vu,"useSendPrompt");function NC({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=vu(e,t,n);return f("div",{className:"cs-actions",children:[f(j,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(G,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Qo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(NC,"PromptActions");function Uy({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(NC,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Uy,"PromptBlock");var ku="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function qy({step:e,update:t}){return e.state==="done"?a(j,{onClick:o(()=>t({[Gs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(j,{onClick:o(()=>t({[Gs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(G,{name:"check",size:14}),"I've done this"]})}o(
qy,"Confirm");function $y({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(At,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(fn,{ctx:e,href:Rs.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(qy,{step:t,update:n})]})]})}o($y,"FirmwareBody");function Wy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Wy,"Keys");function Hy({step:e,update:t}){return f("div",{className:"cs-content",children:[a(At,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Wy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Wy,{keys:["⌘","I"]})]}),a(Wr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
G,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(qy,{step:e,update:t})})]})}
o(Hy,"DevModeBody");function Yy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(At,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Wr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(At,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Ib,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(fn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Uy,{ctx:e,chat:r,label:"Install in chat",prompt:ku})]}):a(Wr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Yy,"DeviceSoftwareBody");var BC=["Detect the device","Stream","Flash a cartridge","Capture"];function Qy({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(At,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:BC.map(n=>a(Tb,{tone:t?"good":"",children:n},n))}),a(Wr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(j,{onClick:o(()=>O.navigate(Xo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(G,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Qy,"HardwareBody");var Au="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Su({status:e,removeTools:t}){let n=Ue(),[r,s]=K("idle"),i=Xa(),l=o(async()=>{if(_t()){
O.notify({kind:"error",message:ln}),s("idle");return}s("working");try{let c=t?await t():(await jt(li,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");O.notify({kind:"\
success",message:`Downloaded tools removed (${Vt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ye(c);O.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:ho})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Su,"useRemoveTools");function Vy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Su({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Au}),a(j,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Vy,"RemoveTools");function gc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(gc,"ImageKeyForm");var rn=o(e=>e.status==="ready","readyImage"),bc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Jy=o(e=>e.default??e.models[0]?.id??"","defaultModel");function xc({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=K(null),[i,l]=K(null),[c,d]=K(null),[p,u]=K(""),[m,h]=K(null),[g,b]=K({}),[x,y]=K(""),[A,w]=K(!1),[E,k]=K(0),v=F(null);T(()=>{if(!t)return;let S=!0;return s(null),l(null),h(null),
b({}),y(""),e("image_options").then(L=>{S&&(v.current=L.selected,s(L.providers),l((L.providers.find(_=>_.id===L.selected.provider&&rn(_))??(n?L.providers.find(rn):null))?.id??null))},L=>{S&&y(L.message)}),
()=>{S=!1}},[e,E,t]),T(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(L=>{if(!S)return;let _=v.current.provider===i&&L.models.some(R=>R.id===v.current.model);d(L.models),
u(_?v.current.model:Jy(L))},L=>{S&&y(L.message)}),()=>{S=!1}},[e,i]);let C=o(async S=>{w(!0),y("");try{return await S()}catch(L){y(L.message)}finally{w(!1)}},"run"),M=o(async(S,L,_=e)=>{await _("image\
_select",{provider:S,model:L}),v.current={provider:S,model:L}},"select"),P=o((S,L=e)=>C(async()=>{let _;for(let B of S.keys)g[B]?.trim()&&(_=await L("image_key",{provider:S.id,name:B,value:g[B]}));if(!_)
return!1;s(_.providers),b({});let R=_.providers.some(B=>B.id===S.id&&rn(B));return R&&h(null),R}),"saveKeys"),N=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:m,
setAdding:h,keys:g,setKeys:b,error:x,busy:A,run:C,saveKeys:P,chosen:N,others:(r??[]).filter(S=>S!==N),reload:o(()=>k(S=>S+1),"reload"),choose:o(S=>C(async()=>{await M(i,S),u(S)}),"choose"),use:o((S,L=e)=>C(
async()=>(await M(S,Jy(await L("image_models",{provider:S})),L),l(S),!0)),"use")}}o(xc,"useImagePicker");function Xy({request:e,read:t,onDone:n,onCancel:r}){un(t);let[s,i]=K(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:m,adding:h,setAdding:g,keys:b,setKeys:x,error:y,busy:A,run:w,saveKeys:E,
chosen:k,others:v,reload:C}=xc({request:e}),M=o(S=>rn(S)?a("button",{type:"button",disabled:A,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):f("span",{children:[!!S.keys.length&&h!==S.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{x({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>O.navigate(Na),"onClick"),children:"Sign in"})]}),
"actions"),P=o(S=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(cr,{id:S.id,label:S.label}),a("strong",{children:S.label}),M(S)]},S.id),h===S.id&&a(gc,{row:S,keys:b,setKeys:x,busy:A,onSave:o(async()=>{
await E(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),N=o((S,L)=>L.length?[a("div",{className:"cs-fr-group",children:S},S),...L.flatMap(P)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(rn).length} ready`})]}),!l&&!y&&a(Xe,{quiet:!0,
children:"Finding image providers…"}),k&&f("div",{className:"cs-fr-one",children:[a(cr,{id:k.id,label:k.label}),f("div",{children:[a("strong",{children:k.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(S=>m(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:bc(S)},S.id))})]}),k&&!!v.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!k)&&a(
"div",{children:[...N("Ready",v.filter(rn)),...N("Needs setup",v.filter(S=>!rn(S)))]}),y&&a("p",{role:"alert",children:y}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!k||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:"Save"}),y&&a("button",{type:"button",disabled:A,onClick:C,children:"\
Refresh"}),a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"})]})]})}o(Xy,"ImagePicker");function Zy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return ut(e,Hn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Zy,"sender");function Zr({ctx:e,checks:t=!0}={}){let[
n,r]=K(null),[s,i]=K(""),[l,c]=K(!1),d=ce(O.state.connectionId),p=ce(O.state.profile),u=F(null),m=F(0),h=De(async()=>{let E=++m.current;try{let k=await Vi(_e()),v,C;t&&k.data.completed&&k.data.studio_route&&
(v=await ut(k,Nt,{sync:!1}),C=await ut(k,oi)),E===m.current&&(Xr(e,k.data),u.current=k,r({first:k.data,data:v,report:C}),i(""))}catch(k){E===m.current&&i(k.message)}},[t]);T(()=>(u.current=null,r(null),
h(),()=>{m.current++}),[h,d,p]);let g=De((...E)=>Zy(u.current)(...E),[]),b=o(async E=>{c(!0);try{await E(),await h()}catch(k){i(k.message)}finally{c(!1)}},"act"),x=De(()=>sc(u.current),[]),y=De(()=>ut(
u.current,li,{},12e4),[]),A=De((E,k,v)=>ut(u.current,E,k,v),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:h,request:g,read:A,act:b,removeTools:y,hold:o(()=>{let E=u.current;
return{request:Zy(E),removeTools:o(()=>ut(E,li,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(Zr,"useStudioSetup");var e0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var yc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${e0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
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
text-align:center;text-transform:uppercase}`;var t0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${ee}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var RC={firmware:$y,devmode:Hy,devicecli:Yy,hardware:Qy};function Eu({ctx:e}){let[t,n]=K(!1),[r,s]=K(!1),[i,l]=Yi(e),{state:c,error:d,busy:p,binding:u,connection:m,profile:h,refresh:g,request:b,read:x,
act:y,removeTools:A,restartNeeded:w}=Zr({ctx:e});T(()=>{n(!1),s(!1)},[m,h]);let E=u.current,k=E?.data.studio_route?ja(E.route,()=>u.current===E&&Mo(E)):void 0,v={data:c?.data,refetch:g},C={data:c?.report},
M=(c?.report?.components??[]).filter(N=>N.detected),P=Qi({backend:c?.data?"ok":"checking",status:v,doctor:C,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:yc+t0+
Po}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(
N=>`${N.label??N.id} ${N.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(j,{disabled:p,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Vr(c?.first)&&a(j,{disabled:p,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(hc,{ctx:e,request:b,read:x,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):a(j,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Xy,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(j,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Vy,{status:v,removeTools:A}),f("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...P.filter(N=>N.hardware).map(N=>f("section",{children:[a("h4",{children:N.title}),a(RC[N.id],{ctx:e,step:N,status:v,update:l,chat:k})]},
N.id))]})]})]})}o(Eu,"SetupSettings");function n0({status:e}){let t=e.data?.profile,[n,r]=K(!1),[s,i]=K(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await su(t),O.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(At,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Xe,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Xe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(n0,"StudioNeeded");function r0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(r0,"blockRetainedControls");function MC(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Yd(e)||r0(e)}o(MC,"blockRetainedKeys");function o0({shell:e}){if(!e.preparing)return a(PC,{shell:e});let t=We(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return a("div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(kr,{id:"platformer"}),a(Ha,{draftFocus:e.draftFocus,picker:n&&a("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(o0,"Build");function PC({shell:e}){let t=ue(()=>e.gameList.filter(s=>!Bt(s)),[e.gameList]);if(!e.retainingBuild&&
!xt()&&!e.ambientStudio)return a(n0,{status:e.status},"studio-needed");let n=a(Sy,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
r0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?MC:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(PC,"ConnectedBuild");var ea=new Map,eo=null,_C=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Cu(){eo=null;let e=[...ea];ea.clear();
for(let[t,n]of e){Le(t,s=>n.reduce(lg,s));let r=Ge.get()[t];r&&!r.busy&&r.heldPick&&er(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ms(t)}}o(Cu,"flushChat\
Events");function TC(e,t){let n=ea.get(e);if(n?n.push(t):ea.set(e,[t]),!_C.has(t.type)){eo&&eo.cancel(),Cu();return}if(!eo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Cu);eo={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Cu,50);eo={cancel:o(()=>clearTimeout(s),"cancel")}}}o(TC,"queueChatEvent");var IC=An();
function s0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;cg();let n=IC(e,()=>{dg(),eo?.cancel(),eo=null,ea.clear(),Wh()});if(t)for(let r of jh)n.add(t(r,
s=>{if(!n.active())return;let i=Yt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ki(i);return}TC(i,s)}}))}o(s0,"watchBuildChats");var i0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var a0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var l0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var c0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var d0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var p0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var u0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
)}`;var f0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var m0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var h0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var g0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var b0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var x0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var y0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",w0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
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
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${y0} / 6px 6px;box-shadow:inset 0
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
round:${y0}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var OC="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",v0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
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
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${OC};box-shadow:inset 0 0 0 1px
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
olumn}}`;var k0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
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
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function A0({game:e,prompt:t}){if(Bt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ds(n?e.session.storedId:"",t)}o(A0,"coverRequested");var S0={id:"build",label:"Build",
Page:o0,pad:"build",css:[Jm,u0,d0,x0,Ym,w0,m0,g0,i0,l0,h0,c0,a0,Qm,Zm,b0,p0,k0,v0,f0,Vm],register:o(e=>{s0(e),uh(e),zm(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":A0,"games.chatPromptRequested":A0,"emulator.presented":o(e=>qm(e),"emulator.presented"),"games.removed":o(e=>qh(e?.deleted),"g\
ames.removed")}};var E0="gameJobs",ta=be(null),Ku=new Set,_o=be({}),To=be(0),GC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},ro=o(e=>GC[e?.
kind]??"Working…","jobLabel"),ot=o(e=>e?.state==="running","running");function C0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&Nu(e,n.payload)}),t("plugin.hermretro.updates",()=>To.set(To.get()+1)))}o(C0,"watchJobs");function Nu(e,t){let n=_o.get()[t.id];_o.set({..._o.get(),[t.id]:t}),!ot(t)&&n?.state!==
t.state&&(To.set(To.get()+1),LC(t),FC(e,t))}o(Nu,"record");function LC(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";$n("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&$n("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(LC,"removed");function FC(e,t){to(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&O.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&O.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&no(e,t.id))}o(FC,"settle");function to(e){return ta.get()===null&&
ta.set(e.storage.get(E0,{})??{}),ta.get()}o(to,"started");function Bu(e,t){e.storage.set(E0,t),ta.set(t)}o(Bu,"keep");function no(e,t){let{[t]:n,...r}=to(e);Bu(e,r)}o(no,"forget");function Io(e){return to(
e),ce(ta)}o(Io,"useStarted");async function Fn(e,t,n){let r=qn();Bu(e,{...to(e),[r]:{method:t,params:n}}),Ku.add(r);let s;try{s=await Te(t,{...n,requestId:r})}catch(i){return i instanceof Sn||ye(i).notLoaded?
(no(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{zC(e,r)}return s?.ok===!0&&s.job?(Nu(e,s.job),{job:s.job}):(no(e,r),{error:s?.error||"The change could not start."})}o(Fn,"startJob");function zC(e,t){
Ku.delete(t);let n=to(e)[t];n&&Bu(e,{...to(e),[t]:{...n,sentAt:Date.now()}})}o(zC,"sent");function jC(e,t,n){return!Ku.has(t)&&(to(e)[t]?.sentAt??0)<n}o(jC,"couldSee");function wc(e,t,n){let r=Ue(),s=ce(
_o),i=ce(To),l=Io(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(ot)||(n??[]).some(u=>ot(u.job)),p=Ne({queryKey:[$,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Te(
hm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return T(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),m=p.data.askedAt??0,h=o(b=>!u.has(b)&&jC(e,b,m),"gone");for(let b of p.data.jobs)Nu(e,b);for(let b of Object.keys(to(e)))h(b)&&no(e,b);let g=Object.values(_o.get()).filter(b=>ot(b)&&
h(b.id));g.length&&(_o.set(Object.fromEntries(Object.entries(_o.get()).filter(([b])=>!g.some(x=>x.id===b)))),To.set(To.get()+1))},[p.data]),T(()=>{i&&(r.invalidateQueries({queryKey:[$,"games"]}),r.invalidateQueries(
{queryKey:[$,"gameBuildStatus"]}))},[i]),s}o(wc,"useJobs");function oo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&ot(r))??n}o(oo,"jobFor");function K0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=K(null),[l,c]=K("");async function d(p){c("");try{let u=await Te(fo,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Je(u,"sign in"))}}return o(d,"signIn"),T(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),f("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?f(Ve,{children:[s.userCode?f(Ve,{children:[a("code",{children:s.userCode}),a(Qo,{label:"Copy code",text:s.userCode}),a(fn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(j,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(j,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):f(Ve,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),f(fn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):f(Ve,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(fn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(K0,"GithubSetup");function vc({ctx:e,game:t,busy:n}){let[r,s]=K(!1),i=F(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),f(Ve,{children:[f(j,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(G,{name:"link-external",size:13}),"Share"]}),a(ht,{open:r,onOpenChange:s,children:r?a(HC,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(vc,"S\
hareButton");function N0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(N0,"size");function Ru({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>f("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(G,{name:l,size:14}):null,i]},s))})}o(Ru,"Choices");
function dr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(dr,"Row");function UC({game:e,report:t,github:n}){let r=Pr(e,!0),s=un(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&N0(i.reduce((d,p)=>d+p.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Qt,{disabled:!0,image:r,title:l}):a(G,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(G,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(G,{name:"shield",size:14}),
"No GitHub access"]})]})}o(UC,"GameSummary");function Mu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Mu,"setupProblem");function WC({files:e,changed:t,warnings:n}){let[r,s]=K(null),i=F(
null),l=r==="files"&&t?new Set(t):null;T(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[
f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(G,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(G,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(dr,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",N0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(WC,"ReviewDetails");function qC({ctx:e,result:t,close:n}){let r=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.version]}),f("div",{className:"cs-share-actions",children:[r.url?a(fn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{_n(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(j,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(j,{onClick:n,children:"Done"})]})]})}o(qC,"Result");var $C={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function HC({ctx:e,game:t,close:n,opener:r}){let s=wc(e,"share",[t]),i=Io(e),[l,c]=K(()=>Object.keys(i||{}).find(V=>i[V].params.id===t.id&&[ai,fo].includes(i[V].method))),
d=s[l],[p,u]=K(()=>i?.[l]?.params.kind||(i?.[l]?.method===fo?"publish":"export")),m=p==="publish",[h,g]=K({mode:"source",format:"folder"}),[b,x]=K(null),[y,A]=K(!1),[w,E]=K(null),[k,v]=K(!1),[C,M]=K(""),
[P,N]=K(!1),[S,L]=K(0),_=F(0),R=o(()=>L(V=>V+1),"refresh"),B=!!(l&&(!d||ot(d))),I=["installCli","installGit"].includes(d?.kind),D=d?.result&&!I?d.result:b?.settled?b:null;T(()=>{d?.state==="failed"?(M(
d.error?.error||"Try again."),c(null),A(!1),x(null)):I&&d?.state==="succeeded"?(c(null),R()):l&&!d&&!i?.[l]&&(c(null),M("Connection lost. Check the destination before retrying."))},[l,d,i,I]);async function z(V){
let ne=++_.current;N(!0),M("");try{if(m&&!V){let me=await Te(fo,{action:"status"});if(ne!==_.current)return;if(!me?.ok)throw new Error(me?.error||"Could not check GitHub setup.");if(E(me),!me.git||!me.
gh){x(null);return}}let le=await Te(ai,{...h,id:t.id,kind:p,action:"review"});if(ne!==_.current)return;if(!le||le.error){M(le?.error||"Could not review the game."),x(me=>me&&{...me,review:null});return}
m&&le.blocking?.some(Mu)?v(!0):m&&le.github?.signedIn&&v(!1),x(le),A(!!(V&&le.review))}catch(le){ne===_.current&&M(Je(le,"review the game"))}finally{ne===_.current&&N(!1)}}o(z,"review"),T(()=>(l||z(!1),
()=>{_.current+=1}),[p,S]);function W(V,ne){_.current+=1,N(!1),M(""),A(!1),x(le=>le&&{...le,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(le=>({...le,[V]:ne,...V==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(V)&&R()}o(W,"change");function X(){v(!1),x(V=>V&&{...V,blocking:V.blocking?.filter(ne=>!Mu(ne))}),R()}o(X,"signedIn");function Y(V){
V!==p&&(x(null),E(null),v(!1),A(!1),u(V))}o(Y,"tab");async function Q(V){N(!0),M("");let ne=V!=="confirm",le=await Fn(e,ne?fo:ai,ne?{action:V,id:t.id}:{action:V,id:t.id,kind:p,review:b.review});N(!1),
le.error?(M(le.error),A(!1),x(null)):c(le.job?.id||le.requestId)}o(Q,"begin");async function H(){try{let V=await Te(ai,{action:"cancel",id:t.id,requestId:l});V?.ok||M(V?.error)}catch(V){M(Je(V,"cancel\
 sharing"))}}o(H,"cancel");async function q(){let V=await e.os.pickOpenPath({directories:!0,title:"Export destination"});V&&W("destination",V)}o(q,"browse");function ae(V,ne,le,me){let qe=(y&&ne!=="bu\
mp"?le:h[ne])??le??"";return a(dr,{name:V,children:ne==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":V,value:qe,onChange:Re=>W(ne,Re.target.value)}),
f("button",{type:"button",onClick:()=>{q()},children:[a(G,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):me?a("select",{"aria-label":V,value:qe,onChange:Re=>W(ne,Re.target.value),
children:me.map(Re=>a("option",{value:Re,children:Re},Re))}):a("input",{"aria-label":V,value:qe,maxLength:ne==="changes"?300:void 0,onChange:Re=>W(ne,Re.target.value)})})}o(ae,"field");let de=b?.manifest,
re=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],Ae=b?.blocking||[],U=m&&w&&(!w.gh||!w.git||k),Z=U?Ae.filter(V=>!Mu(V)):Ae,oe=b?.warnings?.find(V=>V.code==="PUBLIC_HISTORY"),ke=(b?.
warnings||[]).filter(V=>V.code!=="PUBLIC_HISTORY"),he=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",Oe=h.format==="zip"?"Export ZIP":"Export folder",J=b?.review&&
(!m||y);function se(V){r.current?.isConnected&&(V.preventDefault(),r.current.focus({preventScroll:!0}))}return o(se,"restoreFocus"),f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:se,children:[f(lt,{children:[a(ct,{children:"Share game"}),!D&&!B?f(Ve,{children:[a(Ru,{label:"Destination",value:p,change:Y,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
D?a(qC,{ctx:e,result:D,close:n}):B?f("div",{className:"cs-share-result",role:"status",children:[$C[d?.step]||"Connecting…",d&&!I&&["starting","checking"].includes(d.step)?a(j,{variant:"outline",onClick:()=>{
H()},children:"Cancel"}):null,C]}):f(Ve,{children:[f("div",{className:"cs-share-body",children:[a(UC,{game:t,report:b,github:m}),a(dr,{name:"Contents",children:y?a("strong",{children:h.mode==="source"?
"Source":"Game only"}):a(Ru,{label:"Contents",value:h.mode,change:V=>W("mode",V),choices:[["source","Source"],["game","Game only"]]})}),de?a(dr,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,m?U?f(Ve,{children:[w.git&&w.gh&&re.length?a(dr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:V=>W("account",V.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),re.map(V=>a("option",{value:V,children:V},V))]})}):null,a(K0,{ctx:e,setup:w,install:Q,refresh:X})]}):b?.github?.signedIn?f(Ve,{children:[re.length>1&&!y?ae("Acc\
ount","account",b.github.login,re):f(dr,{name:"Account",children:["@",b.github.login]}),b.published||y?a(dr,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.
name),ae("License","license",b.licence,b.licenses),ae("Copyright","copyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||
h.changes),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(V=>a(dr,{name:"v"+V.version,children:f("code",{children:[V.commit.slice(
0,8)," · ",V.source?"Source":"Game only"]})},V.commit))]}):null]}):null:f(Ve,{children:[a(dr,{name:"Format",children:a(Ru,{label:"Format",value:h.format,change:V=>W("format",V),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.destination),ae("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,Z.map((V,ne)=>a("div",{role:"alert",children:V.message},
ne)),oe?a("div",{className:"cs-share-warn",children:oe.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(V=>a("div",{children:V},V))]}):null,de||ke.length?a(WC,{files:de,changed:m&&b.changed,warnings:ke}):null]},p),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(
!1):n,children:y?"Back":"Cancel"}),U?a("button",{type:"button",disabled:P,onClick:R,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:P||m&&b?.github?.signedIn&&
!h.changes?.trim()&&!C,onClick:()=>J?void Q("confirm"):void z(!0),children:[a(G,{name:m?"cloud-upload":"desktop-download",size:15}),P?"Checking…":J?m?he:Oe:m?"Review upload":"Review export"]})]})]})]})}
o(HC,"SharePanel");var B0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var R0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
white-space:nowrap}`;var M0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function pr(e,t={},n){try{return await Te(dm,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(pr,"askDevice");var Pu=be(0),_u=be(0),na=new Map,YC=["scanning","dispatching","flashing"],QC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},VC=o(
()=>Pu.set(Pu.get()+1),"followFlashes"),P0=o(()=>_u.set(_u.get()+1),"forgetDeviceStatus");function _0(e){e?.requestId&&na.set(e.requestId,yn(e)?"following":"told"),VC()}o(_0,"followFlash");var yn=o(e=>!!e&&
e.phase!=="settled","writing");function kc(e){return yn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":QC[e?.outcome]??null}o(kc,"flashLabel");function T0(e){e.outcome===
"succeeded"?O.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&O.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(T0,"tell");function JC(e){for(let t of e){let n=na.get(t.requestId);yn(t)?n!=="told"&&na.set(t.requestId,"following"):n==="following"&&(na.set(t.requestId,"told"),T0(t))}}o(JC,
"observe");function Tu(e){let t=Ue(),n=ce(Pu),r=ce(_u),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ne({queryKey:[$,"deviceInstall",r],queryFn:o(()=>pr("status"),"queryFn"),enabled:n>
0||s.some(yn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(yn)||YC.includes(u?.session?.state)||s.some(yn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return T(()=>{n>0&&i.refetch?.()},[n]),T(()=>{JC(l),l.some(p=>p.phase==="\
settled"&&na.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await pr("check",{game:p.id});u.ok!==!0?O.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?O.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&T0(u.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}o(Tu,"useDeviceOps");function I0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(I0,"Art");function D0({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:o(()=>{_n(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(D0,"GamesFolder");var Do=be(null),O0=o(()=>ce(Do),"useFlash"),XC={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Ac(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?XC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Ac,"installBlocked");var Iu=o(e=>Do.get()===e,"current");function qs(e,t){let n={...e,...t};return Do.set(n),n}o(qs,"show");async function ra(e,t){let n=qs({surface:t,game:e},{step:"finding"}),r=await pr(
"devices",{game:e.id},12e4);if(!Iu(n)){r.session&&pr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?qs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Do.set(null),O.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=qs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Du(i,s[0].choice)}o(ra,"startFlash");async function Du(e,t){let n=qs(e,{step:"reading"}),r=await pr("confirm",{session:e.session,choice:t});if(Iu(n)){if(r.ok!==!0){
Sc(),O.notify({kind:"error",message:r.error||"The game could not be read."});return}qs(n,{step:"confirm",facts:r})}}o(Du,"chooseDevice");async function G0(e){let t=qs(e,{step:"sending"}),n=await pr("f\
lash",{session:e.session,confirm:e.facts.confirm});Iu(t)&&Do.set(null),_0(n.record),n.ok!==!0&&O.notify({kind:"error",message:n.error||"Install failed."})}o(G0,"confirmFlash");function Sc(){let e=Do.get();
!e||e.step==="sending"||(Do.set(null),e.session&&pr("cancel",{session:e.session}))}o(Sc,"closeFlash");var ZC=36e5;function L0(e){let t=Ue(),n=Ne({queryKey:[$,"gameUpdates",e],queryFn:o(()=>Te(um,{}),"queryFn"),refetchOnMount:"always",refetchInterval:ZC,refetchOnWindowFocus:!1,retry:!1});T(()=>{n.data&&
t.invalidateQueries({queryKey:[$,"games"]})},[n.data])}o(L0,"useUpdateCheck");function F0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(F0,"updateLabel");var j0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",z0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function eK(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Bt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>qt(e,t,yg(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>qt(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>qt(e,t,Ri(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se} shows it beside \
the chat when it is built.`,run:o(()=>qt(e,t,Ri(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(eK,"primaryAction");function tK(e,t,n,r){
let s=t.install;if(n&&t.imported&&!s&&t.source)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let i=s.previous,l=i?.mode&&i.mode!==s.mode?i.mode==="game"?"Game only":"Source":i?.playable===
!1?"Source only":null,c=[i?.version,l].filter(Boolean).join(" · "),d=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):null;return[s.mode==="game+source"?r("tools","Build ROM",
()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,d||s.local?r("cloud-download",s.local?"Import another version":s.mode==="game"?"Download source":"Review\
 download",()=>n.preview(t,!!(d&&s.mode==="game"))):null,d?r("github","View on GitHub",()=>e.os.openExternal(d)):null,d?r("history","Version history",()=>e.os.openExternal(d+"/commits/"+encodeURIComponent(
s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,i?r("history",c?`Go back to ${c}`:"Go back",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>d||
s.local?n.preview(t):n.reinstall(t)):null]}o(tK,"changeRows");function nK({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:m}){let[h,
g]=K(!1),[b,x]=K(!1),y=F(null),A=t.displayTitle||t.title,w=eK(e,t,u),E=!["failed","unbuilt","romChanged"].includes(t.state),k=t.card??null,v=n?.cover??t.cover,C=k?.complete&&(t.imageVersion?v:!0),M=!Bt(
t),P=Ac(t,{hardwareOn:l,busy:r});T(()=>{if(!h)return;let _=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),R=o(I=>{y.current&&!y.current.contains(I.target)&&g(
!1)},"onDown"),B=o(I=>{if(I.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(I.key==="ArrowDown"||I.key==="ArrowUp"){let D=_(),z=D.indexOf(document.activeElement);I.
preventDefault(),D[(z+(I.key==="ArrowDown"?1:D.length-1))%D.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),window.addEventListener("mousedown",R),window.addEventListener("keydown",B),()=>{window.
removeEventListener("mousedown",R),window.removeEventListener("keydown",B)}},[h]);let N=o(async _=>{g(!1),x(!0);try{await _()}finally{x(!1)}},"run"),S=o((_,R,B,{disabled:I=!1,why:D}={})=>f("button",{disabled:I,
onClick:o(()=>{N(B)},"onClick"),role:"menuitem",title:D,type:"button",children:[a(G,{name:_,size:13}),a("span",{children:R}),D&&I?a("em",{children:D}):null]},R),"item"),L=[...tK(e,t,s,S),t.state==="ch\
anged"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,E?S("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!P,why:P??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",
()=>d(t)):null,M?S("comment-discussion","Open its chat",()=>qt(e,t)):null,M&&!C&&m?S("sparkle",v?"Finish card":"Make cover art",()=>m(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>_n(e,
t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("trash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Er,{name:"games.cardMenu",props:{ctx:e,
game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,children:[a(Et,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.
disabled===!0,onClick:o(()=>{N(w.run)},"onClick"),type:"button",children:[a(G,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expanded":h,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`\
caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!h),"onClick"),type:"button",children:a(G,{name:"chevron-down",size:12})}),h&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"me\
nu",children:L}):null]})}o(nK,"GameActions");function rK({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.
map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(rK,"LayoutTag");function oK({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(oK,"DuplicateTag");var sK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function iK({game:e,job:t,deviceOp:n}){if(ot(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),ro(t)]});let r=kc(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return yn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",F0(e.install.update)):r?s(sK[n.outcome]??"bad",r):null}o(iK,"ChangeTag");function U0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[m,h,g]=_r(t),b=t.displayTitle||t.title,x=t.card??null,y=ot(n)||yn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!y,[E,k]=z0[t.state]??
(t.state==="unchecked"?[]:z0.unbuilt),v=k?xg(t,{kind:!1}):[],C=v[v.length-1];return f("article",{className:"cs-gcard",children:[a(Qt,{disabled:!w,image:h,imageRef:m,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:v.join(" · "),children:[k?f("span",{className:`cs-gst ${E}`,children:[a("i",
{}),k]}):null,a("span",{children:C}),a(iK,{deviceOp:s,game:t,job:n}),a(rK,{layout:t.layout}),a(oK,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(nK,{ctx:e,game:t,image:h,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(vc,{ctx:e,game:t,busy:y})]})]})}o(U0,"GameCard");var so=be(null),aK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function q0(e){let t={
game:e,plan:null};so.set(t);let n;try{n=await Te(si,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(so.get()===t){if(n?.ok!==!0){so.set(null),O.notify({kind:"error",message:n?.
error||"The game could not be read."});return}so.set({game:e,plan:n})}}o(q0,"askDelete");var W0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function lK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:aK[e.code]??"Not now"}o(lK,"why");function $0({ctx:e}){let t=ce(so),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{so.
set(null);let c=await Fn(e,si,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&O.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=lK(l,n);return a(j,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[W0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):W0(l.part,
n.choices.length===1)},l.part)}):[];return a(ht,{open:!!t,onOpenChange:o(l=>{l||so.set(null)},"onOpenChange"),children:t?f(gt,{className:"cs-delete",children:[a(lt,{children:a(ct,{children:`Delete ${r}\
?`})}),n?null:a(Xe,{quiet:!0,children:"Reading the game…"}),a(Lt,{children:[...i,a(j,{onClick:o(()=>so.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o($0,
"DeleteDialog");var H0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function cK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(cK,"lastFlashedLine");function Ec({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Ec,"Fact");function Cc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Cc,"Notes");function dK(e){if(e.step==="finding")return a(Xe,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Cc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:o(()=>{Du(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:H0(t)},t.choice))}),a(Cc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Ec,{label:"Version",value:t.version??"—"}),a(Ec,{label:"Device",value:H0(t.device)}),
a(Ec,{label:"ROM size",value:Vt(t.sizeBytes,{unit:"KB"})}),a(Ec,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:cK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Cc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Xe,{children:"Re\
ading the game…"}),a(Cc,{diagnostics:e.diagnostics})]})}o(dK,"body");function pK(e){let t=a(j,{disabled:e.step==="sending",onClick:Sc,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:o(()=>{ra(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step==="sendin\
g",onClick:o(()=>{G0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(pK,"actions");function Ou({surface:e}){let t=O0(),n=!!(t&&t.surface===e);return a(ht,{open:n,onOpenChange:o(
r=>{r||Sc()},"onOpenChange"),children:n?f(gt,{className:"cs-flash",children:[a(lt,{children:a(ct,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),dK(t),a(Lt,{children:pK(t)})]}):null})}
o(Ou,"FlashDialog");function uK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(uK,"blocker");var fK=60,Y0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function mK(e,t){return[...e].length>fK?"Too long":t.some(n=>Y0(n)===Y0(e))?"Taken":null}o(mK,"titleBlocker");var hK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Gu({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Gu,"List");function gK({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Gu,{items:[...e.deleted,...n?[hK(n,"chat")]:[]],title:"Deleted"}),a(Gu,{items:e.replaced,title:"Replaced"}),a(Gu,{items:e.added,title:"Added"})]})}
o(gK,"Changes");function Q0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=K(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,m]=K(()=>new Set);T(()=>m(new Set),[e]),T(()=>Vo("game\
s.removed",E=>{E?.left&&m(k=>new Set(k).add(E.id))}),[]);let h=o(()=>{i(null),r()},"close"),g=o(E=>{i(null),n(E)},"choose"),b=o(async()=>{let E={plan:null};i(E);let k;try{k=await Te(si,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:Je(v,"overwrite games")}}if(k?.ok!==!0){h(),O.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===E?{plan:k}:v)},"overwrite"),x=o(()=>[
a(lt,{children:a(ct,{children:`You already have ${l.title}`})},"head"),a(Lt,{children:[a(j,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let E=p?uK(
p):null;return[a(lt,{children:a(ct,{children:`Overwrite ${l.title}?`})},"head"),p?a(gK,{changes:d,plan:p},"changes"):a(Xe,{quiet:!0,children:"Reading the game…"},"reading"),a(Lt,{children:[a(j,{disabled:!p||
!!E,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:E??void 0,variant:"destructive",children:E?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:E})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let E=s.title.trim(),k=mK(E,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!E&&!k,C=o(()=>{v&&g({choice:"rename",holder:l.id,title:E})},"submit");return[a(lt,{children:a(ct,{children:"Rename"})},"head"),a(Ca,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),a(Lt,{children:[a(j,{disabled:!v,onClick:C,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ht,{open:!!(t&&d),onOpenChange:o(E=>{E||h()},"onOpenChange"),children:t&&d?a(gt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(Q0,"ConflictDialog");var ur="game+source",V0=o(e=>e.version&&"v"+e.version,"version"),Fu=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),J0=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Lu=o(e=>e.filter(Boolean).join(" · "),"join"),Kc=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function X0({game:e,library:t}){let n=un(),
r=Pr(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Qt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(X0,"Cart");function Oo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(Oo,"Row");function Z0({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(X0,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Lu([e.author,V0(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Lu([J0(e),Fu(e),e.licence])})]})]})}o(Z0,"Hero");function bK({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ve,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(G,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Kc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>f("div",{className:"dl-fs",children:[a(G,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:Kc(s.size)})]},s.path))}):
null]})}o(bK,"Files");function ew({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],m=["game",ur].filter(x=>c[x]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[ur]?.ok&&!d))],g=[...new Set(h.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return f(Ve,{children:[f("div",{className:"\
dl-origin",children:[a(G,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(Z0,{game:e}),m.length?a(Oo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Oo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(G,{name:"check",size:15}),d.path," · ",Kc(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===ur&&e.project?a(Oo,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(Oo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"dl-yes",children:[a(G,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===ur?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(bK,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(ew,"PackageDetails");function tw({answer:e,mode:t,
result:n}){let r=t===ur;return f("div",{className:"dl-hero",children:[a(X0,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Lu([V0(e),r?Fu(e):J0(e),Kc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(G,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(tw,"Ready");function nw({game:e,approval:t}){return f(Ve,
{children:[a(Z0,{game:{...e,...t},library:e}),a(Oo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Oo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Oo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Fu(t)})}),f("div",{className:"dl-warn",children:[a(G,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(nw,"BuildDetails");var xK=64*1024*1024,zu=192*1024;function rw(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(rw,"selected");async function yK(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return rw(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(yK,"dropped");async function wK(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(wK,"encode");async function ow(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((h,{file:g})=>h+g.size,0);if(l>xK||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function m(){if(!n())throw new Error("\
Cancelled");let h=await Te(uo,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(m,"flus\
h");try{for(let{file:h,path:g}of s)for(let b=0;b<h.size||b===0;b+=zu){if(!n())return null;let x=h.slice(b,b+zu);(p+x.size>zu||d.length>=64)&&await m(),d.push({path:g,offset:b,data:await wK(x)}),p+=x.size}
return d.length&&await m(),n()?await Te(uo,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Te(uo,{action:"discard",requestId:t}).catch(()=>{})}}o(ow,"transferF\
iles");function sw({select:e}){let t=F(null),n=F(null),r=o(s=>{s.target.files.length&&e(rw(s.target.files)),s.target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(yK(s.dataTransfer))},children:[a(G,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),f("div",{className:"dl-buttons",children:[f(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(G,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(G,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(sw,"Import");function vK(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(vK,"origin");var iw=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),aw=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function oa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(G,{name:e,size:16}),t]})}o(oa,"Primary");function lw({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=K(!!(t.game?.install?.local&&!t.build)),[p,u]=K(()=>vK(t.game)),[m,h]=K(null),[g,b]=K(null),[x,y]=K(null),[A,w]=K("game"),[E,k]=K(!1),[v,C]=K(null),[M,P]=K(
null),[N,S]=K(!1),[L,_]=K(!1),[R,B]=K(null),[I,D]=K(t.build?t.game:null),[z,W]=K(null),X=F(0),Y=Io(e),Q=r[R],H=Q?.state==="succeeded"&&Q.result?.id?Q.result:null,q=iw(x),ae=s.find(pe=>pe.id===(q?.id??
x?.conflict?.holder.id)),de=Object.values(r).find(pe=>pe.kind==="install"&&pe.game===x?.id&&ot(pe)),re=L||ot(Q)||!!(R&&!Q&&Y[R]),Ae=re||!!de||ae&&ot(oo(r,ae)),U=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
Q?.error?.code),Z=q&&q.commit===x.commit&&(x.local||q.ref===x.source.ref)&&q.mode===A,oe=Z&&(q.repair??ae?.install?.repair),ke=Z&&!oe,he=c?"Import":"Download",Oe=oe?"Restore ROM":ke?"Installed":q?.mode===
A?"Update":he+(A===ur?" source":" game"),J=H&&!I,se=H?.playable===!0,V=I?"Allow build?":J?(se?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function ne(){X.current++,k(!1),C(null),y(null),
h(null),b(null),P(null),B(null),l(null)}o(ne,"reset");async function le({selection:pe,access:Be=null,build:Fe,chooseAccount:kn=!1}={}){ne();let Jt=X.current,Qe=o(()=>Jt===X.current,"active");k(!0),h(Be);
try{if(kn){let rt=await Te(uo,{action:"accounts"});if(!Qe())return;rt?.accounts?.length?b(rt.accounts):P({message:rt?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Ce=Fe?
{action:"buildPreview",id:Fe.id}:{previewLink:p.trim(),...Be?{account:Be}:{}},it=pe?await ow(pe,qn(),Qe,C):await Te(uo,Ce,66e4);if(!Qe())return;if(it?.ok)if(Fe)W(it.approval);else{let rt=iw(it),Wn=t.source&&
rt&&rt.id===t.game.id&&!it.local?ur:rt?.mode??"game";w(it.modes[Wn]?.ok?Wn:it.modes.game?.ok?"game":ur),y(it),l(it.id)}else{let rt=Ce.previewLink&&Ce.previewLink.length<=2048&&it?.code==="BAD_PARAMS";
P({message:rt?"Reload HermRetro to preview this game.":aw(it),code:it?.code})}}catch(Ce){Qe()&&P({message:pe?Ce.message:Je(Ce,"read game links")})}finally{Qe()&&k(!1)}}o(le,"preview"),T(()=>(t.build?le(
{build:t.game}):p&&le(),()=>{X.current++}),[]),T(()=>{(Q?.state==="needsChoice"||Q?.state==="succeeded"&&(!H||I))&&n()},[Q?.state]);async function me(pe){if(re)return;if(!I&&x.conflict&&!pe){S(!0);return}
S(!1),_(!0),P(null);let Be=I?{action:"build",id:I.id,approval:z}:{reviewedSource:x.source,commit:x.commit,mode:A,title:x.title,identity:x.id,...q?{holder:q.id,reviewedMode:!0}:{},...pe?{conflict:pe}:{}},
Fe=await Fn(e,ii,Be);_(!1),Fe.error?P({message:Fe.error}):B(Fe.job?.id??Fe.requestId)}o(me,"start");async function qe(){if(!re||I)return n();if(ot(Q))try{let pe=await Te(ii,{action:"cancel",requestId:Q.
id,game:Q.game});pe?.ok?n():P({message:aw(pe)})}catch(pe){P({message:Je(pe,"cancel download")})}}o(qe,"cancel");function Re(pe){ne(),d(pe)}o(Re,"tab");function ze(pe){ne(),u(pe)}o(ze,"change");function ie(){
n(),se?i(H.id):qt(e,{id:H.id,source:!0})}o(ie,"finish");function ge(){let pe=s.find(Be=>Be.id===H.id)??{...x,id:H.id};D(pe),le({build:pe})}o(ge,"build");let Ie=M?.message||Q?.error?.error,Ee=/^(ssh:\/\/|[^/]+@)/.
test(p.trim()),$e=E&&v!==null&&v<100?"Importing "+v+"%":"Reading…";return a(ht,{open:!0,onOpenChange:pe=>{pe||n()},children:f(gt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:pe=>{pe.preventDefault(),t.opener?.focus?.()},children:[f(lt,{children:[a(ct,{children:V}),!J&&!I?f("div",{className:"cs-share-options",children:[f("button",{disabled:re,
"aria-pressed":!c,onClick:()=>Re(!1),children:[a(G,{name:"github",size:16}),"GitHub"]}),f("button",{disabled:re,"aria-pressed":c,onClick:()=>Re(!0),children:[a(G,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),f("div",{className:"cs-share-body",children:[I?z?a(nw,{game:I,approval:z}):null:J?a(tw,{answer:x,mode:A,result:H}):x?a(ew,{answer:x,mode:A,setMode:w,edit:ne,account:m,busy:re}):c?E?null:
a(sw,{select:pe=>le({selection:pe})}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(G,{name:"link",size:15}),a("input",{"aria-l\
abel":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:pe=>ze(pe.target.value),onKeyDown:pe=>{pe.key==="Enter"&&p.trim()&&!E&&le()}}),p?a("button",{"aria-label":"\
Clear link",onClick:()=>ze(""),children:a(G,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(G,{name:"shield",size:15}),Ee?"SSH":m?"@"+m:"No GitHub account access"]}),
g?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(pe=>f("button",{className:"dl-browse",onClick:()=>le({access:pe}),children:[
"@",pe]},pe))})]}):null]}),E&&(c||I)?a("p",{role:"status",children:$e}):null,de&&!re?a("p",{role:"status",children:ro(de)}):null,Ie?a("p",{role:"alert",children:Ie}):null]}),f("div",{className:"cs-sha\
re-actions",children:[a("button",{disabled:re&&!ot(Q),onClick:qe,children:J?"Done":I?re?"Close":"Not now":"Cancel"}),re&&!I?a("button",{onClick:n,children:"Hide"}):null,I?a(oa,{icon:"tools",disabled:!z||
re,onClick:()=>me(),children:re?"Building…":"Allow build"}):J?f("div",{className:"dl-buttons",children:[se?null:f("button",{onClick:ge,children:[a(G,{name:"tools",size:15}),"Build ROM"]}),a(oa,{icon:se?
"play":"folder-opened",onClick:ie,children:se?"Play":"Open project"})]}):U?a(oa,{icon:"refresh",onClick:()=>c?ne():le(),children:c?"Choose again":"Preview again"}):x?a(oa,{icon:"cloud-download",disabled:Ae||
ke||!x.modes[A]?.ok,onClick:()=>me(),children:re?ro(Q):Oe}):c?null:f("div",{className:"dl-buttons",children:[M?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>le({chooseAccount:!0}),children:"Use GitH\
ub account"}):null,a(oa,{icon:"arrow-right",disabled:E||!p.trim(),onClick:()=>le(),children:E?$e:"Preview"})]})]}),x?.conflict?a(Q0,{conflict:x.conflict,mode:N?A:null,onChoose:me,onClose:()=>S(!1)}):null]})})}
o(lw,"DownloadDialog");var kK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function AK(e,t,n){let r=t.expect?.baseline??{},s=e?oo(n,e):null;return!e||ot(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(AK,"changedSince");function SK(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(SK,"choiceTitle");function cw({ctx:e,jobs:t,games:n}){let r=Io(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?AK(i,s,t):!1;T(()=>{s&&l&&no(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(no(e,s.id),d==="keep_mine"||!p)return;let u=await Fn(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&O.notify({kind:"error",message:u.error})},"choose");return a(ht,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&no(e,s.id)},"onOpenChange"),children:f(gt,{className:"cs-d\
l-choice",children:[a(lt,{children:a(ct,{children:SK(s?.expect)})}),a(Lt,{children:kK.map(([d,p])=>a(j,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(cw,"ChoiceDialog");async function Nc(e,t,n){let r=await Fn(e,t,n);r.error&&O.notify({kind:"error",message:r.error})}o(Nc,"changeGame");var dw=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Nc(e,ii,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Nc(e,Ad,{updateId:n.id}),"update"),goBack:o(n=>Nc(e,fm,{id:n.id}),"goBack"),reinstall:o(
n=>Nc(e,Ad,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function EK({job:e}){return f("article",{className:"cs-gcard",children:[a(ys,{disabled:!0,game:null,label:e.title,title:e.title}),f(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),ro(e)]})})]})]})}o(EK,"Installin\
g");function CK({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>oo(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(ot).map(s=>`${n[s.
game]??s.title}: ${ro(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(CK,"Announcer");function pw({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&ot(l)&&l.game!==s);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(EK,{job:l},l.id))]}):null,a(cw,{ctx:e,games:n,jobs:r}),a(CK,{games:n,jobs:r})]})}o(pw,"Downloaded");function KK({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(KK,"DeviceStrip");function uw({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Tu([e]),s=Ac(e,{hardwareOn:t,busy:ot(e.job)||yn(r[e.id]??e.deviceOp)});return[a(Ms,{disabled:!!s,
icon:"desktop-download",run:o(()=>ra(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Ou,{surface:"bar"},"dialog")]}o(uw,"InstallButton");function NK({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(NK,"DeviceChip");function BK({games:e,ops:t}){let n=e.map(r=>[r,kc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(BK,"FlashAnnouncer");function RK({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(RK,"NewGameCard");function MK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,m=a(D0,{ctx:e,path:t.data?.gamesDir},"folder"),[h,g]=K(null),[b,x]=K(null),y=dw(e,g),A=f(j,{onClick:o(M=>g({opener:M.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"\
cloud-download",size:14}),"Download"]},"download"),w=f(j,{onClick:c,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),E=[h?a(lw,{ctx:e,initial:h,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Ou,{surface:"shelf"},"flash"),a($0,{ctx:e},"delete"),a(BK,{games:u??[],ops:r.ops},"announce")],k=o(M=>a(U0,{ctx:e,game:M,job:oo(n,
M),changes:y,deviceOp:r.ops[M.id]??M.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:q0,onInstall:o(P=>ra(P,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},M.id),"card"),v=a(pw,{ctx:e,reviewing:b,cards:(u??
[]).filter(M=>M.section==="downloaded").map(k),games:u??[],jobs:n},"downloaded"),C=s?a(At,{children:s}):null;return s&&!u?.length?[a(ql,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:C}),a("div",{children:w})]},"err")]:u?u.length?[a(ql,{title:"Your games",children:[a(NK,{hardwareOn:i,onSetUpDevice:d},"hw"),A,a("span",
{style:{display:"contents"},children:w},"new")]},"head"),C?a("div",{role:"alert",children:C},"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(M=>M.section!=="downloaded").map(k),a(RK,{onNewGame:c},"new")]})]},"mine"),v,m,...E]:[a(KK,{hardwareOn:i,onSetUpDevice:d},
"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(At,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[A,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),m]}),a(I0,{})]},"empty"),v,...E]:[a(ql,{title:"Your games"},"head"),a(Xe,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(MK,"GamesPage");function fw({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=wc(e.ctx,e.viaProfile,e.games.
data?.games),s=Tu(e.games.data?.games);return L0(e.viaProfile),a(MK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{$n("games.coverReq\
uested",{game:i,prompt:j0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(fw,"Games");var mw=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1e\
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
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var hw={id:"games",label:"Games",Page:fw,css:[R0,mw,M0,B0],register:C0,listens:{"games.removed":P0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[vc],"emulator.barActions":[uw]}};async function Bc(e,t){let n=await e(pm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Bc,"readGameBuildStatus");function PK({game:e,open:t}){let n=Ne({queryKey:[$,"captures",e?.id??null],queryFn:o(()=>yt(cm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Wr,{children:Je(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Wr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(PK,"Captures");function Rc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Et,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Er,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Bt(t)?null:a(Ms,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Et,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Et,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(G,{name:"screen-full",size:14})})})})]},"bar"),a(PK,{game:t,
open:p&&i},"caps")]}o(Rc,"EmulatorBar");function Mc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(G,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Mc,"OverPlayer");var gw=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Pc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Pc,"rngOf");var ft=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),It=32;function bw(e){let t=Math.ceil(e.W/It)+1,n=Math.ceil((e.H+64)/It)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/It)),d=Math.min(t-1,Math.floor((l.x+l.w)/It)),p=Math.max(0,Math.floor((l.y+64)/It)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/It));for(let m=p;m<=u;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(bw,"indexColliders");function Go(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/It)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/It)),d=Math.max(0,Math.floor((n.y-8+64)/It)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/It));for(let u=d;u<=p;u++)for(let m=l;m<=
c;m++)for(let h of t[u*e.gw+m])h._st!==i&&(h._st=i,s.push(h));if(r)for(let u of r)s.push(u);return s}o(Go,"near");function Dt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Go(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Go(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)ft(t,h)&&(t.vx>0&&p+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&p>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)ft(t,h)&&(t.vy>0&&u<=h.y+.01?(t.y=h.y-t.h,t.vy=0,s=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&u<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=h)}return{ground:s,bumped:i,wall:l}}o(Dt,"physStep");function xw(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Go(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Go(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(xw,"solidAt");var Lo=2,yw=1e3/60,_K=150,TK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function IK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Lo),Math.ceil((i.right-n.left)/Lo)])}return r}o(IK,"flatSpans");function ww({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",w="",
E="",k=null,v=null,C=null,M=0,P=null,N=null,S=o(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Lo}px`);let L=o(()=>{k!==null&&l(k),k=null,C=null},"pause"),_=o(X=>{if(k=null,g()||
S()){L();return}M+=Math.min(100,X-(C??X)),C=X;let Y=0;for(;M>=yw&&Y<4;)y.step(),M-=yw,Y++;Y&&y.render(),k=i(_)},"frame"),R=o(()=>{if(v=null,g())return;let X={width:e.offsetWidth,height:e.offsetHeight};
if(X.width<40||X.height<40){L();return}let Y=Math.ceil(X.width/Lo),Q=Math.ceil(X.height/Lo),H=!!e.querySelector?.('[data-at-flat="arrival"]'),q=IK(e,t),ae=JSON.stringify(q),de=Ya(e,u),re=TK(de.rgb);if(de.
css!==E&&e.style.setProperty("--cs-at-bg",de.css),E=de.css,!y||y.W!==Y||y.H!==Q||A!==ae){let Ae=y;if(y=n(s),y.build(Y,Q,{flat:q}),A=ae,t.style.width=`${Y*Lo}px`,t.style.height=`${Q*Lo}px`,y.attach(t,re),
S())for(let U=0;U<90;U++)y.step();Ae&&Object.assign(y,{score:Ae.score,coinsGot:Ae.coinsGot}),(H||Ae?.arriving)&&(y.arrive(),y.arriving=H),y.render()}else w!==re&&(y.setPalette(re),y.render());!!y.arriving!==
H&&(H&&y.arrive(),y.arriving=H,y.render()),w=re,!S()&&k===null&&(k=i(_))},"sync"),B=o((X,Y=!y)=>{g()||v!==null||P||(Y?P=p(()=>{P=null,R()}):v=c(R,X))},"schedule"),I=o(()=>{P?.(),P=null,v!==null&&d(v),
v=null},"cancelSync"),D=o(()=>{(g()||S())&&L(),!P&&(I(),B(0))},"motionChanged"),z=o(()=>{if(g())L(),e.style.removeProperty("--cs-at-bg"),E="",N?.(),N=null;else if(!N){let X=m("data-at-flat",()=>B(_K)),
Y=x(()=>B(0));N=o(()=>{X(),Y()},"unwatchPage")}I(),B(0,!0)},"visibilityChanged"),W=b(z);return h?.addEventListener("change",D),z(),()=>{L(),I(),N?.(),W(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),h?.removeEventListener("change",D)}}o(ww,"runAttract");function kw(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of DK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(kw,"buildSurfaces");function DK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Go(e,e.sGrid,d))if(ft(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(DK,"standRuns");function OK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Go(e,e.sGrid,c))if(ft(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(OK,"trimSpan");function zo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(zo,"surfaceAt");function fr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let m=i.x+10/2,h=Math.abs(s-m)>1.2?Math.sign(s-m):0;i.vx=h*1.4;let g=Dt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(u===0)continue;return{s:zo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(fr,"simulate");function Aw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Dt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Aw,"trail");function Uu(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Dt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:zo(e,r.x+10/2,r.y+28)}return null}o(Uu,"landsFrom");var vw=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Sw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(u==="walk"?0:u==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:m})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of vw)r(fr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of vw)r(fr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(fr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(fr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Sw,"edgesFor");function Tc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Tc,"withoutMovers");function Ew(e){Tc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Sw(e,t))})}o(Ew,"buildEdges");function Cw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of jo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,C)=>C.y-v.y);if(!p.length)break;let u=p[0],
m=s(u.y),h=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((v,C)=>{if(v>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let M=C;M<C+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===C||e.at(M+1,v)!==0&&M===C+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let C of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(x(m+v,C)){b={r:m+v,c:C};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let v=A;v<A+3;v++)e.grid[y*e.cols+v]=5;let w={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let E=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/It));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/It));v++)for(let C=Math.max(0,Math.floor(w.x/It));C<=Math.min(E-1,Math.floor((w.x+w.w)/It));C++)e.oGrid[v*E+C].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!OK(e,k)){i.add(u.id);continue}e.surfaces.push(k),Tc(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,Sw(e,v))}),l++}return l}o(Cw,"connect");function jo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(jo,"shortest");function Kw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Kw,"firstEdge");function Nw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ft({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ft({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Tc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let w=Aw(e,A.tx,x.y,A.lx);if(!w)continue;let E=[],k=null;for(let N of w)(!k||Math.hypot(N.x-k.x,N.y-k.y)>=30)&&(E.push({x:Math.round(N.x)-6,y:Math.round(N.y)-8}),k=N);let v=E.slice(1,-1).filter(N=>!i(
{x:N.x,y:N.y,w:12,h:16}));if(v.length<3)continue;let C=Math.floor((v.length-Math.min(4,v.length))/2),M={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},P=d(v.slice(C,C+Math.min(4,v.length)),M);if(P){M.coins=
P,e.arcs.push(M);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(x=>x.length);b++){let x=h[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<m;A++){let w=b.l+A*y,E=w+y,k=E-w>=90&&t()<.6?3:2,v=30,C=t()<.25?52:0,M=(k-1)*v,P=w+M/2+t()*Math.max(
0,E-w-M);d(Array.from({length:k},(N,S)=>({x:Math.round(P+(S-(k-1)/2)*v)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let E of e.surfaces)
b.x+6>=E.l-1&&b.x+6<=E.r+1&&E.y>=b.y+16&&(!y||E.y<y.y)&&(y=E);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ft(A,x))return!0;let w={...A,vy:-6.6};for(let E=0;E<90;E++){if(Dt(e,w,
!1),ft(w,x))return!0;if(w.vy===0&&E>2)break}return!1})}o(Nw,"placeCoins");function Bw(e,t,n,{flat:r=[]}={}){let s=Pc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((_,R)=>_<0||_>=i||R<0||R>=l?0:d[R*i+_],"at"),u=o((_,R,B)=>{_>=0&&_<i&&
R>=0&&R<l&&(d[R*i+_]=B)},"set"),m=o(_=>c+_*24,"cellY"),h=o((_,R)=>R>=1,"free"),g=l-2;for(let _=0;_<i;_++)u(_,g,1),u(_,g+1,2);let b=new Uint8Array(i),x=o((_,R)=>{for(let B=Math.max(0,_);B<=Math.min(i-1,
R);B++)b[B]=1},"claim"),y=o((_,R)=>{for(let B=_;B<=R;B++)if(B<2||B>i-3||b[B])return!1;return!0},"open"),A=[],w=o((_,R,B)=>{for(let I=1;I<=B;I++)u(_,g-I,6),u(_+1,g-I,6);A.push({c:_,dir:R,h:B,x:_*24,y:m(
g-B),timer:60+Math.floor(s()*300)}),x(_-1,_+2)},"pipe");for(let[_,R]of r)x(Math.floor(_/24)-1,Math.ceil(R/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let _=Math.floor(i/26);for(let R=0;R<_*3&&A.length<2+_;R++){let B=4+Math.floor(s()*(i-8));y(B-1,B+2)&&w(B,s()<.5?-1:1,2)}}let E=[];if(i>=14){let _=Math.max(1,Math.round(i/18));for(let R=0;R<_*6&&E.length<
_;R++){let I=3+Math.floor(s()*(i-6-2));if(y(I-2,I+2+1)){for(let D=I;D<I+2;D++)u(D,g,0),u(D,g+1,0);E.push({c0:I,c1:I+2-1}),x(I-2,I+2+1)}}}if(l>=9){let _=Math.floor(i/22);for(let R=0,B=0;R<_*6&&B<_;R++){
let I=2+Math.floor(s()*2),D=3+Math.floor(s()*(i-6-2*I));if(y(D-1,D+2*I)){for(let z=0;z<I;z++)for(let W=0;W<=z;W++)u(D+z,g-1-W,8),u(D+2*I-1-z,g-1-W,8);x(D-1,D+2*I),B++}}}if(l>=18){let _=Math.floor(i/30);
for(let R=0,B=0;R<_*8&&B<_;R++){let I=4+Math.floor(s()*Math.min(6,l/4)),D=4+Math.floor(s()*(i-9)),z=y(D-1,D+2);for(let W=1;W<=I+2&&z;W++)for(let X=D-1;X<=D+2;X++)(!h(X,g-W)||p(X,g-W)!==0)&&(z=!1);if(z){
for(let W=1;W<=I;W++)u(D,g-W,8),u(D+1,g-W,8);u(D-1,g-I,5),u(D+2,g-I,5),x(D-1,D+2),B++}}}let k=[],v=o((_,R,B=3)=>{for(let I=0;I<=B;I++)if(p(_,R+I)!==0&&I>0)return!1;return p(_,R)===0},"clear");{let _=[];
for(let R=g-3;R>=1;R-=3)_.push(R);_[_.length-1]>1&&_.push(1),_.forEach((R,B)=>{let I=B===_.length-1,D=(B%2?0:3)+Math.floor(s()*2),z="";for(;D<i;){let W=I?3+Math.floor(s()*3):3+Math.floor(s()*2),X=[];for(let re=D;re<
Math.min(i,D+W);re++)X.push(re);let Y=o(re=>p(re,R-1)===0&&(R<2||p(re,R-2)===0),"head"),Q=X.filter(re=>h(re,R)&&p(re,R)===0&&Y(re)&&v(re,R,2)),H=X.filter(re=>h(re,R)&&p(re,R)===0&&Y(re)&&v(re,R,2)),q=s();
(I||B===0)&&(q=0);let ae=q<.52?"ledge":q<.84?"brick":"qline";ae===z&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(R>g-4||H.length<3||H.some(re=>!h(re,R+1)||p(re,R+1)!==0))&&(ae="ledge"),(ae==="brick"||ae===
"qline")&&H.length<3&&(ae="ledge");let de=!1;if(ae==="ledge")for(let re of Q)u(re,R,5),de=!0;else if(ae==="brick"){for(let Ae of H)u(Ae,R,3);let re=H[1+Math.floor(s()*(H.length-2))];u(re,R,4),de=!0}else if(ae===
"island"){for(let re of H)u(re,R,1),u(re,R+1,2);de=!0}else{for(let re=0;re<H.length;re+=2)u(H[re],R,4);de=!0}de&&(z=ae),D+=W+(de?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let _ of[1,-1]){
let R=Math.max(4,Math.floor(i/4)),B=[];for(let z=3;z<g-3;z++)for(let W=0;W<R;W++){let X=_>0?i-1-W:W;(p(X,z)===5||p(X,z)===3)&&p(X,z-1)===0&&p(X-_,z-1)===0&&h(X,z-1)&&B.push([X,z])}if(!B.length)continue;
let[I,D]=B[Math.floor(s()*B.length)];u(I,D-1,7),C.push({c:I,r:D-1,x:I*24,y:m(D-1),timer:100+Math.floor(s()*200),dir:-_})}let M=null;if(i>=18){for(let _=i-5;_>i-11;_--)if(p(_,g)===1&&p(_,g-1)===0&&p(_+
1,g-1)===0){M={x:_*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let _ of E){let R=g-3,B=_.c0*24-40,I=(_.c1+1)*24-8+48;for(let D=Math.floor(B/24)-1;D<=Math.ceil(I/24);D++)for(let z of[R,R-1])p(D,z)===
5&&u(D,z,0);for(let D=Math.floor(B/24)-2;D<=Math.ceil(I/24)+1;D++)for(let z of[R-2,R-3])(p(D,z)===3||p(D,z)===4)&&u(D,z,5)}let P=[],N=[];for(let _=0;_<l;_++){let R=0;for(;R<i;){let B=p(R,_);if(B===1||
B===2||B===3||B===6||B===7||B===8){let I=R;for(;I+1<i&&[1,2,3,6,7,8].includes(p(I+1,_));)I++;P.push({x:R*24,y:m(_),w:(I-R+1)*24,h:24,kind:"tile"}),R=I+1}else if(B===4){let I={c:R,r:_,x:R*24,y:m(_),active:!0,
bump:0,reset:0};k.push(I),P.push({x:I.x,y:I.y,w:24,h:24,kind:"block",ref:I}),R++}else if(B===5){let I=R;for(;I+1<i&&p(I+1,_)===5;)I++;N.push({x:R*24,y:m(_),w:(I-R+1)*24,h:8,kind:"ledge"}),R=I+1}else R++}}
let S=[];for(let _ of E){let R=m(g-3);if(R<48)continue;let B=_.c0*24-40,I=(_.c1+1)*24-8,D={x:B,y:R,w:48,h:8,x0:B,x1:I,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(D),N.push(D)}let L={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:P,oneways:N,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:E,movers:S,cannons:C,flag:M,rng:s,groundY:m(g)};bw(L),kw(L),Ew(L),L.steps=Cw(L,h),Nw(L,s),L.decos=[];for(let _=0;_<
i;_++){if(p(_,g)!==1||p(_,g-1)!==0)continue;let R=s();R<.22?L.decos.push({type:"bush",x:_*24,y:L.groundY}):R<.36?L.decos.push({type:"flower",x:_*24+4,y:L.groundY,ph:Math.floor(s()*60)}):R<.42&&L.decos.
push({type:"tree",x:_*24,y:L.groundY})}return L}o(Bw,"buildLevel");var Rw={pickGoal(e){let t=this.L,n=this.girl,r=jo(t,e.id),s=[],i=o((m,h,g)=>{let b=null;for(let x of t.surfaces)m>=x.x0-2&&m<=x.x1+2&&x.y>=h&&x.y-h<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&s.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,x=(t.groundY-m.y)/t.groundY;s.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(m.id),
far:!0})}let p=null,u=-1;for(let m of s){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>u&&(u=h,p=m)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Dt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ft(l,p)){if(!(r.stompable&&l.vy>0&&h<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ft(l,x))&&!!zo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Uu(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Uu(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:zo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?zo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=fr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=jo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:zo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of u)if(d.box?this.safeJump(r,s,m,d.box):(()=>{let h=fr(
t,r,s,"jump",m);return h&&h.s&&h.rise>=d.need})()){p=m;break}if(p===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let m=u.
x-r;Math.abs(m)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=jo(t,c.id),e.pathsFrom=c.id);let m=Kw(
e.paths,c.id,u.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,m=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let x=fr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let x=fr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Dt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ft(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ft(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var Mw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Dt(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Dt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:Dt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;xw(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ft(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!ft(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};ft(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,ft(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Pw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Ic={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Pw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Pw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var GK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Wu=GK.map(e=>[...e].reverse().join("")),LK=22,Dc=12,Oc=15,qu=o(([e,t])=>[LK-1-e,t],"ngM"),$u={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(qu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(qu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(qu)},_w=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],FK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Dw(){return Array.from({length:40},()=>Array(30).fill("."))}o(Dw,"ngGrid");function mr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(mr,"ngPut");function ia(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&mr(e,n+l,r+i,s[l])})}o(ia,"ngStamp");function Hu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;mr(e,t,n,i),!(t===r&&n===s);){let m=2*u;m>=c&&(u+=c,t+=d),m<=l&&(u+=l,n+=p)}}o(Hu,"ngLine");function aa(e,t,n,r,s,i){
Hu(e,t,n,r,s,i),Hu(e,t+1,n,r+1,s,i)}o(aa,"ngThick");var Gc=o(e=>e*Math.PI/180,"ngRad");function Tw(e,t,n,r,s,i){let l=e+Math.sin(Gc(n))*s,c=t+Math.cos(Gc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Gc(
d))*i,ey:c+Math.cos(Gc(d))*i}}o(Tw,"ngLimb");function Ow(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Ow,"ngOutline");function Lc(e,t,n=()=>!0){let r=Dw();t(r),Ow(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Lc,"n\
gLayer");var Uo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Iw(e){let t=Dw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(P=>{let[N,S]=e.legs[P];return{k:P,...Tw(n+(P==="f"?1:-2),i,N,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(P=>P.ey)):-e.lift;i+=c;for(let P of l)P.ky+=c,P.ey+=c;let d=e.lean||0,p=i-2,u=p-_w.length,m=u+1,h=n-Dc+d,g=u-Wu.length+1+(e.lag||0),b=o(P=>{let N=n+d+(P==="\
f"?Uo.dx:-Uo.dx),[S,L]=e.arms[P];return{sx:N,...Tw(N,m+1,S,L,Uo.upper,Uo.fore)}},"arm"),x=o((P,N)=>{let S=Uo.thick?aa:Hu,L=Uo.ink||"W";S(P,N.sx,m+1,N.kx,N.ky,L),S(P,N.kx,N.ky,N.ex,N.ey,L),Uo.hand&&mr(
P,N.ex,N.ey+1,"W")},"drawArm"),y=o((P,N,S)=>{let L=Math.round(N.ex),_=Math.round(N.ey)+1;for(let R=-1;R<=(S?2:1);R++)mr(P,L+R,_,"K");mr(P,L,_-1,"K"),mr(P,L+1,_-1,"K")},"shoe"),A=Wu.slice(Oc),w=A.map(P=>P.
slice(0,Dc-1)),E=A.map(P=>".".repeat(Dc-1)+P.slice(Dc-1));ia(t,w,h,g+Oc);let k=b("b");Lc(t,P=>x(P,k));let v=l[0];Lc(t,P=>{aa(P,n-2,i,v.kx,v.ky,"W"),aa(P,v.kx,v.ky,v.ex,v.ey,"W")}),y(t,v,!1),ia(t,FK[e.
skirt||"still"],n-6,p),ia(t,_w,n-5+d,u);let C=l[1];if(Lc(t,P=>{aa(P,n+1,i+1,C.kx,C.ky,"W"),aa(P,C.kx,C.ky,C.ex,C.ey,"W")},(P,N,S)=>!(S==="K"&&N<i+1)),y(t,C,!0),ia(t,Wu.slice(0,Oc),h,g),ia(t,E,h,g+Oc),
e.blink)for(let[P,N]of $u.open)mr(t,h+P,g+N,"W");if(e.eyes==="x"){for(let[P,N]of $u.hurtW)mr(t,h+P,g+N,"W");for(let[P,N]of $u.hurtK)mr(t,h+P,g+N,"K")}let M=b("f");return Lc(t,P=>x(P,M)),Ow(t),t.map(P=>P.
join(""))}o(Iw,"ngDraw");var zK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Gw(){let e={};for(let[t,n]of Object.entries(zK))e[t]=Array.isArray(n)?n.
map(Iw):Iw(n);return e}o(Gw,"ngFrames");var Lw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Fw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],zw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Yu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],jw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Uw=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Qu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Ww=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var qw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],$w=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Hw=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Yw=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Qw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Vw=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function br(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(br,"canvas");function gr(e,t){let n=br(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(gr,"sprite");function jK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(jK,"outlined");function hr(e,t){let n=gr(e,t);return[n,Jw(n)]}o(hr,"pair");function Jw(e){let t=br(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Jw,"flipped");var UK=Gw();function Xw(e){let t=Ic[e],n=o((i,l)=>{let c=i[0].length+2,d=gr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
jK(d,t.girlLine),[d,Jw(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(UK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:qw.map(i=>hr(i,t.bug)),bugFlat:hr($w,t.bug),spiny:Hw.map(i=>hr(i,t.spiny)),blob:Yw.map(i=>hr(i,t.blob)),blobFlat:hr(Qw,t.blob),bat:Vw.map(i=>hr(i,t.bat)),bullet:hr(Fw,t.bullet),cannon:hr(
jw,t.cannon),coin:Lw.map(i=>gr(i,t.coin)),coinHud:gr(Uw,t.coin),wing:hr(zw,t.wing),heart:gr(Qu,{K:t.hud[0],R:t.hud[2]}),heartOff:gr(Qu,{K:t.hud[0],R:t.hud[4]}),spark:Ww.map(i=>gr(i,{W:t.spark})),q:gr(
Yu,{K:t.block[3]}),qHi:gr(Yu,{K:t.block[2]})}}o(Xw,"makeSprites");var WK={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},qK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},la=new Map;function Zw(e,t){return la.has(e)||(la.size>300&&la.clear(),la.set(e,t())),
la.get(e)}o(Zw,"remember");function Fc(e,t){return Zw(`t|${e}|${t}`,()=>{let n=br(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(WK[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Fc,"pixelText");function ev(e,t){return Zw(`s|${e}|${t}`,()=>{let n=br(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=qK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(ev,"smal\
lText");function tv(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Fc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Fc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Fc("DEMO PLAY",n.hud[3]),u=Fc("WORLD 1-1",n.hud[1]),m=r-6-p.width;e.frame%70<48&&t.drawImage(p,m,s+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,s+2),r>420&&
l+14+u.width<h-12&&t.drawImage(u,l+14,s+2)}o(tv,"drawHud");var $K=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),nv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Ic[e],this.spr=Xw(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=br(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=br(n,r),i=s.getContext("2d");{let m=t.sky.length,h=i.createImageData(n,r),g=t.sky.map($K);for(let b=0;b<
r;b++){let x=b/r*m,y=Math.min(m-1,Math.floor(x)),A=x-y;for(let w=0;w<n;w++){let E=y;y<m-1&&A>.78&&(E=(w+b)%2===0?y+1:y),y<m-1&&A>.9&&(E=y+1-((w+b*3)%4===0?1:0));let k=(b*n+w)*4,v=g[E];h.data[k]=v[0],h.
data[k+1]=v[1],h.data[k+2]=v[2],h.data[k+3]=255}}if(i.putImageData(h,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let x=b/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,b,1,1);if(t.moon){let b=Math.round(
n*.84),x=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let y=-9;y<=9;y++)for(let A=-9;A<=9;A++)A*A+y*y<=81&&(A+4)**2+(y-2)**2>40&&i.fillRect(b+A,x+y,1,1)}}if(this.stars=[],t.stars){let m=Math.
round(n*r/1500);for(let h=0;h<m;h++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((m,h,g,b,x,y)=>{i.fillStyle=y;for(let A=0;A<n;A++){let w=Math.round(h+m*(.5+.5*Math.sin(A*g+x))+m*.35*Math.sin(A*b+x*2));i.fillRect(A,l-w,1,w)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=br(n,r),p=d.getContext("2d"),u=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||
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
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(ev(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||tv(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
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
this.W=t,this.H=n,this.L=Bw(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=jo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(Dt(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(ca.prototype,Rw,Mw,nv);var rv={id:"platformer",css:[gw],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=ww({host:e,canvasEl:r,
makeWorld:o(i=>new ca(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var zc=[rv];var ov=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var sv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var iv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var av=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var lv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var jc="",Vu=new WeakMap,cv="hermretro-page-style";function HK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[yc,av,lv,iv,sv,...zc.flatMap(n=>n.css??[]),...e.flatMap(
t),ov].join("")}o(HK,"composeStyles");function dv(e){jc=HK(e)}o(dv,"installPageStyles");function Uc(){return fe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Vu.get(e);if(!t){let n=e.
getElementById(cv);n||(n=e.createElement("style"),n.id=cv,e.head.appendChild(n)),t={count:0,node:n},Vu.set(e,t)}return t.node.textContent!==jc&&(t.node.textContent=jc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Vu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:jc}):null}o(Uc,"PageStyle");var pv=be(!0),xr=be(0),da=be({}),Wc=be({}),$s=new Map,qc=new Set,Ju=o(e=>`side:${e}`,"sideSurface"),uv=o(e=>`${$}.emulator.${e}`,"sideKey");var $c=o((e,t)=>Wc.set({...Wc.get(),[e]:t}),"wait");function Hc(e,t){if(!t||typeof O.openWorkspace!="function")return!1;let n=uv(t.id),r=Ju(t.id),s=document.documentElement.dataset.shell==="portal";s?
$c(t.id,!0):Ct(r);try{let i=O.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(G,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(QK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{$s.delete(t.id),$c(t.id,!1),Zt(r)},"onClose")});return $s.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return $c(t.id,!1),Zt(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Hc,"openSideEmulator");function YK(e){let[t,n]=K(typeof ResizeObserver!=
"function");return T(()=>Kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(YK,"useOnScreen");function QK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=Ju(r),l=ce(Rt),c=ce(xr),[d]=K(()=>typeof O.
paneVisibility=="function"?O.paneVisibility(n):pv),p=F(null),u=YK(p),m=ce(d)!==!1&&u,h=!!ce(Wc)[r],g=l===i,b=g&&m&&!s;T(()=>{m&&(h||l===null)&&($c(r,!1),Ct(i))},[l,m,h]),T(()=>()=>Zt(i),[]);let x=Ne({
queryKey:[$,"gameBuildStatus","side",r],queryFn:o(()=>Bc(yt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=F({checking:b,tick:c}),A=x.data?.code==="NO_GAME";T(()=>Vo("game\
s.removed",q=>q?.id===r&&void x.refetch?.()),[r]),T(()=>{A&&!x.isError&&!x.isFetching&&$s.get(r)?.()},[A,x.isError,x.isFetching]),T(()=>{let q=y.current;y.current={checking:b,tick:c},b&&(!q.checking||
c!==q.tick)&&x.refetch?.({cancelRefetch:q.checking})},[b,c]);let w=s?po:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[E,k]=K(0),[v,C]=K(null),[M,P]=K(!1),N=ce(da)[r]??null,S=F(N?.seq??
0),[L,_]=K(null);T(()=>{let q=N?.seq??0;q!==S.current&&(S.current=q,C(null),k(ae=>ae+1))},[N?.seq]);let R=N?.note&&L!==N.seq?N.note:null,{player:B,opened:I}=_s({scope:"side",id:r,reload:E,game:x.data?.
game,queryFn:o(async()=>(await jt(on,{id:r},3e4)).data,"queryFn"),enabled:g}),D=F(null),z=F(null),W=x.isError?null:Ps(x.data?.game,B.data),X=!!(g&&W&&v!==W),Y=g&&B.data?.url?`${I}:${B.data.url}`:null,
Q=Kn({ctx:e,frameKey:Y,frameRef:D,onAnnotate:o(q=>Hl(e,w,q),"onAnnotate"),scopeRef:p,visible:g&&m}),H=!!x.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Uc,{},"style"),...g?[a(Rc,{capturesOpen:M,ctx:e,focused:Q.focused,game:w,hardwareOn:H,onAsk:o(()=>Yl(e,w,Q.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>P(q=>!q),"onToggleCaptures"),player:B},"bar"),R?f("div",{className:"cs-side-note",role:"note",children:[a(G,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:R}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>_(N.seq),"onClick"),title:"Dismiss",type:"button",children:a(G,{name:"close",size:12})})]},"note"):
null,a(Tn,{game:w,onRefresh:o(()=>k(q=>q+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(In,{ctx:e,frameKey:Y,frameRef:D,game:w,player:B,ready:Q.frame.ready,stageRef:z,visible:!0,over:a(
Mc,{game:w,onLater:o(()=>C(W),"onLater"),onReload:o(()=>k(q=>q+1),"onReload"),rebuilt:X},"over")},"player")]:[a(qr,{onBring:o(()=>Ct(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(QK,"SideE\
mulator");function fv({ctx:e,game:t,canMovePlayer:n}){let r=typeof O.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:o(()=>{n()&&Hc(e,t)&&document.documentElement.dataset.shell==="portal"&&ns("page",()=>O.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(fv,"SideEmulatorRow");function VK(e){let t=e?.name==="tool_call"?dn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==vi||e.error)return null;let n=Bn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(VK,"presentedGame");function mv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
qc.has(p))return!1;qc.add(p);let u=da.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let h={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return da.set(
{...u,[t]:h}),$n("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),xr.set(xr.get()+1),i||fp()===t?!1:Hc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(mv,"presentGame");
var JK=An();function hv(e){let t=JK(e,()=>{qc.clear();for(let l of[...$s.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?dn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Ph.has(p))xr.set(xr.get()+1);else if(p===vi){let u=VK(c);u&&mv(e,u,{fromBuild:u.buildConversation===!0||Si(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;xr.set(xr.get()+1);let p,u=s;try{p=(await jt(Ma,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let m=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Si(b.sessionId)||Si(b.conversationId);mv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(hv,"watchBuilds");function gv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=He($r);return[a(Rc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Tn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(gv,"Emulator");function bv({shell:e}){let{player:t}=e;return a(Mc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(bv,"EmulatorOverPlayer");var xv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function XK({shell:e,canMovePlayer:t}){return a(fv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(XK,"BelowPlayer");function ZK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(ZK,"EmulatorBadge");var yv={id:"emulator",label:"Emulator",Page:gv,Badge:ZK,pad:"flush",BelowPlayer:XK,OverPlayer:bv,css:[xv],register:hv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ua={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},ao=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Wo(e){if(!ao(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Wo,"d\
uration");var fa=o(e=>ao(e)?`$${e.toFixed(2)}`:"—","usd"),St=o(e=>ao(e)?e.toLocaleString("en-US"):"—","count");function Yc(e){return ao(e)?e<1e4?St(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Yc,"compact");function Ot(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ot,"batchTitle");var Zu={gbdk:"GBDK",gbstudio:"GB Studio"},zn=o(e=>ao(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Ut=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Wo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:fa},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:St},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:St},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:St}],pa=o((e,t)=>ao(e.of(t))?e.of(t):null,"reported"),Xu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Qc=o(e=>Xu(e)===0,"isRanked");
function ef(e,t){let n=t.filter(r=>Qc(r)&&pa(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(ef,"best");function wv(e,t,n){let r=Math.max(0,...n.map(i=>pa(e,i)??0)),s=pa(e,t);
return s===null||r===0?0:s/r}o(wv,"share");function vv(e,t,n){let r=o(s=>pa(t,s),"value");return[...e].sort((s,i)=>Xu(s)-Xu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(vv,"boardOrder");
var kv=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:ao(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Av(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>pa(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Ut[0]),usd:n(Ut[1])}}o(Av,"totals");var eN=[{label:"\
Fastest",metric:Ut[0]},{label:"Cheapest to finish",metric:Ut[1]},{label:"Fewest mistakes",metric:Ut[3]}],Sv=o(e=>eN.map(({label:t,metric:n})=>({label:t,run:ef(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Ev(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(ao(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Ev,"toolRows");function tf(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ua.stopped:
`${t} of ${e.runs.length} finished`}}o(tf,"batchState");function Vc({batch:e}){let{state:t,told:n}=tf(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Vc,"BatchState");function nf({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ne({enabled:s,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(qf,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(nf,"useCover");function Jc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>pt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Jc,"run\
Labels");function Hs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=nf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Qt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?ua[r.state]:"No game"})}o(Hs,"RunCart");function Ys({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(en,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Ys,"RunName");var Xc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ua[e.state]??e.state}),"RunState");function Zc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=nf({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=pt(r.model);return a(
Qt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Zc,"StripCart");function Cv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=xs(),d=Ot(n),p=zn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Zc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Vc,{batch:n})]})}o(Cv,"BatchRow");function Wt({call:e,store:t,reread:n}){let[r,s]=K(!1),[i,l]=K(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(Wt,"useStoreChange");function ed({target:e,store:t,reread:n,onDeleted:r}){let s=Wt({call:e.call,store:t,reread:n}),[i,l]=K(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Uf,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(ht,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(gt,{children:[a(lt,{children:a(ct,{children:`Delete ${i.title}?`})}),a(Lt,{children:[a(j,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(ed,"useDeleteBatches");var tN=8;function Kv({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=K(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),m=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),h=ed({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;h.ask(u,x?Ot(x):`${u.length} batches`)},"askDelete"),b=d?[a(j,{disabled:h.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(j,{disabled:u.
length<2||u.length>tN,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(j,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(j,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(j,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(Cv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>m(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),h.dialog]})}o(
Kv,"AllBatches");var nN=5,Nv=212,rN=40,oN=6,sN=o(e=>Math.max(0,Math.min(oN,Math.floor((e+rN)/Nv)-1)),"stacksThatFit");function iN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=xs(),l=Ot(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,nN).map(c=>a(Zc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${zn(n)}, ${tf(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Vc,{batch:n})]})]})}o(iN,"BatchStack");function Bv({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=K(5*Nv);return T(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Kt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,sN(l)).map(d=>a(iN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Bv,"BatchShelf");var rf="benchmark",aN=2e4,lN=3e3,Rv=o(e=>Ct(rf,e),"takePlayer"),ma=o(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(G,{name:"play",size:14}),"Play"]}),"PlayButton");function Mv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ce(Rt)===rf,[d,p]=K(0),[u,m]=K(null),h=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};T(()=>()=>Zt(rf),[]);
let b=F(c);T(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=K({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};T(()=>{let P=c;return P&&t.call(Vf,{store:n,batch:r.id,run:s.folder}).then(N=>({data:N?.
ok?N:{error:N?.error||"This game could not be played."}}),N=>({isError:!0,error:N})).then(N=>P&&y({attempt:d,...N})),()=>{P=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,k=Kn({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=o(()=>p(P=>P+1),"again"),C=F({heard:!1,wait:null});T(()=>{let P=C.current={heard:!1,wait:null},N=o(S=>{h.current&&S.source===h.current.contentWindow&&S.data?.cs===
Mt.LISTENING&&(P.heard=!0)},"listen");return window.addEventListener("message",N),()=>{window.removeEventListener("message",N),clearTimeout(P.wait)}},[w]);let M=o(()=>{let P=C.current,N=o(()=>{P.heard||
m(w),P.heard=!1},"judge");clearTimeout(P.wait),P.heard?N():P.wait=setTimeout(N,lN)},"onLoad");return T(()=>{if(!w||k)return;let P=setTimeout(()=>m(w),aN);return()=>clearTimeout(P)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Tn,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ma,{onClick:v})]})}):a(In,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:M,player:A,ready:k,visible:!0})]})}o(Mv,"PlayView");var cN=[1,2,3,4,5];function td({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=Wt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Zf,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:cN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(td,"Stars");var Pv=o(e=>e.stopPropagation(),"keep"),dN={key:"time",down:!1};function pN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(wv(e,t,n)*100)}%`}})})]})}o(pN,"Measure");function uN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Ut.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(G,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(uN,"Head");function fN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Pv,role:"cell",children:!i&&r.result?a(td,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Pv,role:"cell",children:r.game?.playable?a(ma,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(fN,"After");function _v({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=dN,onSort:p,onRun:u,onPlay:m,refresh:h,reread:g}){let b=Ut.
find(w=>w.key===d.key),x=c?r:vv(r,b,d.down),y=new Map(Ut.map(w=>[w.key,c?null:ef(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(uN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,E)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Qc(w)?E+1:""}),a("span",{role:"cell",children:a(Hs,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ys,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Xc,{run:w})]}),...Ut.map(k=>a(pN,{metric:k,off:!c&&!Qc(w),run:w,runs:r,top:y.get(k.key)===w},k.key)),a(fN,{batch:n,label:s.get(w.folder),onPlay:m,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(_v,"Board");var Tv="Other",Iv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],mN=o(e=>Iv.find(([,t])=>t.test(e))?.[0]??Tv,"kindOf"),hN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Dv(e){let t=Ev(e);return[...Iv.map(([n])=>n),Tv].map(n=>({name:n,tools:t.
filter(r=>mN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>hN(n.tools.map(i=>i.counts[s])))}))}o(Dv,"toolKinds");var gN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function bN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(G,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:gN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(bN,"kindRows");function Ov({runs:e,labels:t,open:n=[],onOpen:r}){let s=Dv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>bN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Ov,"ToolTable");function xN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=Sv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Hs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(xN,"Verdicts");
function yN({batch:e,runs:t}){let n=Av(t),r=e.effort?Dr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Wo(n.seconds)],["Cost",
fa(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(yN,"Asked");function Gv({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:x,again:y}){let A=Wt(
{call:t.call,store:n,reread:x}),w=ed({target:t,store:n,reread:x,onDeleted:m}),E=A.busy||w.busy,k=A.problem||w.problem,v=r.state==="running",C=pn(v),{runs:M}=r,P=M.filter(R=>!["waiting","running"].includes(
R.state)).length,N=v?M.map(R=>kv(R,C)):M,S=o(async()=>{await A.ask(tm,{batch:r.id}),b()},"stop"),L=o(async()=>{let R=await A.ask($f,{batch:r.id});R&&await _n(e,R.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),_=o(async()=>{let R=await A.ask(Ra,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:B,model:I})=>({provider:B,model:I})),effort:r.effort,turns:r.turns});R?y.started(R.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Ot(
r)}),a("span",{className:"cs-bm-note",children:zn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(P+1,M.length)}\
 of ${M.length}`:r.state}),v?a(j,{disabled:E,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:E,onClick:L,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:E,
onClick:o(()=>w.ask([r.id],Ot(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:E||y.off,onClick:_,size:"sm",variant:"default",children:"Run again"})]})]}),a(yN,{batch:r,
runs:N})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(xN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(_v,{batch:r,catalog:i,labels:s,marks:l,onPlay:h,onRun:g,onSort:o(R=>p(
{sort:R}),"onSort"),refresh:b,reread:x,running:v,runs:N,sort:c.sort,store:n,target:t}),v?null:a(Ov,{labels:s,onOpen:o(R=>p({open:R}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o(Gv,"BatchView");var wN="custom";function nd(e){let t=Ne({...Wa(Ue(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ue(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==wN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(nd,"useCatalog");var Fv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),zv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function vN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Ut.map(c=>[c.key,
Fv(l.map(c.of).filter(zv))])),rating:Fv(i.map(c=>c.rating).filter(zv))}})}o(vN,"modelRows");var kN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function jv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ne({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Wf,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ue(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=ue(()=>vN(c??[]),[c]),p=ue(()=>Jc([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:Ot(h)}),a("span",{className:"cs-bm-note",children:zn(h)}),a("span",{className:"cs-bm-note",children:Zu[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Ut.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ys,{catalog:r,label:p.get(h.run.folder),marks:s,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Zu[h.kind]},"kind")]})}),a("td",{children:`${St(h.finished)} of ${St(
h.runs)}`}),...Ut.map(g=>a("td",{className:kN(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Xe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(jv,"CompareVie\
w");var Uv=o((e,t)=>e.map((n,r)=>a(tn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Wv({items:e,running:t}){let n=sr(e);return n.flatMap((r,s)=>{let i=Li(r,null),l=t&&
s===n.length-1;return[...Uv(i.intro,`i${r.key}`),i.entries.length||l?a(Wi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Uv(i.outro,`o${r.key}`)]})}o(Wv,"SimpleChat");var AN=6,SN=600,EN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,of=o(e=>e<10?`${e.toFixed(1)} s`:Wo(e),"stepSeconds");function CN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(CN,"sentCode");function KN(e){let t=Bn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(KN,"returnedCode");function NN(e){let t=e.split(EN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(NN,"colored");function qv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=K(!1),c=e.split(`
`,AN).join(`
`).slice(0,SN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?NN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(qv,"Clamped");var $v=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Hv=vr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=K(null),m=p??{args:t,returned:n},h=CN(e,m.args),g=ue(()=>typeof m.returned=="string"&&m.returned?KN(m.returned):null,
[m.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(bs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${of(d)}`}):null,g?a("span",{children:`returned ${Yc(r??n.length)} characters`}):null]}),a($v,
{label:"Sent",children:h?a(qv,{code:h,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a($v,{label:"Returned",children:a(qv,{bad:l==="failed",code:g,more:b})}):null]})});var BN=[];function RN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Ro,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(Ko,{assets:BN,named:!0,tool:e}),a(Hv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(RN,"stepView");function MN(e){return a(Ro,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${of(e.took)}`}):null]})},`call${e.number}`)}o(MN,"callView");function PN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>RN(s,n,r)):e.kind==="call"?MN(e):e.kind==="thought"||e.
kind==="assistant"?a(Ro,{at:e.at,since:n,children:a(tc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(PN,"itemView");function Yv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>PN(s,i,n,r))})})}o(Yv,"TechnicalChat");var _N=2e3,TN=200,IN=32e3,DN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function ON(e){let{message:t,notLoaded:n}=ye(e);return n||e?.code===4007||DN.test(t.trim())}o(ON,"ref\
used");function GN(e,t,n){let[r,s]=K([]),[i,l]=K(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,T(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,m=null,h=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:TN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),h=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(ON(x)){l(!0);return}h+=1}!u&&(n||!b)&&(m=setTimeout(g,Math.min(_N*2**h,IN)))},"pull");return g(),()=>{u=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}o(GN,"useChatRows");var Qv=[["s\
imple","Simple"],["technical","Technical"]],LN=Qv.map(([e])=>e);function Vv({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=GN(e,t,n),d=ue(()=>tr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,m]=K("simple"),h=F(null),g=F(!0);return fe(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Qv.map(([b,x],y)=>a("button",{...Ii(LN,u,y,m,!1),"aria-checked":b===u,onClick:o(
()=>m(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Wv,{items:d,running:n}):a(Yv,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Vv,"LiveChat");async function FN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(kd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(FN,"readStored");function Jv({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=ue(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ne({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>FN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ue(()=>c?tr(c.messages,!1,null,!0,!0):null,[c]),p=De(async u=>{let m=await s.current(kd,{...i,call:u.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:dn(u.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:h.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Jv,"useStoredChat");function zN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(zN,"clockAt");var jN=o(e=>Tt({name:e})[1],"words");function Xv({target:e,store:t,batch:n,run:r}){let s=Ne({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(om,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Xv,"useTimeline");function Zv({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:zN(t.at)}),a("span",{children:jN(t.tool)}),t.calls>1?a("small",{children:`×${St(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${St(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${St(e.more)} more`}):null]}):null}o(Zv,"Timeline");var UN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],e1=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),St(n)]),"byUse"),qo=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function sf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(sf,"List");function WN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(qo,{label:"Time",value:Wo(t)}),a(qo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:fa(e.cost?.usd)}),a(qo,{label:"Model calls",value:St(e.calls)}),a(qo,{label:"Tool calls",value:St(e.tool_calls)}),a(qo,{bad:e.tool_errors>0,label:"Mistakes",value:St(e.tool_errors)}),a(qo,
{label:"Builds",value:St(e.builds)}),e.kind?a(qo,{label:"Made with",value:Sp[e.kind]}):null]})}o(WN,"Facts");function t1({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let m=Ue(),h=Wt({call:e.call,store:t,reread:u}),g=Xv({target:e,store:t,batch:n.id,run:r}),b=Jv({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,w=pn(y),E=o(
async()=>{await h.ask(Hf,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),p())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=e1(A?.tools),
C=e1(g?.errors),M=a(Zv,{data:g}),P=[r.game?.playable?a(ma,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:E,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:o(()=>Rn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ot(n)} · ${zn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Hs,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Ys,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Xc,{run:r}),x?a(td,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),P.length?a("div",{className:"cs-bm-bar",children:P}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(WN,{numbers:A,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Vv,{
fallback:M,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):M,f("aside",{className:"cs-bm-side",children:[A?a(sf,{label:"Tokens",rows:UN.map(([N,S])=>[N,Yc(A.tokens?.[S])])}):
null,v.length?a(sf,{label:"Tools",rows:v}):null,C.length?a(sf,{label:"Mistakes",rows:C}):null]})]})]})}o(t1,"RunView");var qN=600,$N=new Set(["STORE_CHANGED","FLAG_OFF"]),ha={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},n1=o(e=>Object.keys(ha).find(t=>ha[t].fields.includes(e)),"groupOf"),HN={prompt:null,text:"",models:[],
effort:"high"},af=new Map;function YN(e,t){let n=new Set,r=new Set,s={...HN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,m=!1,h=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let C=JSON.stringify(s.models);for(let[M,{fields:P}]of Object.entries(ha))r.has(M)||(s={...s,...Object.fromEntries(P.filter(N=>N in v).
map(N=>[N,v[N]]))});g+=JSON.stringify(s.models)===C?0:1},"refresh");async function E(){if(u){m=!0;return}if(p||!c||!r.size)return;let v=[...r],C=Object.fromEntries(v.flatMap(N=>ha[N].fields.map(S=>[S,
s[S]]))),M=[];r.clear(),u=!0,m=!1;try{let N=await c(rm,{store:e,...C});if(N?.ok){i=null,M=v.filter(L=>!ha[L].kept(N.setup,C));let S=g;w(Object.fromEntries(Object.entries(N.setup).filter(([L])=>!v.includes(
n1(L))))),b=g===S?b:Date.now()}else M=v,$N.has(N?.code)?(p=!0,d()):i=N?.error||"The benchmark could not be saved.";A()}catch{M=v}finally{u=!1,x=Date.now()}let P=r.size>0||m;M.forEach(N=>r.add(N)),P&&E()}
o(E,"send");let k=o(()=>{clearTimeout(y),y=setTimeout(()=>{E()},qN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(C=>r.add(n1(C))),s={...s,...v},A(),k()},"change"),choices:o(()=>h,"choices"),flush:o(()=>{clearTimeout(y),E()},"flush"),reach:o((v,C)=>{c=v,d=C},"reach"),answered:o((v,C)=>{p=!1,!u&&C>x&&(w(v),
A()),r.size&&k()},"answered")}}o(YN,"makeDraft");function r1(e,t){let n=JSON.stringify([e,t.store]);return af.has(n)||af.set(n,YN(t.store,t.setup)),af.get(n)}o(r1,"draftFor");function ga({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
G,{name:"check",size:13}):null},"tick"),r]})}o(ga,"MenuChoice");var lf="[role^=menuitem]";function rd(){let[e,t]=K(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return T(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(lf))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(rd,"usePop");var od=o(e=>e.target.matches(lf)?Ml(e,e.currentTarget,lf):null,"menuKeys");function o1({effort:e,onChange:t}){let n=rd(),r=Dr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(G,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:od,role:"menu",children:Dr.map(([i,l])=>a(ga,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(o1,"EffortMenu");function s1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Nl(e),d=F(null),{providers:p}=t,u=ue(()=>Lr(p),[p]),m=ue(()=>new Set(n.map(g=>Fr(g.provider,g.model))),[n]),h=Bl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Rl,{browse:h,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Ti(()=>{}):null,onStar:c,picked:o(g=>m.has(Fr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(s1,"ModelPanel");var QN=80;function sd({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:m}){let h=rd(),[g,b]=K(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;T(()=>{h.open||(b(null),m())},[h.open]);let w=o(async M=>{let P=h.opening(),N=await M;P()?N&&h.close():m()},"answered"),E=o((M,P)=>{w(p(M,P))},"save"),k=o(M=>{h.close(),d(M)},"\
choose"),v=o((M,P,N)=>f("button",{disabled:P,onClick:N,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),C=g===null?[n?v("Save changes",A||!r||!s,()=>E(
n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:QN,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!A&&E(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(j,{disabled:A||!g.trim(),onClick:o(()=>E(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(G,{name:"chevron-down",size:12})]}),h.open?f("div",{className:"cs-bm-menu",onKeyDown:od,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(M=>a(ga,{disabled:A,on:M.id===n?.id,onClick:o(()=>k(M.id),"onClick"),children:M.name},M.id)),a(ga,{disabled:A,on:!n,onClick:o(()=>k(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(sd,"SavedMenu");var i1=24,VN=6,l1=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(G,{name:"warning",size:12})}),"NotAvailable"),a1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function JN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=pt(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(l1,{}):a(en,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}o(JN,"ModelChip");function c1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,m=Wt({call:l,store:n.store,reread:c}),[h,g]=K(!1),b=F(null),[x,y]=K(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(S=>x?S.id===x.id:a1(S.models,
u))??null:null;T(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let E=ue(()=>Lr(i.providers),[i.providers]),k=o(S=>{let L=u.filter(_=>_.provider!==S.provider||_.model!==S.model);(L.length<u.length||u.length<
i1)&&(y({id:w?.id??null}),r.change({models:L.length<u.length?L:[...u,S]}))},"toggle"),v=o(async(S,L)=>{let _=await m.ask(Qf,{id:L,name:S,models:u});return _&&(d({lineups:_.lineups}),y({id:_.lineup})),
!!_},"save"),C=o(async()=>{let S=await m.ask(Yf,{id:w.id});return S&&(d({lineups:S.lineups}),y({id:null})),!!S},"remove"),M=o(S=>{let L=p.find(_=>_.id===S);y({id:L?.id??null}),L&&r.change({models:L.models})},
"choose"),P=o(S=>E.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),N=o(S=>`${S.provider}:${S.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,VN).map(S=>a("i",{children:a(en,{className:"cs-bm-chip-mark",letters:P(S),slug:S.
provider})},N(S)))},"marks"):null,u.every(i.available)?null:a(l1,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(G,{name:"chevron-down",
size:12},"more")]},"pill"),a(ht,{open:h,onOpenChange:g,children:h?f(gt,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(lt,{children:a(ct,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(sd,{busy:m.busy,changed:w?!a1(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:M,onClosed:m.forget,onDelete:C,onSave:v,
problem:m.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(JN,{mark:P(S),missing:!i.available(S),onRemove:o(()=>k(S),"onRemove"),pair:S,provider:i.providers.find(L=>L.slug===S.provider)},N(S)))}),a(
s1,{catalog:i,ctx:e,full:u.length>=i1,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(c1,"ModelsBox");var XN=8e3;function d1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=Wt({call:r,store:e.store,reread:s}),d=l.find(h=>h.id===n.prompt)??null,p=o(async(h,g)=>{let b=t.choices(),x=await c.
ask(Xf,{id:g,name:h,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:h}=d,g=await c.ask(Jf,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=o(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(sd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:XN,onChange:o(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(d1,"PromptBox");function p1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ra,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(G,{name:"play",size:13}),"Run"]})}o(p1,"RunBox");function u1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=r1(t.key,n),c=ce(l),d=nd(t),p=Wt({call:t.call,reread:r,store:n.store});return T(()=>l.reach(t.call,r)),T(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),T(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(d1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
c1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(o1,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(p1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(u1,"Setup");function f1(){let e=_e(),t=xt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new Sn;if(_e()!==e)throw new Error(
"The connection changed.");return n?O.requestProfile(n,s,i):O.request(s,i)},"call")}}o(f1,"benchmarkTarget");var m1=2e3,id="plugin.hermretro.benchmark";function h1({target:e,store:t,open:n}){let r=Ne({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(nm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?m1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ne({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(em,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?m1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");T(()=>typeof O.
onEvent=="function"?O.onEvent(id,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return T(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(h1,"useWatch");var ZN=o(()=>qn().replaceAll("-","").slice(0,16),"requestId");function e2({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=K(void 0),[d,p]=K(null),[u,m]=K(null),[h,g]=K(!1),[b,x]=K({}),y=F(
null),[A]=K(()=>Date.now()),w=nd(t),E=ue(()=>Lr(w.providers),[w.providers]),{history:k,batch:v,refresh:C}=h1({target:t,store:n.store,open:l?.batch??null}),M=k.data?.ok?k.data.batches:null,P=M?.find(H=>H.
state==="running")??null,N=!!M&&k.dataUpdatedAt>=A;T(()=>{l===void 0&&N&&c(P?{batch:P.id}:null)},[l,N,P]);let S=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,L=S&&l.run?S.runs.find(H=>H.folder===
l.run):null,_={catalog:w,marks:E,store:n.store,target:t},R=o(H=>(y.current?.asked!==H&&(y.current={asked:H,request:ZN()}),y.current.request),"requestFor"),B=o(H=>{y.current=null,C(),c({batch:H.id})},"\
started"),I=o(H=>{c(null),m(H)},"compare"),D=o(H=>{c(q=>q&&H.includes(q.batch)?null:q),p(q=>q&&H.includes(q.batch)?null:q),m(q=>q?.some(ae=>H.includes(ae))?null:q)},"close"),z=o(H=>{C(),D(H)},"left");
T(()=>typeof O.onEvent=="function"?O.onEvent(id,H=>H?.payload?.deleted&&D(H.payload.batches??[H.payload.batch])):void 0,[]),T(()=>{M&&!M.length&&g(!1)},[M]);let W=ue(()=>Jc(S?.runs??[],w),[S,w]),X=h?"\
All batches":"Benchmark",Y=d&&S?.id===d.batch?S.runs.find(H=>H.folder===d.run):null,Q=o(H=>{Rv(()=>p(null)),p({batch:S.id,run:H})},"onPlay");if(Y)return a(Mv,{..._,back:L?W.get(L.folder):Ot(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:Y},`play ${Y.folder}`);if(L)return a(t1,{..._,batch:S,label:W.get(L.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:Q,refresh:C,reread:r,run:L},"run");
if(S)return a(Gv,{..._,again:{off:!!P,requestFor:R,started:B},arranged:b.batch===S.id?b:{},back:X,batch:S,ctx:e.ctx,labels:W,onArrange:o(H=>x(q=>({...q.batch===S.id?q:{},...H,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:Q,onRun:o(H=>c({batch:S.id,run:H}),"onRun"),refresh:C,reread:r},"batch");if(u&&!l)return a(jv,{..._,ids:u,onBack:o(()=>m(null),"onBack")},"compare");if(l){
let H=v.data?.error||v.error?.message;return H?[a("div",{className:"cs-bm-top",children:a(j,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${X}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:H},"note")]:[i,a(Xe,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&M?.length?a(Kv,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:I,onDeleted:z,onOpen:o(
H=>c({batch:H}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(kr,{id:"platformer"},"level"),i,a(u1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:N,
running:!!P,requestFor:R,started:B,refresh:C}},"setup"),M?.length?a(Bv,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o(H=>c({batch:H}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(e2,"Views");var cf=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function g1({shell:e}){let t=Ue(),n=f1(),r=[$,"benchmark",n.key],s=Ne({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(jf),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(T(()=>typeof O.onEvent=="function"?O.onEvent(id,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return cf(a(e2,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?cf([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):cf([i,a(Xe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(g1,"Benchmark");var b1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var x1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var y1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var t2="96px",n2="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",r2="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",w1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${n2}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${r2}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${t2}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var v1={id:"benchmark",label:"Benchmark",Page:g1,pad:"flush",css:[b1,w1,x1,y1],flag:"benchmark"};var df=[S0,hw,yv,v1];var k1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),A1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var o2=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),s2=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),S1=/^[a-z][a-z0-9-]*$/,i2=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Qs=o(e=>typeof e=="function","isFunction");function a2(e,t=k1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!S1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Qs(l.Page)&&p.length>
0&&p.every(h=>h?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...E1(l,d,
o2,n,t,u).map(h=>({...h,owner:l.id}))),!Qs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of p){let g=`${d} (tab ${h?.id})`;(!S1.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Qs(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...E1(h??{},g,s2,n,t,u||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!i2.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Qs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Qs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(a2,"pageProblems");function E1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Qs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(E1,"describe");function l2(e,{events:t,slots:n}){let r=a2(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(l2,"wirePages");var pf=l2(df,{events:ri,slots:Qd});dv(df);var C1=pf.pages,uf=o(e=>C1.find(t=>t.id===e)??null,"pageById");function K1(e,t=C1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(K1,"visiblePages");var c2=An();function N1(e){let t=c2(e);for(let n of pf.
registers)n(e);for(let{name:n,fn:r}of pf.listeners)t.add(ri.on(n,s=>{t.active()&&r(s,e)}))}o(N1,"startPages");var ad=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var $o=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],d2=["games","benchmark"],ld=Object.fromEntries($o.map(e=>[e.id,d2.includes(e.id)?"keep":"delete"])),gf=o(
e=>$o.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function xa(e){return e?.route?.connectionId||O.activeConnectionId?.()||"local"}o(xa,"connectionOf");function bf(){try{return O.
state.profile?.get?.()??null}catch{return null}}o(bf,"appProfile");var ba="resetDone",mf=["history","logs","games","benchmark","chats","settings","toolchain"],p2=6e5,hf=o(e=>$o.find(t=>t.id===e)?.label??
e,"label");function B1(e,t={},n=$o){let r={...e},s={};for(let{id:c}of $o)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(B1,"settleChoices");function xf(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...mf.filter(t).map(n=>({id:n,label:hf(n)})),...t("profile")?[{id:"profile",label:hf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(xf,"resetSteps");
async function u2(e,t){if(typeof O.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await O.deleteProfile(e.route??Me),Cm(
t,e.route)}o(u2,"deleteStudioProfile");async function ff(e,t,n={}){let r=await nn(e,vm,{part:t,...n},p2);if(!r?.ok)throw Object.assign(new Error(r?.error||`${hf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(ff,"backendPart");function R1(e){let t=We(e,ba);return t&&typeof t=="object"?t:null}o(R1,"pendingReset");function yf(e){ve(
e,ba,null)}o(yf,"forgetReset");function f2(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===xa(t)}o(f2,"sameInstall");async function M1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=_e(),m=xf(t),h=new Set,g=o(()=>gf(d).filter(y=>!h.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of m.entries()){p(y);try{if(A.id!=="update"&&!h.has("profile")){let w=await xn(i);if(w.length)throw new Error(zs(w,"reset hermretro"))}if(A.
id==="stop")await ff(s,"stop",{parts:m.map(w=>w.id).filter(w=>mf.includes(w))});else if(mf.includes(A.id))b.deleted+=await ff(s,A.id);else if(A.id==="profile")await u2(i,u),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Me&&(b.ambient="default"),l&&await ff(l,"links");else if(l){let w=We(e,bn);if(w&&!f2(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let E=o(k=>ve(e,bn,{at:Date.now(),error:k,connectionId:xa(l),profile:l.profile}),"mark");ve(e,ba,b),b.update=await cc({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>xn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>E(null),"installed"),refused:o(()=>ve(e,bn,null),"refused"),remember:o(k=>{ve(e,bn,null),ve(e,Jr,{...k,
from:c}),ve(e,ba,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&E(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(h.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(h.add(A.id),b.kept=g())}return b.update&&ve(e,ba,b),b}o(M1,"runReset");var wf=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],_1="reset",cd=o(e=>e.typed.trim().toLowerCase()===_1,"typedReset");function m2(e,t){let n=t[e]??{},r=n.bytes>0?Vt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(m2,"detail");function h2({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[m2(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(_f,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:wf,sizing:"equal",value:e.choices[n]})})]},n))})}o(h2,"Choose");function P1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:$o.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?Vt(r[i].bytes):
"")})]},i))})]})}o(P1,"Column");function g2({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(P1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(P1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:_1})]}),a(Ca,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(g2,"Confirm");function b2({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(b2,"Steps");function x2(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(x2,"versionLine");function y2({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Vt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",x2(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(y2,"Done");function w2(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(h2,{reset:e});case"confirm":return a(g2,{reset:e});case"running":return a(b2,{
reset:e});default:return a(y2,{reset:e})}}o(w2,"body");function v2(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!cd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(v2,"footer");var k2={running:"Resetting hermretro",done:"hermretro is reset"};function dd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ht,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(gt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(lt,{children:a(
ct,{children:n?"The reset stopped":k2[e.phase]??"Factory reset hermretro"})}),w2(e),a(Lt,{className:"cs-rst-foot",children:v2(e)})]})})}o(dd,"ResetDialog");var A2="No studio profile",S2="Not made by hermretro";async function vf(e,t){let r=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).find(s=>tt(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(vf,"profileOn");async function T1(e,t,n=[]){let s=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(tt),
i=[...new Set([Me,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await vf(l,e);if(c)try{let d=await nn(c,Nt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(T1,"\
statusOn");async function I1(e){let t;try{t=await nn(e,Sd,{},12e4)}catch(n){throw ye(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(I1,"readPlan");async function E2(){let e=xa({route:null}),t=bf(),n=await T1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Me?s:await vf(Me,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await I1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await T1(e,t,[Me]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await I1(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await vf(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await nn(g,Sd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?S2:A2,y=!!m?.linked||m?.profile===
Me;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof O.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(E2,"readContext");
function pd(e){let t=Ue(),[n,r]=K(()=>{let A=R1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=K(ld),[l,c]=K(!1),[d,p]=K(""),u=n.context??null,m=gf(u?.parts),h=B1(s,u?.locked,m);T(()=>{
if(n.phase!=="loading")return;let A=!0;return E2().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";T(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&nn(A,Nt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(E=>({...E,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=xf(h.choices);r(E=>({...E,phase:"running",steps:A,step:0})),an(!0);let w;try{w=await M1({ctx:e,choices:h.choices,...u,onStep:o(E=>r(k=>({...k,step:E})),"onStep")})}finally{an(!1),h.choices.toolchain===
"delete"&&t.resetQueries({queryKey:ho})}r(E=>({...E,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(yf(e),i(ld),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&xa({route:null})!==A||w&&bf()!==w)throw new Error("Hermes is on another connection now.");await O.restartGateway()!==!1&&(yf(e),await lc())}catch(A){
O.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:p,
choose:o((A,w)=>{p(""),i(E=>({...E,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(ld).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof O.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(pd,"useReset");function D1({ctx:e}){let t=pd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:ad}),a(Eu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Nf,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(dd,{reset:t})]})}o(D1,"SettingsPage");var O1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var G1={hermes:O1};var F1="background",ud=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],L1=be(null);function C2(e){let t=We(e,F1);return ud.some(n=>n.id===t)?t:ud[0].id}o(C2,"storedLook");function fd(e){
let t=ce(L1)??C2(e),n=De(r=>{e.storage.set(F1,r),L1.set(r)},[]);return[t,n]}o(fd,"useLook");var md=new Map(zc.map(e=>[e.id,e]));function K2(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(h=>h.matches?.(l)||h.querySelector?.(l),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{m.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(K2,"browserEnv");function z1({background:e,shown:t}){let n=F(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:K2(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(z1,"BackgroundSlot");var N2=1230;function j1({id:e}){let t=F(null),[n,r]=K(0);return fe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/N2),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(z1,{background:md.get(e),shown:!0})})})}o(j1,"BackgroundPreview");function U1({ctx:e}){let[t]=fd(e),[n,r]=K(jd),s=t==="blank"?null:n,[i,l]=K([]);fe(()=>{
let d=o(()=>r(jd()),"update");return d(),th(d)},[]),s&&!md.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&md.has(s)&&!i.includes(s)?[...i,s]:i;
return fe(()=>{c!==i&&l(c)}),c.map(d=>a(z1,{background:md.get(d),shown:d===s},d))}o(U1,"BackgroundLayer");function W1({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(G,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(W1,"SettingsButton");var q1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function $1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=q1[n]??q1.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(G,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o($1,"UpdateChip");function kf({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let d=s.open?null:t.page,p=F(null);return T(()=>{let u=p.current?.querySelector("[aria-current\
]")?.getBoundingClientRect(),m=p.current?.getBoundingClientRect();u&&u.left<m.left?p.current.scrollLeft-=m.left-u.left:u&&u.right>m.right&&(p.current.scrollLeft+=u.right-m.right)},[d]),f("header",{className:"\
cs-top",children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("spa\
n",{children:"retro"})]}),l?a(Et,{label:`Showing the "${l}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"\
cs-top-profile",children:[a(G,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:m,Badge:h})=>f("button",{"aria-current":d===
u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onClick"),type:"button",children:[m,h?a(h,{nav:t}):null]},u))}),f("div",{className:"cs-top-end",children:[i,!i&&a("b\
utton",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f("span",{children:[a(G,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio con\
nection"})]})}),!i&&c?a($1,{update:c}):null,!i&&a(W1,{onToggle:s.toggle,open:s.open})]})]})}o(kf,"StudioNav");function H1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Xe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Xe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(At,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ye(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ye(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(At,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:o(()=>O.navigate(Zo),"onClic\
k"),size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Pb,{command:Of})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(H1,"NotRunning");var B2=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ya({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(ya,"row");function vt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ya({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(vt,"choiceR\
ow");function wa({on:e,set:t,...n}){return vt({...n,choices:B2,current:e,choose:t})}o(wa,"toggleRow");function st({run:e,...t}){return{...ya(t),open:e??null}}o(st,"actionRow");function lo({screen:e,...t}){
return{...ya(t),screen:e}}o(lo,"screenRow");function wn(e){return ya(e)}o(wn,"infoRow");function Vs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?vt(
{...c,choices:s,current:i,choose:l}):{};return{...ya(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Vs,"itemRow");function vn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Ue(),d=i?.[t],p=o(async u=>{let m=await Te(ym,{key:t,value:u}).catch(h=>({ok:!1,error:Je(h,"change this sett\
ing")}));if(!m?.ok){O.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:Cn})},"set");return r?
wa({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?wn({id:t,label:n,gap:s}):wa({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(vn,"useHermesSetting");function R2(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(R2,"shown");function M2({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Gs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(M2,"action");function P2({studio:e}){let t=vn({studio:e,setting:"hardware_enabled",label:Ls.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>st({id:s.id,label:Ls[s.id],...R2(s),run:M2({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(P2,"useSetupRows");var Y1={
title:"Set up",useRows:P2};function _2({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[vn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),lo({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:Y1})]}}o(_2,"useChromaticRows");var Q1={id:"chromatic",label:"Chromatic",useRows:_2};function T2({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Kl(e),l=r.flatMap(c=>c.models.map(d=>Vs({id:`${c.slug}:${d}`,label:Ks(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(T2,"useModelRows");var V1={title:"Model",useRows:T2};var I2=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function D2(e){let t=Or(e)?[]:Gr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Cs("")},...t]}o(D2,"efforts");function O2({ctx:e,studio:t}){
let[n,r]=dh(),s=Kl(e),i=vn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[vt({id:"start",label:"Start with",choices:I2,current:n,choose:r}),lo({id:"mod\
el",label:"Model",value:s.pick.model?Ks(s.pick.model):"",screen:V1}),s.effortOpen?vt({id:"effort",label:"Effort",choices:D2(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):wn({id:"effor\
t",label:"Effort"}),s.fastOffered&&wa({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(O2,"useGameRows");var J1={id:"game",label:"Game",useRows:O2};function G2({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[vn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),vn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(G2,"useLabsRows");var X1={id:"labs",label:"Labs",useRows:G2};function L2({ctx:e}){let[t,n]=fd(e);return{rows:[vt({id:"background",label:"Background",choices:ud,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(j1,{id:t},t)})}}o(L2,"useLookRows");var Z1={id:"look",label:"Look",useRows:L2};var F2=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],z2=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],j2=Yr.map(e=>({id:e,label:Ql(e)}));async function U2(e){let t=await yt(km).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){O.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await _n(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(U2,"openSkinsFolder");function W2({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(W2,"SkinArt");function q2({ctx:e,studio:t}){let[n,r]=Vl(e),s=Ne({queryKey:[$,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(on,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Pr(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[vt({id:"view",label:"View",choices:F2,current:n.view,choose:o(d=>r({view:d}),"choose")}),vt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),vt({id:"scale",label:"Scale",choices:j2,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),vt({id:"panel",label:"Playtest panel",choices:z2,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),st({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{U2(e)},"run")})],beside:a(W2,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(q2,"usePlayerRows");var ek={id:"player",label:"Player",useRows:q2};function Js({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=F(null);T(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Js,"OptionsDialog");function tk({request:e,ready:t}){let[n,r]=K("");return T(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(tk,"useImageProvider");function Xs(e){T(()=>{e&&O.notify({kind:"error",message:e})},[e])}o(Xs,"useNotifyError");var hd=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function $2(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>O.navigate(Na),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(rn(t))return st({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=hd.find(d=>d.id===n.routes[t.id])??hd[0];return Vs(
{...l,value:c.label,verb:c.label,choose:c===hd[0]?s:i,choices:hd,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?st({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?st({...l,value:"Sign in",run:i}):st(l)}o($2,"otherRow");function H2({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:bc(l)}));return[wn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),vt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(H2,"chosenRows");function Y2({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Js,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(gc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(Y2,"KeyDialog");function Q2(){let e=Zr({checks:!1}),[t,n]=K({}),r=F(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=xc(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(u=>u.id===l.adding),d={routes:t,route:o((u,m)=>n(h=>({...h,[u]:m})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(Xs(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?st({id:"refresh",label:"Refresh",run:l.busy?null:i?l.reload:e.refresh}):wn({id:"finding",label:"Finding image providers…"})]};let p=l.others.sort((u,m)=>Number(rn(m))-Number(
rn(u)));return{rows:[...H2(l),...p.map((u,m)=>$2(l,u,{...d,gap:m===0&&!!l.chosen}))],dialog:c&&r.current&&a(Y2,{image:l,held:r.current,row:c})}}o(Q2,"useImagesRows");var nk={title:"Images",useRows:Q2};function V2(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Vs({id:t.provider,label:t.label,value:r?`Added · ${fu(n)}`:fu(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(V2,"providerRow");function J2(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return vt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(J2,"\
modelRow");function X2(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&st({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),st({id:"import",label:Us(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&st({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(X2,"act\
ionRows");function Z2({ctx:e,back:t}){let n=Zr({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=uc({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return Xs(n.error||i.error),i.inventory?{rows:[],below:f("div",{children:[a("style",{children:Po}),a(mc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>V2(i,l)),
i.opts.length>0&&J2(i),...X2(i)]}:{rows:[n.error||i.error?st({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):wn({id:"finding",label:"Finding providers…"})]}}o(Z2,"useProvidersRo\
ws");var rk={title:"Providers",useRows:Z2};var eB=["loading","choose","confirm"];function tB({reset:e}){let t=o(()=>cd(e)&&e.run(),"go");return a(Js,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!cd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(tB,"TypeReset");
function nB({studio:e,back:t}){let{reset:n}=e,r=F(n),s=F(!1);return r.current=n,T(()=>(n.phase==="closed"&&n.open(),()=>eB.includes(r.current.phase)&&r.current.close()),[]),T(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>vt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:wf,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),st({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),st({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(tB,{reset:n})}}o(nB,"useResetRows");var ok={title:"Reset",useRows:nB};function rB({removal:e}){return a(Js,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Au})})}o(rB,"RemoveDialog");function oB({studio:e}){let t=Zr({checks:!1}),n=F(null),r=Su({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=tk({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,m)=>()=>!t.busy&&void t.act(()=>t.request(u,{},m)),"run");return Xs(
t.error),{rows:[vn({studio:e,setting:"auto_update",label:"Auto update"}),wn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&lo({id:"providers",label:"Model providers",gap:!0,screen:rk}),
l&&lo({id:"images",label:"Image generation",value:c,screen:nk}),st({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Vr(s)&&st({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&st({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),lo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:ok})],dialog:r.state==="confirm"&&a(rB,{removal:r})}}o(oB,"useStudioRows");var sk={id:"studio",label:"Studio",
useRows:oB};var ik=[J1,ek,Z1,Q1,sk,X1];var sB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function lk(e,t=!1,n=!1){return sB.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(lk,"footHints");function iB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(iB,"Value");var ak=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function ck({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=F(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:ak(["Enter"," "]),onKeyUp:c===
t?void 0:ak([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(iB,{row:l})]},l.id)])})}o(ck,"OptionRows");var gd=-1;function aB(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(aB,"nextTab");function lB({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:w,start:E=0}=e.useRows({ctx:t,studio:n,back:u}),k=x.filter(Boolean).map((S,L)=>{let _=S.screen?()=>m(S.screen):S.open,R=S.change&&
(B=>{M(L),S.change(B)});return{...S,change:R,open:_&&(()=>{M(L),_(),h()})}}),v=p?s:s==null?E:Math.max(0,k.findIndex(S=>S.id===s)),C=k[v],M=o(S=>{i(p?S:k[S]?.id),c(!0)},"point"),P=o(S=>Math.max(p?gd:0,
Math.min(k.length-1,v+S)),"next"),N=o(S=>P(S)!==v&&M(P(S)),"move");return d.current=(S,L)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")N(-1);else if(S==="ArrowDown")N(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let _=S==="ArrowLeft"?-1:1;v===gd?p(_):C?.change?.(_)}else if(S==="Enter"&&L)(C?.pick??C?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(ck,{at:l?v:null,onHover:o((S,L)=>{M(S),g(L)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:M,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:lk(k,!!p,!l).map(([S,L])=>f("span",{children:[a("kbd",{children:S}),
L]},L))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(lB,"OptionsBody");function cB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(cB,"Title");function dk({ctx:e,studio:t,
onClose:n,tabs:r=ik}){let[s,i]=K(r[0].id),[l,c]=K(0),[{screens:d,lit:p},u]=K({screens:[],lit:!1}),m=F(null),h=F(null),g=F(!1),b=F(!1),x=F(null),y=r.find(N=>N.id===s),A=d.at(-1);T(()=>m.current?.focus?.(
{preventScroll:!0}),[d.length]);let w=o((N,S)=>{i(N),c(S),E(!1)},"pick"),E=o(N=>u(S=>({...S,lit:N})),"setLit"),k=o(N=>u(S=>({...S,screens:N(S.screens)})),"setScreens"),v=o(N=>{let S=!g.current;u(L=>{let _=N(
L.screens);return _===L.screens?L:{screens:_,lit:S}})},"turn"),C=o(N=>{w(N,gd),m.current?.focus?.({preventScroll:!0})},"switchTab"),M=A?{at:A.at,onBack:o(()=>v(N=>N.at(-1)?.key===A.key?N.slice(0,-1):N),
"onBack"),setAt:o(N=>k(S=>[...S.slice(0,-1),{...S.at(-1),at:N}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(N=>C(aB(r,s,N)),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(N=>{g.current=N.detail>0},"onClickCapture"),onFocus:o(N=>{x.current=b.current?N.target:null},"onFocus"),onKeyDown:o(N=>{g.current=!1,b.current=
!1,!(N.metaKey||N.ctrlKey||N.altKey||N.shiftKey)&&h.current?.(N.key,N.target===N.currentTarget)&&(E(!0),N.preventDefault(),N.stopPropagation(),N.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:m,tabIndex:-1,children:[a(cB,{screens:d}),a(lB,{...M,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===gd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(N=>a("button",{"aria-selected":N.id===s,onClick:o(()=>w(N.id,0),"onClick"),role:"tab",type:"button",children:N.label},N.id))}),ctx:e,
keys:h,lit:p,onHover:o(N=>{let S=m.current?.querySelector("button:focus");S&&!N.contains(S)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:o(N=>{let S=N.ownerDocument.activeElement;S===x.current&&
N.contains(S)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>m.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(N=>v(S=>[...S,{...N,at:null,key:Symbol(N.title)}]),"onOpen"),setLit:E,
studio:t},A?d.map(N=>N.title).join("/"):s)]})})}o(dk,"OptionsMenu");function dB(e,t){let n=We(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(dB,"storedTab");function pB({page:e,shell:t}){let[n,r]=K(()=>dB(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),ve(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(pB,"TabbedPage");function Af({page:e,shell:t}){return Array.isArray(e.tabs)?a(pB,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Af,"PageView");var uB=be(null),xd="emulatorGame";function pk(e){let t=We(e,xd);return typeof t=="string"&&t?t:null}o(pk,"pickedGame");function uk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=F(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(uk,"useMountedGame");function va(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(va,"playerBackend");var bd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function fk({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Ue(),l=F(null),c=F(!1),d=F(null),p=_e(),u=bt().selection,m=va(p,u),h=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&En(p,m.route,h),x=g||e==="checking",y=l.current,A=y&&En(y.owner,y.route,y.revision),
w=A&&y.key===m.key,E=w||A&&y.owner===p&&y.connection===m.connection&&!!y.route!=!!m.route,k=A&&(x&&y.owner===p||(u?.route?w:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
v=b?{...m,owner:p,revision:h,frameKey:E?y.frameKey:JSON.stringify([m.key,h]),token:w?y.token:{}}:(x||e==="failed")&&k?y:null,C=b;fe(()=>(l.current=v,c.current=C,()=>{c.current=!1}),[v,C]);let M=ce(Rt),
P=M==="page",N=F(null),S=ce(s?.mountedGame??uB),L=!C&&!!(v&&P&&N.current),_=!C&&!!(v&&r==="build"&&s&&(S||d.current===s));fe(()=>{d.current=_?s:null},[_,s]);let R=o(()=>!!(v&&p===_e()&&l.current?.token===
v.token&&En(v.owner,v.route,v.revision)),"stillCurrent"),B=o(()=>va(p,bt().selection).key===v.key,"onServingBackend"),I=o(()=>c.current&&R()&&t()&&B(),"canUseBackend"),D=o(()=>{if(!R()||!bd(v,l.current))
return!1;let X=O.state.focusedSessionId.get()??null,Y=i.getQueryData([...Cn,X,p.profile,p.connectionId]);return Y?.routeVisit!==p.stamp||bd(v,va(p,Y.doctorTarget))},"metadataCurrent");return{liveOwner:M,
pageLive:P,frameRef:N,buildFrame:S,retainingEmulator:L,retainingBuild:_,canUseBackend:I,actionsReady:C,canMovePlayer:o(()=>D()&&bd(v,va(p,bt().selection)),"canMovePlayer"),readMetadata:o((X,Y)=>di(X,D,
()=>Y((Q,H)=>{let q=va(p,bt().selection),ae=bd(v,q)?q.route:v.route;return ae?O.requestProfile(ae,Q,H):O.request(Q,H)})),"readMetadata"),canHandoff:!!(v&&m.key===v.key),playerTarget:v?.frameKey??"null",
gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(fk,"usePlayerContinuity");function mk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[$,"games",r,s],d=JSON.stringify(c),[p,u]=K(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let m=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),h=Ne({...m(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,v=>Pd(v,{catalog:!0})),"query\
Fn")}),g=Ne({...m(n&&!t),queryKey:c,queryFn:o(k=>i(k,Pd),"queryFn"),placeholderData:o(()=>h.data,"placeholderData")}),b=!h.data&&g.data?{...h,data:g.data}:h,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??h.data)?.demo,A={...po,...y&&typeof y=="object"?y:{},id:kt},w=p?.scope===d&&p.id===l?h.data?.games.find(k=>k.id===l):null;return{games:g,demo:A,gameList:x,shelf:t?b:g,catalogPick:w,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(mk,"useGamesShelf");function hk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Ue();T(()=>Vo("games.removed",l=>{let c={queryKey:[$,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(hk,"useRemovedGames");function gk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(gk,"shrinkFrame");function bk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=K(null),p=F(null),u=F(new Set),m=Ue();return fe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let h=p.current,g=0,b,x=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let E=await i(),k=x(w)?await gk(E):"";if(x(w)){if(!k){h.attempts+=1,A();return}u.current.add(r);try{await yt(gm,{id:r,png:k}),m.invalidateQueries({queryKey:[$,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ye(v).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),x(w)&&h.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(w)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,m,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}o(
bk,"useTitleScreen");function xk({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:A,retainingEmulator:w,running:E}){let k=g==="emulator",[v,C]=K(()=>({id:pk(s),reload:0})),[M,P]=K(!1),[N,S]=K(null),[L,_]=K(!1),R=!!(v.id&&v.id!==kt),B=e&&R,I=Ne({queryKey:[
$,"gameBuildStatus",c,v.id,m],queryFn:o(Ee=>y(Ee,$e=>Bc($e,v.id)),"queryFn"),enabled:B,refetchInterval:B&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),D=I.data?.game,{games:z,shelf:W,demo:X,gameList:Y,
catalogPick:Q,seedPlay:H}=mk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:y,selectedId:v.id});hk({emulator:w?v.id:null,inline:A?
t:null,refetchBuild:I.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let q=W.isError?Je(W.error,"list your games"):null,ae=Y.find(Ee=>Ee.id===v.id),de=I.data?.code==="NO_GAME"&&!I.isFetching&&!I.
isError,re=R&&(E||w)&&de,Ae=re||v.id===kt||!v.id?X:D?{...Q??ae,...D}:Q??ae??null,U=uk({frameRef:b?i:null,target:x,profile:c,selection:v,game:Ae}),Z=U?null:I.isError?Je(I.error,"read the game build"):q;
T(()=>{re&&(C(Ee=>({id:null,reload:Ee.reload})),ve(s,xd,null))},[re,v.id]),T(()=>{k&&U&&P(!0)},[k,U?.id]),T(()=>{k&&E&&u===null&&Ct("page")},[k,E,u]),T(()=>()=>Zt("page"),[]);let{player:oe,opened:ke}=_s(
{id:U?.id??null,reload:v.reload,game:D,queryFn:za(U?.id,()=>!!Ae&&n()),enabled:(E||w)&&M&&!!U&&b,canRequest:e&&!!Ae,target:x}),he=F(null),Oe=Ps(I.isError?null:D,oe.data),J=!!(b&&Oe&&N!==Oe),se=E&&!l&&
(M||k),V=(se||w)&&b&&U&&oe.data?.url&&!oe.isError&&!oe.data.error?`${ke}:${oe.data.url}`:null,ne=!!(se||V)&&b&&k,le=Kn({ctx:s,frameKey:V,frameRef:i,onAnnotate:o(Ee=>Hl(s,U,Ee,r),"onAnnotate"),visible:ne&&
!h}),me=o(()=>Yl(s,U,le.snap,r),"ask"),qe=I.isError?null:D,Re=Pr(qe,e&&k&&b),ze=e&&k&&b&&qe?.id===U?.id&&Re&&!Re.thumb?qe?.id:null,ie=ne&&le.frame.ready&&!le.frame.paused,ge=bk({ctx:s,frameKey:V,frameRef:i,
gameId:ze,playing:ie,snap:le.snap,canUseBackend:r});return{ask:me,bridge:le,capturesOpen:L,currentBuild:Oe,frameKey:V,game:U,gameError:Z,gameList:Y,games:z,libraryError:q,onEmulator:k,onFrameLoad:ge,play:o(
Ee=>{ns("page",()=>{H(Ee),C($e=>({id:Ee,reload:$e.reload+1})),ve(s,xd,Ee)}),d("emulator")},"play"),player:oe,playerVisible:ne,rebuilt:J,selected:Ae,setCapturesOpen:_,setDismissed:S,setEmu:C,shelf:W,showPlayerStage:se,
stageRef:he}}o(xk,"useStudioEmulator");var fB=["failed","running","done"];function yk({reset:e}){return fB.includes(e.phase)&&[a("style",{children:ad},"style"),a(dd,{reset:e},"dialog")]}o(yk,"ResetRun");function wk({ctx:e,flow:t}){let n=ce(Rt),r=n==="setup",s=F(null);T(()=>{n===null&&Ct("setup")},[n]),T(()=>()=>Zt("setup"),[]);let i=Ne({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(on,{id:kt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Kn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Tn,{game:po,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(In,{ctx:e,game:po,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(qr,{onBring:o(()=>Ct("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(wk,"SetupDemo");function vk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=F(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=F(null),m=F({fetching:!1,at:0,answerAt:0});T(()=>{let h=m.current;e.isFetching&&!h.fetching?h.at=Date.now():!e.isFetching&&h.fetching&&(h.answerAt=
h.at),h.fetching=!!e.isFetching},[e.isFetching]),T(()=>{let h=c.current;c.current=l,r&&h&&!l&&e.refetch?.()},[l,r]),T(()=>{if(!p||u.current===p)return;let h=Number(d)*1e3||0,g=m.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=h:!!(e.data||e.isError)&&b>=h;u.current=p,(!h||!x)&&e.refetch?.()},[p,e.isFetching]),T(()=>{let h=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!h,pollDoctor:!!h&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(vk,"useInstallVerification");var kk=o(e=>[Cn[1],ho[1]].includes(e.queryKey[1]),"backendQuery");async function Ak(e,t,n){if(!n())return;let r=_e(),s=Em({rescan:!0}),i=o(()=>bt()===s,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:kk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&En(r,c.route,
d)&&Rd(r,c),"routeCurrent");e.prefetchQuery(Md(l.data)),nx(e,c,p)}e.invalidateQueries({queryKey:[$],predicate:o(c=>!kk(c)&&c.queryKey[1]!=="player","predicate")})}}o(Ak,"refreshStudio");var mB=[["new","New"],["fixed","Fixed"]];function hB({release:e,dated:t}){let n=mB.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(hB,
"Release");function ka({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(hB,{dated:t.length>1,release:n},n.version))}):null}o(
ka,"ReleaseNotes");function jn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(G,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(G,{name:"close",size:16})}):null]})}o(jn,"UpdateHead");var Un=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),yr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Aa({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(G,{name:"clock",size:13}),e]}):null}o(Aa,"WaitLine");function yd({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(yd,"UpdateButton");function Sk({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,T(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(jn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(ka,{releases:e.notes},"n"),a(Aa,{text:e.blocked},"w"),a(Un,{children:[a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(yr,{},"fill"),a(yd,{update:e},"go")]},"f")]})}):
null}o(Sk,"UpdateCard");function gB({step:e,waiting:t}){let n=t?.length?ic.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):ic;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(G,{name:"check",size:13}):s===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(gB,"Steps");function bB({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(bB,"Findings");var wd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function xB(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(jn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/ic.length*100}%`}})},"bar"),a(gB,{step:e.step,waiting:e.waiting},"s"),a(Un,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(jn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[wd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(bB,{review:e.review},"f"):null]},"b"),a(Un,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(yr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(jn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:wd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Un,{children:[r,a(yr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(jn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:wd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Aa,{text:e.blocked},"w"),a(Un,{children:[r,a(yr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(jn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:wd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Un,{children:[a(yr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(jn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ka,{releases:e.
installedNotes},"n"),a(Un,{children:[f("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),"Ready to use"]},"ok"),a(yr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(jn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ka,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(Aa,{text:e.blocked},"w"),a(Un,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(yr,{},"fill"),a(yd,{update:e},"go")]},"f")]}}o(xB,"content");var yB='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Ek({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return T(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(yB)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(m=>{if(m.key!=="Tab")return;let h=p();if(!h.length){m.preventDefault();return}let g=h.indexOf(document.activeElement),b=m.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;m.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),T(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:xB(e,s?i:null)})}):null}o(Ek,"UpdateDialog");function Ck({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let m=F(null),[h,g]=K(0);return T(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,an(!0),(async()=>{let b=null;try{if(await p()){m.current=null;return}b=[$,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[$]:null}catch{m.current=null}finally{l.current=!1,an(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),h}o(Ck,"useMaintenance");function Kk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Kk,"parts");function Nk(e,t){let[n,r]=[Kk(e),Kk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Nk,"isNewer");function Sf(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Nk(r.version,t)&&(!n||!Nk(r.version,n)))}o(Sf,"releasesBetween");var vd=30*6e4,wB=15*6e4,vB=5e3,kB=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Bk="updateLater";function Ef(e){let t=We(e,bn);return t&&typeof t=="\
object"?t:null}o(Ef,"pendingUpdate");function AB(e){let t=We(e,Jr);return t&&ve(e,Jr,null),t&&Date.now()-Number(t.at??0)<wB?t:null}o(AB,"takeMarker");function SB(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(SB,"queuedSentence");var Cf={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Rk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Ue(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,m=Ne({queryKey:[$,"plugin-update",p],queryFn:o(async()=>{let U=await uu(
d);return U?{target:U,row:_y(await nn(U,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:vd,staleTime:vd/2,refetchOnWindowFocus:!1,retry:!1}),h=Ne(
{queryKey:[$,"releases"],queryFn:o(async()=>(await jt(wm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:vd,staleTime:vd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=K(()=>{let U=AB(e);if(U)return{
phase:U.restart?"restart":"done",step:0,announce:!!U.restart,restartFor:"hermes",from:U.from??null};let Z=Ef(e);return Z?{phase:"partial",step:0,error:Z.error??null}:{phase:"idle",step:0}}),[x,y]=K(()=>g.
phase==="done"),[A,w]=K(()=>We(e,Bk)),E=!!t.data?.restart_needed,k=F(!1),v=F({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);T(()=>{g.announce&&O.notify({kind:"w\
arning",message:`hermretro was updated. ${Cf.hermes} to finish loading it.`})},[]);let M=m.data?.row??null,P=m.data?.target??null,N=h.data?.ok?h.data.releases:[],S=Sf(N,u),L=S[0]?.version??null,_=!!P&&
(M?.update_available===!0||S.length>0&&!!M&&!M.pinned_sha),R=M?.update_target??null,B=!!(A&&(L&&A.version===L||R&&A.target===R||!L&&!R&&A.version===null)),I=n&&E&&!!d&&!d.linked,D=Ne({queryKey:[$,"upd\
ate-busy"],queryFn:o(async()=>xn(await ac(C)),"queryFn"),enabled:n&&(_&&g.phase==="idle"||g.phase==="partial"||I),refetchInterval:vB,retry:!1}),z=g.raced&&(D.dataUpdatedAt??0)>g.racedAt,W=!z&&g.raced||
(Array.isArray(D.data)?D.data:[]);T(()=>{z&&b(U=>({...U,raced:void 0,racedAt:void 0}))},[z]);let X=o(U=>r?kB(U):s||(W.length?zs(W,U):null),"blockedFor"),Y=X("update"),Q=Ck({maintain:l,running:n,ready:_,
revision:R??L,blocked:Y,busy:k,phase:g.phase,enabled:!E&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(D.data),sampledAt:D.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),H=o(()=>{
let U={version:L,target:R};w(U),ve(e,Bk,U)},"later"),q=o(async(U={})=>{if(k.current||!P)return;if(y(!0),Y){s||b(he=>({...he,queued:U}));return}k.current=!0,an(!0),b({phase:"updating",step:0});let Z=!!Ef(
e),oe;try{let he=null;try{he=await ac(C)}catch(Oe){oe={kind:"failed",error:`Could not reach the hermretro profile (${String(Oe?.message??Oe)})`}}oe??=await cc({install:P,studio:he,options:U,resume:Z,busy:o(
()=>xn(he),"busy"),confirmInstallIdle:i,onStep:o(Oe=>b(J=>({...J,step:Oe})),"onStep"),onWaiting:o(Oe=>b(J=>({...J,waiting:Oe})),"onWaiting"),installed:o(()=>ve(e,bn,{at:Date.now(),error:null}),"instal\
led"),refused:o(()=>ve(e,bn,null),"refused"),remember:o(Oe=>{ve(e,bn,null),ve(e,Jr,{...Oe,from:u})},"remember")})}finally{k.current=!1,an(!1)}c.invalidateQueries({queryKey:[$]}),oe.kind==="partial"||Ef(
e)&&["failed","blocked"].includes(oe.kind)?(ve(e,bn,{at:Date.now(),error:oe.error??null}),b({phase:"partial",step:0,error:oe.error??null})):oe.kind==="updated"?b({phase:oe.restart||!oe.pageRefreshed?"\
restart":"done",step:2,restartFor:oe.restart?"hermes":"app",from:u}):oe.kind==="current"?(b({phase:"idle",step:0}),y(!1),H(),O.notify({kind:"success",message:"hermretro is already up to date."})):oe.kind===
"busy"?b(he=>({phase:Z?"partial":"idle",step:0,error:Z?he.error??null:null,queued:Z?!1:U,raced:oe.chats,racedAt:D.dataUpdatedAt??0})):oe.kind==="review"?b({phase:"review",step:0,review:oe}):b({phase:"\
failed",step:0,error:oe.error})},"start"),ae=o(async()=>{if(k.current)return;k.current=!0,an(!0),b({phase:"updating",step:1});let U;try{let Z=null;try{let ke=_e();Z=await ac(C)??{...ke.discovery.selection,
owner:ke}}catch(ke){U={kind:"failed",error:`Could not reach the hermretro profile (${String(ke?.message??ke)})`}}let oe=await uu(d);!U&&!oe&&p&&p!==Me&&(U={kind:"failed",error:`Could not reach the ${p}\
 profile, where hermretro is installed`}),U??=await dc({install:oe,studio:Z,busy:o(()=>xn(Z),"busy"),confirmInstallIdle:i,loadedNow:o(()=>ve(e,Jr,{result:"updated",restart:!1,at:Date.now(),from:u}),"l\
oadedNow")})}finally{k.current=!1,an(!1)}(U.kind!=="reloaded"||!U.pageRefreshed)&&ve(e,Jr,null),U.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):U.kind==="failed"?b({phase:"\
partial",step:0,error:U.error,reloadOnly:!0}):b({phase:U.kind==="reloaded"&&U.pageRefreshed?"done":"restart",step:2,restartFor:U.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries({queryKey:[
$]})},"reload"),de=I&&["idle","failed"].includes(g.phase)&&Array.isArray(D.data)&&(D.dataUpdatedAt??0)>v.current.after&&!X("reload");T(()=>{E||(v.current={tried:!1,after:-1})},[E]),T(()=>{de&&!v.current.
tried&&!k.current&&(v.current={...v.current,tried:!0},ae())},[de,Q]),T(()=>{g.queued&&g.phase==="idle"&&!Y&&!k.current&&q(g.queued)},[g.queued,g.phase,Y]);let re=g.phase,Ae=o(()=>b(U=>U.phase==="done"?
{phase:"idle",step:0}:U),"finished");return{visible:re!=="idle"||_,ready:_,card:_&&re==="idle"&&!g.queued&&!x&&!B,checked:!!M,linked:!!d?.linked,phase:re,step:g.step,blocked:g.queued&&Y&&!s?SB(W,r):Y,
queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:L,notes:S,installedNotes:g.from?Sf(N,g.from,u):N.filter(U=>U.version===u),restartAdvice:Cf[g.
restartFor]??Cf.hermes,open:x,setOpen:o(U=>{y(U),U||Ae()},"setOpen"),start:o(()=>{q()},"start"),finish:o(()=>{g.reloadOnly?ae():q()},"finish"),agree:o(()=>{q(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),y(!1)},"cancel"),later:H,whatsNew:o(()=>{e.os?.openExternal?.(Rs.releases)},"whatsNew"),openPlugins:o(()=>O.navigate(Zo),"openPlugins")}}o(Rk,"usePluginUpdate");function Kf(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Hm():null}}o(Kf,"pageVisit");function Mk({ctx:e}){let[t,n]=K({fast:!0,pollDoctor:!1}),
r=wu(e),s=Om({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a(ji.Provider,{value:s.backend==="ok",children:a(Fa.Provider,{value:s.canOpenPlayer,children:a(EB,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(Mk,"StudioPage");function EB({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Ue(),[i,l]=Yi(e),[c,d]=K(()=>{let we=We(e,"page","build");return Kf(uf(we)?we:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:m,doctor:h,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,A=x.isFetching||h.isFetching,w=u==="ok",E=Qi({backend:u,doctor:h,memory:i,status:x}),k=bt(),
v=w?x.data.via_profile??null:null,C=w?!v&&!!x.data.profile?.is_studio:null;fe(()=>{C!==null&&Km(k,C)},[k,C]);let M=F(null);(M.current===null||x.data&&!x.isFetching)&&(M.current=A1(x.data));let P=K1(M.
current),N=P.find(we=>we.id===p)??P[0],S=N.id,L=ue(()=>S===p?c:Kf(S,c.visit+1),[S,p,c]);fe(()=>{w&&L!==c&&d(we=>we===c?L:we)},[w,L,c]);let{buildSelection:_,buildPending:R,buildPlayer:B,visit:I}=L,D=De(
we=>{d(et=>et.page==="build"&&et.visit===I?we(et):et)},[I]),z=De(we=>{D(et=>et.buildSelection===we?et:{...et,buildSelection:we})},[D]),W=o(we=>{D(et=>({...et,buildPending:we(et.buildPending)}))},"chan\
geBuildPending"),X=!!x.data?.hardware_enabled,Y=w&&(!!h.data||h.isError),[Q,H]=K(null),q=F(null),ae=!!Q&&Q.session===r.data?.session&&Q.installation===r.data.installation&&Q.owner===r.binding?.owner&&
Q.revision===r.binding.revision,de=Zi(r.data)&&(!r.buildReady||ae)||ae&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";T(()=>{Q&&(!ae||!de)&&H(null)},[Q,ae,de]);let re=de||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,Ae=ae?"emulator":"build",U=E.find(we=>we.id==="toolchain"),Z=w&&U?.state==="todo",oe=r.state==="ready"&&w,ke=au({ctx:e,enabled:oe,polling:oe&&Z}),he=Rk({ctx:e,installing:ke.
starting||ke.busy,installError:ke.updateBlock,confirmInstallIdle:ke.confirmIdle,maintain:r.request,running:oe,status:x}),Oe=un(w?yt:null);vk({doctor:h,install:ke,setPolling:n,studioActive:oe,toolchainStep:U});
let J=o((we,et=null)=>{if(!P.some(co=>co.id===we))return;let Zs=o(()=>{d(co=>we===co.page&&et===null?co:Kf(we,co.visit+1,et)),ve(e,"page",we)},"visitPage");B&&(we!==p||et!==null)?B.leave(Zs):Zs()},"go"),
se=F(J);se.current=J,T(()=>Gm((we,et)=>se.current(we,et)),[]);let V=F(null);fe(()=>{if(!r.arrived)return;let we="buildHandoff:"+r.data.installation,et=r.data.session;V.current===we+et||We(e,we)===et||
(V.current=we+et,ve(e,"buildSelected","new"),ve(e,we,et),se.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let ne=o(()=>Ak(s,x,b),"refresh"),le=o(()=>{l({hardwareWanted:!0}),
O.navigate(Xo)},"setUpDevice"),me=fk({backend:u,canOpenPlayer:m,status:x,page:S,buildPlayer:B}),{pageLive:qe,frameRef:Re,readMetadata:ze,retainingBuild:ie,actionsReady:ge,canUseBackend:Ie,canHandoff:Ee,
canMovePlayer:$e}=me,[pe,Be]=K(!1),Fe=String(ce(Oa).id),kn=pd(e),Jt=lu({canUseBackend:Ie,ready:ge,scope:me.metadataScope,onSignedIn:ne}),Qe=vu(e,ku,ja(x.data?.doctorTarget?.route??null,m)),Ce=xk({...me,
canOpenPlayer:m,ctx:e,gated:re,go:J,isCurrentGateway:b,optionsOpen:pe,page:S,running:w}),it=ie||!w&&Ce.playerVisible,rt={ambientStudio:!!C,draftFocus:q,preparing:de?r.data:null,ctx:e,page:S,go:J,refresh:ne,
refreshing:A,backend:u,doctor:h,gateway:g,status:x,viaProfile:v,install:ke,pluginUpdate:he,hardwareOn:X,setUpDevice:le,buildSelection:_,buildPending:R,buildPlayer:B,retainingBuild:ie,changeBuildPending:W,
selectBuild:z,games:Ce.shelf,gameList:Ce.gameList,libraryError:Ce.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.
gameError,query:Ce.player,focused:Ce.bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:o(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Ce.setDismissed(Ce.currentBuild),"later"),reload:o(()=>Ce.setEmu(we=>({id:Ce.game.id,reload:we.reload+1})),"reload"),refresh:o(()=>{ne(),Ce.setEmu(we=>({id:we.id,reload:we.reload+1}))},
"refresh"),toggleCaptures:o(()=>Ce.setCapturesOpen(we=>!we),"toggleCaptures")}},Gt=!re&&(w||it),Wn=w?null:a(H1,{backend:u,gateway:g,onRefresh:ne,refreshing:A,status:x},"off"),Sa=Gt?a($r.Provider,{value:{
key:me.playerTarget,actionsReady:ge,canUseBackend:Ie},children:a(Af,{page:N,shell:rt},S)},"page"):de?ae?a(wk,{flow:r,ctx:e},r.data.session):a(Af,{page:uf("build"),shell:rt},"draft"):re?a(xu,{flow:r,ctx:e},
"first-run"):Wn,Ho=de?ae?"flush":"build":re?"cs-fr-pad":Gt?N.pad??null:null,Yo=oe&&Y&&!re?E.find(we=>!we.hardware&&!we.complete):null,Ea=Gt&&N.OverPlayer?a(N.OverPlayer,{shell:rt},"over"):null,wr=Ce.showPlayerStage||
Ce.frameKey?qe?a(In,{ctx:e,frameKey:Ce.frameKey,frameRef:Re,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:Ea},"player"):Ce.onEmulator?a(qr,{onBring:o(()=>Ct("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Pf,{className:"h-full",style:{height:"100%"},children:f("div",{
className:"cs-page","data-page":de?Ae:S,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${G1.hermes}")`,"--cs-cart":Oe?`url("${Oe.cart}")`:void 0},children:[
a(Uc,{},"style"),!re&&a(Sk,{update:he},"update-card"),!re&&a(Ek,{update:he},"update-dialog"),a(yk,{reset:kn},"reset-run"),de?a(kf,{pages:P.filter(we=>["build","games","emulator"].includes(we.id)),nav:{
page:Ae},options:{open:!1},progress:a(pu,{flow:r,onBuild:ae?()=>H(null):null},r.data.operation),onGo:o(we=>H(we==="emulator"?{session:r.data.session,installation:r.data.installation,owner:r.binding.owner,
revision:r.binding.revision}:null),"onGo")},"early-nav"):re?null:a(kf,{nav:{page:S,playing:!!(wr&&Ce.game&&Ce.player.data?.url)},onGo:o(we=>{Be(!1),J(we)},"onGo"),onRefresh:ne,progress:r.buildReady?a(
pu,{flow:r},r.data.operation):null,options:{open:pe,toggle:o(()=>Be(we=>!we),"toggle")},pages:P,update:he,viaProfile:v},"nav"),f("div",{className:["cs-pad",Ho,!re&&pe?"cs-opt-open":null].filter(Boolean).
join(" "),children:[a(U1,{ctx:e},"background"),!re&&pe?a(dk,{ctx:e,onClose:o(()=>Be(!1),"onClose"),studio:{games:Ce.gameList,read:ze,ready:ge,scope:me.metadataScope,status:x.data,statusKey:y,steps:E,updateSetup:l,
deviceSoftware:Qe,reset:kn}},Fe):null,Yo?a(cu,{step:Yo,profile:x.data?.profile,signIn:Jt},"repair"):null,Sa,re?null:wr,!re&&Ho&&Ee&&Ce.selected&&N.BelowPlayer?a(N.BelowPlayer,{shell:rt,canMovePlayer:$e},
"side"):null,!re&&it?Wn:null,Ho?null:a(_b,{ctx:e},"foot")]},"pad")]})})}o(EB,"StudioContents");var Sae={id:$,name:"hermretro",register(e){Dm(e),N1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(D1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Rf,data:{
path:Jo},render:o(()=>a(Mk,{ctx:e}),"render")},{id:"nav",area:Tf,order:60,data:{codicon:"game",label:"HermRetro",path:Jo}},{id:"open",area:Bf,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>O.navigate(Jo),"run")}}])}};export{Sae as default};
