/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 25e978286447953a94cb95b35aefa2cf7cd5f34d34865ed296a1327b699b4fc6
 * body: sha256 7856c05a6afc5f827f2fbaf9eb8fddd74bec3544c69090ff8493ddfccff92491
 */
var Ak=Object.defineProperty;var o=(e,t)=>Ak(e,"name",{value:t,configurable:!0});import{atom as he,Button as z,Codicon as j,CopyButton as Uo,Dialog as kt,DialogContent as At,DialogFooter as Ot,DialogHeader as ut,DialogTitle as ft,host as O,Input as ka,ListRow as wf,MessageTextContent as Zs,
PALETTE_AREA as kf,randomUuid as ao,ROUTES_AREA as Af,SandboxedFrame as Sf,ScrollArea as Ef,SegmentedControl as Kf,SIDEBAR_NAV_AREA as Cf,Tip as St,useQuery as Ee,useQueryClient as Fe,useTheme as Nf,useValue as le}from"@hermes/plugin-sdk";
import{createContext as Gt,createElement as N2,memo as xr,useCallback as Me,useContext as We,useEffect as T,useId as Aa,useLayoutEffect as fe,useMemo as pe,useRef as F,useState as N,useSyncExternalStore as Bf}from"react";
import{Fragment as et,jsx as a,jsxs as f}from"react/jsx-runtime";function Sk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(Sk,"createEv\
ents");var ei=Sk(),Wo=o((e,t)=>ei.on(e,t),"on"),Un=o((e,t)=>ei.emit(e,t),"emit");function vn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(vn,"createRegistration");var W="hermretro",qo="/hermretro",yt="demo",lo={id:yt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ce="hermretro",Rf=`hermes plugins enable ${W}`,$o=`/settings?tab=plugins&agent=${W}&profi\
le=${Ce}`,Sa="/settings?tab=providers",Ho=`/capabilities?tab=plugins&plugin=${W}`,Ae="HermRetro";function Ea(e="accounts",t=Ce,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Ea,"providerSettings");var xe=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
plugin.${W}.benchmark_batch_delete`,benchmark_compare:`plugin.${W}.benchmark_compare`,benchmark_cover:`plugin.${W}.benchmark_cover`,benchmark_export:`plugin.${W}.benchmark_export`,benchmark_keep:`plug\
in.${W}.benchmark_keep`,benchmark_lineup_delete:`plugin.${W}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${W}.benchmark_lineup_save`,benchmark_play:`plugin.${W}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${W}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${W}.benchmark_prompt_save`,benchmark_rate:`plugin.${W}.benchmark_rate`,benchmark_run:`plugin.${W}.benchmark_run`,benchmark_run_start:`\
plugin.${W}.benchmark_run_start`,benchmark_run_stop:`plugin.${W}.benchmark_run_stop`,benchmark_runs:`plugin.${W}.benchmark_runs`,benchmark_setup_save:`plugin.${W}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${W}.benchmark_timeline`,benchmark_transcript:`plugin.${W}.benchmark_transcript`,build:`plugin.${W}.build`,build_restore:`plugin.${W}.build_restore`,builds:`plugin.${W}.builds`,capture_image:`p\
lugin.${W}.capture_image`,captures:`plugin.${W}.captures`,device_install:`plugin.${W}.device_install`,doctor:`plugin.${W}.doctor`,first_run:`plugin.${W}.first_run`,game_build_status:`plugin.${W}.game_\
build_status`,game_delete:`plugin.${W}.game_delete`,game_go_back:`plugin.${W}.game_go_back`,game_image:`plugin.${W}.game_image`,game_inspect:`plugin.${W}.game_inspect`,game_install:`plugin.${W}.game_i\
nstall`,game_jobs:`plugin.${W}.game_jobs`,game_share:`plugin.${W}.game_share`,game_share_setup:`plugin.${W}.game_share_setup`,game_thumb:`plugin.${W}.game_thumb`,game_update:`plugin.${W}.game_update`,
game_updates:`plugin.${W}.game_updates`,games:`plugin.${W}.games`,install:`plugin.${W}.install`,page_art:`plugin.${W}.page_art`,player:`plugin.${W}.player`,plugin_setting:`plugin.${W}.plugin_setting`,
presentations:`plugin.${W}.presentations`,releases:`plugin.${W}.releases`,remove_tools:`plugin.${W}.remove_tools`,reset:`plugin.${W}.reset`,reset_plan:`plugin.${W}.reset_plan`,skins_folder:`plugin.${W}\
.skins_folder`,status:`plugin.${W}.status`,studio_claude_sign_in:`plugin.${W}.studio_claude_sign_in`,studio_profile:`plugin.${W}.studio_profile`}),Mf=xe.asset,Pf=xe.asset_info,_f=xe.asset_restore,Tf=xe.
assets,If=xe.benchmark,Df=xe.benchmark_batch_delete,Of=xe.benchmark_compare,Gf=xe.benchmark_cover,Lf=xe.benchmark_export,Ff=xe.benchmark_keep,jf=xe.benchmark_lineup_delete,zf=xe.benchmark_lineup_save,
Uf=xe.benchmark_play,Wf=xe.benchmark_prompt_delete,qf=xe.benchmark_prompt_save,$f=xe.benchmark_rate,Hf=xe.benchmark_run,Ka=xe.benchmark_run_start,Yf=xe.benchmark_run_stop,Qf=xe.benchmark_runs,Vf=xe.benchmark_setup_save,
Jf=xe.benchmark_timeline,hd=xe.benchmark_transcript,Xf=xe.build,Zf=xe.build_restore,em=xe.builds,tm=xe.capture_image,nm=xe.captures,rm=xe.device_install,ti=xe.doctor,Wn=xe.first_run,om=xe.game_build_status,
ni=xe.game_delete,sm=xe.game_go_back,im=xe.game_image,am=xe.game_inspect,lm=xe.game_install,cm=xe.game_jobs,ri=xe.game_share,co=xe.game_share_setup,dm=xe.game_thumb,gd=xe.game_update,pm=xe.game_updates,
um=xe.games,qn=xe.install,fm=xe.page_art,tn=xe.player,mm=xe.plugin_setting,Ca=xe.presentations,hm=xe.releases,oi=xe.remove_tools,gm=xe.reset,bd=xe.reset_plan,bm=xe.skins_folder,Ct=xe.status,si=xe.studio_claude_sign_in,
Na=xe.studio_profile;var Ek=vn(),po,Kk=0,Ba,Lt=he(0),Ra=he(0),Yo=new Map,$n=new Map;function xm(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(xm,"newDiscovery");function Qo(){try{
return O.state.profile?.get?.()??null}catch{return null}}o(Qo,"activeProfile");var Yt=o(()=>O.activeConnectionId?.()??O.state.connectionId?.get()??null,"ambientConnection");function Be(){let e=Yt(),t=Qo();
if(po?.connectionId!==e||po?.profile!==t){let n=po,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Yo.set(n.key,s):Yo.delete(n.key)}po=
{connectionId:e,profile:t,key:r,id:++Kk,stamp:Symbol(),discovery:xm(Yo.get(r))},n&&Ba?.(n)}return po}o(Be,"routingVisit");var _a={get:Be,listen(e){let t=O.state.connectionId?.listen?.(e),n=O.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function ym(e,t){Ba=t;let n=Ek(e,()=>{let r=po;po=void 0,Ba=void 0,Yo.clear();for(let{pending:s}of $n.values())for(let i of s)i();$n.clear(),r&&t(r)});n.add(O.state.
connectionId?.listen?.(Be)),n.add(O.state.profile?.listen?.(Be))}o(ym,"watchRouting");var mt=o(()=>Be().discovery,"currentRouting");function vm({owner:e=Be(),rescan:t=!1}={}){if(e!==Be())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=xm(null,t?0:r,n),Ba?.(e),e.discovery}o(vm,"forgetRoute");var xd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Ma=o((e,t)=>xd(t?.connectionId??
e.connectionId,Je(t)??e.profile),"targetRouteKey"),Pa=o((e,t)=>($n.get(e)?.deletedAt??0)>t,"deletedAfter"),kn=o((e,t,n=0)=>!Pa(Ma(e,t),n),"routeStillPresent");async function yd(e,t,n={},r,s=Lt.get()){
let i=Ma(e,t),l=o(()=>!Pa(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=$n.get(i)??{deletedAt:0,pending:new Set};$n.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?O.requestProfile(t,Ct,n,r):O.request(Ct,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&$n.get(i)===c&&$n.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(yd,"readRouteStatus");function wm(e,t){let n=Be(),r=xd(t?.connectionId??e.connectionId,Je(t)??Ce),s=$n.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Lt.
get()+1,$n.set(r,s);let i=o((c,d)=>c?.route&&xd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Yo)i(d)&&Yo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();Lt.set(s.deletedAt)}o(wm,"forgetDeletedStudio");var wn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function km(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ra.set(Ra.get()+1))}o(km,"setAmbientStudio");function ht(){
let{selection:e,ambientStudio:t}=mt();return e?.profile===Ce?e:t||Qo()===Ce?{route:null,profile:null}:null}o(ht,"studioTarget");var Am=3e4;function Je(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(Je,"routeProfile");async function Ck(e,t){if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return[];let n=await O.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(Je(s)===Ce)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(Ck,"profileRoutes");async function*Sm(e,t,n){let r=Lt.get(),s=new Set;
for(;t();){let i=Lt.get(),l=await Ck(e,t),c=n?l.filter(d=>Je(d)===Ce):l.filter(d=>(d?.profile??Je(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Ma(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await yd(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:Je(
d),stillPresent:h,revision:r})}catch{}if(n&&!Pa(p,r))return}}if(!c.some(d=>Pa(Ma(e,d),i)))return}}o(Sm,"probeRoutes");async function vd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=vd(e),"resume")}}o(vd,"nextCandidate");function Em(e,t){return vd(Sm(e,t,!1))}o(Em,"findRoute");function Km(e,t){return vd(Sm(e,t,!0))}o(Km,"readStudioRoute");var Da=Gt(()=>!0);function ye(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ye,"describeRequestError");var Cm=he(
null);function Bm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Qo(),connectionId:Yt()}}o(Bm,"backendTarget");async function wd(e,t,n,r,s=null,i=null){let l=Bm(
s,i);return t===Ct?{...await yd(e,s,n,r),profile:i,target:l}:{data:s?await O.requestProfile(s,t,n,r):await O.request(t,n,r),profile:i,target:l}}o(wd,"requestBackend");function Ft(e,t={},n){let r=Be(),
s=r.discovery;return Rm(r,s,()=>mt()===s,e,t,n)}o(Ft,"callBackend");function Nm(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Nm,"keepFallbackProbe");async function Nk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Am)return;t.scannedAt=Date.now(),Nm(t,Em(e,()=>mt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Nm(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Nk,"discoverFallback");async function Rm(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ce)try{return await wd(e,r,s,i,l.route,l.profile)}catch(d){if(!ye(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await wd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ye(d).notLoaded||!n()||!t.selection?.route&&(await Nk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await wd(e,r,s,i,p.route,p.profile)}catch(u){throw ye(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Rm,"callDiscoveredBackend");async function Bk(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Rm(e,t,n,Ct,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ce){
let p=t.adoption??={first:Km(e,()=>mt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ce&&(t.scan=null,t.selection={route:u.route,profile:Ce}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ce,doctorTarget:Bm(u.
route,Ce)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(Bk,"fetchStatus");var An=[W,"status"],
uo=[W,"doctor"],Rk=vn(),Ta;function kd(e,t){return!t?.doctorTarget||kn(e,t.doctorTarget.route,t.routeRevision)}o(kd,"statusTargetPresent");function Ad(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Ad,"statusMatchesSelectio\
n");function Mm(e){ym(e,n=>{Ta?.cancelQueries({queryKey:An,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Rk(e,()=>{Ta=void 0}).add(Lt.listen(()=>{Ta?.invalidateQueries(
{queryKey:An,predicate:o(({queryKey:n,state:r})=>!kd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Mm,"startBackend");function Ia({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ia,"cancelQuery");async function Mk(e,t,n){let r=Be();if(r.profile!==t||r.connectionId!==n)return Ia(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>mt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await Bk(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Mk,"fetchStatusForQuery");async function ii(e,t,n){
if(!t())return Ia(e),null;try{let r=await n();return t()?r:null}finally{t()||Ia(e)}}o(ii,"fetchWhileCurrent");async function Pk(e,t){if(e?.route)return O.requestProfile(e.route,ti,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return ii(t,()=>e.profile===Qo()&&e.connectionId===Yt(),()=>O.request(ti,{},6e4))}o(Pk,"fetchDoctor");function Sd(e,t=Qo()){let n=e?.doctorTarget;return{queryKey:[
...uo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Pk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Sd,"doctorQueryOptions");function _k(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:An}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(_k,"lastStatu\
s");function Pm({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=Fe();T(()=>{Ta=s},[s]);let i=le(O.state.gateway);le(O.state.connectionId??Cm),le(O.state.profile??Cm),le(Lt);let l=Be(),{connectionId:c,
profile:d}=l,p=le(O.state.focusedSessionId),u=i==="open",h=o(()=>l===Be(),"isCurrentGateway"),m=[...An,p??null,d,c],g=Ee({queryKey:m,queryFn:o(w=>Mk(w,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>_k(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,A=o(()=>h()&&n&&u&&x&&!g.isError&&kd(l,b)&&(!y||Ad(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),v=!!(y&&kd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),E=Ee({...Sd(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&v,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
k="checking";return u?g.isError?k=ye(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?k="error":x&&(k="ok"):k="offline",{backend:k,canOpenPlayer:A,connected:u,doctor:E,gateway:i,isCurrentGateway:h,
status:g,statusKey:m}}o(Pm,"useBackend");async function gt(e,t={},n){let r=mt().selection?.route;return r?O.requestProfile(r,e,t,n):O.request(e,t,n)}o(gt,"callStudio");function Oa(e,t){let n=Be();return r=>n!==
Be()||!t()?(Ia(r),null):gt(tn,{id:e},3e4)}o(Oa,"studioPlayerRequest");async function Ed(e=gt,{catalog:t=!1}={}){let n=await e(um,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Ed,"readGamesShelf");async function Ge(e,t={},n,r){let s=ht();if(!s)throw new wn;return s.route?r?O.requestProfile(s.route,
e,t,n,r):O.requestProfile(s.route,e,t,n):O.request(e,t,n)}o(Ge,"callStudioOnly");function Ve(e,t){let{message:n,notLoaded:r}=ye(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Ve,"studioError");function je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(je,"stored");function we(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(we,"remember");var ai=null;function _m(e){return ai=e,()=>{ai===e&&(ai=null)}}o(_m,"lendGo");async function Cd(e,t){try{return await O.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Cd,"insertText");
async function Tk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Cd(t,n))return!0}return!1}o(Tk,"insertWhenMount\
ed");function Ga(e,t){return{target:{profile:e?Ce:null,chatRoute:e},canUseBackend:t}}o(Ga,"studioChat");var Kd=o(()=>O.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Nd(e,t,{
fresh:n=!1,target:r=ht(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);O.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Cd(null,t)){Kd();return}if(!s())return;
let c=O.state.focusedSessionId.get();if(c&&await Cd(c,t)){Kd();return}}if(!s())return;if(typeof O.newChat=="function")try{if(await(i?O.newChat(r.chatRoute??i):O.newChat()),await Tk(e,"new",t,s)){Kd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);O.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Nd,"sendPromptToChat");var Nt=o(e=>!!e&&e.id!==yt&&e.source!==!0,"chatless");function Sn(e,t,n=null,r=()=>!0){if(r()){if(t.id===
yt)return n?Nd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Nt(t)){if(n&&Un("games.chatPromptRequested",{game:t,prompt:n}),ai){ai("build",t.id);return}we(e,"page","build")&&we(e,"buildSelected",t.id),O.
navigate(qo)}}}o(Sn,"openGameChat");var Tm=5e3,Im="modelCatalogs",Ik=4,Bd=new Map,Rd=null,li=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),La=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Md=o((e,t)=>La(e).find(n=>n?.slug===
t.slug),"rowOf");function Dm(e){Rd=e??null,Bd.clear()}o(Dm,"keepCatalogs");function Om(){let e=je(Rd,Im);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Om,"saved");var Gm=o(e=>Bd.get(e)??{providers:Om().
find(([t])=>t===e)?.[1]},"settledOn");function Lm(e,t){let n=li(e),r=li(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Lm,"keepListed");function Dk(e,t){let n=Gm(e),r=La(t).map(s=>s.total_models>li(s).length?Lm(Md(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Bd.set(e,{providers:r}),we(Rd,Im,[...Om().filter(([s])=>s!==e).slice(1-Ik),[e,r]])}o(Dk,"settle");var Ok=o((e,t)=>La(
t).length?{...t,providers:t.providers.map(n=>Lm(Md(e,n),n))}:t,"keepModels"),Gk=o((e,t)=>La(t).some(n=>li(Md(e,n)).some(r=>!li(n).includes(r))),"leavesOut");function Fa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Gm(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<Tm;return h&&!m&&!Gk(p.first,u)?(s?.promise===i&&Dk(l,u),{answer:u,source:l,since:null}):{answer:Ok(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Tm:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Fa,"catalogRead");var Bt=he(null),ja=new Set,ci=new Map;function za(e,t=()=>{}){let n=[...ja].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(za,"afterSaves");var Et=o((e,t=()=>{})=>{if(Bt.get()!==e&&!ci.has(e)){let n=o(s=>()=>{ci.delete(e),s()},
"settled"),r=za(n(()=>Bt.set(e)),n(t));r&&ci.set(e,r)}},"claimLive"),Qt=o(e=>{ci.get(e)?.(),ci.delete(e),Bt.get()===e&&Bt.set(null)},"releaseLive"),Vo=o((e,t)=>Bt.get()===e?za(t):t(),"leaveLive");var Jo=he({});function Fm({gameId:e,...t}){Jo.set({...Jo.get(),[e]:t})}o(Fm,"notePresented");function jm(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ge(
Ca,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ye(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Jo.get(),since:n,
capture:s,startedChat:e}}o(jm,"selectionState");async function Pd(e,t){let n=jm(e,t);return await n.capture(),n}o(Pd,"playerSelection");function zm(){let e=he(jm()),t=he(null),n=null,r=o(i=>Vo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Pd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(zm,"createBuildPlayerVisit");var Um=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Wm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var qm=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var $m=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var _d={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},te="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ue="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Hm="96px",Ym=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Hm}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Hm}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${te};justify-content:center;width:100px}.cs-b-shelf-more:\
hover,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var Xo=[],Td=new Set,Qm=o(()=>{for(let e of Td)e()},"changed");function Id(){return Xo.length?Xo[Xo.length-1].id:null}o(Id,"wantedBackground");function Vm(e){return Td.add(e),()=>Td.delete(e)}o(Vm,"on\
BackgroundChange");function yr({id:e}){return fe(()=>{let t={id:e};return Xo.push(t),Qm(),()=>{Xo.splice(Xo.indexOf(t),1),Qm()}},[e]),null}o(yr,"Background");var Zo=he(null);function di(e,t){if(e!==Be())return;let n=Zo.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&Zo.set({owner:e,ids:t,token:Symbol()}):n&&Zo.set(null)}o(di,"rec\
ordProviders");function es(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(es,"confirmedProvider");function Jm(e,t){if(!t||t.owner!==Be())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,es(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(Jm,"selectedCatalog");function Dd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Dd,"allowedDraft");function Xm(e,t){let n=Zo.
get();if(!(!n&&!e?.token)&&(n?.owner!==Be()||n.token!==e?.token||!Dd(e,t)))throw new Error("Choose an available model from your selected providers.")}o(Xm,"requireDraftRoute");var Zm=o(()=>ht()?.route?.connectionId??Yt(),"answering");function vr(e,t=!0,n={}){let r=le(Zo),s=le(O.state.gateway);le(Lt),le(Ra);let i=ht(),l=Zm(),c=Fa(Fe(),[W,"models",l,e??"profile"],()=>l,()=>Ge(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ee({...c,queryFn:o(u=>ii(u,()=>Zm()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=pe(()=>e?d.data:Jm(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===Be()?{...d,data:p}:d}o(vr,"useModelOptions");var Lk="/settings?tab=providers";function Fk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Fk,"noProviderReady");function eh(){
let e=vr(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!Fk(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(j,{name:"\
warning",size:14}),f("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ce} profile yet.`}),` ${Ae} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Ce}.`]}),f(z,{onClick:o(()=>O.navigate?.(Lk),"onClick"),size:"sm",variant:"outline",children:[a(j,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(eh,"ProviderNotice");var th="buildStartWith",fo=he(!1),Od=null,nh=null;function rh(e){nh=e}o(rh,"setStartPlanListener");function oh(e){Od=e??null;try{fo.set(Od?.storage?.get(th,null)==="plan")}catch{}}o(oh,"restoreStartPl\
an");function sh(){let e=o(t=>{fo.set(t),we(Od,th,t?"plan":"build"),nh?.(t)},"choose");return[le(fo),e]}o(sh,"useStartPlan");var Hn=he({idea:"",plan:!1,rev:0}),pi=he(!1),ih="buildNewGame",Gd=null,jk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function zk(e){
we(Gd,ih,e.idea||e.plan!==fo.get()?{idea:e.idea,plan:e.plan}:null)}o(zk,"save");function ah(e){Gd=e??null,oh(e),rh(t=>{Hn.get().idea||ui({plan:t})});try{let t=Gd?.storage?.get(ih,null);Hn.set({...jk(t&&
typeof t=="object"?t:{plan:fo.get()}),rev:Hn.get().rev})}catch{}}o(ah,"restoreNewGameDraft");function ui(e){let t=Hn.get(),n={...t,...e,rev:t.rev+1};Hn.set(n),zk(n)}o(ui,"editNewGameDraft");function lh(e){
Hn.get().rev===e&&ui({idea:"",plan:fo.get()})}o(lh,"clearNewGameDraft");var Uk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ua({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=le(Hn),i=s.idea,l=s.plan?"plan":"build",c=o(g=>ui({idea:g}),
"setIdea"),d=o(g=>ui({plan:g==="plan"}),"setMode"),p=le(pi),u=F(null);fe(()=>{let g=u.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[i]),fe(()=>{let g=u.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let h=o(async()=>{if(!t||pi.get()||!i.trim()||r)return;let{rev:g}=Hn.get();pi.set(!0);try{await t({idea:i,name:"",plan:l==="plan"})===!0&&lh(
g)}finally{pi.set(!1)}},"start"),m=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"\
making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:p,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),h())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:u,rows:3,value:i}),f("div",{className:"\
cs-b-comp-row",children:[n,a("span",{className:"cs-grow"}),a("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||p||r||!i.trim(),onClick:o(()=>{h()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[a(j,{name:"arrow-up",size:14},"ico\
n"),a("span",{className:"cs-sr",children:p?"Starting…":"Start"},"label")]})]})]}),t&&a(eh,{},"providers"),a("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:Uk.map(
g=>f("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:m,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:g.title}),a("span",{children:g.text}),a("em",{children:g.ends})]})]},g.id))})]})}o(Ua,"BuildNewGame");function Wa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Wa,"backgroundOf");var Wk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,qk=/^#[0-9a-f]{6}$/i;var wr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),fi=o(e=>typeof e=="string"&&e.length<=4e6&&Wk.test(e)?e:"","cleanImage"),ch=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&qk.test(t)):null,"cleanColors");function dh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[wr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:wr(
n,600)]))}o(dh,"cleanMetadata");function $k(e,t){let n=ch(e?.colors),r=ch(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:wr(e?.id,200),name:wr(e?.name,120),role:wr(e?.role,40),
metadata:dh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:fi(e?.image)}}o($k,"cleanMark");var Ld=o(e=>Array.isArray(e)?e.slice(0,20).map($k).filter(t=>t.id):[],"cleanMarks");function ph(e){
return{target:{name:wr(e?.target?.name,120),role:wr(e?.target?.role,40),metadata:dh(e?.target?.metadata)},note:wr(e?.note,2e3),image:fi(e?.image)}}o(ph,"cleanNote");var uh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},fh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},mh=o(e=>Object.hasOwn(fh,e)?fh[e]:e.length===1?e.toUpperCase():e,"cap"),Hk=new Set(["shift","control","alt","meta","tab","escape"]);function Fd(e){
let t=new Map;for(let[r,s]of Object.entries(uh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!Hk.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(uh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(mh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Fd,"bindingsFor");var hh=Fd(),mi=hh.buttons;function gh(e,t=hh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?mh(n):null}
o(gh,"gameKey");var it=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Rt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),pM=Object.freeze(["full","screen","device"]),uM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),mo=160,nn=144,bh=850/1440,xh=.621177;var Qk="input, textarea, select, [contenteditable]",Vk="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",Jk="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",yh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Xk=2500;function Zk(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Wa(e.parentElement,getComputedStyle).css,ink:t.color}}o(Zk,"appColours");function eA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(eA,"themeCss");function jd(e,t){let n=e.target;return!gh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Qk)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(Vk):!e.key.startsWith("Arrow")||!n?.closest?.(Jk)}o(jd,"forwardsGameKey");function En({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(yh),[u,h]=N([]),m=F(new Map),g=F(0),b=F({}),x=F(),y=F(!s),A=F(!1),v=F(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let E=Me(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),k=Me((B,L={})=>E({cs:"cmd",...L,type:B}),[]),w=Me(()=>k(b.current.visible?it.RELEASE:it.HOLD),[]),K=F(""),R=Me(B=>{let L=t.current?eA(Zk(t.current)):"";L&&!(B&&L===K.current)&&(K.current=L,k(it.THEME,
{css:L}))},[]),M=Me(()=>{for(let{key:B,code:L}of v.current.values())k(it.KEY,{key:B,code:L,down:!1});v.current.clear()},[]),C=Me(()=>{x.current=void 0,p(yh),h([]),v.current.clear(),A.current=!1;for(let B of m.
current.values())B();m.current.clear()},[]);T(C,[i,C]),T(()=>{if(!s)return;let B=o(L=>{y.current=!!(s.current&&L.target&&s.current.contains(L.target)),y.current||M()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let S=Me((B,L,G=Xk)=>new Promise(I=>{let U=++g.
current;m.current.set(U,(q=L)=>I(q)),k(B,{id:U}),e.setTimeout(()=>{m.current.has(U)&&(m.current.delete(U),I(L))},G)}),[]);T(()=>{let B=o((I,U)=>{let q=m.current.get(I);q&&(m.current.delete(I),q(U))},"\
answer"),L={[Rt.LISTENING]:I=>{C(),A.current=I.saves===!0,w(),R(!1)},[Rt.FOCUS]:I=>c(!!I.value),[Rt.SNAP]:I=>B(I.id,fi(I.url)),[Rt.STATE]:I=>{R(!1),x.current=Fd(I.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!I.paused,muted:!!I.muted,annotating:!!I.annotating,recording:!!I.recording})},[Rt.MARKS]:I=>h(Ld(I.marks)),[Rt.TAKEN]:I=>B(I.id,{image:fi(I.image),marks:Ld(I.marks)}),
[Rt.FLUSHED]:I=>B(I.id,I.kept===!0),[Rt.NOTE]:I=>{b.current.onAnnotate?.(ph(I))},[Rt.LOG]:I=>I.level==="error"&&console.warn("[Chromatic player]",String(I.text??"").slice(0,500))},G=o(I=>{let U=t.current,
q=I.data;U&&I.source===U.contentWindow&&q&&typeof q=="object"&&L[q.cs]?.(q)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),T(()=>{if(!n)return;
let B=o(L=>{let G=L.type==="keydown",I=L.code||L.key,U=v.current.get(I);if(!G&&U){v.current.delete(I),k(it.KEY,{...U,down:!1});return}!t.current||!y.current||!jd(L,x.current)||(L.preventDefault(),L.repeat||
(G&&v.current.set(I,{key:L.key,code:L.code}),k(it.KEY,{key:L.key,code:L.code,down:G})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",M),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",M),M()}},[n]),T(()=>{if(!n||!i||typeof MutationObserver!="function")return;
R(!0);let B=new MutationObserver(()=>R(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[n,i]),
T(w,[n,i]),T(()=>{let B=o(()=>A.current?{kept:S(it.FLUSH,!1),resume:o(()=>k(it.RESUME),"resume")}:null,"save");return ja.add(B),()=>ja.delete(B)},[]);let D=Me(B=>k(it.PRESS,{action:B}),[]),_=Me(()=>S(
it.SNAP,""),[]),P=Me(()=>S(it.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:D},marks:u,snap:_,send:k,press:D,takeMarks:P}}o(En,"usePlayerBridge");function tA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(tA,"createSlots");var zd=tA();
function kr({name:e,props:t={},slots:n=zd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(kr,"Slot");var vh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ye({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:vh,pathLength:100}),a("path",{className:"run",d:vh,pathLength:100})]}),a("span",{children:e})]})}
o(Ye,"Working");var qt=Gt(null),Yd=Gt(!1),Yn=new Map,Kn=new Map,$a=new Set,Ar=new Set,qd=he(0),wh=200,Ud=32*1024*1024,nA=15e3,hi={state:"loading"},kh={state:"none"},qa=0,Wd=0,$d=!1,Ah=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Hd=o(e=>Yn.get(e)??Kn.get(e),"findAsset"),Sh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>nA,"expired");function Qd(e){let t=Kn.get(e);t&&(qa-=t.bytes,Kn.delete(e),$a.delete(e))}o(Qd,"dropCac\
hedAsset");function rA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Kn.size<wh&&qa+r<=Ud;if(!(r>Ud||!e.listeners.size&&!s))for(e.bytes=r,Kn.set(e.
key,e),e.listeners.size||$a.add(e.key),qa+=r;Kn.size>wh||qa>Ud;)Qd($a.values().next().value??Kn.keys().next().value)}o(rA,"keepCachedAsset");async function oA(e){let{path:t,version:n,root:r}=e,s=kh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ge(Mf,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Yn.get(e.key)===e&&!(!e.listeners.size&&(Yn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),rA(e);for(let i of e.listeners)i(s)}}o(oA,"loadAsset");
function sA(){for($d=!1;Wd<4&&Ar.size;){let e=Ar.values().next().value;if(Ar.delete(e),!e.listeners.size){Yn.delete(e.key);continue}Wd+=1,oA(e).finally(()=>{Wd-=1,Eh()})}}o(sA,"pumpAssets");function Eh(){
!$d&&Ar.size&&($d=!0,queueMicrotask(sA))}o(Eh,"scheduleAssetPump");function Vd(e,t,n,r){let s=Ah(e,t,n),i=Hd(s),l=Sh(i);if(i?l?(Qd(s),i.result=hi,i.failedAt=0,Ar.add(i)):Kn.delete(s)&&(Kn.set(s,i),$a.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:hi,failedAt:0},Ar.add(i)),Yn.set(s,i),i.listeners.add(r),Eh(),l)for(let c of i.listeners)c(i.result);else i.result!==hi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Yn.get(s)!==i||(Ar.delete(i)||i.result!==hi)&&Yn.delete(s)})}}o(Vd,"subscribeAsset");function Ha(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Kn)n(s)&&Qd(r);for(let[r,s]of Yn)n(s)&&(Yn.delete(r),Ar.delete(s));qd.set(qd.get()+1)}o(Ha,"forgetAsset");
function Jd(){return le(qd)}o(Jd,"usePutBack");function Mt(e,t){let n=Jd(),r=We(qt),s=We(Yd),i=e?Ah(e,t,r):null,l=i&&!s?Sh(Hd(i)):!1,c=Me(d=>e&&!s?Vd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Bf(c,()=>i?Hd(
i)?.result??hi:kh)}o(Mt,"useAsset");function Sr(e,t){let n=We(qt),r=Mt(e,t),{state:s,asset:i}=r,l=F(null);fe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Sr,"useAssetPreview");var Xd=he(!1);function Pt(){return!!Xd.get()}o(Pt,"isUpdating");function Ya(){return!!le(Xd)}o(Ya,"useUpdating");function rn(e){Xd.set(!!e)}o(rn,"setUpdating");var on="hermretro is updating. You can s\
tart again in a moment.";var Er=o(e=>e.key??e.path,"attachmentKey");function Zd(e,t){let n=new Set(e.map(Er));return[...e,...t.filter(r=>!n.has(Er(r)))]}o(Zd,"mergeAttachments");var Kh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ep=new Set(["openai-codex","openai-api"]),ho=o((e,t)=>ep.has(e)&&t?.fast===!0,"hasFastMode"),gi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!ho(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var bi="chromatic_present_game",go="chromatic_rom_build",Ch=new Set([go,"chromatic_web_preview"]),Qa="chromatic_build_report",Kr="delegate_task";var Va=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],np="async_delegation_complete",iA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Qe=o(e=>typeof e=="string"?e:"","text"),sn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Qn=o((e,t=220)=>{let n=Qe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function xi(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(xi,"helperStatus");var Bh=o(e=>e.status!=="working","settled");function aA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(aA,"withTail");
function lA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(lA,"activityOf");function Rh(e={},t,n=Date.now()){let r=t.payload??{},s=Qe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Bh(i))return e;let c=t.type==="subagent.complete",d=c?xi(Qe(r.status),!0):
"working",p=t.type==="subagent.tool"&&Qe(r.tool_name)?{name:r.tool_name,text:Qn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Qn(r.text)?{text:Qn(r.
text)}:null,h=sn(r.duration_seconds),m={id:s,parentId:Qe(r.parent_id)||i?.parentId||null,depth:sn(r.depth)??i?.depth??1,goal:Qe(r.goal)||i?.goal||"",model:Qe(r.model)||i?.model||null,delegationId:Qe(r.
delegation_id)||i?.delegationId||null,childSession:Qe(r.child_session_id)||i?.childSession||null,taskIndex:sn(r.task_index)??i?.taskIndex??0,taskCount:sn(r.task_count)??i?.taskCount??1,status:d,activity:lA(
i?.activity??null,t.type,p,u),tail:p?aA(i?.tail??[],p):i?.tail??[],summary:c&&Qn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Rh,"reduceHelpers");function Mh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Qe(s?.subagent_id),l=r[i];
if(!i||l&&Bh(l))continue;let c=xi(Qe(s.status)),d=sn(s.started_at),p=Qe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Qe(s.parent_id)||l?.parentId||null,depth:sn(s.depth)??l?.depth??1,goal:Qe(s.goal)||l?.goal||"",model:Qe(s.model)||l?.model||null,delegationId:Qe(s.delegation_id)||l?.delegationId||null,childSession:Qe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Mh,"rosterHelpers");function Nh(e,t){return{
index:sn(e.task_index)??t,status:xi(Qe(e.status)||(e.error?"failed":"completed"),!0),summary:Qn(e.summary||e.error,400)||null,duration:sn(e.duration_seconds),subagentId:Qe(e.subagent_id)||null,model:Qe(
e.model)||null}}o(Nh,"outcomeOf");var tp=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Ph(e){if(!e||typeof e!="object")return null;let t=tp(e.results),n=Qe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Qn(d,400)):[],s=tp(e.refused).map(Nh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Qe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:tp(e.units).
map(d=>({delegationId:Qe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>sn(p)!=null):[]})),results:t.map(Nh)}}o(Ph,"delegationOf");var cA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},dA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,pA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function uA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(uA,"metadataOf");function fA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(pA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:xi(l[2],!0),summary:Qn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:xi(t,!0),summary:Qn(
r,400)||null,duration:s?Number(s):null}]:[]}o(fA,"noticeTasks");function Ja(e){return e?.display_kind?e.display_kind===np:iA.test(Qe(e?.text??e?.content))}o(Ja,"isHelperNotice");function Xa(e,t=Qe(e?.
text)||Qe(e?.content)){let n=uA(e),r=Qe(e?.display_text)||Qe(n.display_text),s=dA.exec(r.trim()),i=fA(t),l=sn(n.task_count)??(i.length||1),d=(sn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?cA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Qe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Qn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Xa,"helperNotice");function Za(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Za,"noticesOf");function el(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(el,"noticedTask");var mA=new Set(["added","changed","removed"]),hA=new Set(["passed","failed","not run","blocked","needs review"]),gA=100,bA=9,xA=160,$t=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ts=o((e,t,n)=>Array.isArray(e)?e.map(r=>$t(r,n)).filter(Boolean).slice(0,t):[],"lines");function rp(e,t,n=null){let r=$t(e,xA);return r?{reason:r,notVerified:ts(t,8,300),notCurrent:$t(n,300)}:null}
o(rp,"normalizeUnfinished");function op(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(op,"mergeUnfinished");function sp(e){if(!e||typeof e!="object")return null;let t=$t(e.title,60),n=$t(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:$t(s?.id,bA),text:$t(s?.text,100),result:hA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,gA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:mA.has(s?.kind)?s.kind:"changed",text:$t(s?.text,140),asset:$t(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:$t(s?.
check,80),question:$t(s?.question,140),works:$t(s?.works,32),issues:ts(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:ts(e.tested,6,100),untested:ts(e.untested,6,100),
checks:r,difficulty:$t(e.difficulty,240),notes:ts(e.notes,3,200),suggestions:ts(e.suggestions,4,60),unfinished:rp(e.unfinished,e.notVerified)}}o(sp,"normalizeReport");var yi=o(e=>`${e.id} · ${e.text}`,
"checkLine");function _h(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(yi)],failed:t.filter(r=>r.result==="failed").map(
yi),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${yi(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(_h,"reportLines");var ns=o((e,t)=>String(e??"")===Qa?sp(t):null,"rep\
ortOf");function Cn(e){if(e&&typeof e=="object")return e._multimodal?Cn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Cn,"toolResultObject");function Ih(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Ih,"toolBuildRef");function Dh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Dh,"jsonValue");function Th(e){let t=Dh(e);return t&&typeof t=="object"?t:null}o(Th,"callArgs");function an(e,t,n){let r=Th(n);if(t==="to\
ol_call"){let s=Dh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Th(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(an,"unwrapCalls");function tl(e){let t=Cn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(tl,"toolFailed");function yA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(yA,
"engineError");var vA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],wA=16;function bo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of vA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,wA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(bo,"stepArgs");function nl(e,t,n=!0){let r=Cn(t),s=n&&e===go?Ih(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Qa&&i.ok===!0?sp(i.report):null,
u=String(e??"")===bi&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===Kr?Ph(i):null;return{error:(c(i.error)??yA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?rp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(nl,"stepInfo");function Vn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Vn,"withInfo");var rl=he(null),ip=o(()=>rl.get(),"buildShowing"),Cr=he({});function os(e,t){let n=Cr.get();Cr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(os,"injectBuildDraft");var Te=he({}),ol=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Nr=he(new Set),Ht=new Map,vi=o(e=>Ht.has(e),"isBuildSession"),rs=new Map,Oh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Va],ss=he(null),sl=o((e,{key:t,id:n,origin:r})=>ss.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),il=o(()=>ss.set(null),
"closeHelperPanel"),Gh=o(()=>typeof ao=="function"?ao():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function ap(){let e=ht()?.route;if(!e||
typeof O.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Yt(),Je(e)??"default"]),n=rs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>O.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{rs.get(t)===r&&rs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ye(s).message)});rs.set(t,r),await r}o(ap,"retainChatRoute");function al(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(al,"detachedChat");function Lh(){for(let n of rs.values())n.then(r=>r?.()).catch(
()=>{});rs.clear(),Ht.clear();let e=Te.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=al(s);Te.set(n)}}o(Lh,"releaseBuildChats");async function tt(e,t={},n){
let r=ht();if(!r)throw new wn;let{route:s}=r;return s?O.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):O.request(e,t,n)}o(tt,"chatRequest");function Fh(e=[]){let t=new Set(e);for(let[n,r]of Ht)t.
has(r)&&Ht.delete(n);for(let n of t)Te.get()[n]&&Ie(n,r=>({...al(r),busy:!1,missing:!0,deleted:!0}))}o(Fh,"forgetDeletedChats");function Ie(e,t){let n=Te.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Te.set({...n,[e]:s})}o(Ie,"patchChat");function jh(e,t){return Xm(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&ep.has(e?.provider)?{fast:e.fast}:
{}}}o(jh,"newChatChoice");var zh=new Map;async function ll(e,t){let n=Te.get()[e];return n?.runtime?(Ie(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Jn(e)):{ok:!1}}o(ll,"pic\
kBuildModel");async function Jn(e,{confirmed:t=!1}={}){let n=Te.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ie(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await tt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ie(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ie(e,c=>Vn(c,{model:r.model,provider:r.provider}))}r.effort&&(await tt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Ie(e,l=>Vn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await tt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Ie(e,l=>Vn(l,{fast:s}))),Ie(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Te.get()[e];return i?.
heldPick&&!i.busy&&Jn(e),{ok:!0}}catch(s){let{message:i}=ye(s);return zh.set(e,Date.now()),Ie(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),O.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(Jn,"applyBuildPick");async function Uh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Te.get()[e];if((zh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await Jn(e)}return{ok:!0}}o(Uh,"settleBuildPick");function Wh(e){Ie(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Wh,"cancelBuildPick");var kA=200;function AA(e){let t=Za(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Kr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!el(t,
s,i)))}))}o(AA,"helpersMayRun");async function qh(e){let t=Te.get()[e];if(!(!t?.runtime||!AA(t.items??[])))try{let n=await tt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ie(e,
r=>({...r,helpers:Mh(r.helpers,n.subagents)}))}catch{}}o(qh,"refreshHelpers");async function cl(e,t){let n=Te.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>tt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ye(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&O.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(cl,"stopHelpers");async function $h(e,t,n=null){let r=Te.get()[e]?.runtime;return r?tt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:kA,...n?{cursor:n}:{}}):
null}o($h,"readHelperTranscript");var SA=new Set(["signature","projection","data","type"]);function lp(e,t){if(Array.isArray(e))e.forEach(n=>lp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))SA.has(n)||lp(r,t)}}o(lp,"nestedReasoning");function EA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),lp(s,r);return n.join(`

`)}o(EA,"detailsText");function Hh(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Hh,"displayRows");function Yh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??EA(n?.reasoning_details)}o(Yh,"storedThough\
t");function cp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(cp,"settledThoughts");function Qh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Qh,"thoughtBeforeWords");function KA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(KA,"messageText");function CA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(CA,"matchingStep");function Xn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Hh(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,v,E,k)=>{let w={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:bo(y.args),report:ns(y.name,y.args),state:y.name===go?"unknown":"done",startedAt:A},K=i[i.length-1];return r&&Object.assign(w,{sent:y.args,call:`${E}:${v}`,member:k}),K?.kind==="to\
ols"?K.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=KA(y),v=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,E=v===null?null:v*1e3;if(y.role==="user"){if(!A.trim())continue;if(Ja({...y,text:A})){let w=Xa(y,A);b(),i.push({kind:"user",text:w.title,at:E,notice:w});continue}let k=y.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:E,followup:k})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:E,took:E&&m?(E-m)/1e3:null});let k=Yh(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:E}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:E});for(let w of Array.isArray(y.tool_calls)?y.tool_calls:[]){let K=w?.id??null,R=w?.function?.name??w?.name,M=g?.get(
K)??0,C=an(K,R,w?.function?.arguments??w?.args).map((S,D)=>x(S,E,K,M,D));g?.set(K,M+1),K&&c.set(K,{name:R,steps:C,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,w=y.name??
y.tool_name,K=c.get(k),R=an(k,w,y.args),M=A||y.content,C=Cn(M),S=tl({result:C}),D=R.length===1&&(!K||K.steps.length===1),_=K?.name==="tool_call"&&R.length===1&&["tool_call","tool"].includes(R[0].name),
P;_&&(D||S)?P=K.steps.filter(B=>!K.finished.has(B)):P=R.map((B,L)=>{let G=CA(K,B,L,R.length)??x(B,E,k,(g?.get(k)??0)-1);return G.args=G.args??bo(B.args),r&&(G.sent=G.sent??B.args),G});for(let B of P)B.
finishedAt=E,E&&B.startedAt&&(B.duration=Math.max(0,(E-B.startedAt)/1e3)),D&&typeof k=="string"&&v!==null&&(B.resultCall={id:k,timestamp:v}),M&&(r&&(B.returned=M),B.info=nl(B.name,M,D)??B.info,S?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||C?.ok===!0||C?.structuredContent?.success===!0)&&(B.state="done")),K?.steps.includes(B)&&K.finished.add(B);K&&(_||K.finished.size===K.steps.length)&&c.
delete(k)}E&&(p=E),s&&(m=E)}if(t)for(let[y,{steps:A,finished:v}]of c)for(let E of A.filter(k=>!v.has(k)))Object.assign(E,{state:"running",callId:y,turn:null});else b();return i}o(Xn,"historyItems");async function dl(e,t){let n=await Ge(em,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(dl,"requestBuildSnapshots");function pl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(pl,"snapshotFor");var NA=400;async function Vh(e){let t=(await tt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Vh,"thoughtsShown");async function BA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===go&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await dl(t,e).catch(()=>!1);return new Set(
r.filter(i=>pl(i,s)))}o(BA,"confirmedBuilds");function Jh(e,t,n,r){return[r.some(s=>s.held)?Vh(n).then(s=>({shown:s,confirmed:new Set})):null,BA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Jh,"historyAnswers");function Xh(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Te.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,NA);Promise.all(t).then(r)})}o(Xh,"answersSo\
on");function Zh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:cp(r,t)}o(
Zh,"answered");async function eg(e,t){if(!Te.get()[e]?.items.some(r=>r.held))return;let n=await Vh(t);n!==null&&Ie(e,r=>({...r,items:cp(r.items,n)}))}o(eg,"settleThoughts");var is=o(e=>e.items[e.items.length-1],"lastItem");function st(e){let t=is(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(st,"sea\
lText");function tg(e,t,n,r){let s=is(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...st(e).items,{kind:t,open:!0,text:n,at:r}]}}o(tg,"appendTe\
xt");function dp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(dp,"updateTool");function xo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(xo,"touched");function RA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Kr&&r.state==="running"))return!0}return!1}o(RA,"waitsOnHelpers");function wi(e,t){return e.activity===t?e:{...e,activity:t}}o(wi,"withActi\
vity");function as(e,t,n=Date.now()){let r=st(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
as,"endTurn");function ul(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(ul,"lostTurns");function ng(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ja(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(ng,"queuedTurns");var pp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function rg(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&is(e)?.kind===
"end"))return e;if(Va.includes(t.type)){let i=Rh(e.helpers,t,s);return i===e.helpers?e:RA(e)?xo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||is(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===np){let d=Xa(n);e={...st(e),items:[...st(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...st(e),items:[...st(e).items,d],queued:c}}return{...st(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return st(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?xo(wi({...tg(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?xo(wi(i?tg(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?xo({...e,items:Qh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?xo(wi(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?wi(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?st(e):{...st(e),items:[...st(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?xo(wi(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&dp(e,n.tool_id,p=>p)!==e)return e;let i=st(e),l=an(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:bo(p.args),report:ns(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=is(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return xo(dp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=an(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??bo(n.args),report:p.report??ns(p.name,i[0]?.args),state:tl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:nl(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=dp(e,n.tool_id,l);return{...c!==
e?c:{...st(e),items:[...st(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:bo(p.args),report:ns(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&is(e)?.kind==="end")return e;let i=st(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),as(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...st(e),waiting:!0,lastEventAt:s,items:[...st(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Vn(e,n);if(!Array.isArray(n.pending))return i;let l=ul(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...st(e),items:[...st(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?as(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(rg,"reduceChat");var Zn=null;function og(){Zn??=new Map}o(og,"startPromptChecks");function sg(){for(let e of Zn.values())clearTimeout(e);Zn=null}o(sg,"stopPromptChecks");function MA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(MA,"toolRunning");function PA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(PA,"mergeOpenRequests");async function _A(e,t){if(Zn!==t)return;
t.delete(e);let n=Te.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await tt("session.resume",{session_id:e,omit_messages:!0});if(Zn!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ie(e,i=>{let l=PA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?as(l,"complete"):
l}),Zn===t&&!Te.get()[e]?.busy&&Te.get()[e]?.heldPick&&Jn(e)}catch{if(Zn!==t)return;Ie(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Zn===t&&Te.get()[e]?.busy&&ls(e,MA(Te.get()[e])?2500:4e3)}}o(_A,"\
checkOpenRequests");function ls(e,t=1200){let n=Zn;n&&!n.has(e)&&n.set(e,setTimeout(()=>{_A(e,n)},t))}o(ls,"schedulePromptCheck");var ki={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function fl(e,t){let n=Te.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Te.get()[e]?.openId===r,"active");Ie(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await ap(),!s())return;let i=await tt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Ht.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Te.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=Xn(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Ie(e,g=>({...Vn(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:ng(d,p),lost:ul(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&ls(e),qh(e);let m=Jh(e,t,l,u);for(let g of m)g.then(b=>{s()&&Ie(e,x=>({...x,items:Zh(x.items,b)}))});if(h){if(await Xh(e,m),!s())return;Ie(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ye(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Ie(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(fl,"openBuildChat");
async function Ai(e){if(!Te.get()[e]?.opening){for(let[n,r]of Ht)r===e&&Ht.delete(n);Ie(e,al),await fl(e)}}o(Ai,"reopenBuildChat");async function up(e,t,n){await ap();let r=jh(t,n),s=await tt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Ht.set(l,i),Ie(i,d=>({...Vn(d,c),runtime:l,title:e,items:[]})),i}o(up,"createBuildChat");async function yo(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(Pt())return O.notify({kind:"warning",message:on}),!1;if(!Te.get()[e]?.runtime&&(await fl(e),Pt()))return O.notify({kind:"warning",message:on}),
!1;let c=Te.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Uh(e):{ok:!0},p=Te.get()[e];if(i&&(p?.assetChange!==i||!ol(p)))return!1;let u=Date.now(),h=!!p?.runtime,m=!!p?.lost?.length,g=!!p?.busy||m,
b=Gh(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Ie(e,A=>({...A,
busy:h&&!m,activity:h&&!m?"thinking":A.activity,turnStartedAt:h&&!m?A.busy&&A.turnStartedAt?A.turnStartedAt:u:A.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...st(A).items,x]}));function y(A){let v={
kind:"error",text:A};l||(v.resend={text:t,shown:n,attachments:r}),Ie(e,E=>{let k=as({...E,items:[...E.items,v]},"error");return{...k,failedTurn:[{...x,followup:!1},v,k.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;ls(e);try{let A=r.
length?`${r.map(Kh).join(`
`)}
${t}`:t,v=await tt("prompt.submit",{session_id:p.runtime,submission_id:b,text:A});g&&(v?.status==="queued"||v?.status==="streaming")&&Ie(e,E=>{let k=E.items.findIndex(C=>C.submission===b);if(k===-1)return E;
let w={...E.items[k],followup:!1},K=E.items.filter(C=>C.submission!==b);if(v.status==="queued")return{...E,items:K,queued:[...E.queued??[],w]};let R=K.findIndex((C,S)=>S>=k&&C.kind==="end"),M=R===-1?k:
R+1;return{...E,items:[...K.slice(0,M),w,...K.slice(M)]}})}catch(A){let{message:v}=ye(A);return y(v),/not.?found|4007|unknown session/i.test(v)&&Ai(e),!s}return!0}o(yo,"sendBuildChat");async function fp(e){
let t=Te.get()[e];t?.runtime&&await tt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(fp,"stopBuildChat");async function ig(e){let t=Te.get()[e];if(!(!t?.runtime||t.resuming)){if(Pt()){O.
notify({kind:"warning",message:on});return}Ie(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await tt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of ul(s)){if(Pt()){Ie(e,c=>({...c,resuming:!1})),O.notify({kind:"warning",message:on});return}await tt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Ie(e,l=>({...l,lost:[],resuming:!1})),i||await yo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Ie(e,r=>({...r,resuming:!1,lostFailure:ye(n).message}))}}}o(ig,"resumeBuildChat");async function mp(e,t,n){let r=Te.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await tt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ye(l).notLoaded)throw l;if((await tt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=tt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=tt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ki[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Ie(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){O.notify({kind:"error",
message:`Could not answer Hermes: ${ye(l).message}`})}}o(mp,"answerBuildPrompt");function Nn(e){let t=ht();t&&typeof O.openSession=="function"&&O.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>O.notify({kind:"error",message:`Could not open the chat: ${ye(n).message}`}))}o(Nn,"openInFullChat");var hp=o(e=>ol(e)&&!e.assetChange,"canSendAssetChange");async function ag(e,t,n,r){if(!hp(Te.get()[e]))return!1;let s={path:r[0].path,text:n};Ie(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Te.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Ha(s.path),Ie(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Te.
listen(d);try{return c=await yo(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(ag,"sendAssetChange");async function lg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ge(Zf,{game:e,...t},6e4)}catch(d){return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ye(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return O.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return O.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return O.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ye(d).message}`}),!0}return O.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(lg,"restoreProjectBuild");function cg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(cg,"ago");function ln(e,t=1e3){let[n,
r]=N(()=>Date.now());return T(()=>{if(!e)return;let s=null,i=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){i();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{i(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(ln,"useNow");function cs(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(cs,"spanWords");function Si(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Si,"clock");function ds(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(ds,"timeOfDay");function ps({since:e}){let t=ln(!!e);return e?Si(t-e):""}o(ps,"Elapsed");function dg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(ps,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(dg,"BuildPill");var TA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function pg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[m,g]=N(!1),b=F(null);T(()=>{
if(!l){h(null);return}let k=!0;p(null),dl(n.id,r).then(R=>k&&p(R)).catch(()=>k&&p(!1));let w=o(R=>{b.current&&!b.current.contains(R.target)&&c(!1)},"onDown"),K=o(R=>{R.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",w),window.addEventListener("keydown",K),()=>{k=!1,window.removeEventListener("mousedown",w),window.removeEventListener("keydown",K)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(k=>({build:k,snapshot:pl(k,d),key:k.key})),A=y.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(y.map(k=>k.snapshot?.
id)),E=[];for(let k of Array.isArray(d)?d:[]){let w=String(k.id),K=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,R=k.reason==="before-restore"||Number.isFinite(k.backup?.at),M=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,C=new Date(M);(R||K&&!v.has(w))&&Number.isFinite(M)&&Number.isFinite(C.getTime())&&E.push({key:`snapshot:${w}`,snapshot:{id:w},at:M,savedAt:TA.format(C),backup:R})}return y.
push(...E.sort((k,w)=>w.at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(z,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(j,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(j,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:w,key:K,savedAt:R,
backup:M})=>{let C=k===x,S=k===A,D=!k||k.state!=="failed"&&!(S&&C&&n.state!=="changed"),_=w?.id===u?.snapshot.id&&w?.buildRef===u?.snapshot.buildRef,P=k?.title??(M?"Before-restore backup":"Saved snaps\
hot"),B=k?`build #${k.n}`:`${P.toLowerCase()} from ${R}`,L=k?[k.endAt?ds(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):M?`${R} · ${w.id}`:R;return f("div",{className:C?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":C?"":" old"}`,children:`#${k.n}`}):a(j,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:L})]}),u?.key===
K?f("span",{className:"cs-b-brow-acts",children:[a(z,{"aria-label":m?"Restoring…":`Restore ${B}`,disabled:m||t||!_||!D,onClick:o(async()=>{g(!0);try{await i(w,B,k?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(z,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[k?a(z,{onClick:o(()=>{c(!1),s(K)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,D?a(St,{label:t?`Wait until ${Ae} finishes`:w?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(z,{disabled:t||m||!w,onClick:o(
()=>h({key:K,snapshot:w}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},K)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(pg,"BuildsMenu");var ml=new Map,Ei;function IA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ei??=new IntersectionObserver(n=>{for(let r of n)ml.get(r.target)?.(r.isIntersecting)}),ml.set(e,t),Ei.
observe(e),()=>{ml.delete(e),Ei.unobserve(e),ml.size||(Ei.disconnect(),Ei=null)}}o(IA,"observe");function us(e=!0){let t=F(null),[n,r]=N(!1);return T(()=>e&&t.current?IA(t.current,r):void 0,[e]),[t,n]}
o(us,"useOnScreen");var DA={get:o(()=>null,"get")};function ug(e,t){let n=le(O.state.profile??DA),r=mt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ee({queryKey:[W,"gameImage",r,i,s],queryFn:o(async()=>{let c=await gt(
im,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(ug,"useGameImageQuery");function fs(e,t){return ug(e,t).image}o(fs,"useGameImage");function Br(e){let[t,n]=us(!!e?.imageVersion),{image:r,pending:s}=ug(
e,n);return[t,r,s]}o(Br,"useVisibleGameImage");function ms({game:e,...t}){let[n,r,s]=Br(e);return a(cn,{...t,image:r,imageRef:n,pending:s})}o(ms,"Cartridge");function cn({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=F(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(j,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(j,{name:"play",
size:22})})},"hov"):null]})}o(cn,"CartridgeButton");function Kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Kt,"watchSize");function dt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(dt,"formatBytes");var gp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ki(e){return`Build ${gp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Ki,"buildPrompt");var bp={gbstudio:"GB Studio",gbdk:"GBDK"},Ci={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function fg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?bp[e.kind]??e.kind??null:null,e.rom?.size?dt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${cg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(fg,"gameMeta");function mg(e){return`The last build of ${gp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(mg,"fixPrompt");function hg({game:e}){let[t,n]=Br(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(j,{name:e?"game":"sparkle",size:12})})}o(hg,"SwitcherThumb");function gg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ae} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ci[i.state]??Ci.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(gg,"switcherEntries");var xp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ae} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),OA=o(e=>(Ci[e.state]??Ci.unbuilt)[1],"libraryWhen");function bg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[m,g]=N("menu");T(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,x]=N(""),[y,A]=N(null),v=F(null),E=F(null),k=e.filter(H=>H.key!==n),w=k.filter(H=>H.state?.waiting).length,K=k.filter(H=>H.state?.busy&&!H.
state?.waiting).length,R=k.some(H=>H.state?.unread),M=b.trim().toLowerCase(),C=M?t.filter(H=>H.title.toLowerCase().includes(M)):t,S=o(()=>{h(!1),g("menu"),x(""),A(null)},"close");T(()=>{if(!u)return;let H=o(
()=>[...v.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),X=o(Y=>{v.current&&!v.current.contains(Y.target)?S():y&&!Y.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Q=o(Y=>{if(Y.key==="Escape")Y.preventDefault(),y?A(null):m==="library"?(g("menu"),x("")):(S(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Y.key==="ArrowDown"||Y.key==="\
ArrowUp"){let ae=H(),ce=ae.indexOf(document.activeElement);Y.preventDefault(),ae[(ce+(Y.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",X),
window.addEventListener("keydown",Q),()=>{document.removeEventListener("mousedown",X),window.removeEventListener("keydown",Q)}},[u,m,!!y]),T(()=>{if(u)if(y)v.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(m==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let H=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(H.find(X=>X.
getAttribute("aria-current")==="true")??H[0])?.focus?.()}},[u,m,y?.key]);let D=o(H=>{S(),s(H)},"pick"),_=o((H,X,Q)=>{if(!H.stored)return;let Y=E.current?.getBoundingClientRect?.();A({key:H.key,x:Y?X-Y.
left:16,y:Y?Q-Y.top:16})},"openMenuAt"),P=y?e.find(H=>H.key===y.key):null,B=P?f("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:o(()=>{S(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(j,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{S(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${Ae} to finish first`:void 0,type:"button",children:[a(j,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,G=e.filter(H=>H.game).map(H=>H.title),I=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,U=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>D("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(j,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(j,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(j,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((H,X)=>f("button",{"aria-current":n===H.key?"true":void 0,className:`cs-b-game${H.
state?.waiting?" wait":""}`,onClick:o(()=>D(H.key),"onClick"),onContextMenu:o(Q=>{H.stored&&(Q.preventDefault(),_(H,Q.clientX,Q.clientY))},"onContextMenu"),onKeyDown:o(Q=>{if(H.stored&&(Q.key==="Conte\
xtMenu"||Q.shiftKey&&Q.key==="F10")){Q.preventDefault();let Y=Q.currentTarget.getBoundingClientRect();_(H,Y.left+40,Y.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(hg,{game:H.game}),
f("span",{className:"nm",children:[a("b",{children:H.title}),a("small",{children:H.sub})]}),xp(H.state),X<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",X+1]}):null]},H.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],q=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(j,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(H=>x(H.target.value),"onChange"),onKeyDown:o(H=>{H.key==="Enter"&&C[0]&&(H.preventDefault(),D(C[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:C.map(H=>f("button",{className:"cs-b-game",onClick:o(()=>D(H.id),"onClick"),role:"menuitem",type:"button",children:[a(hg,{game:H}),f("span",{className:"nm",children:[a("b",{children:H.
title}),a("small",{children:OA(H)})]}),a("span",{className:"go",children:"Start editing"})]},H.id))},"shelf"),C.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:M?"No game by that name.":
"Every game is already open above."},"none"),I?a("p",{className:"cs-b-sw-foot",children:I},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(j,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:k.filter(H=>H.state?.waiting).map(H=>H.title).join(", "),type:"button",children:`${w} needs you`}):K?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${K} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:E,role:"menu",children:[...m==="library"?q:U,B]}):null]})}o(bg,"BuildSwitcher");var yp=126,xg=560;function GA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(GA,"shelfOrder");function LA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(LA,"labelNote");function FA(e,t,n){let r=Math.max(1,Math.floor((e+26)/yp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(FA,"shelfFit");function yg({entries:e,others:t,onSelect:n,onAll:r}){let s=F(
null),[i,l]=N({width:5*yp,height:xg});T(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*yp),height:u.clientHeight}),
"measure");return h(),Kt(h,u)},[]);let c=GA(e);if(!c.length||i.height<xg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,FA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ms,{game:u.game,label:`${u.title}, ${u.sub}`,note:LA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[xp(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(yg,"CartShelf");var vo=new Map;function vp(e,t){e===t||!vo.has(e)||(vo.set(t,vo.get(e)),vo.delete(e))}o(vp,"moveKeptState");function Ni(e,t){let[n,r]=N(()=>e!=null&&vo.has(e)?vo.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&vo.set(e,c),c}),"set")]}o(Ni,"useKeptState");var bt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),hs=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),gs=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function hl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||bt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(j,{name:"close",size:10})}):null]})}o(hl,"AttachmentCh\
ip");var bs=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var vg=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),wg=new WeakMap;function Rr(e,t){let n=t?t.join(","):"plain",r=wg.get(e);if(r||(r=new Map,wg.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&vg.has(u)){let h=d[vg.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Rr,"paintSheet");function wp(e){return e<16?0:e/2-8}o(wp,"spriteOriginX");function er(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=wp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,x=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(er,"drawSpriteFrame");function gl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(gl,"spriteAnimations");function xs(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(xs,"spriteFrameMs");function Bi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Sr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Mr,{animate:n==="lg",loaded:i})})}o(Bi,"AssetThumb");function jA({loaded:e,animate:t=!1}){let n=F(null),r=wo(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=N(0),p=xs(s.animSpeed);T(()=>{if(!l)return;let b=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,x=null,y=o(()=>{x!==null&&(clearInterval(x),x=
null)},"stop"),A=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||b?.matches){y();return}x===null&&(x=setInterval(()=>d(v=>(v+1)%l.length),p))},"sync");return A(),typeof document<"u"&&
document.addEventListener("visibilitychange",A),b?.addEventListener?.("change",A),()=>{y(),typeof document<"u"&&document.removeEventListener("visibilitychange",A),b?.removeEventListener?.("change",A)}},
[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,h=l?!!i.flip:!!s.standing?.flip,m=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return fe(()=>{let b=n.current,x=b?.getContext?.(
"2d");if(!x||!r)return;let y=4,A=m*y,v=g*y;b.width!==A&&(b.width=A),b.height!==v&&(b.height=v),x.imageSmoothingEnabled=!1,x.clearRect(0,0,b.width,b.height);let E=Rr(r,s.palette??null);u?.length?er(x,E,
u,{flip:h,height:g,left:0,scale:y,top:0,width:m}):x.drawImage(E,0,0,s.frameWidth??m,s.frameHeight??g,0,0,m*y,g*y)},[r,u,h,m,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,
style:{aspectRatio:`${m} / ${g}`}})}o(jA,"SpriteImage");function Mr({loaded:e,animate:t=!1}){return e.sprite?a(jA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Mr,"SheetFrame");
function ys({asset:e}){let{state:t,asset:n}=Mt(e.path,e.version);return t==="ok"?a(Mr,{loaded:n}):null}o(ys,"AssetImage");function kg({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;
let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(Bi,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",
{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(kg,"AssetStrip");var kp=new WeakMap;function wo(e,t=null){let[n,r]=N(()=>(t&&kp.get(t))??null);return T(()=>{let s=(t&&kp.get(t))??null;
if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&kp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}o(wo,"useImage");function Ag({image:e,frame:t,scale:n}){let r=F(
null);return fe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),s.height!==c&&(s.height=c),i.imageSmoothingEnabled=
!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Ag,"FrameCanvas");var bl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Sg=/(^|\s)@([^\s@]{0,40})$/;function Eg({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(zA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:bl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ae} draws them.`}):null]})}o(Eg,"MentionPicker");function vs(e,t){let[n,r]=N(null);return T(()=>{if(!e){r(!1);
return}let s=!0;return Ge(Tf,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(vs,"useProjectAssets");function zA({asset:e}){let{state:t,
asset:n}=Mt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Mr,{loaded:n}):null})}o(zA,"AssetTile");function Kg(e,t){vp(`draft:${e}`,`draft:${t}`),vp(`attached:${e}`,`attached:${t}`)}o(Kg,"moveBuildDraft");function xl(e,t,n=""){let r=Cr.get(),s=r[e];Cr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(xl,"attachToBuild");function Cg({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=Ni(
m&&`draft:${m}`,""),[x,y]=Ni(m&&`attached:${m}`,[]),[A,v]=N(null),[E,k]=N(0),w=le(Cr)[i??""]??null,K=F(null),R=vs(A&&d?d.id:null,A?"open":"closed"),M=(A?.query??"").toLowerCase(),C=Array.isArray(R)?R.
filter(B=>!M||String(B.name).toLowerCase().includes(M)||String(B.file??"").toLowerCase().includes(M)).slice(0,8):R===!1?[]:null;T(()=>{w&&!w.used&&(Cr.set({...Cr.get(),[i??""]:{...w,used:!0}}),w.attach?.
length&&y(B=>Zd(B,w.attach)),w.text&&b(B=>B.trim()?`${B.trimEnd()}
${w.text}`:w.text),bs(()=>K.current?.focus?.()))},[w?.seq,i]),fe(()=>{let B=K.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[g]);let S=o((B,L)=>{let G=d?Sg.exec(
B.slice(0,L??B.length)):null;G?(v({start:(L??B.length)-G[2].length-1,query:G[2]}),k(0)):v(null)},"track"),D=o(B=>{if(!B||!A||t)return;let L=K.current,G=L?.selectionStart??g.length,I=`${g.slice(0,A.start)}${g.
slice(G)}`.replace(/^\s+$/,"");b(I),y(U=>Zd(U,[{path:B.path,name:B.name}])),v(null),bs(()=>{L?.focus?.(),L?.setSelectionRange?.(A.start,A.start)})},"choose"),_=o(()=>{let B=K.current,L=B?.selectionStart??
g.length,G=g.slice(0,L),I=G&&!/\s$/.test(G)?" @":"@",U=`${G}${I}${g.slice(L)}`;b(U),v({start:L+I.length-1,query:""}),k(0),bs(()=>{B?.focus?.(),B?.setSelectionRange?.(L+I.length,L+I.length)})},"openPic\
ker"),P=o(async()=>{let B=g.trim();!B&&!x.length||t||p&&!await r(B,x)||(b(""),y([]),v(null),p||r(B,x))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(St,{label:`Stop ${Ae}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,A&&d&&!t?a(Eg,{index:E,items:C,onHover:k,onPick:D,query:A.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(B=>a(hl,{item:B,disabled:t,onRemove:o(L=>y(G=>G.filter(I=>Er(I)!==Er(L))),"onRemove")},Er(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>v(null),
"onBlur"),onChange:o(B=>{b(B.target.value),S(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(A&&d){let L=C?.length??0;if(B.key==="Escape"){B.preventDefault(),v(null);return}if(L&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),k(G=>(G+(B.key==="ArrowDown"?1:L-1))%L);return}if(L&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),D(C[Math.min(E,L-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:K,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(St,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(z,{"aria-label":"Mention an asset",disabled:t,onClick:_,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(St,{label:`Stop ${Ae}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:P,type:"button",children:[
a(j,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Cg,"BuildComposer");var Pr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],_r=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Tr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Pr,["ultra","Ultra","Maximum reasoning"]]:Pr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Tr,"effort\
Levels");var ws=o(e=>Pr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function at(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(at,"modelName");
var ks=o(e=>{let{name:t,tags:n}=at(e);return[t,...n].join(" ")},"modelTitle"),Ng=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Ir(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Ir,
"providerMarks");var UA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
lar","upstage"]},qA=new Map(Object.entries(WA).flatMap(([e,t])=>t.map(n=>[n,e]))),Bg=o(e=>UA[qA.get(String(e??"").toLowerCase())]??null,"providerBrand");var $A=[`${W}-session`,"page-art"];function tr(e=null){let{data:t}=Ee({queryKey:$A,queryFn:o(()=>e(fm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(tr,"usePageArt");function yl(e){let t=tr()?.logos,n=Bg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(yl,"useProvider\
Logo");function Vt({slug:e,letters:t,className:n,fallback:r}){let s=yl(e),i=Nf().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Vt,"ProviderMark");var Mg="buildModel",Ap=he({saves:0,unsaved:null});function HA(e){let t=je(e,Mg);return t&&typeof t=="object"?t:{}}o(HA,"saved");function Ep(e,t){Ap.set({saves:Ap.get().saves+1,unsaved:we(e,Mg,t)?null:
t})}o(Ep,"saveDraftModel");var YA=o((e,t)=>!e||!_r(e)&&Tr(e).some(([n])=>n===t),"effortAllowed");function Rg({effort:e,...t},n){return e&&YA(n,e)?{...t,effort:e}:t}o(Rg,"withEffort");var vl=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),wl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Sp=o((e,t,n)=>wl(e,t)?.capabilities?.[n]??null,"modelCaps"),kl=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function Kp(e,t){let{unsaved:n}=le(Ap),r=vr(null,t),s=n??HA(e),i=[s,r.data].find(u=>Dd(r.data,u)),l=vl(r.data),c=Sp(l,i?.provider,i?.model),d=Rg({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!kl(u,r)||Ep(e,Rg(u,Sp(l,u.provider,u.model)))},"update"),r]}o(Kp,"useDraftPick");function Al(e){let[t,n,r]=Kp(
e,!0),s=pe(()=>vl(r.data),[r.data]),i=wl(s,t.provider)?.slug??t.provider,l=Sp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:ho(i,l),effortOpen:kl(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...gi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Al,"useNewChatModel");var ko="*starred",Dr=o((e,t)=>`${e}:${t}`,"starKey");function Pg(e,t,n,r){return pe(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||at(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===ko)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Dr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Pg,"useModelRows");function _g({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(ko,"Starred",a(j,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Vt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
j,{name:"add",size:14})}):null]})}o(_g,"ProviderRail");function QA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=at(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(j,{name:"check",size:11}):null}):null,a(Vt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(j,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(j,{name:i?"star-full":"star-empty",size:12})})]})}o(QA,"ModelRow");function Tg({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let x=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(j,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(QA,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:m,row:A,starred:u.has(Dr(A.provider,A.model)),withProvider:b},Dr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Tg,"ModelList");
var Ri=o(e=>()=>{e(),O.navigate?.("/settings?tab=providers")},"connectProvider");function Sl(e){let[t,n]=N(()=>{let s=je(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),we(e,"buildModelStars",[...i])},
"toggle")]}o(Sl,"useModelStars");function El(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===ko||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Pg(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(El,"useModelBrowse");function VA({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===ko)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(VA,"listHead");function JA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===ko?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(JA,"\
listEmpty");function Kl({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:v,openTab:E,query:k,setQuery:w}=e,K=t.find(R=>R.slug===y)??null;return[a(_g,{marks:n,onConnect:d,onTab:E,providers:t,tab:v?null:y},"rail"),a(Tg,{empty:JA(e,u,h,m),full:x,groups:A,
head:VA(e,K,g,p),many:b,marks:n,onChoose:c,onStar:o(R=>s(Dr(R.provider,R.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&y===ko},"list")]}o(
Kl,"ModelBrowser");var Cp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Cl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Cp[e.key]&&r.length?r[(s+Cp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Cl,"moveFocus");function Mi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Cp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Mi,"radioProps");var XA="Quicker replies. Uses more of your plan";function Ig({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=_r(e),l=Tr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:at(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>f("button",{...Mi(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(j,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Ig,"EffortColumn");function Dg({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(j,{name:"zap",size:11},"zap"),"Fast"],XA]].map(([c,d,p,u],h)=>a("button",{...Mi(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ae} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(j,{name:"chevron-right",size:11},"go")]})]})}o(Dg,"SpeedBar");var ZA=560,eS=500,tS=440;function nS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(nS,"panelArea");function Og({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[x,y]=N(!1),[A,v]=Sl(e),E=F(null),k=F(null),w=i?.data,K=pe(()=>vl(w),[w]),R=b?null:w,
M={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},C=pe(()=>Ir(K),[K]),S=wl(K,M.provider),D=S?.
slug??M.provider,_=!!(w&&M.provider&&!S&&Array.isArray(w.providers)),P=S?.capabilities?.[M.model]??null,B=El(K,A,S?.slug),L=!B.needle&&B.activeTab===D&&ho(D,P),G=M.model?at(M.model).name:"Default mode\
l",[I,U]=N(null),q=!!(I&&I.width<eS),H=!!(I&&I.width<tS);fe(()=>{if(!x||!E.current?.getBoundingClientRect){U(null);return}let Y=o(()=>{if(!E.current)return null;let re=E.current.getBoundingClientRect().
left,{start:ke,end:Z,clip:$}=nS(E.current),ie=Math.min(ZA,Z-ke-24),ue=Math.max(ke+12-re,Math.min(0,Z-12-re-ie));return U(ve=>ve&&ve.left===ue&&ve.width===ie?ve:{left:ue,width:ie}),$},"measure"),ae=Y(),
ce=typeof ResizeObserver=="function"&&ae?new ResizeObserver(()=>Y()):null;return ce?.observe(ae),window.addEventListener("resize",Y),()=>{ce?.disconnect(),window.removeEventListener("resize",Y)}},[x]),
T(()=>{if(!x)return;B.openTab(null),bs(()=>k.current?.focus?.());let Y=o(ce=>{E.current&&!E.current.contains(ce.target)&&y(!1)},"away"),ae=o(ce=>{ce.key==="Escape"&&(ce.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",Y),window.addEventListener("keydown",ae),()=>{document.removeEventListener("mousedown",Y),window.removeEventListener("keydown",ae)}},[x]),T(()=>{s&&y(!0)},
[s?.message]);let X=o(Y=>{y(!1),!h&&(b||Y.model!==M.model||Y.provider!==D)&&l(gi(M.fast,Y),Y)},"choose"),Q=o(()=>y(!1),"close");return f("div",{className:"cs-b-mp",ref:E,children:[f("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${_?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:M.model?`${M.model} · ${S?.name??M.provider??""}`:"Model and \
effort",type:"button",children:[_?a(j,{name:"warning",size:12}):a(Vt,{className:"cs-b-mp-mark",letters:C.get(S?.slug)??Ng(D),slug:D}),a("span",{className:"cs-b-mp-name",children:_?`${M.provider} is si\
gned out`:G}),_?null:a("span",{className:"cs-b-mp-dot",children:"·"}),_?null:a("span",{className:"cs-b-mp-effortname",children:ws(M.effort)}),!_&&M.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(j,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ae} finishes this turn`,children:"next message"}):null,
a(j,{name:"chevron-down",size:11})]}),x?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${q?" narrow":""}${H?" tiny":""}`,role:"dialog",style:I?{left:I.left,width:I.width}:
void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(z,{onClick:p,size:"sm",children:"Use it"}),a(z,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(Kl,{browse:B,failed:i?.isError,known:!!w,marks:C,narrow:q,onChoose:X,onConnect:Ri(Q),onStar:v,picked:o(Y=>Y.model===M.model&&
Y.provider===D,"picked"),providers:K,search:k,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Ig,{caps:P,disabled:h||m,narrow:q,onEffort:c,shown:M})]}),
a(Dg,{disabled:h||!!s,fast:M.fast,held:r,narrow:q,onFast:o(Y=>d(Y,{model:M.model,provider:M.provider}),"onFast"),onManage:Ri(Q),speed:L})]}):null]})}o(Og,"ModelPicker");function Gg({ctx:e,stored:t,chat:n,
disabled:r}){let s=vr(n?.runtime??null);return a(Og,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Wh(
t),"onCancelConfirm"),onConfirm:o(()=>{Jn(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{ll(t,{effort:i})},"onEffort"),onFast:o(i=>{ll(t,{fast:i})},"onFast"),onPick:o((i,l)=>{ll(t,{...i,fastOk:ho(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Gg,"ChatModelPicker");function Np({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Og,{ctx:e,draft:!0,disabled:i,effortLocked:!kl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Np,"DraftModelPicker");var Bp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Lg=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Rp=o((e,t,n="a file")=>r=>{let s=bt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
rS={music:"music",sound:"sound","music sound":"music and sound"},oS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?rS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),sS={...Bp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:oS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Lg(e)} guide`,`Read the ${Lg(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Rp("Writing","Wro\
te"),patch:Rp("Editing","Edited"),read_file:Rp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=bt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Pi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Bp))t===null&&Pi.add(e);var Mp=new Set(["rom_build","web_build","web_preview","present_game"]),Pp=/\.(png|gif|jpe?g|webp)$/i,
pt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function _t(e){let t=pt(e.name),n=sS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(_t,"stepWords");function Fg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(pt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Fg,"stepDetail");function jg(e,t){return typeof e!="string"||!Pp.test(e)?null:hs(e)?e.replace(/^file:\/\//,""):gs(t,e)}o(jg,"image\
Path");function zg(e,t){return e.state!=="done"||!pt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>jg(n,t)).filter(n=>n&&nr(n)==="Playtest frame")}o(zg,"capturedFrames");function Ug(e,t){
let n=[],r=o(s=>{let i=jg(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Ug,"stepImages");function nr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(nr,"assetKind");var iS=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Wg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(iS)){let i=s[2].trim().replace(/^file:\/\//,""),l=hs(i)?
i:gs(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Wg,"replySegments");function _i(e,t){return e.flatMap(n=>Wg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:nr(r.path),step:"In th\
e reply",at:n.at??null})))}o(_i,"replyAssets");function aS({asset:e,line:t,onOpen:n,featured:r}){let s=Aa(),{state:i,code:l,asset:c}=Sr(e.path,e.version);if(i==="none")return Zs?a(Zs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Mr,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(aS,"ReplyImage");var Jt=xr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Wg(e.text,t),i=_i(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(aS,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Zs?a(Zs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Or=Gt({aside:null,quiet:!1,tail:null}),Ti=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Bn=Object.fromEntries(Ti),Ao=["style","title","cover"],Nl="Approved: ",lS=new RegExp(`^${Nl}(${Ti.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),qg=o(e=>lS.test(e),"isApproval");function $g(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o($g,"planStep");var Hg=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function rr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(rr,"deriveTurns");function Ii(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(K=>K.kind==="clarify");for(let K of e.items)if((K.
kind==="assistant"||K.kind==="thought")&&!K.held&&K.text.trim())n.push({type:K.kind==="thought"?"thought":"text",item:K});else if(K.kind==="tools")for(let R of K.tools){let M=pt(R.name),C=M==="build_r\
eport"&&R.state!=="failed"?R.info?.report??R.report:null;C&&(l=C,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!Pi.has(M)&&!(M==="clarify"&&d)&&n.push({type:"step",tool:R})}else K.kind==="cla\
rify"||K.kind==="approval"?K.answered?n.push({type:"asked",item:K}):r.push(K):K.kind==="error"?s.push(K):K.kind==="end"&&(i=K);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
K=>K.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(K=>K.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),x=[...n.slice(h,m),...n.slice(p)].map(K=>K.type==="text"?{type:"note",
item:K.item}:K),y=x.filter(K=>K.type==="step").map(K=>K.tool),A=[],v=[];for(let K of y){let R=zg(K,t),M=new Map;for(let C of Ug(K,t)){let S=A.findIndex(P=>P.path===C),D=dS.test(pt(K.name))&&(S===-1||A[S].
looked);S!==-1&&A.splice(S,1);let _={path:C,version:K.id,kind:nr(C),step:_t(K)[1],at:K.startedAt??null,looked:D};A.push(_),M.set(C,_),!R.length&&!D&&_.kind==="Playtest frame"&&v.push(_)}for(let C of R)
v.push(M.get(C))}let E=y.filter(K=>Mp.has(pt(K.name))),k=E[E.length-1]??null,w=[...y].reverse().find(K=>pt(K.name)==="present_game"&&K.state==="done")??null;return{intro:g.map(K=>K.item),outro:b.map(K=>K.
item),replies:n.filter(K=>K.type==="text").map(K=>K.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:v,built:E.some(K=>K.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:Tp(_p(e)),report:l,reportAt:c,note:w?.info?.note??null,unfinished:op(l?.unfinished,w?.info?.unfinished),running:y.find(K=>K.state==="running")??null}}o(Ii,"turnPart\
s");var cS=new Set(["rom_build","web_build"]);function _p(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)cS.has(pt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(_p,"lastCompile");function Tp(e){return e?e.state==="done"?"built":e.state:null}o(Tp,"compileState");function Yg(e){return pt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Yg,"isGameBuild");function Bl(e){let t=[];return e.forEach((n,r)=>{let s=_p(n),i=Tp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){pt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:pt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])nr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=qg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!op(l?.unfinished,c),buildRef:Yg(s)?s.info?.buildRef??
null:null,resultCall:Yg(s)?s.resultCall??null:null,thumb:p})}),t}o(Bl,"buildHistory");function Qg(e){let t=Tp(_p(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Mp.has(pt(r.name))))}o(Qg,"turnBuilt");var dS=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Rl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of _i(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Rl,"madeAssets");var pS={failed:"error",stopped:"debug-stop",unknown:"question"},uS=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),So=xr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=_t(t),d=t.state==="running",p=Fg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(j,{name:pS[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:pt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(kg,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:cs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),uS);var fS=[];function Vg(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(So,{assets:fS,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Jt,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Pi.has(pt(l.name))));return s(),n}o(Vg,"workBlo\
cks");var mS=o(e=>e.name===Kr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Xg=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(mS):[]),"spawnSteps"),Ml=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Jg=o((e,t)=>!!Ml(e)&&Ml(e).slice(0,400)===Ml(t).slice(0,400),"sameGoal");function Zg(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ml(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Zg,"helperOf");function hS(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(K=>K.index===g)??null,x=i?.results.find(K=>K.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",v=o(K=>y?K.id===y:!r.has(K.id)&&(l.size?l.has(K.delegationId)&&(K.taskIndex==null?Jg(K.goal,A):K.taskIndex===g):(K.taskIndex==null||K.taskIndex===g)&&Jg(K.goal,A)),"matc\
hes"),E=b?null:t.find(K=>!n.has(K.id)&&v(K))??null;E&&n.add(E.id);let k=i?el(s,i,g):null,w={delegationId:p,callId:u,index:g,goal:A};h.push(Zg(`${e.id}:${g}`,g,A,{found:E,task:k,result:x,id:y,origin:w,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(hS,"spawnHelpers");function gS(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(gS,"noticedHelper");function bS(e){let t=e.flatMap(Xg).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(bS,"namedIds");function Pl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:bS(e),notices:Za(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Xg(d).reverse().map(u=>hS(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Zg(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:gS(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
Pl,"helperGroups");var xS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function _l(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&xS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(_l,"findHelper");function eb(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(eb,
"withoutHelperSteps");var yS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function vS(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return yS.find(([l])=>l.test(i))?.[1]??null}o(vS,"helperProvider");var wS=o(()=>null,"NO\
NE"),Di=Gt(wS);function Tl(e){let n=vr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return pe(()=>{let i={model:r,provider:s};return l=>vS(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(Tl,"useHelperProviders");var tb=o(e=>We(Di)(e),"useHelperProvider");function Eo({status:e,model:t=null}){let n=tb(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Vt,{className:"cs-b-hp-logo",slug:n,fallback:a(j,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Eo,"HelperAvatar");var nb="buildHelperWidth",Il=320,ib=420,rb=16,ob=o(e=>Number.isInteger(e)&&e>=Il?e:null,"saved"),sb=o((e,t)=>Math.round(Math.max(Il,Math.min(e,t-ib))),"fitWidth");function ab(e){let[t,n]=N(()=>ob(je(e,
nb))),r=Me((s,i=!0)=>{let l=ob(s);n(l),i&&we(e,nb,l)},[]);return[t,r]}o(ab,"useHelperWidth");var lb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function kS(e){let[t,n]=N({now:null,max:null});return fe(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Il,i.clientWidth-ib);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Kt(l,s,i)},[]),t}o(kS,"useBounds");function cb({width:e,onWidth:t}){let n=F(null),r=F(null),[s,i]=N(!1),l=kS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Il,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?rb:p.key==="ArrowRight"?-rb:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:m}=d(p.currentTarget),g=sb(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=sb(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(cb,"PanelEdge");var Dl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function db({name:e,text:t},n){let r=_t({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(bt(t))?`${r} · ${t}`:r}o(db,"toolLine");function pb(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?db(t,!t.done):t?.text??""}o(pb,"helperLine");function ub(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>db(n,t&&r===e.tail.length-1))}o(ub,"helperTail");function or(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(or,"helperElapsed");function fb(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>or(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&or(l,t)!=null?l.startedAt+or(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(fb,"groupElapsed");var Gr=o(e=>e==null?"":cs(e),"elapsedWords");var AS=2500,SS=10;function ES(e,t,n,r){let[s,i]=N([]);return T(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<SS;m++){let g=await $h(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!ye(m).notLoaded}!l&&r&&h&&(c=setTimeout(u,
AS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(ES,"useHelperTranscript");function mb({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=We(qt),l=e?.items,c=e?.helpers,d=pe(()=>rr(
l??[]),[l]),p=pe(()=>_l(Pl(d,c),n),[d,c,n]),u=p?.status==="working",h=ln(u),m=Tl(e),g=ES(t,e?.runtime??null,p?.id??null,u),b=pe(()=>Xn(g,u).filter(E=>E.kind!=="user"),[g,u]),x=F(null),y=F(!0);if(fe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),T(()=>{p||il()},[p]),!p)return null;let A=Dl[p.status],v=Gr(or(p,h));return a(Di.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(cb,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Eo,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${at(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:il,type:"button",children:a(j,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
E=>{let k=E.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Vg(b,i),!u&&p.summary&&!b.some(E=>E.kind==="assistant")?a(Jt,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Eo,{model:p.model,status:p.status}),a("span",{children:[A,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(z,{onClick:o(()=>{cl(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(z,{onClick:il,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(mb,"HelperPanel");async function Rn(e){let t=await Ge(Xf,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Rn,"buildRpc");var Ip=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],KS=["Right","Left","Up","Down"],CS=/^(.*?)\s*\b(right|left|up|down)$/i,Oi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function hb(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Ip.some(([p])=>p===d.kind)).map(d=>i(Oi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Ip.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(hb,"pieceSections");function Ol(e){let t=[];for(let n of e){let r=n.name.match(CS),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Ol,"spriteStates");var Gl=o(e=>KS.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),As=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function gb(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(gb,"livelyState");var bb=o(e=>Ip.find(([t])=>t===e)?.[1]??null,"sectionName");function Ss({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=F(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return fe(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
let m=d*s,g=p*s;u.width!==m&&(u.width=m),u.height!==g&&(u.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let b=Rr(e,i);l&&(h.globalAlpha=.28,er(h,b,l,{flip:r,height:p,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),er(h,b,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Ss,"SpriteFrameCanvas");function sr(e=t=>t.parentElement){let t=F(null),[n,r]=N(typeof IntersectionObserver!="function");return T(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(sr,"useInList");function NS({piece:e}){let{asset:t}=Mt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??bt(e.path)})}o(NS,"PieceName");function Dp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(ys,{asset:e}):null})}o(Dp,"PieceThumb");function BS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=sr();return T(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(j,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Dp,{near:l||
t,piece:e}),l||t?a(NS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??bt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(BS,"P\
ieceRow");function RS({sprite:e,state:t,position:n}){let r=As(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Ss,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(RS,"StateRow");function xb({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
BS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(RS,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(xb,"PieceList");var MS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function yb({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:MS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(yb,"ArtRail");var Lr=Gt(()=>{});function Op({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Op,"artMarks");function Ll({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=sr(),
l=We(Lr),c=Oi(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[f("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(ys,{asset:c}):null,...Op({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Ll,"ArtTile");function Fl(e,t){let n=We(qt),[r,s]=N(null);return T(()=>{if(!e){s(null);return}let i=!0;return Ge(Pf,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Fl,"useAssetInfo");function vb(e,t){let n=We(qt),r=Jd(),[s,i]=N({}),l=e.join(`
`);return T(()=>{let c=!0;i({});let d=e.map(p=>Vd(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(vb,"useImages");function wb({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=As(e,Gl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return f("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Ss,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(wb,"StateTile");function kb({asset:e,awake:t}){let n=We(Lr),r=Oi(e),[s,i]=N(t);t&&!s&&i(!0);let l=Fl(s?e.path:null,e.modifiedAt),{asset:c}=Mt(t?r.path:null,r.version),d=wo(c?.dataUrl,c),p=l?.sprite??null,u=pe(()=>Ol(
gl(p)),[p]),h=t&&u.some(b=>Object.values(b.byDirection).some(x=>x.frames.length>1)),[m,g]=N(0);return T(()=>{if(!h)return;let b=typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):
null,x=xs(p?.animSpeed),y=null,A=o(()=>{y!==null&&(clearInterval(y),y=null)},"stop"),v=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||b?.matches){A();return}y===null&&(y=setInterval(
()=>g(E=>E+1),x))},"sync");return v(),typeof document<"u"&&document.addEventListener("visibilitychange",v),b?.addEventListener?.("change",v),()=>{A(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",v),b?.removeEventListener?.("change",v)}},[h,p?.animSpeed]),a("div",{className:"cs-b-pm-states",children:u.length?u.map((b,x)=>a(wb,{colors:l?.palette?.colors??null,image:d,onOpen:o(
y=>n({assets:[r],index:0,opener:y,state:b.name}),"onOpen"),sprite:p,state:b,tick:m},x)):a(Ll,{asset:e,awake:t})})}o(kb,"SpriteSet");function Ab({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=sr();return a("div",{className:"cs-b-pm-set",ref:s,children:[f("b",{children:[a("span",{children:e.name},"name"),...Op({fresh:n,noted:r})]},"nam\
e"),i?a(kb,{asset:e,awake:t},"states"):null]})}o(Ab,"SpriteRow");var Gp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],PS=["all","new","noted"],Sb=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Eb=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function _S(e,t,n){let r=(e||[]).filter(s=>Gp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Gp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(_S,"artFilters");function Kb({game:e,notes:t,since:n}){let r=vs(e?.
id,e?.sourceDigest),[s,i]=N("all"),[l,c]=sr(()=>null),d=F(null),p=_S(r,t,n),u=new Set(p.new.map(m=>m.path)),h=o(m=>({asset:m,awake:c,fresh:u.has(m.path),noted:!!t[m.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),T(()=>{d.current&&(d.current.scrollTop=0)},[s]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?f("div",{className:"cs-b-pm-art",children:[a(yb,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Gp.flatMap(([m,g])=>{
let b=p[s].filter(x=>x.kind===m);return b.length?[PS.includes(s)?a("small",{children:g},`h:${m}`):null,...b.map(x=>a(m==="sprite"?Ab:Ll,h(x),x.path))]:[]})})]}):null]})}o(Kb,"ArtCard");var Es={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function dn({ctx:e,href:t,children:n,variant:r="link"}){return f(z,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(j,{name:"link-external",size:12})]})}o(dn,"ExternalLink");function Cb({command:e}){return f("div",{style:{..._d.row,gap:4},children:[a("code",{className:"font-mono",style:_d.code,children:e}),
a(Uo,{appearance:"icon",label:"Copy command",text:e})]})}o(Cb,"CommandLine");async function Mn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
O.notify({kind:"info",message:s?n:t})}}o(Mn,"revealOrCopy");function Nb({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(dn,{ctx:e,href:Es.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Nb,"Footer");function jl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(jl,"PageHead");function Ks({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(St,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(z,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(j,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ks,"AsyncButton");function vt({children:e}){return a("p",{className:"cs-lede",children:e})}o(vt,"Lede");function Bb({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Bb,"Chip");
function Fr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Fr,"Small");function Rb({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Rb,"Facts");function Lp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Lp,"playableSha");function TS(e){return e?.web?.buildId??Lp(e)}o(TS,"playableIdentity");function Cs(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=TS(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Cs,"playableUpdate");function Pb(e,t){return t?.isError?ye(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ve(t.error,"run the player"):e?.
id===yt&&t?.data?.error?String(t.data.error):null}o(Pb,"playerFailure");function Pn({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Pb(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(z,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(j,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Pn,"PlayerNotice");function Mb({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ye,{children:`Starting the player for ${e.title}…`})})}o(Mb,"Starting");
var IS=8e3;function DS(e,t){let[n,r]=N(null);return T(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),IS);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(DS,"useFrameShown");function _n({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=DS(c??null,s),g=null;if(e){let b=n?.data;Pb(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(vt,{children:b.error}),Nt(e)?null:a(Ks,{icon:"comme\
nt-discussion",run:o(()=>Sn(p,e,Ki(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(Mb,{game:e},"starting"),a(Sf,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Mb,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Ye,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(_n,"PlayerStage");function jr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(vt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(z,{onClick:t,size:"sm",variant:"default",children:[a(j,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(jr,"PlayerAway");function _b({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(_b,"Screen");function Tn(e,t=!1){return!!(e?.webExport&&Lp(e)||t&&e?.rom)}o(Tn,"canPlayInBuild");function OS({game:e}){let[t,n]=Br(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(_b,{className:"cs-b-p\
c-img",game:e,image:n})})}o(OS,"PlayScreen");function Ko({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(OS,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(j,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Ko,"PlayCard");var GS={done:"Done",now:"Building",next:"Next"};function LS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?_t(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(LS,"doing");function FS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ms,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Tn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(kr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(FS,"Ready");function Tb({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(FS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:LS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(j,{name:"check",
size:12}):null,a("em",{children:GS[p.state]})]},u))})]})}o(Tb,"BuildProgress");function jS(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(jS,"sections");function Ib({plan:e}){let t=Ao.map(n=>[n,e.approved.includes(n)?Hg(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...jS(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Bn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Ae}`})]})]})}o(Ib,"PlanSheet");function Db({plan:e,work:t,onWork:n}){let r=Ti.findIndex(([s])=>s===$g(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Ti.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(j,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Db,"PlanTrack");var zS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Ob({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=F(null),c=n===e.length-1;T(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(zS(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Ob,"QuestionForm");function US({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Bn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Bn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(US,"SkipDialog");function Gb({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Bn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(US,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Gb,"Revie\
wBar");var WS={...mi,"D-pad":["←","↑","↓","→"]},Lb=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function qS({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Lb(WS[t.
button]??[])}),a("td",{children:Lb([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(qS,"Controls");var Fb=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function jb({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Fb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Fb("Controls",a(qS,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(jb,"BriefCard");var $S="ABCDEFGHIJKL";function HS({stage:e,option:t}){return e==="cover"?a(cn,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(HS,"Pictu\
re");function zb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Bn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(HS,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:$S[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(zb,"OptionsCard");function Fp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Fp,"LevelCard");function Ub({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(jb,{brief:c}):null:l==="art"?a(Kb,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Fp,{tuning:c.tuning}):null:c.options?.length?a(zb,{onPick:Ao.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Ub,"StageCard");function Wb({children:e}){let t=F(null);return T(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Wb,"PlanTa\
il");function YS(e,t,n){let r=Ao.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Bn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Nl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Nl}${s}.`}o(YS,"approvalMessage");var QS=150;function VS(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=F(0),c=F(""),d=F({key:null,busy:!1}),p=o(()=>{let u=++l.current;return i?Rn({action:"\
plan",...JSON.parse(i)}).then(h=>{if(u!==l.current)return;let m=h?.ok?{key:i,...h.plan}:null,g=m?JSON.stringify(m):"";g!==c.current&&(c.current=g,s(m))}).catch(()=>{}):(c.current="",s(null),Promise.resolve())},
"load");return T(()=>{let u=d.current.key===i&&d.current.busy&&t;if(d.current={key:i,busy:t},!u){p();return}let h=setTimeout(()=>{p()},QS);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,
p]}o(VS,"usePlan");function qb({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,
[h,m]=VS(p,u,p&&u?r?.items?.length??0:0),[g,b]=N(!1),[x,y]=N(null),[A,v]=N({}),E=h?.shown??null;T(()=>{y(null),v({})},[E]),T(()=>{p&&!u&&c()},[u]);let k=h,w=k&&Ao.includes(E)?k.cards[E]?.options??[]:[],
K=!!(k&&E)&&!u,R=Object.keys(A).length,M=K&&E==="art",C=K&&E==="level"?k.cards.level?.tuning??[]:null,S=pe(()=>C?.length?a(Fp,{tuning:C}):null,[C]),D=k&&K&&!k.building?Eb(r?.items):null,_=pe(()=>{if(!k)
return null;let L=null;return k.building?L=a(Tb,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):K&&!(l&&C?.length)&&(L=a(Ub,{game:t,notes:A,onPick:y,pick:x,plan:k,since:D})),L?a(Wb,{children:L},
k.building?"build":E):null},[k,u,k?.building?r:null,e,t,d,i,K,l,C,A,x,D,E]),P=pe(()=>({aside:S,quiet:!g,tail:_}),[S,g,_]);if(!k)return null;let B=o(async L=>{let G=await Rn({action:"approve",...p,pick:x,
rest:L,review:k.review,stage:E}).catch(()=>null);G?.ok?s(YS(k,x,L)):O.notify({kind:"error",message:G?.error??"Could not approve it."}),m()},"approve");return{ask:k.questions.length&&!u?a(Ob,{onSend:o(
L=>{s(L)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:M?A:null,onNotes:M?v:null,placeholder:K?"Or say what to change…":null,review:K?a(Gb,{notes:R,onApprove:o(L=>{B(L)},"onApprove"),onNotes:o(()=>{s(Sb(A)),v({})},"onNotes"),plan:k,ready:!w.
length||x!=null}):null,sheet:a(Ib,{plan:k}),track:a(Db,{onWork:o(()=>b(!g),"onWork"),plan:k,work:g}),view:P}}o(qb,"usePlanSession");var $b=0,Gi=Gt(!0),zr=Gt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Hb=he(null),Qb=he(null),Vb=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function JS(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||O.state.gateway.get()!=="open"||!t.isActive()||Vb(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?O.requestProfile(i.route,tn,c,d):O.request(tn,c,d),"queryFn")}).catch(
()=>{})}o(JS,"recoverOpen");function Jb(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[W,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Vb(l)+ +(l.state.fetchStatus!=="idle")}]));Qb.set({target:t,isCurrent:n,attempts:i})}
o(Jb,"recoverPlayerOpens");function Yb(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Yb,"unavailable");function Ns({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=We(Gi)&&d,h=Fe(),m=le(Qb);le(O.state.connectionId??Hb),le(O.state.profile??Hb);let g=Be(),[b,x]=N(null),[y,A]=N(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Yb(s,null),
key:++$b})),[v,E]=N(null),k=b?.key===y.key?b:null,w=Yb(s,k),K=l&&u?Cs(s,k):null,M=y.visit!==g&&(!k||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==w||K&&K!==y.build,C=M&&r&&!!k&&v!==y.key,S=M&&!C?{target:c,visit:g,id:t,reload:n,enabled:r,empty:w,build:K,key:++$b}:y;S!==y&&A(S),T(()=>{C&&za(()=>E(y.key))},[C,y.key,c,t,n,K]);let D=pe(
()=>[W,"player",...e?[e]:[],S.id,S.reload,S.key],[e,S]),_=Ee({queryKey:D,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:B,romSha256:L,builtAt:G}=_.
data??{};return T(()=>{if(!r||!u||!m)return;let I=h.getQueryCache().find({queryKey:D,exact:!0}),U=m.attempts.get(I);U&&(m.attempts.delete(I),JS(h,I,S.id,U,m))},[r,u,m,h,D,S.id]),T(()=>{r&&P&&x({key:S.
key,url:P,buildId:B,romSha256:L,builtAt:G})},[S.key,r,P,B,L,G]),{player:_,opened:`${S.target}:${S.id}:${S.reload}`}}o(Ns,"usePlayerQuery");var XS={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function jp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(jp,"targetKind");function zl(e,t){let n=jp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":XS[n]??"Part of the screen"}o(zl,"targetLabel");function Xb(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Xb,"targetRect");async function Ur(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await gt(tm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ve(n,"save screenshots")}}}o(Ur,"saveCapture");function ZS(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(ZS,"annotationText");async function Ul(e,t,n,r=()=>!0){if(!t||Nt(t)||!r())return;let{path:s,failure:i}=await Ur(t,typeof n.image=="string"?n.image:"");r()&&(await Sn(e,t,ZS(t,n,s),r),i&&O.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Ul,"annotateGame");async function Wl(e,t,n,r=()=>!0){if(!t||Nt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Ur(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Sn(e,t,c,r),l&&O.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Wl,"askAboutGame");function Zb(e){let[t,n]=N({}),r=e.frame.annotating;return T(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(it.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(it.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(it.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(it.MARK_REMOVE,{id:s}),"remove")}}o(Zb,"useA\
nnotate");function ex(e){let t=Xb(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(ex,"markPosition");function eE(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${jp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(eE,"markDetail");async function tx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){O.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Ur(t,d.image)),!!l())){if(!i()){c(u);return}tE({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(tx,"sendMarks");function tE({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${zl(u.
name,u.role)}`,image:u.image,detail:eE(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);xl(e,d,p),l&&O.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(tE,"attachMarks");var nx="[role^=menuitem]";function zp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=F(null),p=F(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return T(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(nx)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(j,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Cl(h,h.currentTarget,nx),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(j,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(j,{name:"check",size:12}):null]},h.id))}):null]})}o(zp,"BarMe\
nu");var Wr=Object.freeze(["fit",2,3,4]),ql=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),nE=o(e=>({width:mo*e,height:nn*e}),"screenAt"),rE=o(e=>{let t=mo*e/xh;return{width:t,height:t/bh}},"deviceAt");function oE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(oE,"largestStep");function rx(e,t,n){let r=e==="device"?rE:nE,s=oE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Wr.filter(l=>l==="fit"||l<=s)}}o(rx,"playerSize");function In({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(j,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(In,"BarButton");function ox({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:m,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
zp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(In,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(In,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ae}`,onClick:u}),a(In,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(In,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(In,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(zp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Wr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:ql(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ae}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{Wr.includes(y)?r({scale:y}):y==="ask"?p():m(y)},"onPick")}),a(In,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(In,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(ox,"ControlBar");function sx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(j,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(In,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(In,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(sx,"AnnotateBar");function sE({mark:e,onColor:t}){let n=F(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(sE,"Colors");function iE({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:zl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:ex(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(j,{name:"close",size:12})})]}),e.colors?.length?
a(sE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(iE,"MarkCard");function ix({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(iE,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ae}. Change its colours here to try them on the frozen frame.`})]})}o(
ix,"AnnotatePanel");var aE=12,ax=o(e=>String(e).trim().toLowerCase(),"keyOf"),lE={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},lx={failed:0,untested:1,review:1,todo:2};function cE(e){
let t=o((s,i)=>(s??[]).map(l=>({key:ax(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${ax(s.id)}`,text:yi(s),state:lE[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>lx[s.state]-lx[i.state])}o(cE,"reportChecks");var Up=o(()=>({ticks:{},reported:{}}),"emptyBuild");function cx(e,t,n={}){
let r=n[t]??Up(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of cE(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(cx,"checklist");function dx(e,t,n,r){let s=e[t]??Up(),i={...s.ticks};return r?i[n]=!0:delete i[n],ux(
{...e,[t]:{...s,ticks:i}})}o(dx,"withTick");function px(e,t,n,r){let s=e[t]??Up(),i={...s.ticks};return delete i[n],ux({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(px,"withReport");function ux(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,aE).map(n=>[n,e[n]]))}o(ux,"trim");function fx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(fx,"promptFor");function mx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(mx,"messageFor");var hx="playtest",dE=40,gx=o(e=>{let t=e.storage.get(hx,null);return t&&typeof t=="object"?t:{}},"readAll"),ir=new Map,Wp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function bx(e,t,n){for(let[
r,s]of[...ir]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(ir.delete(r),ir.set(Wp(e,t,n,d,p),s))}}o(bx,"bindPlaytest");function pE(e){let t=ir.get(e)??he({entries:[],sending:!1});return ir.delete(
e),ir.set(e,t),ir.size>6&&ir.delete(ir.keys().next().value),t}o(pE,"sessionFor");function uE(e,t,n,r){let s=gx(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?dx(i,n,c.key,!0):px(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(hx,Object.fromEntries([...l.slice(-(dE-1)),[t,i]]))}o(uE,"remember");function xx({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>pE(s)),{entries:p,sending:u}=le(d),h=F(!1);T(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=p.map(([,v])=>v).filter(v=>v.text.trim()),g=gx(e)[t.id],
b=pe(()=>cx(r,n,n?g:{}),[r,n,g]),x=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),y=o((v,E)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);E?w.set(v,E):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!m.length)return!1;let v=c.current,E=o(()=>h.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:p,sending:!0});
try{for(let[R,M]of m.entries()){if(!M.image)continue;if(!E())return!1;let{path:C,failure:S}=await Ur(t,M.image);if(!C)return O.notify({kind:"warning",message:"Could not attach frame: "+S}),!1;let D="F\
rame "+(R+1);k.push({path:C,name:D,image:M.image,detail:D+" for item "+(R+1)+": "+C})}if(!E())return!1;let w=mx(t,n,m);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0,onBound:Kg})?(d.set({entries:[],
sending:!1}),n&&uE(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:m,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(xx,"usePlaytest");var Li=o((e,t)=>({x:Math.max(0,Math.min(mo-1,Math.floor(e))),y:Math.max(0,Math.min(nn-1,Math.floor(t)))}),"position");function qp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
mo*100+"%",top:(e.y+.5)/nn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(qp,"Pin");function yx({capture:e,cancel:t}){let[n,r]=N(e.pin),s=F(null);return T(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Li(80,72);r(Li(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Li(80,72):Li(mo*(c.clientX-d.left)/d.width,nn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(qp,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Li(80,72)),children:[a(j,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(yx,"PinEditor");var Dn={key:null,text:"Report issue"},vx={text:"",image:"",pin:null},fE=o(e=>e.state!=="done"&&e.state!=="reported","available");function wx({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(qp,{point:e.pin})]}):null}o(wx,"Thumbnail");function mE({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(et,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(wx,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Dn),children:a(j,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(j,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(j,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(j,{name:"send",size:14}),
"Send feedback"]})]})]})}o(mE,"Review");function hE({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(fE(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(j,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(hE,"CheckList");function kx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:m,items:g,pending:b,update:x,send:y,sending:A}=xx(e),[v,E]=N("question"),[k,w]=N(null),[K,R]=N(!1),M=F(null),[C,S]=N(!1),D=F(null),_=F(null),P=b.filter(ne=>!m.get(ne.key)?.text.trim()),B=k??P[0]??
b[0]??Dn,L=B===Dn,G=m.get(B.key)??vx,I=L?{text:Dn.text,replies:[]}:fx(B,s),U=v==="review"&&h.length>0,q=v==="list"||!U&&!k&&!b.length&&g.length>0,H=b.findIndex(ne=>ne.key===B.key),X=!K&&!L&&b.slice(H+
1).find(ne=>!m.get(ne.key)?.text.trim()),Q=h.length,Y=A||C,ae=c&&L&&!q&&!U;fe(()=>{ae&&(M.current=m.get(null))},[ae]);let ce=o((ne,de=!1)=>{w(ne),R(de),E("question"),d(!0)},"select"),re=o(()=>{E("revi\
ew"),d(!0)},"showReview"),ke=o(ne=>{w(B);let de={item:L?null:B,question:I.text,...G,...ne},me=de.choice==="Other"?"":de.choice;de.text=[me,de.note?.trim()].filter(Boolean).join(" · "),x(B.key,de)},"c\
hange"),Z=o(()=>{X?ce(X):Q?re():(w(null),d(!1))},"next"),$=o(async(ne,de=B)=>{let me=p.current,qe=m.get(de.key);S(!0);try{let Pe=ne&&qe?.image||await t.snap();if(!me||p.current!==me)return;if(!Pe){O.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let ze=o(se=>x(de.key,{...vx,item:de===Dn?null:de,question:de===Dn?Dn.text:I.text,...qe,image:Pe,pin:se}),"apply");w(de),ne?l({
image:Pe,pin:qe?.pin,apply:ze}):ze(null)}finally{S(!1)}},"capture"),ie=o(()=>{ce(Dn),n&&!m.get(null)?.image&&$(!1,Dn)},"reportIssue"),ue=o(()=>{x(null,M.current),w(null),K?re():d(!1)},"cancelIssue"),ve=o(
async()=>{await y()&&(w(null),E("question"),d(!1))},"submit");T(()=>{if(!c||!_.current)return;let ne=_.current,de=ne.closest(".cs-ip"),me=ne.closest(".cs-b-tx"),qe=de.offsetHeight;return Kt(Pe=>{let ze=de.
offsetHeight-qe;if(qe=de.offsetHeight,!Pe.some(se=>se.target===ne)){if(ze<=0)return;let se=ne.getBoundingClientRect(),ge=me.getBoundingClientRect();if(se.top-ze>=ge.bottom||se.bottom-ze<=ge.top)return}
ne.scrollIntoView?.({block:"nearest"})},ne,de)},[c]);let De=L||G.choice==="Other"||G.addNote||G.image||K;T(()=>{c&&De&&!Y&&!U&&!q&&D.current?.focus()},[c,De,Y,U,q,B.key]);let J=Q?f("button",{type:"but\
ton",className:"cs-b-link",onClick:re,children:[a(j,{name:"note",size:14})," Review (",Q,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-\
pm-btn","aria-label":"Playtest",onClick:()=>ce(null),children:[a(j,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),J,f("button",{type:"button",className:"cs-ip-btn",disabled:Y,onClick:ie,children:[a(j,{name:"flag",size:14}),"Report issue"]})]});
let oe=o(()=>{P.length?ce(P[0]):g.length?E("list"):d(!1)},"back"),V=o(ne=>{x(ne.item?.key??null,null),Q===1&&ce(ne.item??Dn)},"remove");return f("fieldset",{ref:_,className:"cs-pt-panel",disabled:Y,"a\
ria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:U?"Review feedback":q?"All checks":L?"Report issue":"Playtest"}),U&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!q&&!U&&H>=0?f("span",{className:"cs-pt-progress",children:[H+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!U&&!q&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>E("list"),children:["All checks (",g.length,")"]}):null,U?null:J,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(j,{name:"\
chevron-down",size:14})})]}),U?a(mE,{answers:h,edit:ne=>ce(ne,!0),remove:V,send:ve,enabled:u,back:oe}):q?a(hE,{items:g,choose:ne=>ce(ne)}):f(et,{children:[L?null:f(et,{children:[a("div",{className:"cs\
-pt-question",children:I.text}),a("div",{className:"cs-pt-row",children:[...I.replies,"Other"].map((ne,de)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===ne,onClick:()=>ke(
{choice:ne,outcome:ne==="Other"?null:de===0?"works":"issue"}),children:ne},ne))})]}),De?f("div",{className:"cs-pt-entry",children:[a(wx,{answer:G}),a("textarea",{ref:D,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:ne=>ke({note:ne.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>ke({image:"",pin:null}),children:a(j,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
$(!0)},children:[a(j,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{$(!1)},
children:a(j,{name:"device-camera",size:14})}),!De&&G.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>ke({addNote:!0}),children:[a(j,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),L?a("button",{type:"button",className:"cs-ip-btn",onClick:ue,children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(B.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:Z,children:"Skip"}),G.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:Z,children:[X?"Save & next":"Review",a(j,{
name:"arrow-right",size:14})]}):null]})]})]})}o(kx,"PlaytestPanel");var gE=["Left","Up","Down","Right"],bE=["A","B","Start","Select"];function xE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of gE){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===mi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...bE.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(xE,"rows");function Ax({controls:e,bindings:t=mi,frameRef:n,active:r,stacked:s}){
let[i,l]=N([]);return T(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Rt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Rt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(j,{name:"record-keys",size:16}),"PC controls"]}),xE(e,t).map(({label:c,button:d,keys:p,pad:u})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(m=>a("kbd",{className:r&&i.includes(m)?"held":"",children:m},m))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Ax,"PcControls");var Kx="inlinePlayer",Sx={view:"screen",scale:"fit",finish:"",panel:!1},$p=he(null);function Cx(e){let t={...Sx,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Wr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Sx.finish,panel:t.panel===!0}}o(Cx,"clean");var Ex=o(e=>$p.get()??Cx(e.storage.get(Kx,null)),"current");function $l(e){
let t=le($p)??Ex(e),n=Me(r=>{let s=Cx({...Ex(e),...r});e.storage.set(Kx,s),$p.set(s)},[]);return[t,n]}o($l,"usePlayerPrefs");async function yE({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Ur(e,n);s()&&(i?xl(t,[{key:i,path:i,name:"this frame"}],r):(os(t,r),O.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(yE,"attachFrame");async function Nx({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await yE({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Nx,"askAboutMoment");var vE=300,wE=220,Bx=176,Hp=16,kE=40,AE=760,SE=.74;function EE(e,t,n){let[r,s]=N({width:0,height:nn});return fe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:SE));if(t&&n==="screen"){let m=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-m-2*Hp-kE,x=Math.min(h,3*nn);h=Math.max(x,Math.min(b,4*nn))}s({width:i.clientWidth,height:h})},"measure"),u=Kt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(EE,"useRoom");function KE(e){let[t,n]=N(!1);return T(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(KE,"useFullScreen");function Bs({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=le(Bt),h=u===p,m=We(Da);T(()=>{(u===null||u==="page")&&Et(p)},[u,p]),T(()=>()=>Qt(p),[p]);let[g,b]=N(0),[x,y]=$l(e),A=m(),v=We(Gi)&&A,{key:E,canUseBackend:k}=We(zr),
{player:w,opened:K}=Ns({scope:"build",id:t.id,reload:g,game:t,queryFn:Oa(t.id,m),enabled:h,canRequest:A,followBuild:!0,target:E}),R=F(null),M=F(null),C=Me(Oe=>{M.current=Oe,d(Oe)},[d]),S=F(null),D=`${K}\
:${w.data?.buildId??w.data?.romSha256}`,_=h&&w.data?.url?`${D}:${w.data.url}`:null,P=F([]);T(()=>{let Oe=P.current.filter(He=>He.frame===M.current);if(P.current=v?[]:Oe,v)for(let He of Oe)He.submit()},
[_,v]);let[B,L]=N(null),G=B&&B.frame===_&&h?B:null,I=En({ctx:e,frameKey:_,frameRef:M,scopeRef:R,visible:h&&!G}),U=Zb(I),{aside:q}=We(Or),[H,X]=N(()=>!q&&x.panel),[Q,Y]=N(!1),ae=H&&!G&&!U.active,ce=EE(
R,ae,x.view),re=KE(S),ke=!!q&&!U.active&&!H,Z=ce.width<(U.active?AE:Bx+320+2*Hp),$=Wp(E,t.id,n,i?.n,w.data?.buildId??w.data?.romSha256),ie=F(x.panel);T(()=>{ie.current!==x.panel&&(ie.current=x.panel,X(
x.panel))},[x.panel]),T(()=>L(null),[_,$]),T(()=>{if(!U.active)return;let Oe=o(He=>{He.key==="Escape"&&!He.target?.closest?.("textarea, input")&&U.cancel()},"escape");return window.addEventListener("k\
eydown",Oe),()=>window.removeEventListener("keydown",Oe)},[U.active]);let ue=w.data?.skins??[],ve=F(null),De=o(Oe=>ue.some(He=>He.id===Oe),"has"),J=ve.current?.frame===_?ve.current.id:null,oe=De(x.finish)?
x.finish:J??w.data?.skin??"";De(oe)&&(ve.current={frame:_,id:oe});let V=pe(()=>`view=${x.view}&color=${oe}`,[_]),ne=!!w.data?.url&&I.frame.ready,de=o(()=>{I.send(it.VIEW,{view:x.view}),I.send(it.FINISH,
{id:oe})},"sync");T(()=>{ne&&de()},[ne,x.view,oe]);let me=Z?0:ke?wE:U.active?vE:Bx,qe=re?{width:screen.width,height:screen.height}:{width:Math.max(160,ce.width-me-2*Hp),height:Math.max(nn,ce.height)},
Pe=rx(x.view,x.scale,qe);T(()=>{ke&&R.current?.scrollIntoView?.({block:"end"})},[ke,Pe.height]);let ze={onAsk:o(()=>{Nx({bridge:I,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:U.start,onShot:o(
()=>I.press("screenshot"),"onShot")},se=o(async()=>{let Oe=M.current;if(Oe){Y(!0);try{await tx({bridge:I,build:i?.n??null,game:t,notes:U.notes,stored:n,canUseBackend:k,sameFrame:o(()=>M.current===Oe,"\
sameFrame"),defer:o(He=>P.current.push({frame:Oe,submit:He}),"defer")})}finally{Y(!1)}}},"done"),ge=a(Ax,{controls:t.card?.controls,bindings:I.frame.buttons,frameRef:M,active:ne&&!G&&!I.frame.paused,stacked:ae&&
!Z},D),_e=U.active?a(ix,{annotate:U,layout:Z?"tabs":"side"}):ke?f("div",{className:"cs-ip-aside",children:[ge,q]}):ge,Ke=w.data?.url&&a(kx,{bridge:I,build:i?.n,canUseBackend:k,ctx:e,enabled:v&&ne,frameRef:M,
game:t,note:r,onSend:l,open:H,ready:ne,report:s,sessionKey:$,setOpen:X,onPin:o(Oe=>L({...Oe,frame:_}),"onPin")},$),$e=U.active?a(sx,{busy:Q,count:U.marks.length,onCancel:U.cancel,onDone:o(()=>{se()},"\
onDone"),title:t.title}):a(ox,{...ze,fits:Pe.fits,finish:oe,frame:I.frame,build:i?.n,onClose:c,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Oe=>Oe==="restart"?I.
press("restart"):I.press("record-video"),"onMore"),prefs:x,ready:ne,setPrefs:y,skins:ue,title:t.title}),Xe=h?f("div",{className:G?"cs-ip-stage marking":"cs-ip-stage",children:[a(Pn,{game:t,onRefresh:o(
()=>b(Oe=>Oe+1),"onRefresh"),player:w,refreshing:w.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:G?!0:void 0,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${Pe.
width}px`,height:`${Pe.height}px`},children:a(_n,{ctx:e,frameKey:D,frameRef:C,game:t,player:w,query:V,ready:ne,visible:!0})})}),G?a(yx,{capture:G,cancel:o(()=>L(null),"cancel")}):null]}):a(jr,{onBring:o(
()=>Et(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Z?" narrow":""}${ae?" testing":""}`,ref:R,children:[G?null:$e,f("div",{className:"\
cs-ip-body",children:[Xe,Z?null:_e]}),Z?_e:null,a("div",{hidden:!!(G||U.active||!h),children:Ke})]})}o(Bs,"InlinePlayer");var CE=new Set(["project_create","project_create_blank","project_select"]);function Rx(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(CE.has(pt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Rx,"rootOf");var Hl=/\s*\((recommended|suggested)\)\s*$/i;function NE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(b=>s[b.qid]),h=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),m=F(null);T(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),v=r.find(k=>!s[k.qid])??r[r.length-1],E=Array.isArray(v?.choices)?v.choices:[];A>=1&&A<=E.length&&(x.preventDefault(),h(v.qid,E[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await mp(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,x)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let v=Hl.test(y),E=y.replace(Hl,"");return f("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:E}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(v=>({...v,[b.qid]:A})),h(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(z,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ae} is waiting for you`}),a(z,{onClick:o(()=>Nn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(NE,"BuildQuestions");function Mx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ki[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(j,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ae} needs your OK`:`${Ae} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(z,
{onClick:o(()=>{mp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ki[i]},i)),a("span",{className:"cs-grow"}),a(z,{onClick:o(()=>Nn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(NE,{item:t,stored:e})]})}o(Mx,"BuildPromptCard");function Px({chat:e,onStop:t}){let n=ln(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Ae} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Ae} is ${_t(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Ae} is writing`:e.activity==="compacting"?`${Ae} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ae} is getting the next step ready`:`${Ae} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Ae} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Si(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(z,{onClick:o(()=>Nn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(z,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Px,"BuildStatus");var BE=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function _x(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(_x,"firstVisibleTurn");function Tx(e,t,n,r){if(!t)return null;
let s=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let p of e[d].querySelectorAll(BE)){let u=p.getBoundingClientRect();!s&&u.top>=n&&u.top<r&&(s=p,i=u.top),u.top<n&&u.
bottom>n&&(l=p,c=u.top)}return s?{node:s,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(Tx,"placeFromTurns");function Ix(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Tx(r,_x(r,t),t,n)}o(Ix,"readingPlace");var Fi=new Map;function Dx(e,t,n){if(n)return Fi.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-turn]"),l=_x(i,r);return e&&l?Fi.set(e,{turn:l.node.dataset.turn,into:r-l.box.
top}):Fi.delete(e),Tx(i,l,r,s)}o(Dx,"trackScrollPlace");function Yp(e,t,n){let r=t.findIndex(s=>s.key===Fi.get(e)?.turn);return r===-1?null:Math.max(n,t.length-r)}o(Yp,"placeLimit");function Ox(e,t){let n=Fi.
get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.
bottom-s.top-64))}}o(Ox,"returnToPlace");function Gx(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Gx,"firstSend");function Lx(e){for(let t of e?.getAnimations?.({subtree:!0})??
[])t.animationName==="cs-b-in"&&t.finish()}o(Lx,"settleEntries");var RE={added:"+",changed:"~",removed:"−"};function Fx(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(hs(r)?r:gs(t,r));return s?{path:s,version:n,kind:nr(s),step:e.text}:null}o(Fx,"changeImage");
function jx(e,t){let n=Rl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Fx(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Pp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:bt(u),unlisted:!0,image:Fx({asset:u,text:bt(u)},t,c)}))],edited:l,primary:i}}o(jx,"buildCardArt");function ME({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Sr(t?e:null,c),u=Sr(e,d),h=We(qt),[m,g]=N(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let E=await Ge(_f,{path:e,root:h,version:p.asset.versionId},2e4);if(!E?.ok)throw new Error(E?.error??"It could not be put back.");Ha(e,E.path),g("undone")}catch(E){g(null),
O.notify({kind:"error",message:`Could not undo ${x}: ${ye(E).message}`})}},"undo"),A=o((E,k,w)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(K=>i?.({path:e,version:w?d:c,kind:nr(e),step:k},K.currentTarget),"onClick"),type:"button",children:a(Mr,{loaded:E})}),"side"),v=b&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),v&&m!=="undone"?a(z,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&m!==
"undone"?a(z,{disabled:m==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),v&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(z,{onClick:o(()=>l?.(`I put back the earlier version of ${bt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(ME,"BeforeAfter");function zx({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:RE[e.kind]??"~"}),e.image?a(Bi,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(zx,"ChangeRow");function PE({change:e,onOpen:t}){let{state:n}=Sr(e.image.path,
e.image.version);return n==="none"?null:a(zx,{change:e,onOpen:t})}o(PE,"UnlistedRow");function _E({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?PE:
zx,{change:n,onOpen:t},r))})}o(_E,"ChangeList");function Ux({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(j,{name:e,size:13})})}o(Ux,"Mark");function Qp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(Ux,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(Qp,"Lines");function Rs({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Rs,"Section");function Wx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,x]=N(!1),y=s?.state==="failed",{changes:A,edited:v}=e,{tested:E,failed:k,untested:w}=_h(l),K=l?.notes??
[],R=l?.difficulty,M=i.unfinished,C=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?bt(t):"Done"),S=l?.summary,D=[...new Set([t,...v])].filter(Boolean),_=[[E.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[K.length,"warning","warn",K.length===1?"note":"notes"]].filter(([G])=>G),P=S||A.length||_.length||R||M||n,B=D.map(G=>a(ME,
{actions:d&&!u,alone:!s&&G===t,from:i.startedAt,onOpen:h,onSend:m,path:G,to:i.endedAt},G)),L=p&&!y;return f("div",{className:y?"cs-b-bc bad":L?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...L?B:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:L?C:void 0,children:C}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?ds(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,M?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...L?[]:B,_.length?a("ul",{className:"cs-b-bc-counts",
children:_.map(([G,I,U,q])=>f("li",{children:[a(Ux,{icon:I,tone:U}),a("b",{children:G}),a("span",{children:q})]},q))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ae} to fix it`})}):null,P?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(j,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,M?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[M.reason,M.notCurrent,...M.notVerified].
filter(Boolean).map((G,I)=>a("p",{children:G},I))]}):null,A.length?a(Rs,{heading:A.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(_E,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,E.length?a(Rs,{heading:"Play-tested",wide:!0,children:a(Qp,{icon:"check",lines:E,tone:"ok"})}):null,k.length?a(Rs,{heading:"Failed",wide:!0,children:a(Qp,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(Rs,{heading:"Not tested",children:a(Qp,{icon:"circle-large",lines:w,one:!0})}):null,K.length?a(Rs,{heading:"You might notice",children:K.map((G,I)=>a("p",{children:G},
I))}):null,R?a(Rs,{heading:"Difficulty",children:a("p",{children:R})}):null]}):null]})}o(Wx,"BuildCard");function qx({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>os(e,n),"onClick"),type:"button",children:n},n))})}o(qx,"NextSteps");function $x({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Mt(c.path,c.version),p=l===e.length-1;return T(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Bi,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(j,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o($x,"FrameReplay");function Hx({helper:e,now:t}){let n=or(e,t),r=ub(e),s=[e.model?["Model",at(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Gr(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Hx,"HelperCard");function Yl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=pb(e),time:c=null}){let[d,p]=N(!1),u=Dl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Eo,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Gr(or(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
j,{name:"chevron-right",size:12})})]}),d&&s?a(Hx,{helper:e,now:t}):null]})}o(Yl,"HelperRow");function TE({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(TE,"Summary");function Yx({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=ln(i),c=e.map(d=>a(Yl,{helper:d,now:l,onOpen:o(()=>sl(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Eo,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(TE,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Gr(fb(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(j,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Yx,"HelperGroup");function Qx({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Yl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>sl(n,e.helper):null,time:ds(t),title:s})})}o(Qx,"HelperNotice");function Vx({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await cl(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(z,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Vx,"HelperWaiting");var IE="800px 0px",Jx=new WeakMap;function DE(e,t){let n=e.closest(".cs-b-tx"),r=Jx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:IE})},Jx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(DE,"whenNear");function Xx(){let e=F(null),[t,n]=N(
typeof IntersectionObserver!="function");return T(()=>t||!e.current?void 0:DE(e.current,()=>n(!0)),[t]),[e,t]}o(Xx,"useNearView");var OE=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Zx(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
OE()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Zx,"useFoldBody");var Ql="cs-b-fold";function GE({text:e}){let t=F(null),[n,r]=N(!1),[s,i]=N(!1),l=F(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");fe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),fe(()=>Kt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(Ql,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(GE,"Thought");function Vl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(j,{name:t?"thinking":"comment",size:12})}),t?a(GE,{text:e.text.trim()}):
a(Jt,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(Vl,"Said");function LE({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(j,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Hl,"")},r))}):null]})}o(LE,"Answered");function Co({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Si(e-t):""}),n]})}o(Co,
"TraceRow");function FE({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ys,{asset:n})},`${n.path}\
#${n.version}`))})}o(FE,"AssetStack");function ji({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Aa(),[u,h]=Ni(c&&`fold:${c}`,null),m=u?.live===
t?u.shown:t&&!d,g=Zx(m&&e.entries.length>0),b=F(null),x=F(!1);fe(()=>{let C=b.current?.parentElement.nextElementSibling;!m&&x.current&&(x.current=!1,b.current.focus()),C&&(C.inert=!m)},[m]);let y=e.steps.
length,A=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(j,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),E=n&&r?cs(r-n):null,k=t?e.running?_t(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,w=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(C=>C.type==="thought")?"Thought":"Activity",K=new Map;for(let C of e.assets){let S=K.get(C.version)??
[];S.push(C),K.set(C.version,S)}let R=Rl(e,i),M=g.drawn?e.entries.map((C,S)=>C.type==="step"?a(Co,{at:C.tool.startedAt,since:n,children:a(So,{assets:K.get(C.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:C.tool})},C.tool.id??`step${S}`):a(Co,{at:C.item.at,since:n,children:C.type==="asked"?a(LE,{item:C.item}):a(Vl,{item:C.item,onOpenAsset:l,root:i,thought:C.type==="thought"})},`${C.type}${S}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:v}),k?a("b",{children:k}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(ps,{since:n})}):E?a("span",{className:"cs-b-dur",children:E}):null,a(j,{name:m?"chevron-down":"chevron-right",size:12})]}),R.length&&!m?f("button",{"aria-la\
bel":`See the ${R.length===1?"picture":`${R.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(C=>l?.(R[0],C.currentTarget),"onClick"),type:"button",children:[a(FE,{assets:R}),a("\
span",{children:`${R.length} ${R.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:M})})}):null]})}o(ji,"Worked");function ey({user:e,notice:t=null,stored:n}){return e.notice?a(Qx,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(hl,{item:r},Er(r)))}):null,a("span",{children:e.text})]})}o(ey,"UserMessage");function jE({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:v=null,pickedHelper:E=null}){let k=v?.helpers??[],w=eb(Ii(e,d),v?.stepIds??
[]),K=k.filter(oe=>oe.status==="working"&&(oe.waited||!t)),R=e.user,M=w.end,C=M?.at??null,S=t||e.items.length>0,D=R?.at??M?.startedAt??null,_=We(Or).quiet,P=t||!_&&w.entries.length>0,B=M?.status==="co\
mplete"&&l?.state==="failed"?"error":M?.status??null,L=w.report,G=!t&&(l||L),I=t?null:jx(w,d),U=l?.state==="failed"?null:I?.primary,q=w.frames,H=q.at(-1)??null,X=[...w.assets];for(let oe of[...q,..._i(
w.replies,d),...I?.changes.map(V=>V.image)??[]])oe&&!X.some(V=>V.path===oe.path&&V.version===oe.version)&&X.push(oe);let Q=F(null);Q.current=X;let Y=Me((oe,V)=>{let ne=Q.current,de=ne.findIndex(me=>me.
path===oe.path&&me.version===oe.version);de===-1?x([...ne,oe],ne.length,V):x(ne,de,V)},[x]),ae=h&&!s,[ce,re]=Xx(),ke=!t&&l?.state!=="failed"&&!U&&H?a($x,{frames:q,onOpen:Y}):null,Z=U?l?[]:[U]:ke?q.map(
oe=>oe.path):[],$=null,ie=null;i&&c&&(s?ie=G?a("span",{children:`Playable again when ${Ae} finishes`}):null:ae?$=a(Bs,{onSend:y,build:l,ctx:p,game:c,note:w.note,onClose:g,onFrame:b,report:L,stored:u},
`player:${c.id}`):Tn(c)?$=a(Ko,{game:c,onPlay:m,state:"ready"}):$=a(Ko,{game:c,state:"unplayable"}));let ue=ae||G||U?null:$,ve=G||U?a(Wx,{art:I,primary:U,replay:ke,play:ae?null:$,at:C,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:Y,onSend:y,parts:{...w,startedAt:D??null,endedAt:M?.at??null},playLabel:ie,report:L}):ke,De=w.outro.map((oe,V)=>a(Jt,{item:oe,featuredPaths:Z,onOpenAsset:Y,root:d},`o${V}`)),
J=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ce,children:[R?a(ey,{notice:v?.notice,stored:u,user:R}):null,...e.items.filter(oe=>oe.kind==="user"&&oe.followup).map((oe,V)=>a(
ey,{user:oe},oe.submission??`followup${V}`)),S?f("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${at(R.
model).name}${R.effort?` · ${ws(R.effort)}`:""}`}):null,...w.intro.map((oe,V)=>a(Jt,{item:oe,featuredPaths:Z,onOpenAsset:Y,root:d},`i${V}`)),P?a(ji,{endedAt:M?.at??null,folded:_,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:Y,parts:w,root:d,startedAt:D??n??(t?Date.now():null),status:B},"worked"):null,k.length?a(Yx,{helpers:k,picked:E,stored:u},"helpers"):null,K.length?a(Vx,{helpers:K,stored:u},"w\
aiting"):null,...De,ve,ae?$:null,ue&&w.note?f("div",{className:"cs-b-bc",children:[ue,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.note})})]}):ue,...w.errors.map(
(oe,V)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(j,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:oe.
text}),A&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(oe.text)&&a(z,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(Ea(/api key/i.
test(oe.text)?"keys":"accounts",void 0,Yt())),"onClick"),children:"Reconnect provider"}),A&&!s&&oe.resend?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>y(oe.resend.text,oe.resend.shown,oe.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${V}`)),w.buildFailed&&!t&&!G?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(j,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ae} to fix it`})}):null]}):null,M?.status==="interrupted"&&A&&!s?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(z,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!s&&!t?a(qx,{stored:u,suggestions:L?.suggestions}):null]}):null]});return a(Yd.Provider,{value:!re,children:J})}o(jE,"TurnView");var zE=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),ty=xr(jE,(e,t)=>zE(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Ms=40,ny=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function ry({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=We(Or),g=t?.items??[],b=pe(()=>rr(g),[g]),x=F(new Map),y=pe(()=>{let Z=new Map;for(let $ of Bl(b)){let ie=JSON.stringify($),ue=x.current.get($.key),ve=ue&&ue.sig===ie?ue.build:$;x.current.set($.
key,{sig:ie,build:ve}),Z.set($.index,ve)}return Z},[b]),A=F(new Map),v=pe(()=>{let Z=new Map;for(let[$,ie]of Pl(b,t?.helpers)){let ue=JSON.stringify(ie),ve=A.current.get($);A.current.set($,ve&&ve.sig===
ue?ve:{sig:ue,bundle:ie}),Z.set($,A.current.get($).bundle)}return Z},[b,t?.helpers]),E=le(ss),k=pe(()=>E?.stored===n?_l(v,E):null,[v,E,n]),w=We(qt),K=F(null),R=F(!0),[M,C]=N(!1),[S,D]=N(()=>Yp(n,b,Ms)??
Ms),_=F(!1),P=!!t?.busy;fe(()=>{let Z=Yp(n,b,Ms);_.current=Z!==null,R.current=Z===null,D(Z??Ms),C(Z!==null)},[n]),fe(()=>{Gx(g)||Lx(K.current)},[n,S]);let B=F(null);fe(()=>{let Z=K.current;Z&&(_.current?
(_.current=!1,Ox(n,Z),G()):B.current!=null?(Z.scrollTop=Z.scrollHeight-B.current,B.current=null):R.current?Z.scrollTop=Z.scrollHeight:C(!0))},[g,t?.queued,S]);let L=F(null),G=o(()=>{L.current=Ix(K.current)},
"noteReading");T(()=>{let Z=K.current,$=Z?.firstElementChild;if(!$||typeof ResizeObserver!="function")return;let ie=new ResizeObserver(()=>{let ve=L.current;B.current==null&&(R.current?Z.scrollTop=Z.scrollHeight:
ve?.node.isConnected&&(Z.scrollTop+=ve.node.getBoundingClientRect().top-Z.getBoundingClientRect().top-ve.offset,R.current=!!ve.closing&&ny(Z),C(De=>De&&!R.current)))}),ue=o(ve=>{R.current=!1,L.current=
{...ve.detail,node:ve.target,offset:ve.target.getBoundingClientRect().top-Z.getBoundingClientRect().top}},"hold");return ie.observe($),Z.addEventListener(Ql,ue),()=>{ie.disconnect(),Z.removeEventListener(
Ql,ue)}},[n]);let I=o(()=>{let Z=K.current;Z&&(R.current=ny(Z),L.current=Dx(n,Z,R.current),R.current&&M&&C(!1))},"onScroll"),U=o(()=>{let Z=K.current;R.current=!0,C(!1),Z?.scrollTo?.({behavior:"smooth",
top:Z.scrollHeight})},"jump"),[q,H]=N(null);T(()=>{if(!u)return;let Z=b.findIndex(ie=>ie.key===u.key);if(Z===-1)return;if(Z<b.length-S){D(b.length-Z);return}let $=K.current?.querySelector?.(`[data-tur\
n="${u.key}"]`);$&&(h(null),R.current=!1,$.scrollIntoView?.({block:"start"}),G(),H({node:$}))},[u,S,b,h]),T(()=>{if(!q)return;let{node:Z}=q;Z.setAttribute("data-flash","true");let $=setTimeout(()=>Z.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout($),Z.removeAttribute("data-flash")}},[q]);let X=We(Lr),Q=Me((Z,$,ie)=>X({assets:Z,index:$,opener:ie}),[X]),Y=pe(()=>{for(let Z=b.length-1;Z>=0;Z-=1)if(Qg(b[Z]))
return Z;return-1},[b]),ae=Math.max(0,b.length-S),ce=b.length-1,re=pe(()=>{let Z=[],$=null;return b.forEach((ie,ue)=>{Z[ue]=$,ie.user?.model&&($={model:ie.user.model,effort:ie.user.effort??""})}),Z},[
b]),ke=Tl(t);return a(Di.Provider,{value:ke,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:I,ref:K,children:f("div",{className:"cs-b-col",children:[ae>0?a("d\
iv",{className:"cs-b-earlier",children:a(z,{onClick:o(()=>{let Z=K.current;B.current=Z?Z.scrollHeight-Z.scrollTop:null,D($=>$+Ms)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ae,Ms)}\
 earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ae).map((Z,$)=>{let ie=ae+$;return a(ty,{build:y.get(ie)??null,chatBusy:P,ctx:e,game:ie===Y?r:null,isLast:ie===ce,helpers:v.get(Z.key)??
null,pickedHelper:v.get(Z.key)?.helpers.includes(k)?k:null,latestBuild:ie===Y,live:P&&ie===ce,turnStartedAt:P&&ie===ce?t?.turnStartedAt??null:null,previousModel:re[ie]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:Q,onPlay:i,onSend:d,playerOpen:ie===Y&&s,root:w,stored:n,turn:Z},Z.key)}),...pp(t).map((Z,$)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${Ae} reads this when it finishes`}),a("span",{children:Z.text})]},`q${$}`)),t?.lost?.length&&!P?a(UE,{chat:t,stored:n},"lost"):null,Y===-1&&(s||Tn(
r))&&b.length&&!P?a("div",{className:"cs-b-her",children:s?a(Bs,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(Ko,{game:r,onPlay:i,state:"ready"})}):null,m.tail]})}),
M?f("button",{className:"cs-b-jump",onClick:U,type:"button",children:[a(j,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(ry,"Transcript");function UE({chat:e,stored:t}){let n=pp(e).length,r=Ya();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(j,{name:"debug-pause",size:14}),a("b",{children:`${Ae} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Ae} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Ae} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(z,{disabled:!!(e.resuming||r),onClick:o(
()=>{ig(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(UE,"LostTurnCard");function oy({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=We(zr),d=le(t),p=Me(k=>t.set(k?l:null),[t,l]),{openFor:u,since:h,capture:m}=le(e),g=le(h),b=le(Jo),x=b[l],y=x?.fromHistory?x:null;
T(()=>{m()},[m,y]),T(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),w=x&&x.seq>(k.seen[l]?.seq??0),K=k.startedChat&&[x?.sessionId,x?.conversationId].some(M=>M===k.startedChat||Ht.get(M)===k.startedChat),
R=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;k.since===h&&w&&(K||R)&&e.set({...k,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let A=g!==void 0,v=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&v&&l&&u===l&&Tn(r,d===l)),onBound:o(k=>bx(c,l,k),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Jo.get()})),"onClosePlayer")}}o(oy,"useInlinePlayer");function sy(e,t,n){let[r]=N(()=>t!==null?t:je(e,"buildSelected","new")||"new"),s=t??r;return T(()=>{if(t===null){n(s);return}we(e,"buildSelected",t)},[e,n,s,t]),s}o(sy,"useBuildSelection");function iy({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let m=le(Te),g=le(Nr),[b,x]=N({
bound:{},released:{}}),y=sy(n,u,c),A=pe(()=>r.map(se=>{let ge=se.session&&b.released[se.id]!==se.session.storedId?se.session:null,_e=b.bound[se.id],Ke=ge?.storedId,$e=(!Ke||Ke===_e?.replaces?_e?.stored:
null)??Ke??null;return{...se,session:ge,title:se.displayTitle||se.title,buildSession:$e}}),[r,b.bound,b.released]),v=pe(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(ge=>ge.storedId===se.
storedId))].filter(se=>!A.some(ge=>ge.buildSession===se.storedId)),[d,i,A]),E=y.startsWith("pending:")?y.slice(8):null,k=E?A.find(se=>se.buildSession===E):null;T(()=>{k&&c(k.id)},[k?.id]),T(()=>{v.some(
se=>m[se.storedId]?.busy===!1)&&l()},[v.map(se=>m[se.storedId]?.busy).join(",")]);let w=k??A.find(se=>se.id===y)??null,K=v.find(se=>se.storedId===E)??null,R=y!=="new"&&!w&&!K,M=s&&R&&!E&&h.includes(y),
C=s&&R&&(E?!m[E]?.busy:!M),S=R&&(!s||!E),D=o(se=>{e&&p.choose(se===y?null:()=>c(se))},"select");T(()=>{C&&D("new")},[C,y]),T(()=>(rl.set(w?.id??null),()=>rl.set(null)),[w?.id]);let _=!!(w?.session&&w.
session.thisProfile===!1),P=_?null:w?.buildSession??K?.storedId??null,B=P?m[P]:null,[L,G]=N({}),I=w&&P&&L[w.id]===P?P:null,U=!!(w&&!_&&(!P||I));T(()=>{G(se=>{let ge=Object.entries(se).filter(([_e,Ke])=>A.
some($e=>$e.id===_e&&$e.buildSession===Ke));return ge.length===Object.keys(se).length?se:Object.fromEntries(ge)})},[A]);let[q,H,X]=Kp(n,y==="new"||U),Q=g.has(w?.id),Y=!!(B?.opening||P&&!U&&!B?.runtime&&
!B?.failure&&!B?.missing&&!B?.deleted);T(()=>{P&&B?.runtime&&eg(P,B.runtime)},[P]),T(()=>{!P||B?.runtime||B?.opening||B?.failure||B?.deleted||(w?.session?.storedId===P&&w.session.exists===!1?Ie(P,se=>se.
missing?se:{...se,missing:!0}):fl(P,w?.id))},[P,B?.runtime]),T(()=>{P&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Ie(P,se=>({...se,seenAt:Date.now()}))},[P,B?.lastCompleteAt,B?.busy]);let ae=oy(
p,w,B,!S&&!_),ce=o(()=>Pt()?(O.notify({kind:"warning",message:on}),!0):!1,"refuseWhileUpdating"),re=o(async({idea:se,name:ge,plan:_e})=>{if(ce())return!1;let Ke=null;try{Ke=await up(ge.trim()||"New ga\
me",q,X.data);let $e=await Rn({action:"start",stored:Ke,name:ge.trim()||null,plan:_e}),Xe=await Pd(Ke,$e?.pending?.createdAt);if(!await yo(Ke,se.trim(),se.trim(),[],{mustLand:!0}))return Rn({action:"c\
ancel",stored:Ke}).catch(()=>{}),Pt()||O.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Oe={storedId:Ke,name:ge.trim()||null,createdAt:Date.
now()/1e3};return t(He=>[...He,Oe]),p.accept(Xe,()=>c(`pending:${Ke}`)),l(),!0}catch($e){return O.notify({kind:"error",message:`Could not start the conversation: ${ye($e).message}`}),Ke&&Rn({action:"c\
ancel",stored:Ke}).catch(()=>{}),!1}},"startGame"),ke=o(async se=>{try{await Rn({action:"cancel",stored:se.storedId})}catch(ge){O.notify({kind:"error",message:`Could not discard it: ${ye(ge).message}`});
return}t(ge=>ge.filter(_e=>_e.storedId!==se.storedId)),D("new"),l()},"discard"),Z=U?null:P,$=Z?B:null,ie=$?.unsettled?null:$?.items??null,ue=b.bound[w?.id],ve=ue&&ue.stored===P?ue.replaces??w.id:P??w?.
id??"",De=F(null);(!$?.busy||De.current===null)&&(De.current=ie);let J=pe(()=>Bl(rr(De.current??[])),[De.current]),oe=o(async(se,ge=[],_e=se,Ke)=>{if(ce())return!1;let $e=p.state.get().capture();if(!U)
return $e&&await $e,P?yo(P,se,_e,ge,Ke):!1;let{id:Xe,title:Oe}=w;if(Nr.get().has(Xe))return!1;Nr.set(new Set([...Nr.get(),Xe]));try{let He=await up(Oe,q,X.data);return ce()?!1:(await Promise.all([Rn({
action:"bind",game:Xe,stored:He,...I?{replace:I}:{}}),$e]),ae.onBound(He),Ke?.onBound?.(P??Xe,He),x(br=>({...br,bound:{...br.bound,[Xe]:{stored:He,replaces:P}}})),l(),await yo(He,se,_e,ge,Ke))}catch(He){
return O.notify({kind:"error",message:`Could not start the conversation: ${ye(He).message}`}),!1}finally{Nr.set(new Set([...Nr.get()].filter(He=>He!==Xe)))}},"send"),V=o(()=>{w&&P&&B?.missing&&!Nr.get().
has(w.id)&&G(se=>({...se,[w.id]:P}))},"startOver"),ne=o(async se=>{let ge=se?.buildSession;if(ge){try{await Rn({action:"unbind",game:se.id,stored:ge})}catch(_e){O.notify({kind:"error",message:`Could n\
ot stop editing ${se.title}: ${ye(_e).message}`});return}tt("session.set_hidden",{session_id:ge,hidden:!1}).catch(_e=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ye(
_e).message)),x(_e=>{let Ke={..._e.bound};return delete Ke[se.id],{..._e,bound:Ke,released:{..._e.released,[se.id]:ge}}}),y===se.id&&D("new"),l()}},"stopEditing"),de=F({key:"",value:{}}),me=pe(()=>{let se={};
for(let[_e,Ke]of Object.entries(m))se[_e]={busy:!!Ke?.busy,waiting:!!Ke?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:_e!==P&&(Ke?.lastCompleteAt??0)>(Ke?.seenAt??
0)};let ge=JSON.stringify(se);return ge!==de.current.key&&(de.current={key:ge,value:se}),de.current.value},[m,P]),qe=w?.title??K?.name??(S?"Build":"New game"),Pe=pe(()=>gg(A,v,me,y),[A,v,me,y]),ze=pe(
()=>A.filter(se=>!se.buildSession&&se.id!==y),[A,y]);return T(()=>{if(!e)return;let se=o(ge=>{if(!(ge.ctrlKey||ge.metaKey)||ge.altKey||ge.shiftKey||!/^[1-9]$/.test(ge.key))return;let _e=Pe[Number(ge.key)-
1];_e&&(ge.preventDefault(),D(_e.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Pe,e]),{builds:J,composerKey:ve,discard:ke,draftOptions:X,draftPick:q,
elsewhere:_,entries:Pe,fresh:U,game:w,inlinePlayer:ae,library:ze,opening:Y,pendingItem:K,refuseWhileUpdating:ce,select:D,selected:y,send:oe,setDraftPick:H,shownChat:$,shownStored:Z,startGame:re,startingGame:Q,
startOver:V,stopEditing:ne,stored:P,title:qe,unreadable:M,waitingForSelection:S}}o(iy,"useBuildConversation");function ay({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=vb(s,`scene:${r}`),l=F(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return fe(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-wp(m.canvasWidth),x=((Number(m.y)||0)+
1)*8-m.canvasHeight;er(u,Rr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:x*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(ay,"SceneCanvas");function ly({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(ly,"CoverInGame");function cy({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}o(cy,"HintBar");function Vp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(Vp,"NoteBar");var pn={width:160,height:144};function dy({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=F(null),{asset:d}=Mt(e.path,e.version),p=wo(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return fe(()=>{let m=c.current,g=m?.getContext?.("2d");if(g&&(m.width=pn.width*l,m.height=pn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height),p&&g.drawImage(p,0,0,pn.width,pn.height,
0,0,pn.width*l,pn.height*l),n&&i)){let b=Math.floor((pn.width-u)/2),x=Math.floor((pn.height-h)/2);er(g,Rr(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(dy,"OnBackground");function WE({background:e,on:t,onPick:n}){let[r,s]=sr();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Dp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(WE,"BackgroundChoice");function py({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(WE,{background:r,on:r===t,onPick:n},r.key))]})}o(py,"BackgroundStrip");var qE=[["½×",.5],["1×",1],["2×",2]];function $E({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o($E,"Scrubber");function uy({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(j,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(j,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(j,{name:"debug-step-over",size:14})}),a($E,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:qE.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(uy,"PlaybackBar");var HE={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function fy(e,t){let n=F(e);n.current=e,T(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=HE[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(fy,"usePopupKeys");var my=[1,2,3,4,6,8,12,16],zi=o(e=>my.find(t=>t>e)??16,"zoomIn"),Ui=o(e=>[...my].reverse().find(t=>t<e)??1,"zoomOut");function hy(e){let[t,n]=N({width:0,height:0});return fe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Kt(s,r)},[]),t}o(hy,"useBoxSize");function gy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(gy,"fitScale");function by({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Ag,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(by,"ImageStage");function YE({scale:e,setZoom:t}){return f("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Ui(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(zi(e)),"onClick"),type:"button",children:"+"})]})}o(YE,"ZoomControl");function xy({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=F(null);return T(
()=>{let u=l.current;if(!u||!d)return;let h=o(m=>{m.preventDefault(),i(m.deltaY<0?zi(s):Ui(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(j,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(j,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(YE,{scale:s,setZoom:i}):null,c?f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ae} is working on it`})]}):null]})}o(xy,"StageViewport");function yy(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(yy,"isCurr\
ent");var On="On a background";function Jl({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Jl,"Segment");function vy({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=vs(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[m,g]=N(()=>({last:h,paths:new Set}));h&&m.last!==h&&g({last:h,paths:new Set(m.paths).add(h.path)});let b=pe(()=>hb(e,e[t],u,m.paths),[e,t,u,m.paths]),x=b.flatMap(
([,be])=>be),[y,A]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=x.find(be=>be.key===y.key)??x.find(be=>be.path===y.path)??null,E=y.path,{state:k,asset:w}=Mt(E,m.paths.
has(E)?null:y.version),K=wo(w?.dataUrl,w),R=s?.lastCompleteAt??0,M=Fl(E,R),C=M?.kind??(w?.sprite?"sprite":w?.kind)??"image",S=C==="sprite"?M?.sprite??null:null,D=pe(()=>Ol(gl(S)),[S]),_=M?.scenes??[],
P=x.filter(be=>be.kind==="background"),B=C==="sprite"?["Alone",...S&&P.length?[On]:[],..._.length?["In game"]:[]]:C==="cover"?["Image","In game"]:C==="background"?["Image",..._.length?["In game"]:[]]:
[],[L,G]=N(null),I=B.includes(L)?L:B[0]??"Image",[U,q]=N(null),[H,X]=N(null),[Q,Y]=N(0),[ae,ce]=N(!0),[re,ke]=N(1),[Z,$]=N("fit"),[ie,ue]=N(null),[ve,De]=N(0),J=F(null),oe=F(null),V=F(null),ne=hy(V),de=D[U]??
D.find(be=>be.name===y.state)??D[gb(D)]??null,me=Gl(de),qe=me.includes(H)?H:me[0]??"",Pe=As(de,qe),ze=Pe?.frames??[],se=ze.length?Q%ze.length:0,ge=(I==="Alone"||I===On)&&ze.length>1,_e=I==="Alone"&&ze.
length>1,Ke=M?.palette?.colors??null,$e=P.find(be=>be.key===ie)??P[0]??null,Xe=_[ve]??_[0]??null,Oe=s?.assetChange?.path===E,He=!!c,yn=yy(w,M)&&(He||!!(d&&hp(s))),nt=v?.name??w?.name??bt(E),Re=S?.name||
nt,zn=C==="sprite"?[Re,D.length>1?de?.name:""].filter(Boolean).join(" "):nt;T(()=>{G(null),$("fit"),Y(0),q(null),De(0),ce(!0)},[E,y.version]),T(()=>Y(0),[U,qe]),T(()=>{if(!ge||!ae)return;let be=setInterval(
()=>Y(Js=>(Js+1)%ze.length),xs(S?.animSpeed)/re);return()=>clearInterval(be)},[ge,ae,ze.length,S?.animSpeed,re]),fe(()=>{let be=r??document.activeElement,Js=J.current;return Js?.focus({preventScroll:!0}),
()=>{let Xs=document.activeElement;be?.isConnected&&(Js?.contains(Xs)||Xs===document.body)&&be.focus({preventScroll:!0})}},[r]);let Ut=[K?.naturalWidth??0,K?.naturalHeight??0,48];I===On?Ut=[pn.width,pn.
height,48]:I==="In game"&&Xe?Ut=[(Number(Xe.width)||20)*8,(Number(Xe.height)||18)*8,48]:Pe&&(Ut=[S.canvasWidth,S.canvasHeight,140]);let Wt=Z==="fit"?gy(ne,...Ut):Z,Ys=I!=="In game"||C!=="cover",Qs=o(be=>{
G(be),$("fit")},"showView"),va=o(be=>A({key:be.key,path:be.path,version:be.version}),"pick"),so=o(be=>va(x[(x.indexOf(v)+be+x.length)%x.length]),"stepPiece"),Vs=o(be=>{ce(!1),Y((se+be+ze.length)%ze.length)},
"stepFrame"),io=x.length>1&&v;fy({background:B.includes(On)?()=>Qs(I===On?"Alone":On):null,close:p,note:yn?()=>oe.current?.focus():null,piece:io?so:null,play:ge?()=>ce(be=>!be):null,side:_e?Vs:io?so:null,
zoom:Ys?be=>$(be>0?zi(Wt):Ui(Wt)):null},oe);let en;k==="loading"||!K&&k!=="none"?en=a("span",{className:"cs-b-th lg loading"}):K?I===On?en=a(dy,{animation:Pe,background:$e,colors:Ke,image:K,scale:Wt,sprite:S,
tiles:ze[se]}):I==="In game"&&C==="cover"?en=a(ly,{game:i,image:K}):I==="In game"&&Xe?en=a(ay,{highlight:S?.id??null,refresh:R,scale:Wt,scene:Xe}):Pe?en=a(Ss,{colors:Ke,flip:Pe.flip,image:K,scale:Wt,sprite:S,
tiles:ze[se]}):en=a(by,{image:K,scale:Wt}):en=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Se=null;I==="In game"&&C!=="cover"&&_.length>1?Se=a(Jl,{labels:_.map(be=>be.
name),onPick:De,value:_.indexOf(Xe)}):I!=="In game"&&me.length>1&&(Se=a(Jl,{labels:me,onPick:o(be=>X(me[be]),"onPick"),value:me.indexOf(qe)}));let Ze=I!=="In game"&&D.length>1?a(Jl,{className:"cs-v-st\
ates",labels:D.map(be=>be.name||Re),onPick:q,value:D.indexOf(de)}):null,wa=o(be=>{let{[E]:Js,...Xs}=l;return c(be?{...Xs,[E]:{name:nt,text:be}}:Xs),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:p,children:f("div",{"aria-label":zn,"aria-modal":"true",className:"cs-v",onClick:o(be=>be.stopPropagation(),"onClick"),ref:J,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[
a("span",{className:"cs-v-crumb",children:C==="sprite"?`Sprites / ${Re}`:bb(C)??bl[C]??"Image"}),a("h2",{className:"cs-v-name",title:E,children:zn}),a("span",{className:"cs-grow"}),a("button",{"aria-l\
abel":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(j,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(xb,{notes:l,onPick:va,sections:b,selected:v,sprite:S&&D.length?
{colors:Ke,direction:qe,image:K,info:S,onState:q,stateIndex:D.indexOf(de),states:D}:null}),f("div",{className:"cs-v-main",children:[B.length>1||Se||Ze?f("div",{className:"cs-v-views",children:[B.length>
1?a(Jl,{labels:B,onPick:o(be=>Qs(B[be]),"onPick"),value:B.indexOf(I)}):null,Ze,a("span",{className:"cs-grow"}),Se]}):null,a(xy,{dark:I===On,frameTag:_e?`Frame ${se+1} / ${ze.length}`:null,onStep:io?so:
null,scale:Wt,setZoom:$,stageRef:V,working:Oe,zoomable:Ys,children:en}),I===On?a(py,{backgrounds:P,onPick:o(be=>ue(be.key),"onPick"),picked:$e}):null,_e?a(uy,{frame:se,frames:ze.length,onFrame:o(be=>{
ce(!1),Y(be)},"onFrame"),onPlaying:ce,onSpeed:ke,onStep:Vs,playing:ae,speed:re}):null,He?a(Vp,{action:"Save note",disabled:!yn,initial:l[E]?.text??"",inputRef:oe,onSubmit:wa,placeholder:"Note on this \
piece"},E):a(Vp,{action:"Send",disabled:!yn,inputRef:oe,onSubmit:o(be=>!!be&&d(be,be,[{path:E,name:w?.name??bt(E)}]),"onSubmit"),placeholder:"Ask for a change"},E),a(cy,{hints:[io?["↑ ↓","Pieces"]:
null,_e?["← →","Frames"]:io?["← →","Pieces"]:null,ge?["Space","Play"]:null,Ys?["+ −","Zoom"]:null,B.includes(On)?["B","Background"]:null,yn?["N",He?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}o(vy,"AssetPopup");function wy({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:h,playerVisit:m,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=le(ss),[A,v]=ab(e),[E,k]=N(null),[w,K]=N(null),R=iy({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:i,playerVisit:m,
selection:r,unavailable:u}),{builds:M,composerKey:C,discard:S,draftOptions:D,draftPick:_,elsewhere:P,entries:B,fresh:L,game:G,inlinePlayer:{onClosePlayer:I,onFrame:U,onPlay:q,playerOpen:H},library:X,opening:Q,
pendingItem:Y,refuseWhileUpdating:ae,select:ce,selected:re,send:ke,setDraftPick:Z,shownChat:$,shownStored:ie,startGame:ue,startingGame:ve,startOver:De,stopEditing:J,stored:oe,title:V,unreadable:ne,waitingForSelection:de}=R,
[me,qe]=N(null);T(()=>qe(null),[ie,G?.id]);let Pe=o((nt,Re,zn,Ut)=>ke(nt,zn??[],Re??nt,Ut),"sendFromTurn"),ze=a(bg,{entries:B,library:X,onRequestSeen:o(()=>K(null),"onRequestSeen"),request:w,onDiscard:o(
nt=>S(nt),"onDiscard"),onOpenChat:Nn,onSelect:ce,onStop:J,selected:re,title:V}),se=qb({chat:$,ctx:e,game:G,hardwareOn:g,onLibraryChanged:h,onPlay:q,pending:Y,playing:H,send:o(nt=>ke(nt),"send")}),ge=re===
"new"?a("header",{className:"cs-b-head",children:ze}):f("header",{className:"cs-b-head",children:[ze,se?se.track:a(dg,{builds:M,chat:$,game:G}),se?null:a("span",{className:"cs-grow"}),G&&!P?a(kr,{name:"\
build.gameActions",props:{ctx:e,game:G,busy:!!(x||$?.busy)}}):null,G&&!P?a(pg,{builds:M,busy:!!($?.busy||$?.opening||$?.missing||$?.failure||ve||x),game:G,stored:ie,onRestore:o((nt,Re,zn)=>!ae()&&lg(G.
id,nt,Re,zn,(Ut,Wt)=>ke(Ut,[],Wt,{mustLand:!0}),h),"onRestore"),onShow:o(nt=>k({key:nt,stored:ie}),"onShow")},G.id):null,Y&&!$?.busy?a(z,{onClick:o(()=>{S(Y)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),_e=$?.runtime&&$.busy?$.items?.find(nt=>(nt.kind==="clarify"||nt.kind==="approval")&&!nt.answered):null,Ke=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:Q?"Opening the conversation…":`Tell ${Ae} what to make or change in ${V}.`}),Q?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):
null]})}),$e=p||(ne?"Could not read the selected game.":null),Xe=$e?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:$e},"library-error"):null,Oe;de?Oe=$e?null:a("div",{className:"\
cs-b-empty",children:a(Ye,{quiet:!0,children:"Reading your games…"})}):P?Oe=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.
profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):$?.missing?Oe=f("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(z,{disabled:ve,onClick:De,size:"sm",children:"Start a new conversation"}):null]}):$?.failure?Oe=
f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${$.failure}`}),a(z,{onClick:o(()=>{Ai(ie)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!$?.items?.length||$.unsettled)&&!$?.busy?Oe=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Ke,(H||Tn(G))&&!Q?a("div",{className:"cs-b-her",children:H?a(
Bs,{ctx:e,game:G,onSend:Pe,note:null,onClose:I,onFrame:U,stored:ie},`player:${G.id}`):a(Ko,{game:G,onPlay:q,state:"ready"})}):null]})}):Oe=a(ry,{chat:$,ctx:e,empty:Ke,game:G,onClosePlayer:I,onFrame:U,
onPlay:q,onSend:Pe,focusTurn:E?.stored===ie?E:null,onFocusHandled:k,playerOpen:H,stored:ie},ie??"none");let He=!de&&a(Cg,{busy:!!$?.busy,game:G,fresh:L,disabled:!!(!b||x||ve||P||$?.opening||$?.missing||
$?.failure||!L&&!$?.runtime),onSend:ke,onStop:o(()=>{fp(ie)},"onStop"),picker:P||$?.missing?null:L?a(Np,{ctx:e,disabled:ve||x,onPick:Z,options:D,pick:_}):ie?a(Gg,{chat:$,ctx:e,disabled:!$?.runtime,stored:ie}):
null,placeholder:x?"hermretro is updating. You can send again in a moment.":ve?"Starting the conversation…":$?.busy?`Reply to ${Ae}…`:se?.placeholder??`Tell ${Ae} what to change in ${V}…`,status:$?
a(Px,{chat:{...$,stored:ie},onStop:o(()=>{fp(ie)},"onStop")}):null,ask:_e&&ie?a(Mx,{item:_e,stored:ie},_e.requestId??"prompt"):se?.ask??null,review:se?.review??null,stored:ie,draftKey:oe??G?.id??null},
`composer:${C}`),br=re==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(yr,{id:"platformer"},"level"),ge,Xe,a(Ua,{draftFocus:t,onStart:ue,updating:x,picker:a(Np,{ctx:e,onPick:Z,options:D,
pick:_,up:!1})},"new"),a(yg,{entries:B,onAll:o(nt=>K(Re=>({view:nt,seq:(Re?.seq??0)+1})),"onAll"),onSelect:ce,others:X},"shelf")]}):f("div",{className:"cs-b-chat",children:[ge,Xe,f("div",{className:"c\
s-b-body",children:[...se?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Or.Provider,{value:se.view,children:Oe},"body"),He]},"main"),se.sheet]},"plan")]:[Oe,
He],me?a(vy,{...me,chat:$,game:G,notes:se?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:se?.onNotes,onSend:ie?(...nt)=>ag(ie,...nt):null},"popup"):null]})]}),yn=re!=="new"&&$&&y?.stored===ie?a(mb,{
chat:$,onWidth:v,picked:y,stored:ie,width:A},`helper:${ie}:${y.key}`):null;return a(qt.Provider,{value:Rx(G,$?.items??[]),children:a(Lr.Provider,{value:qe,children:f("div",{className:"cs-b","data-help\
er":yn?"true":void 0,style:yn?lb(A):void 0,children:[br,yn]})})})}o(wy,"BuildPage");async function QE(e){if(Pt())throw new Error(on);let{data:t}=await Ft(Na,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(QE,"createStudioProf\
ile");var Jp=null;function Xp(e){return Jp??=QE(e).finally(()=>{Jp=null}),Jp}o(Xp,"createStudioProfileOnce");var Zl=[W,"install"],Wi="installStartPending",ky="start_admitted",VE=6e4,JE=new Set(["idle","running","done","failed","cancelled","interrupted"]),fn="The install status could not be confirmed.",XE="Th\
e game tools are being installed.";function Ps(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&JE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ps,"confirmedInstall");function un(e){return e.storage.get(Wi,null)}o(un,"pendingStart");function Sy(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(Sy,"validAdmission");function qr(e,t){return Sy(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(qr,"sameAdmission");function Zp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Zp,"installBusy");async function Ay(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ft(qn,s,3e4);if(Ps(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ye(s);n={error:i,unsupported:l}}let r=e.getQueryData(Zl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||fn}}o(Ay,"fetchInstall");function Xl(e,t){return e&&t?.ok===!0&&qr(e.admission,t.expired_admission)}o(Xl,"expired");function eu({ctx:e,
enabled:t,polling:n}){let r=Fe(),s=F(!1),[i,l]=N(null),c=un(e),d=Ee({queryKey:Zl,queryFn:o(()=>Ay(r,un(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let E=v?.state?v.state.data:v;return un(e)||E?.ok===
!1||Zp(E)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ps(d.data),u=Zp(d.data),h=c&&!Xl(c,d.data),m=i===!0||!!h&&qr(i,c.admission),g=d.isError?ye(d.error).message:d.data?.error,b=h&&(c.error||
fn)||!p&&(g||d.data&&fn)||null,x=!h&&!u&&p;return T(()=>{Xl(c,d.data)&&qr(c.admission,un(e)?.admission)&&e.storage.set(Wi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
un(e)||Pt())return null;s.current=!0,l(!0);let v=null;try{let{data:E}=await Ft(qn,{action:"prepare_start"},3e4);if(E?.ok!==!0||!Sy(E.admission))return{ok:!1,error:E?.error||fn};if(un(e)||Pt())return null;
if(e.storage.set(Wi,{admission:E.admission}),!qr(E.admission,un(e)?.admission))return{ok:!1,error:fn};v=E.admission}catch(E){return{ok:!1,error:ye(E).message||fn}}finally{s.current=!1,l(v)}try{let E;try{
E=(await Ft(qn,{action:ky,admission:v},VE)).data}catch(K){E={error:ye(K).message}}let k=qr(v,E?.admission)&&Ps(E,!0),w=E?.ok===!1&&(qr(v,E.admission)&&typeof E.code=="string"&&!!E.code&&E.code!=="UNAV\
AILABLE"||E.error===`Unknown action '${ky}'.`);if(!qr(v,un(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:Zl}),!qr(v,un(e)?.admission))return null;r.setQueryData(Zl,E)}if(k||w)e.storage.
set(Wi,null);else{let K=E?.error||fn;e.storage.set(Wi,{admission:v,error:K}),E={...E,ok:!1,code:"UNAVAILABLE",error:K}}return d.refetch?.(),E}finally{l(E=>E===v?null:E)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let v=un(e),E=await Ay(r,v),k=un(e);return s.current||Zp(E)?XE:v&&!Xl(v,E)||k&&!Xl(k,E)?k?.error||v?.error||fn:Ps(E)?null:E.error},"confirmIdle"),updateBlock:b||(p?null:fn)}}o(
eu,"useInstall");function ZE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(ZE,"nodeState");var Ey=["firmware","devmode","devicecli","hardware"],eK=["profile","toolchain",...Ey],tK={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},_s={firmware:"firmwareD\
one",devmode:"devmodeDone"};function qi(e){let[t,n]=N(()=>({...je(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return we(e,"setup",l),l}),"update")]}o(qi,"useSetupMemory");function nK(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(nK,
"toolchainState");function $i({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?ZE(s.node).ok?nK(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return eK.map(c=>({id:c,title:tK[c],hardware:Ey.includes(c),manual:c in _s,state:l[c],
complete:l[c]==="done"}))}o($i,"computeSteps");var Ts={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var rK=66e4;function oK(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(oK,"needsClaude");function sK(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(sK,"signInError");function tu({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=N([]),l=F(null);fe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await gt(si,{},rK);if(u?.claude_login?.signed_in!==!0)throw new Error(sK(u));let h=l.current;if(h?.scope!==p)return;O.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&O.notify({kind:"error",message:Ve(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(tu,"useClaudeSignIn");
function iK(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ts[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ts[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>O.navigate($o),"onClick"),children:"Repair"}}}o(iK,"ban\
nerParts");function nu({step:e,profile:t,signIn:n}){let{text:r,button:s}=iK(e,oK(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(j,{name:"warning",size:14}),a("span",{children:r}),
a(z,{...s,size:"sm",variant:"outline"})]})}o(nu,"RepairBanner");var Ky=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Cy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Is="Restart Hermes to load the updated plugin.";function aK(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(aK,"requireAnswer");function No({owner:e,route:t,revision:n}){return e===Be()&&kn(e,t,n)}o(No,"bindingCurrent");function $r(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o($r,"repairable");async function Ny(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>No(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await O.requestProfile(s,t,n,r):await O.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(Ny,"readAt");async function lt(e,t,n,r){
return aK(await Ny(e,t,n,r))}o(lt,"requestAt");async function ec(e){return!!(await lt(e,Ct,{sync:!1})).restart_needed}o(ec,"restartNeeded");async function Hi(e){let t=Lt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await lt(n,Wn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ye(c).notLoaded)throw c}let i=((typeof O.profileRoutes=="function"?await O.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Je(d)===Ce)-+(Je(c)===Ce)),l=!1;for(let c of i){if(r&&Je(c)!==Ce)continue;let d={owner:e,revision:t,route:c},
p;try{p=await lt(d,Wn)}catch(u){if(ye(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Je(c)===Ce};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Je(d)===Ce),null,...i.filter(d=>Je(d)!==Ce)]){let d={owner:e,revision:t,route:c};try{let p=await lt(d,Ct,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Je(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!ye(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Hi,"readFirstRun");async function ru(e,t=!1){let n=await Hi(
Be());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Ny(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(ru,"studioModels");var Bo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},lK={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function By(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(By,"componentState");var Ry={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function ou(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,h)=>u+(h[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>Bo[p.id]).join(" + "),detail:dt(l)+(c?" / "+dt(c):"")+(d?" · "+dt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=Ry[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+Bo[r.id]}}o(ou,"instal\
lActivity");function cK(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(cK,"statusLabel");function su({flow:e,onBuild:t}){
let[n,r]=N(!1),[s,i]=N(!1),[l,c]=N(""),d=F(null),{data:p,progress:u,retry:h}=e,m=Object.keys(Bo).find(K=>By(u,K)==="failed"),g=ou(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=cK(e,m,b,g);T(()=>{if(!n)return;let K=o(R=>{d.current?.contains(R.target)||r(!1)},"close");return document.addEventListener("pointerdown",
K),()=>document.removeEventListener("pointerdown",K)},[n]);let A=o(async K=>{i(!0),c("");try{await K(),e.reload()}catch(R){c(R.message)}finally{i(!1)}},"act"),v=o((K,R,M=!1)=>a("button",{type:"button",
disabled:s||M,onClick:o(()=>{A(R)},"onClick"),children:K},K),"action"),E=u?.state==="cancelled",k=m&&u.run.components[m].error,w=l||e.error||h&&(k||!E&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:o(K=>{K.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
f("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[a(j,{name:x||h?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(j,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Bo).map(([K,R])=>{let M=By(u,K);return f("div",{children:[R,a("span",{"data-state":M,children:M==="running"&&Ry[u.run?.
components?.[K]?.activity?.stage]||lK[M]})]},K)}),w&&a("p",{role:"alert",children:w}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):h?v(m&&!E?"Retry "+Bo[m]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&v("Pause",e.cancel,!!u.cancel_requested_at),$r(p)&&v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(su,
"InstallStatus");var tc=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Hr="update",mn="updatePending",dK=3e5;function Xt(e,t,n,r){return e.route?O.requestProfile(
e.route,t,n,r):O.request(t,n,r)}o(Xt,"requestOn");async function iu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=O.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return null;let s=(await O.profileRoutes().catch(()=>[])??[]).find(i=>Je(i)===t);return s?{route:s,profile:t}:
null}o(iu,"installTarget");async function nc(e=!1){let t=Be(),n=ht();if(n)return{route:n.route,profile:Ce,owner:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await O.profileRoutes()??[]).find(i=>Je(i)===Ce&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ce,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(nc,"studioReloadTarget");var pK=new Set(["starting","working","waiting","streaming"]);async function hn(e){
if(!e)return[];let t=await Xt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>pK.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(hn,"busyChats");function Ds(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Ds,"busySentence");function My(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}o(My,"pluginRow");async function rc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(rc,"refreshDesktopHalf");async function uK(e){if(e.owner&&e.owner!==Be())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof O.profileRoutes!="function")return!1;
let i=Je(t)??e.profile??s.profile;if(t=(await O.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Je(c)===i),!t||s!==Be())return!1}let n=o(s=>O.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(uK,"reloadStudio");async function Py({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ce&&e.profile!==Ce){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Xt(e,Na,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await uK(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Py,"loadIntoStudio");async function oc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(v){return{kind:"failed",error:`Could not check whether a game is being built (${String(v?.message??v)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(v=>(r||p(),v),"refuse"),y;try{y=await Xt(e,"plugins.manage",{action:"update",name:W,...n},dK)}catch(v){let E=String(v?.message??v??"The update did not finish.");
return typeof v?.code=="number"?x({kind:"failed",error:E}):{kind:"partial",error:`Hermes's answer was lost (${E}), so the update may not have finished`}}if(y?.scan_blocked){let v=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:v,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let v=await Py({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!v.ok)return{kind:"partial",error:v.error};A=!v.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await rc()}}o(oc,"runUpdate");async function sc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Py({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await rc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(sc,"runReload");async function fK(e){let{status:t}=e.data,n=Je(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ce)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Is);let s={profile:n,route:r},i=await sc({install:null,studio:s,busy:o(()=>hn(s),"busy"),loadedNow:o(()=>{if(!No(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await lt({...e,route:r},qn,{action:"status"});return Ps(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:fn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Ds(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Is)}o(fK,"activate");function _y({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await fK(e),No(e)&&t()}catch(c){No(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>O.navigate(Ho),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(_y,"LegacyGateway");var ic=o(e=>"pendingProviderDefault:"+e,"key");function Ty(e,t,n,r,s){let i=je(e,ic(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:je(e,"buildModel")};if(!we(e,ic(t),c))throw new Error("Could not save model preferences.");return l}o(Ty,"stagePre\
ference");function Yr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=je(e,ic(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(je(e,"buildModel"))===JSON.stringify(r.before)&&Ep(e,r.
pick),we(e,ic(t),null))}o(Yr,"reconcilePreference");function ar({id:e,label:t}){let n=yl(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(ar,"ProviderLogo");function Iy({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=N(null),d=e.map(v=>({...v,studio:es(t,v.provider)})).filter(v=>v.studio?.authenticated&&v.studio.models?.length),p=l?
d.find(v=>v.provider===l.provider):d[0],u=p?.studio,h=l?u?.models.includes(l.model)?l.model:"":u?.models[0],m=u?.capabilities?.[h],g=!h||_r(m)?[]:Tr(m),b=l?.effort??"",x=h&&(!b||g.some(([v])=>v===b)),
y=o(()=>{if(!x)return;let v={provider:p.provider,model:h,...b?{effort:b}:{}};c(v),n(v)},"submit"),A=o(v=>{let E=d.find(k=>k.provider===v);c({provider:v,model:E.studio.models[0]})},"chooseProvider");return f(
et,{children:[a("h2",{children:"Model defaults"}),d.length?f(et,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:p?.provider??"",onChange:v=>A(v.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(v=>f("option",{value:v.provider,children:[v.label," · ",v.profile]},v.provider))]})]}),u&&f("label",{className:"cs-fr-field",
children:["Default model",f("select",{value:h,onChange:v=>c({provider:p.provider,model:v.target.value}),children:[!h&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(v=>a("op\
tion",{value:v,children:ks(v)},v))]})]}),!!h&&(!!g.length||!x)&&f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([v,E])=>a("button",{"aria-pressed":v===b,onClick:()=>c({provider:p.provider,model:h,effort:v}),children:E},v))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(Iy,"ProviderDefaults");var Os={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},au=o(e=>`${Os[e.kind]}\
 · ${e.profile}`,"sourceLabel"),Gs=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Dy=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function ac({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=N(null),[d,p]=N({}),[u,h]=N({}),[m,g]=N(null),[b,
x]=N(null),[y,A]=N(""),[v,E]=N(""),[k,w]=N(!1),[K,R]=N(0),[M,C]=N(null),[S,D]=N(!1),[_,P]=N(!1),B=F(null);T(()=>{if(!s)return;let X=!0;return c(null),g(null),p({}),h({}),A(""),C(null),E(""),D(!1),P(!1),
n().then(Q=>{if(Q)throw new Error(Is);return X&&t("manage_providers")}).then(Q=>{if(Q){if(!Q.visit)throw new Error(Is);if(!X){i&&Dy(t,Q.visit);return}return Yr(e,Q),B.current=Q.visit,D(!0),t("discover\
_providers",{visit:Q.visit,connections:!0}).then(Y=>{X&&(Array.isArray(Y.connections)&&g({...Y,session:Q.session}),x(Y.model_revision),c(Y.providers))})}}).catch(Q=>{X&&E(Q.message)}),()=>{X=!1,i&&B.current&&
Dy(t,B.current),B.current=null}},[t,K,s]);let L=o(X=>X.sources.find(Q=>Q.id===u[X.provider])??X.sources.find(Q=>Q.kind!=="unavailable")??X.sources[0],"sourceFor"),G=(l??[]).filter(X=>d[X.provider]).map(
L).filter(X=>X.kind!=="unavailable"),I=G.flatMap(X=>X.models.map(Q=>({source:X.id,model:Q}))),U=I.find(X=>JSON.stringify(X)===y),q=o(async X=>{let Q=B.current;if(Q){w(!0),E("");try{X==="skip_providers"?
await t(X,{visit:Q}):await t(X,{visit:Q,source:M?.source,sources:G.map(Y=>Y.id),default_model:U?{...U,revision:b}:null},X==="provider_sign_in"?315e3:void 0),B.current===Q&&(B.current=null,D(!1)),r()}catch(Y){
E(Y.message),C(Y.code==="SIGN_IN_REQUIRED"?Y:null),Y.code==="PROVIDERS_REOPENED"&&P(!0)}finally{w(!1)}}},"perform"),H=o(()=>{C(null),_||E("")},"revise");return{rows:l,picked:d,model:y,setModel:A,error:v,
busy:k,login:M,opened:S,sourceFor:L,selected:G,opts:I,choice:U,perform:q,inventory:m,visit:B,request:t,onDone:r,toggle:o(X=>{H(),p({...d,[X]:!d[X]})},"toggle"),pickSource:o((X,Q)=>{H(),h({...u,[X]:Q})},
"pickSource"),reload:o(()=>{H(),R(X=>X+1)},"reload")}}o(ac,"useProviderPicker");var lu="claude-subscription-directsdk-experimental",du=o(e=>Os[e.method]??Os[e.kind]??"Hermes","label"),pu=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),Oy=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),mK=o(e=>Oy(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function lc(e){let t=e.method==="shared_oauth"?"default":W;O.navigate(
Ea(mK(e),t,Yt()))}o(lc,"openProvider");function Gy(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o(Gy,"sourceFor");function hK({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=N(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return f(et,{children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),f("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=Gy(d,{...n,...t}),u=t[d.provider]===p.id;return f("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(ar,{id:d.provider,label:d.label}),f("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:pu(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:h=>r(d,h.
target.value,!0),children:d.sources.map(h=>f("option",{value:h.id,children:[pu(h)," · ",du(h)]},h.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:du(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&f("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(hK,"Selecti\
on");function cu({row:e,action:t,skip:n,status:r,retry:s}){return f("div",{className:"cs-fr-row cs-fr-act",children:[a(ar,{id:e.provider,label:e.label}),f("div",{children:[a("strong",{children:e.label}),
a("small",{children:[du(e),pu(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),f("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(cu,"Account");function cc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Fe(),u="providerSelection:"+s.session,[h,m]=N(s),[g,b]=N(()=>je(e,u,{})??{}),[x,y]=N({}),[A,v]=N(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[E,k]=N([]),[
w,K]=N(null),[R,M]=N([]),[C,S]=N(!1),[D,_]=N(!1),[P,B]=N(""),L=F(!1),[G,I]=N(0),U=l.current,q=o(()=>l.current===U&&!!U,"current"),H=o((J,oe={},V)=>{if(!q())throw new Error("Provider setup changed.");return i(
J,{visit:U,connections:!0,...oe},V)},"call"),X=o(async J=>{if(!(L.current||!q())){L.current=!0,_(!0),B("");try{await J()}catch(oe){q()&&B(oe.message)}finally{L.current=!1,_(!1)}}},"run"),Q=h.providers,
Y=Q.map(J=>({...J,...Gy(J,{...x,...g})})).filter(J=>J.id===g[J.provider]&&J.kind!=="unavailable"),ae=o((J,oe,V=!1)=>{V&&y({...x,[J.provider]:oe});let ne={...g};oe&&(!V||g[J.provider])?ne[J.provider]=oe:
delete ne[J.provider],b(ne),we(e,u,ne)},"change"),ce=o(async()=>{let J=await H("discover_providers");return q()&&m(J),J},"scan"),re=o(async(J=!1)=>{let oe=await ru(s.session,J);return q()&&(M(oe),I(V=>V+
1)),oe},"catalog");T(()=>{A==="accounts"&&X(()=>re())},[]),T(()=>{if(!G||D||A!=="defaults"&&A!=="accounts")return;let J=!0,oe=setTimeout(async()=>{if(!(!q()||L.current))try{let V=await ru(s.session);J&&
q()&&!L.current&&M(V)}catch{}},5e3);return()=>{J=!1,clearTimeout(oe)}},[G,D,A,U]);let ke=o(async J=>{try{let oe=Be(),V=J?Ty(e,s.session,U,J,C):null,ne=await H("finish_providers",{preference_id:V,default_model:J&&
!C?{provider:J.provider,model:J.model,revision:h.model_revision}:null});q()&&V&&Yr(e,{session:s.session,provider_finish:{visit:U,id:V}}),q()&&ne.provider_ids&&di(oe,ne.provider_ids)}catch(oe){throw J&&
oe.code==="IMPORT_CONFLICT"&&S(!0),oe}q()&&(we(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[W,"models"]}),c())},"done"),Z=o(async(J,oe=!1)=>{if(["native","existing"].includes(J.kind)&&(oe&&J.
plugin===lu&&await n(si,{},66e4),!es(await re(J.kind==="native"),J.provider)?.authenticated))throw new Error("Sign in to "+J.label+" in HermRetro.");let V=oe&&J.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await H(V,{sources:[J.id],source:J.id,stage:!0,profile:J.profile,studio_provider:J.provider},oe?315e3:void 0),q()&&(b(ne=>{let de={...ne};return delete de[J.provider],we(e,u,de),de}),m(
ne=>({...ne,connections:[...ne.connections.filter(de=>de.provider!==J.provider),J]})),k(ne=>ne.filter(de=>de.id!==J.id)))},"connect"),$=o(async()=>{await ce(),S(!1),v("defaults"),await re(!0)},"defaul\
ts"),ie=o(async()=>{if(!Y.length)return ke();v("connect"),k(Y);let J=[];for(let oe of Y)if(!["plugin","native","sign_in"].includes(oe.kind))try{await Z(oe)}catch(V){J.push(oe.label+" · "+V.message)}J.
length?B(J.join(" ")):Y.some(oe=>["plugin","native","sign_in"].includes(oe.kind))?await ce():await $()},"start"),ue=o(async J=>{await H("enable_provider_plugin",{sources:[J.id]},24e4);let oe=await ce();
if(K(null),!q())return;let V={...g},ne=!1,de=E.map(me=>{if(me.kind!=="plugin")return me;let qe=oe.providers.find(ze=>ze.provider===me.provider)?.sources??[];if(me!==J&&qe.some(ze=>ze.id===me.id))return me;
let Pe=qe.filter(ze=>me.plugin_source&&ze.plugin_source===me.plugin_source);return Pe.length!==1||["plugin","unavailable"].includes(Pe[0].kind)?(delete V[me.provider],ne=!0,me):(V[me.provider]=Pe[0].id,
{...me,...Pe[0]})});if(b(V),we(e,u,V),ne)throw v("select"),new Error("Review the changed provider connections.");k(de)},"enable"),ve=o(J=>{if(J.kind==="existing")return{label:"Check again",run:o(()=>X(
()=>Z(J)),"run")};if(J.kind==="plugin")return{label:"Enable plugin",run:o(()=>K(J),"run")};if(J.kind==="native"&&J.plugin!==lu)return{label:"Open Hermes",run:o(()=>lc(J),"run")};let oe=["native","sign\
_in"].includes(J.kind);return{label:oe?"Sign in":"Import",run:o(()=>X(()=>Z(J,oe)),"run")}},"actionFor"),De=o(()=>{we(e,u,{}),d("skip_providers")},"skip");return f("section",{className:"cs-fr-provider\
s","aria-label":"Model providers",onKeyDown:J=>{J.key!=="Escape"&&J.stopPropagation()},children:[a("fieldset",{disabled:D||t.busy||!q(),children:w?f(et,{children:[a("h2",{children:"Enable provider plu\
gin?"}),f("div",{className:"cs-fr-one",children:[a(ar,{id:w.provider,label:w.label}),f("div",{children:[a("strong",{children:w.plugin}),f("small",{children:[w.profile," → HermRetro"]})]})]}),f("div",
{className:"cs-fr-actions",children:[a("button",{onClick:()=>K(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>X(()=>ue(w)),children:"Enable in HermRetro"})]})]}):A==="sele\
ct"?f(et,{children:[a(hK,{rows:Q,sources:x,warnings:h.skipped_profiles??[],selected:g,change:ae}),f("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!Q.length&&
!Y.length,onClick:()=>X(ie),children:Gs(Q,Y)}),a("button",{onClick:()=>X(ce),children:"Refresh"}),a("button",{onClick:()=>lc({}),children:"Hermes Accounts"}),h.connections.length?a("button",{onClick:()=>v(
"accounts"),children:"Back"}):a("button",{onClick:De,children:r?"Close":"Skip for now"})]})]}):A==="connect"?f(et,{children:[a("h2",{children:"Connect providers"}),f("div",{className:"cs-fr-list",children:[
h.connections.filter(J=>!E.some(oe=>oe.provider===J.provider)).map(J=>a(cu,{row:J,status:"Imported"},J.provider)),E.map(J=>a(cu,{row:J,action:ve(J),retry:J.kind==="native"?()=>X(()=>Z(J)):null,skip:()=>{
ae(J,null),k(E.filter(oe=>oe!==J))}},J.id))]}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>v("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!E.length,
onClick:()=>X($),children:"Choose defaults"}),a("button",{onClick:()=>X(()=>ke()),children:"Finish later"}),P&&a("button",{onClick:()=>lc(E[0]??{}),children:"Hermes Accounts"})]})]}):A==="accounts"?f(
et,{children:[a("h2",{children:"Model providers"}),a("div",{className:"cs-fr-list",children:h.connections.map(J=>{let V=es(R,J.provider)?.authenticated?"Connected":"Check connection",ne=o(()=>J.plugin===
lu?X(async()=>{await n(si,{},66e4),await re(!0)}):lc(J),"reconnect");return a(cu,{row:J,status:V,action:{label:Oy(J)?"Manage key":J.method==="local"?"Manage endpoint":"Sign in again",run:ne}},J.provider)})}),
f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>v("select"),children:"Import providers"}),a("button",{onClick:()=>X(()=>re(!0)),children:"Refresh"}),a("button",{className:"cs-fr-p\
rimary",onClick:()=>X($),children:"Choose defaults"}),a("button",{onClick:()=>X(()=>ke()),children:r?"Done":"Continue"})]})]}):a(Iy,{localOnly:C,connections:h.connections,models:R,save:J=>X(()=>ke(J)),
refresh:()=>X(()=>re(!0)),back:()=>v(h.connections.length?"accounts":"select")})}),D&&a("small",{role:"status",children:"Checking providers…"}),(P||t.error)&&a("p",{role:"alert",children:P||t.error}),
P&&a("button",{disabled:D,onClick:t.reload,children:"Rescan providers"})]})}o(cc,"ProviderConnections");function dc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){tr(n);let[l,c]=N(""),d=ac({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(cc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:h,setModel:m,error:g,busy:b,login:x,sourceFor:y,selected:A,opts:v,choice:E,perform:k,toggle:w,pickSource:K,reload:R,opened:M}=d,C=(p??[]).filter(S=>S.label.
toLowerCase().includes(l.trim().toLowerCase()));return f("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(S=>c(S.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:C.map(S=>{let D=y(S),_=!!u[S.provider];return f("div",{className:"cs-fr-row","data-picked":_||void 0,children:[a(ar,{id:S.provider,label:S.
label}),f("div",{children:[a("strong",{children:S.label}),S.sources.length>1?a("select",{"aria-label":`Source for ${S.label}`,disabled:b,value:D.id,onChange:o(P=>K(S.provider,P.target.value),"onChange"),
children:S.sources.map(P=>a("option",{value:P.id,children:P.profile},P.id))}):a("small",{children:D.profile})]}),a("small",{title:D.reason||void 0,children:Os[D.kind]}),a("button",{type:"button",disabled:b||
D.kind==="unavailable","aria-label":`${_?"Remove":"Add"} ${S.label}`,"aria-pressed":_,onClick:o(()=>w(S.provider),"onClick"),children:D.kind==="unavailable"?"–":_?"✓":"+"})]},S.provider)})}),p&&!C.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!g&&a("p",{role:"status",children:"Finding providers…"}),!!v.length&&f("label",{className:"cs-fr-model",
children:["Default model",f("select",{value:E?h:"",disabled:b,onChange:o(S=>m(S.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...v.map(S=>a("option",{value:JSON.
stringify(S),children:S.model},JSON.stringify(S)))]})]}),g&&a("p",{role:"alert",children:g}),f("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:b||!M,onClick:o(
()=>{k("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:b||!M||p.length>0&&!A.length,onClick:o(()=>{k("import_providers")},"onClick"),
children:Gs(p,A)}),g&&a("button",{type:"button",disabled:b,onClick:R,children:"Refresh"}),a("button",{type:"button",disabled:b||!M,onClick:o(()=>{k("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(dc,"ProviderPicker");var Ro=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
max-height:30vh}}`;var gK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Ly={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function bK({
manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...gK.map(([s,i])=>f("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),f("div",{className:"cs-\
fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${dt(e.bytes,{approx:!0})} download · ${dt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-pri\
mary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(bK,"Welcome");function uu({flow:e,ctx:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){
i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=ou(p),h=p?.run?.staged?u?.percent??null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,m=p?.active?.length?p.active:p?.
current?[p.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scene":c,children:[a("style",{children:Ro}),a(Ye,{quiet:!0,children:Ly.checking})]}):f("main",{className:"\
cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:void 0,children:[a("style",{children:Ro}),a(yr,{id:"platformer"}),f("div",{className:"cs-fr-manua\
l",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Cy}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",
{src:Ky,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(bK,{manifest:d.manifest,blocker:d.blocker,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(_y,{binding:e.binding,reload:e.
reload}):g&&d.provider_decision==="pending"?a(dc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"\
status",children:Ly[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Pr\
eparing your game tools…"}),$r(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("butto\
n",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&
a("p",{role:"alert",children:s}),g&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?p.state==="cancelled"?"Paused":p.error||"Installation p\
aused":u?u.label:m.length?`Installing ${m.map(b=>Bo[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.detail??(h===null?"":`${h}%`)}),a("progres\
s",{max:100,value:h??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):p.state===
"running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(uu,"FirstRunScreen");var xK=new Set(["failed","cancelled","interrupted"]),Fy="Restart Hermes to finish.",Yi=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),yK={state:"checking"},Ls=null;function Qi(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Qi,"canDraft");function fu(e,t,n){let r=!!(Qi(
t)&&t.studio_route&&t.build_ready&&!Yi(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&di(e,t.provider_ids),{buildReady:r,arrived:r}}o(fu,"buildAccess");function jy(e,t){return!!(e?.
operation&&e.operation===t.operation&&e.installation===t.installation&&e.session===t.session)}o(jy,"sameOperation");function mu(e){let t=le(O.state.gateway),n=le(Lt),r=le(_a),s=F(null),[i,l]=N(null),[
c,d]=N(0),p=Me(()=>d(w=>w+1),[]),u=Me(async(w,K={},R)=>{let M=s.current;if(!M||M.owner!==r)throw new Error("Reconnect to the current studio.");let{session:C,operation:S,snapshot:D}=M.data;if(w==="main\
tain"&&(!M.data.studio_route||!M.data.completed||(await hn(M)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return lt(M,Wn,{session:C,operation:S,snapshot:D,...K,
action:w},R)},[r]),h=Me(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return ec(s.current)},[r]),m=F(null),g=F(null),b=F(null),x=F(null);T(()=>{let w=o(()=>{x.current=
s.current?.data},"online"),K=o(()=>{x.current=null},"offline");return window.addEventListener("online",w),window.addEventListener("offline",K),()=>{window.removeEventListener("online",w),window.removeEventListener(
"offline",K)}},[]),T(()=>{let w=!0,K,R,M=!1,C="",S=o(B=>{if(w){if(B.state==="ready"){let L=JSON.stringify([r,n,B.arrived??!1,B.data]);if(L===C)return;C=L}else C="";l({owner:r,revision:n,...B})}},"publ\
ish"),D=o(B=>{w&&(clearTimeout(K),K=setTimeout(P,B))},"later"),_=o(()=>{!w||!M||document.visibilityState==="hidden"||(M=!1,D(0))},"onVisibility");typeof document<"u"&&document.addEventListener("visibi\
litychange",_);async function P(){let B=!1,L=!1;try{let G=R?{...R,data:await lt(R,Wn)}:await Hi(r);if(!w)return;s.current=G;let I=G.data;if(jy(x.current,I)||(x.current=null),Yr(e,I),R){let re=R.data;if(G.
data.installation===re.installation&&G.data.state===re.state&&G.data.snapshot===re.snapshot&&G.data.studio_route===re.studio_route&&G.data.session===re.session&&G.data.operation===re.operation){S({state:"\
error",data:I,...fu(r,I),error:R.problem||"Studio verification could not be confirmed."}),D(4e3);return}R=null}let U=I.state;if((U!=="ready"||!I.studio_route)&&(Ls=null),U==="ready"&&I.studio_route){di(
r,I.provider_ids),Ls={owner:r,revision:n,data:I},S({data:I,state:U,arrived:!!(I.session&&m.current===I.session)}),typeof document<"u"&&document.visibilityState==="hidden"?M=!0:D(3e4);return}if(["welco\
me","conflict","legacy","repair_profile"].includes(U)){S({data:I,state:U,shown:G}),D(4e3);return}if(!I.completed&&I.session&&I.provider_decision!=="legacy"&&(m.current=I.session),U==="recover"||U==="i\
nstalling"&&I.profile_state==="missing"){S({data:I,state:"profile"}),await u("profile"),D(0);return}if(U==="verify"||U==="connect"){if(G.stale){S({data:I,state:"error",error:Fy}),D(1800);return}S({data:I,
state:"connect"}),I.studio_route&&(B=!0,await u("verify")),D(I.studio_route?0:1800);return}if(!["installing","repair"].includes(U))throw new Error("Reconnect to the updated HermRetro plugin.");let q=(await lt(
G,qn,{action:"status"})).install;if(!w)return;if(!q||typeof q.state!="string")throw new Error("The installer could not be reached.");let H=q.state==="running"||q.elsewhere||q.worker_left,X=q.state==="\
interrupted"&&q.resumable,Q=q.state==="failed"&&q.code==="NETWORK"&&q.retry_network&&jy(x.current,I)&&window.navigator.onLine!==!1,Y=I.admitted&&q.run_id===I.operation&&(X||Q),ae=U==="repair"&&!["canc\
elled","interrupted"].includes(q.state);if(!H&&(ae||Y)&&!q.cancel_requested_at&&!I.repair_paused&&g.current!==I.operation){x.current=null,g.current=I.operation;let re=await u("retry_install",{automatic:!0});
g.current=re.operation??I.operation,D(0);return}if(!H&&U==="installing"&&(!I.admitted||q.run_id!==I.operation)&&(q=(await u("install")).install,!w))return;let ce=!H&&(xK.has(q.state)||U==="repair");if(G.
stale&&q.state==="done"&&!H&&!ce&&!Yi(I)){S({data:I,state:"error",error:Fy}),D(1500);return}if(S({data:I,state:"installing",progress:q,retry:ce,...fu(r,I)}),Qi(I)&&I.image_decision==="pending"){L=!0,await u(
"skip_image"),D(0);return}if(Qi(I)&&I.studio_route&&I.build_ready===!1&&!Yi(I)&&q.state!=="done"&&q.run_id===I.operation&&!q.worker_left&&b.current!==I.operation&&["gbdk","cli"].every(re=>q.run?.components?.[re]?.
state==="done")){await u("verify_build"),b.current=I.operation,D(0);return}if(ce){D(4e3);return}q.state==="done"&&I.studio_route&&!Yi(I)&&!H?(B=!0,await u("verify"),D(0)):D(I.build_ready===!1&&!Yi(I)?
500:1500)}catch(G){if(G.code==="SETUP_CHANGED"||G.code==="INSTALL_IN_PROGRESS")D(1500);else if(w){Ls=null,C="";let I=s.current,U=I?.owner===r&&I.revision===n?I.data:null,q=fu(r,U,G.code);l(H=>H?.owner===
r&&H.revision===n&&!B&&!L&&H.state==="installing"&&H.data.session===U?.session&&H.data.operation===U?.operation&&H.data.installation===U?.installation&&H.data.snapshot===U?.snapshot&&H.buildReady===q.
buildReady?H:{owner:r,revision:n,state:"error",error:G.message,data:U,...q}),B&&(!G.answered||q.buildReady)&&(R={...I,problem:G.message}),(!B||R)&&D(4e3)}}}return o(P,"tick"),t==="open"&&P(),()=>{w=!1,
clearTimeout(K),typeof document<"u"&&document.removeEventListener("visibilitychange",_)}},[t,r,n,c,u]);let y=i?.owner===r&&i.revision===n,A=!i&&Ls?.owner===r&&Ls.revision===n,v=y?i:A?{data:Ls.data,state:"\
ready"}:yK,E=!y&&i?.state==="ready",k=y?s.current:null;return{...v,reconciling:E,state:t==="open"||v.state==="ready"?v.state:"offline",request:u,reload:p,restartNeeded:h,binding:k,read:k?(w,K,R)=>lt(k,
w,K,R):null,adopt:o(()=>lt(v.shown,Wn,{action:"adopt",session:v.data.session,snapshot:v.data.snapshot,adoptable:v.data.adoptable}),"adopt"),cancel:o(async()=>{let w=s.current;if(!w||v.progress?.run_id!==
w.data.operation)throw new Error("This install changed.");await lt(w,qn,{action:"cancel",run_id:w.data.operation}),p()},"cancel")}}o(mu,"useFirstRun");function hu(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Nd(e,t,n)}finally{s(!1)}}},"send")}}o(hu,"useSendPrompt");function vK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=hu(e,t,n);return f("div",{className:"cs-actions",children:[f(z,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(j,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Uo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(vK,"PromptActions");function zy({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(vK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(zy,"PromptBlock");var gu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Wy({step:e,update:t}){return e.state==="done"?a(z,{onClick:o(()=>t({[_s[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(z,{onClick:o(()=>t({[_s[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(j,{name:"check",size:14}),"I've done this"]})}o(
Wy,"Confirm");function qy({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(vt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(dn,{ctx:e,href:Es.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Wy,{step:t,update:n})]})]})}o(qy,"FirmwareBody");function Uy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Uy,"Keys");function $y({step:e,update:t}){return f("div",{className:"cs-content",children:[a(vt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Uy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Uy,{keys:["⌘","I"]})]}),a(Fr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
j,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Wy,{step:e,update:t})})]})}
o($y,"DevModeBody");function Hy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(vt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Fr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(vt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Rb,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(dn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(zy,{ctx:e,chat:r,label:"Install in chat",prompt:gu})]}):a(Fr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(Hy,"DeviceSoftwareBody");var wK=["Detect the device","Stream","Flash a cartridge","Capture"];function Yy({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(vt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:wK.map(n=>a(Bb,{tone:t?"good":"",children:n},n))}),a(Fr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(z,{onClick:o(()=>O.navigate($o),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(j,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(Yy,"HardwareBody");var bu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function xu({status:e,removeTools:t}){let n=Fe(),[r,s]=N("idle"),i=Ya(),l=o(async()=>{if(Pt()){
O.notify({kind:"error",message:on}),s("idle");return}s("working");try{let c=t?await t():(await Ft(oi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");O.notify({kind:"\
success",message:`Downloaded tools removed (${dt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ye(c);O.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:uo})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(xu,"useRemoveTools");function Qy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=xu({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:bu}),a(z,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(z,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(z,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Qy,"RemoveTools");function pc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(pc,"ImageKeyForm");var Zt=o(e=>e.status==="ready","readyImage"),uc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Vy=o(e=>e.default??e.models[0]?.id??"","defaultModel");function fc({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=N(null),[i,l]=N(null),[c,d]=N(null),[p,u]=N(""),[h,m]=N(null),[g,b]=N({}),[x,y]=N(""),[A,v]=N(!1),[E,k]=N(0),w=F(null);T(()=>{if(!t)return;let S=!0;return s(null),l(null),m(null),
b({}),y(""),e("image_options").then(D=>{S&&(w.current=D.selected,s(D.providers),l((D.providers.find(_=>_.id===D.selected.provider&&Zt(_))??(n?D.providers.find(Zt):null))?.id??null))},D=>{S&&y(D.message)}),
()=>{S=!1}},[e,E,t]),T(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(D=>{if(!S)return;let _=w.current.provider===i&&D.models.some(P=>P.id===w.current.model);d(D.models),
u(_?w.current.model:Vy(D))},D=>{S&&y(D.message)}),()=>{S=!1}},[e,i]);let K=o(async S=>{v(!0),y("");try{return await S()}catch(D){y(D.message)}finally{v(!1)}},"run"),R=o(async(S,D,_=e)=>{await _("image\
_select",{provider:S,model:D}),w.current={provider:S,model:D}},"select"),M=o((S,D=e)=>K(async()=>{let _;for(let B of S.keys)g[B]?.trim()&&(_=await D("image_key",{provider:S.id,name:B,value:g[B]}));if(!_)
return!1;s(_.providers),b({});let P=_.providers.some(B=>B.id===S.id&&Zt(B));return P&&m(null),P}),"saveKeys"),C=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:x,busy:A,run:K,saveKeys:M,chosen:C,others:(r??[]).filter(S=>S!==C),reload:o(()=>k(S=>S+1),"reload"),choose:o(S=>K(async()=>{await R(i,S),u(S)}),"choose"),use:o((S,D=e)=>K(
async()=>(await R(S,Vy(await D("image_models",{provider:S})),D),l(S),!0)),"use")}}o(fc,"useImagePicker");function Jy({request:e,read:t,onDone:n,onCancel:r}){tr(t);let[s,i]=N(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:x,error:y,busy:A,run:v,saveKeys:E,
chosen:k,others:w,reload:K}=fc({request:e}),R=o(S=>Zt(S)?a("button",{type:"button",disabled:A,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):f("span",{children:[!!S.keys.length&&m!==S.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{x({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>O.navigate(Sa),"onClick"),children:"Sign in"})]}),
"actions"),M=o(S=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(ar,{id:S.id,label:S.label}),a("strong",{children:S.label}),R(S)]},S.id),m===S.id&&a(pc,{row:S,keys:b,setKeys:x,busy:A,onSave:o(async()=>{
await E(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),C=o((S,D)=>D.length?[a("div",{className:"cs-fr-group",children:S},S),...D.flatMap(M)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Zt).length} ready`})]}),!l&&!y&&a(Ye,{quiet:!0,
children:"Finding image providers…"}),k&&f("div",{className:"cs-fr-one",children:[a(ar,{id:k.id,label:k.label}),f("div",{children:[a("strong",{children:k.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(S=>h(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:uc(S)},S.id))})]}),k&&!!w.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${w.length} ${s?"⌄":"›"}`})]}),l&&(s||!k)&&a(
"div",{children:[...C("Ready",w.filter(Zt)),...C("Needs setup",w.filter(S=>!Zt(S)))]}),y&&a("p",{role:"alert",children:y}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!k||!u,onClick:o(()=>{v(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:"Save"}),y&&a("button",{type:"button",disabled:A,onClick:K,children:"\
Refresh"}),a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"})]})]})}o(Jy,"ImagePicker");function Xy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return lt(e,Wn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Xy,"sender");function Qr({ctx:e,checks:t=!0}={}){let[
n,r]=N(null),[s,i]=N(""),[l,c]=N(!1),d=le(O.state.connectionId),p=le(O.state.profile),u=F(null),h=F(0),m=Me(async()=>{let E=++h.current;try{let k=await Hi(Be()),w,K;t&&k.data.completed&&k.data.studio_route&&
(w=await lt(k,Ct,{sync:!1}),K=await lt(k,ti)),E===h.current&&(Yr(e,k.data),u.current=k,r({first:k.data,data:w,report:K}),i(""))}catch(k){E===h.current&&i(k.message)}},[t]);T(()=>(u.current=null,r(null),
m(),()=>{h.current++}),[m,d,p]);let g=Me((...E)=>Xy(u.current)(...E),[]),b=o(async E=>{c(!0);try{await E(),await m()}catch(k){i(k.message)}finally{c(!1)}},"act"),x=Me(()=>ec(u.current),[]),y=Me(()=>lt(
u.current,oi,{},12e4),[]),A=Me((E,k,w)=>lt(u.current,E,k,w),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:m,request:g,read:A,act:b,removeTools:y,hold:o(()=>{let E=u.current;
return{request:Xy(E),removeTools:o(()=>lt(E,oi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(Qr,"useStudioSetup");var Zy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var mc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Zy}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${te};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${Ue};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${te}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0\
}
.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${te};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--\
ui-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${te};letter-spacing:.12em;text-transform:uppercase}.cs-fa\
cts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${te};letter-spacing:.1em;padding:\
10px;
text-align:center;text-transform:uppercase}`;var e0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${te}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var kK={firmware:qy,devmode:$y,devicecli:Hy,hardware:Yy};function yu({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=qi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:x,
act:y,removeTools:A,restartNeeded:v}=Qr({ctx:e});T(()=>{n(!1),s(!1)},[h,m]);let E=u.current,k=E?.data.studio_route?Ga(E.route,()=>u.current===E&&No(E)):void 0,w={data:c?.data,refetch:g},K={data:c?.report},
R=(c?.report?.components??[]).filter(C=>C.detected),M=$i({backend:c?.data?"ok":"checking",status:w,doctor:K,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:mc+e0+
Ro}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...R.map(
C=>`${C.label??C.id} ${C.detected}`)].filter(Boolean).join(" · ")}),a(z,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(z,{disabled:p,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),$r(c?.first)&&a(z,{disabled:p,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(dc,{ctx:e,request:b,read:x,restartNeeded:v,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):a(z,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Jy,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(z,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Qy,{status:w,removeTools:A}),f("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...M.filter(C=>C.hardware).map(C=>f("section",{children:[a("h4",{children:C.title}),a(kK[C.id],{ctx:e,step:C,status:w,update:l,chat:k})]},
C.id))]})]})]})}o(yu,"SetupSettings");function t0({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Xp(t),O.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(vt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ye,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Ye,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(z,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(t0,"StudioNeeded");function n0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(n0,"blockRetainedControls");function AK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&jd(e)||n0(e)}o(AK,"blockRetainedKeys");function r0({shell:e}){if(!e.preparing)return a(SK,{shell:e});let t=je(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return a("div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(yr,{id:"platformer"}),a(Ua,{draftFocus:e.draftFocus,picker:n&&a("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(r0,"Build");function SK({shell:e}){let t=pe(()=>e.gameList.filter(s=>!Nt(s)),[e.gameList]);if(!e.retainingBuild&&
!ht()&&!e.ambientStudio)return a(t0,{status:e.status},"studio-needed");let n=a(wy,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
n0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?AK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(SK,"ConnectedBuild");var Vi=new Map,Vr=null,EK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function vu(){Vr=null;let e=[...Vi];Vi.clear();
for(let[t,n]of e){Ie(t,s=>n.reduce(rg,s));let r=Te.get()[t];r&&!r.busy&&r.heldPick&&Jn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ls(t)}}o(vu,"flushChat\
Events");function KK(e,t){let n=Vi.get(e);if(n?n.push(t):Vi.set(e,[t]),!EK.has(t.type)){Vr&&Vr.cancel(),vu();return}if(!Vr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(vu);Vr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(vu,50);Vr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(KK,"queueChatEvent");var CK=vn();
function o0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;og();let n=CK(e,()=>{sg(),Vr?.cancel(),Vr=null,Vi.clear(),Lh()});if(t)for(let r of Oh)n.add(t(r,
s=>{if(!n.active())return;let i=Ht.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ai(i);return}KK(i,s)}}))}o(o0,"watchBuildChats");var s0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var i0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var a0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var l0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var c0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var d0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var p0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${te};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase\
}
.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var u0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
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
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${te};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${te};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-m\
argin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${te}}.cs-pt-question{font-size:14.5px;font-weight:600\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var f0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${te};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pan\
el>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${te};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shad\
ow:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var m0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${te};padding:4px 6px}.cs-b-bn.\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${te};text-align:cente\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var h0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${te};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${te};margin:0;overflow:aut\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var g0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var b0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${te};font-variant-numeric:tabular-nums;padd\
ing-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${te}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-\
text-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${te}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${te};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var x0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",y0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${te};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ue};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${te};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v\
-row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${te};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${x0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${te};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-\
text-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ue};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${x0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${te};letter-spacing:.1em;padding:7px 8px;text-\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${te};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary)\
;
display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${te};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var BK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",v0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${te};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui\
-text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${te};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;colo\
r:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${BK};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${te};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic\
>
i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5px;width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-pm-set,.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only\
-child{
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Ue};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var w0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${te};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;\

flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${te};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{colo\
r:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${te};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:re\
lative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${Ue};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${te};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${te};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-job\
s
li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function k0({game:e,prompt:t}){if(Nt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;os(n?e.session.storedId:"",t)}o(k0,"coverRequested");var A0={id:"build",label:"Build",
Page:r0,pad:"build",css:[$m,p0,c0,b0,Um,y0,f0,h0,s0,a0,m0,l0,i0,Wm,Ym,g0,d0,w0,v0,u0,qm],register:o(e=>{o0(e),ah(e),Dm(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":k0,"games.chatPromptRequested":k0,"emulator.presented":o(e=>Fm(e),"emulator.presented"),"games.removed":o(e=>Fh(e?.deleted),"g\
ames.removed")}};var S0="gameJobs",Ji=he(null),wu=new Set,Mo=he({}),Po=he(0),RK={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Zr=o(e=>RK[e?.kind]??"Working…","jobLabel"),
rt=o(e=>e?.state==="running","running");function E0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&ku(e,n.
payload)}),t("plugin.hermretro.updates",()=>Po.set(Po.get()+1)))}o(E0,"watchJobs");function ku(e,t){let n=Mo.get()[t.id];Mo.set({...Mo.get(),[t.id]:t}),!rt(t)&&n?.state!==t.state&&(Po.set(Po.get()+1),
MK(t),PK(e,t))}o(ku,"record");function MK(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";Un("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Un("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(MK,"removed");function PK(e,t){Jr(e)[t.id]&&(t.state==="failed"&&O.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
O.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Xr(e,t.id))}o(PK,"settle");function Jr(e){return Ji.get()===null&&Ji.set(e.storage.get(S0,{})??{}),Ji.get()}o(Jr,"started");
function Au(e,t){e.storage.set(S0,t),Ji.set(t)}o(Au,"keep");function Xr(e,t){let{[t]:n,...r}=Jr(e);Au(e,r)}o(Xr,"forget");function Xi(e){return Jr(e),le(Ji)}o(Xi,"useStarted");async function Gn(e,t,n){
let r=ao();Au(e,{...Jr(e),[r]:{method:t,params:n}}),wu.add(r);let s;try{s=await Ge(t,{...n,requestId:r})}catch(i){return i instanceof wn||ye(i).notLoaded?(Xr(e,r),{error:Ve(i,"install games")}):{requestId:r}}finally{
_K(e,r)}return s?.ok===!0&&s.job?(ku(e,s.job),{job:s.job}):(Xr(e,r),{error:s?.error||"The change could not start."})}o(Gn,"startJob");function _K(e,t){wu.delete(t);let n=Jr(e)[t];n&&Au(e,{...Jr(e),[t]:{
...n,sentAt:Date.now()}})}o(_K,"sent");function TK(e,t,n){return!wu.has(t)&&(Jr(e)[t]?.sentAt??0)<n}o(TK,"couldSee");function hc(e,t,n){let r=Fe(),s=le(Mo),i=le(Po),l=Xi(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(rt)||(n??[]).some(u=>rt(u.job)),p=Ee({queryKey:[W,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ge(cm,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return T(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&TK(e,b,h),"\
gone");for(let b of p.data.jobs)ku(e,b);for(let b of Object.keys(Jr(e)))m(b)&&Xr(e,b);let g=Object.values(Mo.get()).filter(b=>rt(b)&&m(b.id));g.length&&(Mo.set(Object.fromEntries(Object.entries(Mo.get()).
filter(([b])=>!g.some(x=>x.id===b)))),Po.set(Po.get()+1))},[p.data]),T(()=>{i&&(r.invalidateQueries({queryKey:[W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),s}o(hc,"useJobs");
function eo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&rt(r))??n}o(eo,"jobFor");function K0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=N(null),[l,c]=N("");async function d(p){c("");try{let u=await Ge(co,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Ve(u,"sign in"))}}return o(d,"signIn"),T(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),f("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?f(et,{children:[s.userCode?f(et,{children:[a("code",{children:s.userCode}),a(Uo,{label:"Copy code",text:s.userCode}),a(dn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(z,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(z,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):f(et,{children:[a(z,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),f(dn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):f(et,{children:[t.installer?a(z,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(dn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(K0,"GithubSetup");function gc({ctx:e,game:t,busy:n}){let[r,s]=N(!1),i=F(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),f(et,{children:[f(z,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(j,{name:"link-external",size:13}),"Share"]}),a(kt,{open:r,onOpenChange:s,children:r?a(LK,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(gc,"S\
hareButton");function C0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(C0,"size");function Su({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>f("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(j,{name:l,size:14}):null,i]},s))})}o(Su,"Choices");
function lr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(lr,"Row");function IK({game:e,report:t,github:n}){let r=fs(e,!0),s=tr(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&C0(i.reduce((d,p)=>d+p.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(cn,{disabled:!0,image:r,title:l}):a(j,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(j,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(j,{name:"shield",size:14}),
"No GitHub access"]})]})}o(IK,"GameSummary");function Eu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Eu,"setupProblem");function DK({files:e,changed:t,warnings:n}){let[r,s]=N(null),i=F(
null),l=r==="files"&&t?new Set(t):null;T(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[
f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(j,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(j,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(lr,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",C0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(DK,"ReviewDetails");function OK({ctx:e,result:t,close:n}){let r=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.version]}),f("div",{className:"cs-share-actions",children:[r.url?a(dn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(z,{variant:"outline",onClick:()=>{Mn(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(z,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(z,{onClick:n,children:"Done"})]})]})}o(OK,"Result");var GK={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function LK({ctx:e,game:t,close:n,opener:r}){let s=hc(e,"share",[t]),i=Xi(e),[l,c]=N(()=>Object.keys(i||{}).find(V=>i[V].params.id===t.id&&[ri,co].includes(i[V].method))),
d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===co?"publish":"export")),h=p==="publish",[m,g]=N({mode:"source",format:"folder"}),[b,x]=N(null),[y,A]=N(!1),[v,E]=N(null),[k,w]=N(!1),[K,R]=N(""),
[M,C]=N(!1),[S,D]=N(0),_=F(0),P=o(()=>D(V=>V+1),"refresh"),B=!!(l&&(!d||rt(d))),L=["installCli","installGit"].includes(d?.kind),G=d?.result&&!L?d.result:b?.settled?b:null;T(()=>{d?.state==="failed"?(R(
d.error?.error||"Try again."),c(null),A(!1),x(null)):L&&d?.state==="succeeded"?(c(null),P()):l&&!d&&!i?.[l]&&(c(null),R("Connection lost. Check the destination before retrying."))},[l,d,i,L]);async function I(V){
let ne=++_.current;C(!0),R("");try{if(h&&!V){let me=await Ge(co,{action:"status"});if(ne!==_.current)return;if(!me?.ok)throw new Error(me?.error||"Could not check GitHub setup.");if(E(me),!me.git||!me.
gh){x(null);return}}let de=await Ge(ri,{...m,id:t.id,kind:p,action:"review"});if(ne!==_.current)return;if(!de||de.error){R(de?.error||"Could not review the game."),x(me=>me&&{...me,review:null});return}
h&&de.blocking?.some(Eu)?w(!0):h&&de.github?.signedIn&&w(!1),x(de),A(!!(V&&de.review))}catch(de){ne===_.current&&R(Ve(de,"review the game"))}finally{ne===_.current&&C(!1)}}o(I,"review"),T(()=>(l||I(!1),
()=>{_.current+=1}),[p,S]);function U(V,ne){_.current+=1,C(!1),R(""),A(!1),x(de=>de&&{...de,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(de=>({...de,[V]:ne,...V==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(V)&&P()}o(U,"change");function q(){w(!1),x(V=>V&&{...V,blocking:V.blocking?.filter(ne=>!Eu(ne))}),P()}o(q,"signedIn");function H(V){
V!==p&&(x(null),E(null),w(!1),A(!1),u(V))}o(H,"tab");async function X(V){C(!0),R("");let ne=V!=="confirm",de=await Gn(e,ne?co:ri,ne?{action:V,id:t.id}:{action:V,id:t.id,kind:p,review:b.review});C(!1),
de.error?(R(de.error),A(!1),x(null)):c(de.job?.id||de.requestId)}o(X,"begin");async function Q(){try{let V=await Ge(ri,{action:"cancel",id:t.id,requestId:l});V?.ok||R(V?.error)}catch(V){R(Ve(V,"cancel\
 sharing"))}}o(Q,"cancel");async function Y(){let V=await e.os.pickOpenPath({directories:!0,title:"Export destination"});V&&U("destination",V)}o(Y,"browse");function ae(V,ne,de,me){let qe=(y&&ne!=="bu\
mp"?de:m[ne])??de??"";return a(lr,{name:V,children:ne==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":V,value:qe,onChange:Pe=>U(ne,Pe.target.value)}),
f("button",{type:"button",onClick:()=>{Y()},children:[a(j,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):me?a("select",{"aria-label":V,value:qe,onChange:Pe=>U(ne,Pe.target.value),
children:me.map(Pe=>a("option",{value:Pe,children:Pe},Pe))}):a("input",{"aria-label":V,value:qe,maxLength:ne==="changes"?300:void 0,onChange:Pe=>U(ne,Pe.target.value)})})}o(ae,"field");let ce=b?.manifest,
re=[...new Set([b?.github?.login,...v?.accounts||[]].filter(Boolean))],ke=b?.blocking||[],Z=h&&v&&(!v.gh||!v.git||k),$=Z?ke.filter(V=>!Eu(V)):ke,ie=b?.warnings?.find(V=>V.code==="PUBLIC_HISTORY"),ue=(b?.
warnings||[]).filter(V=>V.code!=="PUBLIC_HISTORY"),ve=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",De=m.format==="zip"?"Export ZIP":"Export folder",J=b?.review&&
(!h||y);function oe(V){r.current?.isConnected&&(V.preventDefault(),r.current.focus({preventScroll:!0}))}return o(oe,"restoreFocus"),f(At,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:oe,children:[f(ut,{children:[a(ft,{children:"Share game"}),!G&&!B?f(et,{children:[a(Su,{label:"Destination",value:p,change:H,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
G?a(OK,{ctx:e,result:G,close:n}):B?f("div",{className:"cs-share-result",role:"status",children:[GK[d?.step]||"Connecting…",d&&!L&&["starting","checking"].includes(d.step)?a(z,{variant:"outline",onClick:()=>{
Q()},children:"Cancel"}):null,K]}):f(et,{children:[f("div",{className:"cs-share-body",children:[a(IK,{game:t,report:b,github:h}),a(lr,{name:"Contents",children:y?a("strong",{children:m.mode==="source"?
"Source":"Game only"}):a(Su,{label:"Contents",value:m.mode,change:V=>U("mode",V),choices:[["source","Source"],["game","Game only"]]})}),ce?a(lr,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,h?Z?f(et,{children:[v.git&&v.gh&&re.length?a(lr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:V=>U("account",V.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),re.map(V=>a("option",{value:V,children:V},V))]})}):null,a(K0,{ctx:e,setup:v,install:X,refresh:q})]}):b?.github?.signedIn?f(et,{children:[re.length>1&&!y?ae("Acc\
ount","account",b.github.login,re):f(lr,{name:"Account",children:["@",b.github.login]}),b.published||y?a(lr,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.
name),ae("License","license",b.licence,b.licenses),ae("Copyright","copyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||
m.changes),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(V=>a(lr,{name:"v"+V.version,children:f("code",{children:[V.commit.slice(
0,8)," · ",V.source?"Source":"Game only"]})},V.commit))]}):null]}):null:f(et,{children:[a(lr,{name:"Format",children:a(Su,{label:"Format",value:m.format,change:V=>U("format",V),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.destination),ae("Name","name",b?.name)]}),K?a("div",{role:"alert",children:K}):null,$.map((V,ne)=>a("div",{role:"alert",children:V.message},
ne)),ie?a("div",{className:"cs-share-warn",children:ie.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(V=>a("div",{children:V},V))]}):null,ce||ue.length?a(DK,{files:ce,changed:h&&b.changed,warnings:ue}):null]},p),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(
!1):n,children:y?"Back":"Cancel"}),Z?a("button",{type:"button",disabled:M,onClick:P,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:M||h&&b?.github?.signedIn&&
!m.changes?.trim()&&!K,onClick:()=>J?void X("confirm"):void I(!0),children:[a(j,{name:h?"cloud-upload":"desktop-download",size:15}),M?"Checking…":J?h?ve:De:h?"Review upload":"Review export"]})]})]})]})}
o(LK,"SharePanel");var N0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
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
align-items:center;gap:7px;font:700 11px/1.3 ${te};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Ue};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${te};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${te};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ue};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${te};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:st\
icky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${te}}.cs-\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var B0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${te};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart\

.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ue};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${te};gap:4px 12px;min-height:18px}.cs-gst{align-ite\
ms:center;
display:inline-flex;font:700 10px/1 ${te};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good\
{
color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${te};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transfor\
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${te};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var R0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${te};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function cr(e,t={},n){try{return await Ge(rm,{action:e,...t},n)}catch(r){return{ok:!1,error:Ve(r,"install on your Chromatic")}}}o(cr,"askDevice");var Ku=he(0),Cu=he(0),Zi=new Map,FK=["scanning","dispatching","flashing"],jK={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},zK=o(
()=>Ku.set(Ku.get()+1),"followFlashes"),M0=o(()=>Cu.set(Cu.get()+1),"forgetDeviceStatus");function P0(e){e?.requestId&&Zi.set(e.requestId,gn(e)?"following":"told"),zK()}o(P0,"followFlash");var gn=o(e=>!!e&&
e.phase!=="settled","writing");function bc(e){return gn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":jK[e?.outcome]??null}o(bc,"flashLabel");function _0(e){e.outcome===
"succeeded"?O.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&O.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(_0,"tell");function UK(e){for(let t of e){let n=Zi.get(t.requestId);gn(t)?n!=="told"&&Zi.set(t.requestId,"following"):n==="following"&&(Zi.set(t.requestId,"told"),_0(t))}}o(UK,
"observe");function Nu(e){let t=Fe(),n=le(Ku),r=le(Cu),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ee({queryKey:[W,"deviceInstall",r],queryFn:o(()=>cr("status"),"queryFn"),enabled:n>
0||s.some(gn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(gn)||FK.includes(u?.session?.state)||s.some(gn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return T(()=>{n>0&&i.refetch?.()},[n]),T(()=>{UK(l),l.some(p=>p.phase==="\
settled"&&Zi.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await cr("check",{game:p.id});u.ok!==!0?O.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?O.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&_0(u.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}o(Nu,"useDeviceOps");function T0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(T0,"Art");function I0({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(z,{onClick:o(()=>{Mn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(I0,"GamesFolder");var _o=he(null),D0=o(()=>le(_o),"useFlash"),WK={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function xc(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?WK[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(xc,"installBlocked");var Bu=o(e=>_o.get()===e,"current");function Fs(e,t){let n={...e,...t};return _o.set(n),n}o(Fs,"show");async function ea(e,t){let n=Fs({surface:t,game:e},{step:"finding"}),r=await cr(
"devices",{game:e.id},12e4);if(!Bu(n)){r.session&&cr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Fs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(_o.set(null),O.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Fs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Ru(i,s[0].choice)}o(ea,"startFlash");async function Ru(e,t){let n=Fs(e,{step:"reading"}),r=await cr("confirm",{session:e.session,choice:t});if(Bu(n)){if(r.ok!==!0){
yc(),O.notify({kind:"error",message:r.error||"The game could not be read."});return}Fs(n,{step:"confirm",facts:r})}}o(Ru,"chooseDevice");async function O0(e){let t=Fs(e,{step:"sending"}),n=await cr("f\
lash",{session:e.session,confirm:e.facts.confirm});Bu(t)&&_o.set(null),P0(n.record),n.ok!==!0&&O.notify({kind:"error",message:n.error||"Install failed."})}o(O0,"confirmFlash");function yc(){let e=_o.get();
!e||e.step==="sending"||(_o.set(null),e.session&&cr("cancel",{session:e.session}))}o(yc,"closeFlash");var qK=36e5;function G0(e){let t=Fe();Ee({queryKey:[W,"gameUpdates",e],queryFn:o(async()=>{let n=await Ge(pm,{});return n&&t.invalidateQueries({queryKey:[W,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:qK,refetchOnWindowFocus:!1,retry:!1})}o(G0,"useUpdateCheck");function L0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(L0,"updateLabel");var j0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",F0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function $K(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Nt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Sn(e,t,mg(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>Sn(e,t,Ki(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${Ae} shows it beside the chat when it is built.`,run:o(()=>Sn(e,t,Ki(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o($K,"primaryAction");function HK(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(HK,"changeRows");function YK({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,g]=N(!1),[b,x]=N(!1),y=F(null),A=t.displayTitle||t.title,v=$K(e,t,u),E=!["failed","unbuilt","romChange\
d"].includes(t.state),k=t.card??null,w=n?.cover??t.cover,K=k?.complete&&(t.imageVersion?w:!0),R=!Nt(t),M=xc(t,{hardwareOn:l,busy:r});T(()=>{if(!m)return;let _=o(()=>[...y.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),P=o(L=>{y.current&&!y.current.contains(L.target)&&g(!1)},"onDown"),B=o(L=>{if(L.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(L.
key==="ArrowDown"||L.key==="ArrowUp"){let G=_(),I=G.indexOf(document.activeElement);L.preventDefault(),G[(I+(L.key==="ArrowDown"?1:G.length-1))%G.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),
window.addEventListener("mousedown",P),window.addEventListener("keydown",B),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",B)}},[m]);let C=o(async _=>{g(!1),x(!0);
try{await _()}finally{x(!1)}},"run"),S=o((_,P,B,{disabled:L=!1,why:G}={})=>f("button",{disabled:L,onClick:o(()=>{C(B)},"onClick"),role:"menuitem",title:G,type:"button",children:[a(j,{name:_,size:13}),
a("span",{children:P}),G&&L?a("em",{children:G}):null]},P),"item"),D=[...HK(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,E?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!M,why:M??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,R?S("comment-discussion","Open its chat",()=>Sn(e,t)):null,R&&!K&&h?S("sparkle",w?"Fini\
sh card":"Make cover art",()=>h(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Mn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(kr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,
children:[a(St,{label:v.title,children:f("button",{className:`main ${v.tone??"solid"}`,disabled:r||b||v.disabled===!0,onClick:o(()=>{C(v.run)},"onClick"),type:"button",children:[a(j,{name:v.icon,size:13}),
v.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${v.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(j,
{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:D}):null]})}o(YK,"GameActions");function QK({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(QK,"LayoutTag");function VK({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(VK,"DuplicateTag");var JK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function XK({game:e,job:t,deviceOp:n}){if(rt(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),Zr(t)]});let r=bc(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return gn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",L0(e.install.update)):r?s(JK[n.outcome]??"bad",r):null}o(XK,"ChangeTag");function z0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=Br(t),b=t.displayTitle||t.title,x=t.card??null,y=rt(n)||gn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),v=A&&!y,[E,k]=F0[t.state]??
(t.state==="unchecked"?[]:F0.unbuilt),w=k?fg(t,{kind:!1}):[],K=w[w.length-1];return f("article",{className:"cs-gcard",children:[a(cn,{disabled:!v,image:m,imageRef:h,pending:g,label:v?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:v,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:w.join(" · "),children:[k?f("span",{className:`cs-gst ${E}`,children:[a("i",
{}),k]}):null,a("span",{children:K}),a(XK,{deviceOp:s,game:t,job:n}),a(QK,{layout:t.layout}),a(VK,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(YK,{ctx:e,game:t,image:m,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(gc,{ctx:e,game:t,busy:y})]})]})}o(z0,"GameCard");var to=he(null),ZK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function W0(e){let t={
game:e,plan:null};to.set(t);let n;try{n=await Ge(ni,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ve(r,"delete games")}}if(to.get()===t){if(n?.ok!==!0){to.set(null),O.notify({kind:"error",message:n?.
error||"The game could not be read."});return}to.set({game:e,plan:n})}}o(W0,"askDelete");var U0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function eC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:ZK[e.code]??"Not now"}o(eC,"why");function q0({ctx:e}){let t=le(to),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{to.
set(null);let c=await Gn(e,ni,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&O.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=eC(l,n);return a(z,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[U0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):U0(l.part,
n.choices.length===1)},l.part)}):[];return a(kt,{open:!!t,onOpenChange:o(l=>{l||to.set(null)},"onOpenChange"),children:t?f(At,{className:"cs-delete",children:[a(ut,{children:a(ft,{children:`Delete ${r}\
?`})}),n?null:a(Ye,{quiet:!0,children:"Reading the game…"}),a(Ot,{children:[...i,a(z,{onClick:o(()=>to.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(q0,
"DeleteDialog");var $0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function tC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(tC,"lastFlashedLine");function vc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(vc,"Fact");function wc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(wc,"Notes");function nC(e){if(e.step==="finding")return a(Ye,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(wc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(z,{onClick:o(()=>{Ru(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:$0(t)},t.choice))}),a(wc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(vc,{label:"Version",value:t.version??"—"}),a(vc,{label:"Device",value:$0(t.device)}),
a(vc,{label:"ROM size",value:dt(t.sizeBytes,{unit:"KB"})}),a(vc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:tC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(wc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Ye,{children:"Re\
ading the game…"}),a(wc,{diagnostics:e.diagnostics})]})}o(nC,"body");function rC(e){let t=a(z,{disabled:e.step==="sending",onClick:yc,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(z,{onClick:o(()=>{ea(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(z,{disabled:e.step==="sendin\
g",onClick:o(()=>{O0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(rC,"actions");function Mu({surface:e}){let t=D0(),n=!!(t&&t.surface===e);return a(kt,{open:n,onOpenChange:o(
r=>{r||yc()},"onOpenChange"),children:n?f(At,{className:"cs-flash",children:[a(ut,{children:a(ft,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),nC(t),a(Ot,{children:rC(t)})]}):null})}
o(Mu,"FlashDialog");var oC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function sC(e,t,n){let r=t.expect?.baseline??{},s=e?eo(n,e):null;return!e||rt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(sC,"changedSince");function H0({ctx:e,jobs:t,games:n}){let r=Xi(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?sC(i,s,t):!1;T(()=>{s&&l&&Xr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Xr(e,s.id),d==="keep_mine"||!p)return;let u=await Gn(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&O.notify({kind:"error",message:u.error})},"choose");return a(kt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Xr(e,s.id)},"onOpenChange"),children:f(At,{className:"cs-dl-choice",children:[a(ut,{children:a(
ft,{children:"You edited this game"})}),a(Ot,{children:oC.map(([d,p])=>a(z,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(H0,"ChoiceDia\
log");var iC=66e4;function Y0(){let[e,t]=N(""),[n,r]=N(null),[s,i]=N(null),l=F(""),c=F(0);return{link:e,change:o(u=>{l.current=u,t(u),i(h=>h&&h.link!==u.trim()?null:h)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let h=++c.current,m;r(u);try{m={link:u,answer:await Ge(am,{link:u},iC)}}catch(g){m={link:u,error:Ve(g,"read game links")}}h===c.current&&(r(null),l.current.trim()===
u&&i(m))},"read"),review:s,close:o(()=>i(null),"close")}}o(Y0,"useLinkReview");function Q0({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return f("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(z,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(Q0,"LinkBox");function aC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(aC,"blocker");var lC=60,V0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function cC(e,t){return[...e].length>lC?"Too long":t.some(n=>V0(n)===V0(e))?"Taken":null}o(cC,"titleBlocker");var dC=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Pu({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Pu,"List");function pC({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Pu,{items:[...e.deleted,...n?[dC(n,"chat")]:[]],title:"Deleted"}),a(Pu,{items:e.replaced,title:"Replaced"}),a(Pu,{items:e.added,title:"Added"})]})}
o(pC,"Changes");function J0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);T(()=>h(new Set),[e]),T(()=>Wo("game\
s.removed",E=>{E?.left&&h(k=>new Set(k).add(E.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(E=>{i(null),n(E)},"choose"),b=o(async()=>{let E={plan:null};i(E);let k;try{k=await Ge(ni,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:Ve(w,"overwrite games")}}if(k?.ok!==!0){m(),O.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===E?{plan:k}:w)},"overwrite"),x=o(()=>[
a(ut,{children:a(ft,{children:`You already have ${l.title}`})},"head"),a(Ot,{children:[a(z,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(z,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(z,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let E=p?aC(
p):null;return[a(ut,{children:a(ft,{children:`Overwrite ${l.title}?`})},"head"),p?a(pC,{changes:d,plan:p},"changes"):a(Ye,{quiet:!0,children:"Reading the game…"},"reading"),a(Ot,{children:[a(z,{disabled:!p||
!!E,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:E??void 0,variant:"destructive",children:E?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:E})]}):"Overwrite"},"overwrite"),a(z,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let E=s.title.trim(),k=cC(E,c.taken.filter(R=>!u.
has(R.id)).map(R=>R.title)),w=!!E&&!k,K=o(()=>{w&&g({choice:"rename",holder:l.id,title:E})},"submit");return[a(ut,{children:a(ft,{children:"Rename"})},"head"),a(ka,{"aria-label":"Title",autoFocus:!0,onChange:o(
R=>i({title:R.target.value}),"onChange"),onFocus:o(R=>R.target.select(),"onFocus"),onKeyDown:o(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),K())},"onKeyDown"),value:s.title},"\
title"),a(Ot,{children:[a(z,{disabled:!w,onClick:K,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
z,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(kt,{open:!!(t&&d),onOpenChange:o(E=>{E||m()},"onOpenChange"),children:t&&d?a(At,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(J0,"ConflictDialog");var X0=[["game","Install game"],["game+source","Install game + source"]];function Z0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(Z0,"blocker");var _u=o(e=>dt(e,e<1e6?{unit:"KB"}:{}),"bytes");function uC(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
_u(n(t.mode)):null:[n("game")?_u(n("game")):null,r?`${_u(r)} with source`:null].filter(Boolean).join(", ")||null}o(uC,"sizes");function fC(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(fC,"findings");function ev({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=N(null),[c,d]=N(null),p=i?n[i.requestId]:null,u=Object.values(n).find(C=>C.kind==="install"&&C.game===t.id&&rt(C))??null,m=(t.alreadyInstalled??[]).find(C=>C.sameSource)??null,g=m?null:t.conflict??
null,b=m?.id??g?.holder.id,x=b?r.find(C=>C.id===b):null,y=x?eo(n,x):null,A=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",v=rt(p)||rt(y)||!!u;T(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let E=o(async(C,S={})=>{let D={source:t.source,commit:t.commit,mode:C,title:t.title,identity:t.id,...S},_=await Gn(e,lm,D);_.error?O.notify({kind:"error",message:_.error}):l({requestId:_.
job?.id??_.requestId,mode:C})},"install"),k=o((C,S,D,_)=>a("span",{title:D??void 0,children:a(z,{disabled:!!D||v||A,onClick:_,size:"sm",variant:C==="game"?"default":"outline",children:rt(p)&&i?.mode===
C?Zr(p):S})},C),"button"),w=!!m&&m.ref===t.source?.ref&&m.commit===t.commit,K=m?[w?k("installed","Installed","This version is installed.",null):k(m.mode,"Update",Z0(t.modes?.[m.mode]),()=>E(m.mode,{holder:m.
id}))]:X0.map(([C,S])=>k(C,S,Z0(t.modes?.[C]),()=>g?d(C):E(C))),R=w?[]:m?[m.mode]:X0.map(([C])=>C),M=t.containsCode&&R.includes("game+source")?f("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return f("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,f("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,uC(t,m),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:fC(t).map(C=>a("li",{children:C.message},C.message??C.code))}),f("div",{className:"cs-dl-actions",children:[...K,u&&!(rt(p)&&u.id===p.id)?f("span",{className:"cs-g\
st",children:[a("i",{}),Zr(u)]},"job"):null,M,a(z,{disabled:v,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(J0,{conflict:g,mode:c,onChoose:o(C=>{let S=c;d(null),E(S,{conflict:C})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(ev,"ReviewCard");async function Tu(e,t,n){let r=await Gn(e,t,n);r.error&&O.notify({kind:"error",message:r.error})}o(Tu,"changeGame");var tv=o(e=>({update:o(t=>Tu(e,gd,{id:t.id}),"update"),goBack:o(t=>Tu(e,sm,{id:t.id}),
"goBack"),reinstall:o(t=>Tu(e,gd,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function mC({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(mC,"Read");function hC({job:e}){return f("article",{className:"cs-gcard",children:[a(ms,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),Zr(e)]})})]})]})}o(hC,"Installing");function gC({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>eo(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(rt).map(s=>`${n[s.game]??s.title}: ${Zr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(gC,"Announcer");function nv({ctx:e,cards:t=[],games:n,jobs:r}){let s=Y0(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&rt(c)&&c.game!==i?.id);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[f("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(Q0,{review:s})]}),a(mC,{review:s}),i?a(ev,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(hC,{job:c},c.id))]}):null,a(H0,{ctx:e,games:n,jobs:r}),a(gC,{games:n,jobs:r})]})}o(nv,"Downloaded");function bC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(z,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(bC,"DeviceStrip");function rv({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Nu([e]),s=xc(e,{hardwareOn:t,busy:rt(e.job)||gn(r[e.id]??e.deviceOp)});return[a(Ks,{disabled:!!s,
icon:"desktop-download",run:o(()=>ea(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Mu,{surface:"bar"},"dialog")]}o(rv,"InstallButton");function xC({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(xC,"DeviceChip");function yC({games:e,ops:t}){let n=e.map(r=>[r,bc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(yC,"FlashAnnouncer");function vC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(j,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(vC,"NewGameCard");function wC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(I0,{ctx:e,path:t.data?.gamesDir},"folder"),m=tv(e),g=f(z,{onClick:c,size:"sm",variant:"default",children:[a(j,{name:"add",size:14}),"New game"]}),b=[a(Mu,{surface:"shelf"},"flash"),a(q0,
{ctx:e},"delete"),a(yC,{games:u??[],ops:r.ops},"announce")],x=o(v=>a(z0,{ctx:e,game:v,job:eo(n,v),changes:m,deviceOp:r.ops[v.id]??v.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:W0,onInstall:o(
E=>ea(E,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},v.id),"card"),y=a(nv,{ctx:e,cards:(u??[]).filter(v=>v.section==="downloaded").map(x),games:u??[],jobs:n},"downloaded"),A=s?a(vt,{children:s}):null;
return s&&!u?.length?[a(jl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:A}),a("div",{children:g})]},"err")]:u?u.length?
[a(jl,{title:"Your games",children:[a(xC,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),A?a("div",{role:"alert",children:A},"err"):null,f("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(v=>v.section!=="downloaded").map(x),
a(vC,{onNewGame:c},"new")]})]},"mine"),y,h,...b]:[a(bC,{hardwareOn:i,onSetUpDevice:d},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(vt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(z,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(T0,{})]},"e\
mpty"),y,...b]:[a(jl,{title:"Your games"},"head"),a(Ye,{quiet:!0,children:"Reading your games…"},"wait")]}o(wC,"GamesPage");function ov({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=hc(e.ctx,e.viaProfile,e.games.data?.games),s=Nu(e.games.data?.games);return G0(e.viaProfile),a(wC,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Un("games.coverRequested",{game:i,prompt:j0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(ov,"Games");var sv=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${te};letter-spacing:.1e\
m;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${te};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${Ue};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${te};margin:0\
}
.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${te};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column\
;
font:12px ${te};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var iv={id:"games",label:"Games",Page:ov,css:[B0,sv,R0,N0],register:E0,listens:{"games.removed":M0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[gc],"emulator.barActions":[rv]}};async function kc(e,t){let n=await e(om,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(kc,"readGameBuildStatus");function kC({game:e,open:t}){let n=Ee({queryKey:[W,"captures",e?.id??null],queryFn:o(()=>gt(nm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Fr,{children:Ve(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Fr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(kC,"Captures");function Ac({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===yt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(St,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(kr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Nt(t)?null:a(Ks,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(St,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(z,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(j,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(St,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(z,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(j,{name:"screen-full",size:14})})})})]},"bar"),a(kC,{game:t,
open:p&&i},"caps")]}o(Ac,"EmulatorBar");function Sc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(z,{onClick:n,size:"sm",
variant:"default",children:[a(j,{name:"refresh",size:14}),"Load the new build"]}),a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Sc,"OverPlayer");var av=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Ec(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Ec,"rngOf");var ct=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Tt=32;function lv(e){let t=Math.ceil(e.W/Tt)+1,n=Math.ceil((e.H+64)/Tt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Tt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Tt)),p=Math.max(0,Math.floor((l.y+64)/Tt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Tt));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(lv,"indexColliders");function To(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Tt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Tt)),d=Math.max(0,Math.floor((n.y-8+64)/Tt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Tt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(To,"near");function It(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
To(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?To(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)ct(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)ct(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(It,"physStep");function cv(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of To(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of To(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(cv,"solidAt");var Io=2,dv=1e3/60,AC=150,SC=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function EC(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Io),Math.ceil((i.right-n.left)/Io)])}return r}o(EC,"flatSpans");function pv({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",v="",
E="",k=null,w=null,K=null,R=0,M=null,C=null,S=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Io}px`);let D=o(()=>{k!==null&&l(k),k=null,K=null},"pause"),_=o(q=>{if(k=null,g()||
S()){D();return}R+=Math.min(100,q-(K??q)),K=q;let H=0;for(;R>=dv&&H<4;)y.step(),R-=dv,H++;H&&y.render(),k=i(_)},"frame"),P=o(()=>{if(w=null,g())return;let q={width:e.offsetWidth,height:e.offsetHeight};
if(q.width<40||q.height<40){D();return}let H=Math.ceil(q.width/Io),X=Math.ceil(q.height/Io),Q=!!e.querySelector?.('[data-at-flat="arrival"]'),Y=EC(e,t),ae=JSON.stringify(Y),ce=Wa(e,u),re=SC(ce.rgb);if(ce.
css!==E&&e.style.setProperty("--cs-at-bg",ce.css),E=ce.css,!y||y.W!==H||y.H!==X||A!==ae){let ke=y;if(y=n(s),y.build(H,X,{flat:Y}),A=ae,t.style.width=`${H*Io}px`,t.style.height=`${X*Io}px`,y.attach(t,re),
S())for(let Z=0;Z<90;Z++)y.step();ke&&Object.assign(y,{score:ke.score,coinsGot:ke.coinsGot}),(Q||ke?.arriving)&&(y.arrive(),y.arriving=Q),y.render()}else v!==re&&(y.setPalette(re),y.render());!!y.arriving!==
Q&&(Q&&y.arrive(),y.arriving=Q,y.render()),v=re,!S()&&k===null&&(k=i(_))},"sync"),B=o((q,H=!y)=>{g()||w!==null||M||(H?M=p(()=>{M=null,P()}):w=c(P,q))},"schedule"),L=o(()=>{M?.(),M=null,w!==null&&d(w),
w=null},"cancelSync"),G=o(()=>{(g()||S())&&D(),!M&&(L(),B(0))},"motionChanged"),I=o(()=>{if(g())D(),e.style.removeProperty("--cs-at-bg"),E="",C?.(),C=null;else if(!C){let q=h("data-at-flat",()=>B(AC)),
H=x(()=>B(0));C=o(()=>{q(),H()},"unwatchPage")}L(),B(0,!0)},"visibilityChanged"),U=b(I);return m?.addEventListener("change",G),I(),()=>{D(),L(),C?.(),U(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),m?.removeEventListener("change",G)}}o(pv,"runAttract");function fv(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of KC(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(fv,"buildSurfaces");function KC(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of To(e,e.sGrid,d))if(ct(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(KC,"standRuns");function CC(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of To(e,e.sGrid,c))if(ct(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(CC,"trimSpan");function Oo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Oo,"surfaceAt");function dr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=It(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:Oo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(dr,"simulate");function mv(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=It(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(mv,"trail");function Du(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=It(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Oo(e,r.x+10/2,r.y+28)}return null}o(Du,"landsFrom");var uv=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function hv(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of uv)r(dr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of uv)r(dr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(dr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(dr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(hv,"edgesFor");function Cc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Cc,"withoutMovers");function gv(e){Cc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,hv(e,t))})}o(gv,"buildEdges");function bv(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Go(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,K)=>K.y-w.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((w,K)=>{if(w>=e.gTop-1||K<0||K+2>=e.cols)return!1;for(let R=K;R<K+3;R++)if(!t(R,w)||e.at(R,w)!==0||e.at(R,w-1)!==0||e.at(R,w-2)!==0||e.
at(R,w+1)!==0||R>0&&e.at(R-1,w)!==0&&R===K||e.at(R+1,w)!==0&&R===K+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let K of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(x(h+w,K)){b={r:h+w,c:K};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let w=A;w<A+3;w++)e.grid[y*e.cols+w]=5;let v={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let E=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Tt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Tt));w++)for(let K=Math.max(0,Math.floor(v.x/Tt));K<=Math.min(E-1,Math.floor((v.x+v.w)/Tt));K++)e.oGrid[w*E+K].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!CC(e,k)){i.add(u.id);continue}e.surfaces.push(k),Cc(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,hv(e,w))}),l++}return l}o(bv,"connect");function Go(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Go,"shortest");function xv(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(xv,"firstEdge");function yv(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ct({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ct({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let v={x:A.x,y:A.y,w:12,h:16};if(i(v)||c(v))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Cc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let v=mv(e,A.tx,x.y,A.lx);if(!v)continue;let E=[],k=null;for(let C of v)(!k||Math.hypot(C.x-k.x,C.y-k.y)>=30)&&(E.push({x:Math.round(C.x)-6,y:Math.round(C.y)-8}),k=C);let w=E.slice(1,-1).filter(C=>!i(
{x:C.x,y:C.y,w:12,h:16}));if(w.length<3)continue;let K=Math.floor((w.length-Math.min(4,w.length))/2),R={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},M=d(w.slice(K,K+Math.min(4,w.length)),R);if(M){R.coins=
M,e.arcs.push(R);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(x=>x.length);b++){let x=m[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<h;A++){let v=b.l+A*y,E=v+y,k=E-v>=90&&t()<.6?3:2,w=30,K=t()<.25?52:0,R=(k-1)*w,M=v+R/2+t()*Math.max(
0,E-v-R);d(Array.from({length:k},(C,S)=>({x:Math.round(M+(S-(k-1)/2)*w)-6,y:b.y-22-K})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let E of e.surfaces)
b.x+6>=E.l-1&&b.x+6<=E.r+1&&E.y>=b.y+16&&(!y||E.y<y.y)&&(y=E);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ct(A,x))return!0;let v={...A,vy:-6.6};for(let E=0;E<90;E++){if(It(e,v,
!1),ct(v,x))return!0;if(v.vy===0&&E>2)break}return!1})}o(yv,"placeCoins");function vv(e,t,n,{flat:r=[]}={}){let s=Ec(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((_,P)=>_<0||_>=i||P<0||P>=l?0:d[P*i+_],"at"),u=o((_,P,B)=>{_>=0&&_<i&&
P>=0&&P<l&&(d[P*i+_]=B)},"set"),h=o(_=>c+_*24,"cellY"),m=o((_,P)=>P>=1,"free"),g=l-2;for(let _=0;_<i;_++)u(_,g,1),u(_,g+1,2);let b=new Uint8Array(i),x=o((_,P)=>{for(let B=Math.max(0,_);B<=Math.min(i-1,
P);B++)b[B]=1},"claim"),y=o((_,P)=>{for(let B=_;B<=P;B++)if(B<2||B>i-3||b[B])return!1;return!0},"open"),A=[],v=o((_,P,B)=>{for(let L=1;L<=B;L++)u(_,g-L,6),u(_+1,g-L,6);A.push({c:_,dir:P,h:B,x:_*24,y:h(
g-B),timer:60+Math.floor(s()*300)}),x(_-1,_+2)},"pipe");for(let[_,P]of r)x(Math.floor(_/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(v(i-3,-1,2),x(i-5,i-1));
let _=Math.floor(i/26);for(let P=0;P<_*3&&A.length<2+_;P++){let B=4+Math.floor(s()*(i-8));y(B-1,B+2)&&v(B,s()<.5?-1:1,2)}}let E=[];if(i>=14){let _=Math.max(1,Math.round(i/18));for(let P=0;P<_*6&&E.length<
_;P++){let L=3+Math.floor(s()*(i-6-2));if(y(L-2,L+2+1)){for(let G=L;G<L+2;G++)u(G,g,0),u(G,g+1,0);E.push({c0:L,c1:L+2-1}),x(L-2,L+2+1)}}}if(l>=9){let _=Math.floor(i/22);for(let P=0,B=0;P<_*6&&B<_;P++){
let L=2+Math.floor(s()*2),G=3+Math.floor(s()*(i-6-2*L));if(y(G-1,G+2*L)){for(let I=0;I<L;I++)for(let U=0;U<=I;U++)u(G+I,g-1-U,8),u(G+2*L-1-I,g-1-U,8);x(G-1,G+2*L),B++}}}if(l>=18){let _=Math.floor(i/30);
for(let P=0,B=0;P<_*8&&B<_;P++){let L=4+Math.floor(s()*Math.min(6,l/4)),G=4+Math.floor(s()*(i-9)),I=y(G-1,G+2);for(let U=1;U<=L+2&&I;U++)for(let q=G-1;q<=G+2;q++)(!m(q,g-U)||p(q,g-U)!==0)&&(I=!1);if(I){
for(let U=1;U<=L;U++)u(G,g-U,8),u(G+1,g-U,8);u(G-1,g-L,5),u(G+2,g-L,5),x(G-1,G+2),B++}}}let k=[],w=o((_,P,B=3)=>{for(let L=0;L<=B;L++)if(p(_,P+L)!==0&&L>0)return!1;return p(_,P)===0},"clear");{let _=[];
for(let P=g-3;P>=1;P-=3)_.push(P);_[_.length-1]>1&&_.push(1),_.forEach((P,B)=>{let L=B===_.length-1,G=(B%2?0:3)+Math.floor(s()*2),I="";for(;G<i;){let U=L?3+Math.floor(s()*3):3+Math.floor(s()*2),q=[];for(let re=G;re<
Math.min(i,G+U);re++)q.push(re);let H=o(re=>p(re,P-1)===0&&(P<2||p(re,P-2)===0),"head"),X=q.filter(re=>m(re,P)&&p(re,P)===0&&H(re)&&w(re,P,2)),Q=q.filter(re=>m(re,P)&&p(re,P)===0&&H(re)&&w(re,P,2)),Y=s();
(L||B===0)&&(Y=0);let ae=Y<.52?"ledge":Y<.84?"brick":"qline";ae===I&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(P>g-4||Q.length<3||Q.some(re=>!m(re,P+1)||p(re,P+1)!==0))&&(ae="ledge"),(ae==="brick"||ae===
"qline")&&Q.length<3&&(ae="ledge");let ce=!1;if(ae==="ledge")for(let re of X)u(re,P,5),ce=!0;else if(ae==="brick"){for(let ke of Q)u(ke,P,3);let re=Q[1+Math.floor(s()*(Q.length-2))];u(re,P,4),ce=!0}else if(ae===
"island"){for(let re of Q)u(re,P,1),u(re,P+1,2);ce=!0}else{for(let re=0;re<Q.length;re+=2)u(Q[re],P,4);ce=!0}ce&&(I=ae),G+=U+(ce?2+Math.floor(s()*2):1)}})}let K=[];if(e>=300&&l>=8)for(let _ of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),B=[];for(let I=3;I<g-3;I++)for(let U=0;U<P;U++){let q=_>0?i-1-U:U;(p(q,I)===5||p(q,I)===3)&&p(q,I-1)===0&&p(q-_,I-1)===0&&m(q,I-1)&&B.push([q,I])}if(!B.length)continue;
let[L,G]=B[Math.floor(s()*B.length)];u(L,G-1,7),K.push({c:L,r:G-1,x:L*24,y:h(G-1),timer:100+Math.floor(s()*200),dir:-_})}let R=null;if(i>=18){for(let _=i-5;_>i-11;_--)if(p(_,g)===1&&p(_,g-1)===0&&p(_+
1,g-1)===0){R={x:_*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let _ of E){let P=g-3,B=_.c0*24-40,L=(_.c1+1)*24-8+48;for(let G=Math.floor(B/24)-1;G<=Math.ceil(L/24);G++)for(let I of[P,P-1])p(G,I)===
5&&u(G,I,0);for(let G=Math.floor(B/24)-2;G<=Math.ceil(L/24)+1;G++)for(let I of[P-2,P-3])(p(G,I)===3||p(G,I)===4)&&u(G,I,5)}let M=[],C=[];for(let _=0;_<l;_++){let P=0;for(;P<i;){let B=p(P,_);if(B===1||
B===2||B===3||B===6||B===7||B===8){let L=P;for(;L+1<i&&[1,2,3,6,7,8].includes(p(L+1,_));)L++;M.push({x:P*24,y:h(_),w:(L-P+1)*24,h:24,kind:"tile"}),P=L+1}else if(B===4){let L={c:P,r:_,x:P*24,y:h(_),active:!0,
bump:0,reset:0};k.push(L),M.push({x:L.x,y:L.y,w:24,h:24,kind:"block",ref:L}),P++}else if(B===5){let L=P;for(;L+1<i&&p(L+1,_)===5;)L++;C.push({x:P*24,y:h(_),w:(L-P+1)*24,h:8,kind:"ledge"}),P=L+1}else P++}}
let S=[];for(let _ of E){let P=h(g-3);if(P<48)continue;let B=_.c0*24-40,L=(_.c1+1)*24-8,G={x:B,y:P,w:48,h:8,x0:B,x1:L,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(G),C.push(G)}let D={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:M,oneways:C,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:E,movers:S,cannons:K,flag:R,rng:s,groundY:h(g)};lv(D),fv(D),gv(D),D.steps=bv(D,m),yv(D,s),D.decos=[];for(let _=0;_<
i;_++){if(p(_,g)!==1||p(_,g-1)!==0)continue;let P=s();P<.22?D.decos.push({type:"bush",x:_*24,y:D.groundY}):P<.36?D.decos.push({type:"flower",x:_*24+4,y:D.groundY,ph:Math.floor(s()*60)}):P<.42&&D.decos.
push({type:"tree",x:_*24,y:D.groundY})}return D}o(vv,"buildLevel");var wv={pickGoal(e){let t=this.L,n=this.girl,r=Go(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=m&&x.y-m<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=It(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ct(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ct(l,x))&&!!Oo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Du(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Du(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Oo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Oo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=dr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Go(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Oo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=dr(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Go(t,c.id),e.pathsFrom=c.id);let h=xv(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let x=dr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=dr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=It(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ct(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ct(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var NC=[-1,1],BC=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],RC={bug:[20,15],spiny:[20,14],blob:[18,13]},kv={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=It(t,s,!1);if(c.wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=It(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=RC[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:It(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;cv(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ct(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!ct(c,d)||Math.abs(c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};ct(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let s=!1;for(let i of this.bullets)i.x+=i.vx,ct(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of NC)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of BC)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Av={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Nc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Av,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Av,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var MC=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Ou=MC.map(e=>[...e].reverse().join("")),PC=22,Bc=12,Rc=15,Gu=o(([e,t])=>[PC-1-e,t],"ngM"),Lu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Gu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Gu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Gu)},Sv=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],_C={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Cv(){return Array.from({length:40},()=>Array(30).fill("."))}o(Cv,"ngGrid");function pr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(pr,"ngPut");function na(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&pr(e,n+l,r+i,s[l])})}o(na,"ngStamp");function Fu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;pr(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Fu,"ngLine");function ra(e,t,n,r,s,i){
Fu(e,t,n,r,s,i),Fu(e,t+1,n,r+1,s,i)}o(ra,"ngThick");var Mc=o(e=>e*Math.PI/180,"ngRad");function Ev(e,t,n,r,s,i){let l=e+Math.sin(Mc(n))*s,c=t+Math.cos(Mc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Mc(
d))*i,ey:c+Math.cos(Mc(d))*i}}o(Ev,"ngLimb");function Nv(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Nv,"ngOutline");function Pc(e,t,n=()=>!0){let r=Cv();t(r),Nv(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Pc,"n\
gLayer");var Lo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Kv(e){let t=Cv(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(M=>{let[C,S]=e.legs[M];return{k:M,...Ev(n+(M==="f"?1:-2),i,C,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(M=>M.ey)):-e.lift;i+=c;for(let M of l)M.ky+=c,M.ey+=c;let d=e.lean||0,p=i-2,u=p-Sv.length,h=u+1,m=n-Bc+d,g=u-Ou.length+1+(e.lag||0),b=o(M=>{let C=n+d+(M==="\
f"?Lo.dx:-Lo.dx),[S,D]=e.arms[M];return{sx:C,...Ev(C,h+1,S,D,Lo.upper,Lo.fore)}},"arm"),x=o((M,C)=>{let S=Lo.thick?ra:Fu,D=Lo.ink||"W";S(M,C.sx,h+1,C.kx,C.ky,D),S(M,C.kx,C.ky,C.ex,C.ey,D),Lo.hand&&pr(
M,C.ex,C.ey+1,"W")},"drawArm"),y=o((M,C,S)=>{let D=Math.round(C.ex),_=Math.round(C.ey)+1;for(let P=-1;P<=(S?2:1);P++)pr(M,D+P,_,"K");pr(M,D,_-1,"K"),pr(M,D+1,_-1,"K")},"shoe"),A=Ou.slice(Rc),v=A.map(M=>M.
slice(0,Bc-1)),E=A.map(M=>".".repeat(Bc-1)+M.slice(Bc-1));na(t,v,m,g+Rc);let k=b("b");Pc(t,M=>x(M,k));let w=l[0];Pc(t,M=>{ra(M,n-2,i,w.kx,w.ky,"W"),ra(M,w.kx,w.ky,w.ex,w.ey,"W")}),y(t,w,!1),na(t,_C[e.
skirt||"still"],n-6,p),na(t,Sv,n-5+d,u);let K=l[1];if(Pc(t,M=>{ra(M,n+1,i+1,K.kx,K.ky,"W"),ra(M,K.kx,K.ky,K.ex,K.ey,"W")},(M,C,S)=>!(S==="K"&&C<i+1)),y(t,K,!0),na(t,Ou.slice(0,Rc),m,g),na(t,E,m,g+Rc),
e.blink)for(let[M,C]of Lu.open)pr(t,m+M,g+C,"W");if(e.eyes==="x"){for(let[M,C]of Lu.hurtW)pr(t,m+M,g+C,"W");for(let[M,C]of Lu.hurtK)pr(t,m+M,g+C,"K")}let R=b("f");return Pc(t,M=>x(M,R)),Nv(t),t.map(M=>M.
join(""))}o(Kv,"ngDraw");var TC=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Bv(){let e={};for(let[t,n]of Object.entries(TC))e[t]=Array.isArray(n)?n.
map(Kv):Kv(n);return e}o(Bv,"ngFrames");var Rv=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Mv=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Pv=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],ju=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],_v=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Tv=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],zu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Iv=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Dv=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Ov=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Gv=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Lv=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Fv=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],jv=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function mr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(mr,"canvas");function fr(e,t){let n=mr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(fr,"sprite");function IC(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(IC,"outlined");function ur(e,t){let n=fr(e,t);return[n,zv(n)]}o(ur,"pair");function zv(e){let t=mr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(zv,"flipped");var DC=Bv();function Uv(e){let t=Nc[e],n=o((i,l)=>{let c=i[0].length+2,d=fr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
IC(d,t.girlLine),[d,zv(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(DC).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Dv.map(i=>ur(i,t.bug)),bugFlat:ur(Ov,t.bug),spiny:Gv.map(i=>ur(i,t.spiny)),blob:Lv.map(i=>ur(i,t.blob)),blobFlat:ur(Fv,t.blob),bat:jv.map(i=>ur(i,t.bat)),bullet:ur(Mv,t.bullet),cannon:ur(
_v,t.cannon),coin:Rv.map(i=>fr(i,t.coin)),coinHud:fr(Tv,t.coin),wing:ur(Pv,t.wing),heart:fr(zu,{K:t.hud[0],R:t.hud[2]}),heartOff:fr(zu,{K:t.hud[0],R:t.hud[4]}),spark:Iv.map(i=>fr(i,{W:t.spark})),q:fr(
ju,{K:t.block[3]}),qHi:fr(ju,{K:t.block[2]})}}o(Uv,"makeSprites");var OC={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},GC={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},oa=new Map;function Wv(e,t){return oa.has(e)||(oa.size>300&&oa.clear(),oa.set(e,t())),
oa.get(e)}o(Wv,"remember");function _c(e,t){return Wv(`t|${e}|${t}`,()=>{let n=mr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(OC[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(_c,"pixelText");function qv(e,t){return Wv(`s|${e}|${t}`,()=>{let n=mr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=GC[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(qv,"smal\
lText");function $v(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=_c("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=_c("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=_c("DEMO PLAY",n.hud[3]),u=_c("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o($v,"drawHud");var LC=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),FC=[[3,3],[20,3],[3,20],[20,20]],jC=[[4,4],[19,4],[4,19],[19,19]],zC=[0,0,1,2,3],UC=[-6,-2,2,6],WC=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Hv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Nc[e],this.spr=Uv(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=mr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-
u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=mr(n,r),i=s.getContext("2d");{let m=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(LC);for(let x=0;x<r;x++){let y=x/r*m,A=Math.min(
m-1,Math.floor(y)),v=y-A;for(let E=0;E<n;E++){let k=A;A<m-1&&v>.78&&(k=(E+x)%2===0?A+1:A),A<m-1&&v>.9&&(k=A+1-((E+x*3)%4===0?1:0));let w=(x*n+E)*4,K=b[k];g.data[w]=K[0],g.data[w+1]=K[1],g.data[w+2]=K[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let v=-9;v<=9;v++)v*v+A*A<=81&&(v+4)**2+(A-2)**2>40&&i.fillRect(x+v,y+A,1,1)}}this.stars=[];let l=[];if(t.stars){let m=Math.round(n*r/1500);for(let g=0;g<
m;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((m,g,b,x,y,A)=>{i.fillStyle=A;for(let v=0;v<n;v++){let E=Math.round(g+m*(.5+.5*Math.sin(v*b+y))+m*.35*Math.sin(v*x+y*2));i.fillRect(v,c-E,1,E)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let m=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:m,i.fillRect(
g.x,g.y,1,1)}let p=this.tiles=mr(n,r),u=p.getContext("2d"),h=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(u,m.x,m.y);for(let m=0;m<
e.rows;m++)for(let g=0;g<e.cols;g++){let b=e.at(g,m),x=g*24,y=e.oy+m*24;b===1?this.drawGround(u,x,y,!h(e.at(g,m-1)),e.at(g-1,m)===0,e.at(g+1,m)===0):b===2?this.drawDirt(u,x,y,e.at(g-1,m)===0,e.at(g+1,
m)===0,m<e.gTop&&e.at(g,m+1)===0):b===3?this.drawBrick(u,x,y):b===5?this.drawLedge(u,x,y,e.at(g-1,m)!==5,e.at(g+1,m)!==5):b===8&&this.drawStone(u,x,y)}for(let m of e.pipes)this.drawPipe(u,m.x,m.y,m.h);
for(let m of e.cannons)this.drawCannon(u,m.x,m.y,m.dir);e.flag&&this.drawPole(u,e.flag);for(let m of e.decos)m.type==="bush"&&this.drawBush(u,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,p=d<48;e.fillStyle=p?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),p&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let p=0;p<24;p++){let u=Math.round(Math.sin(s*.12-p*.5)*1.5*(p/18));this.px(e,p<1?n.hud[0]:n.block[0],c+p,d+u,1,18-Math.floor(p/2)),this.px(e,n.hud[0],
c+p,d+u+18-Math.floor(p/2),1,1),this.px(e,n.hud[0],c+p,d+u-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[u,h]of FC)
this.px(e,n.block[3],c.x+u,d+h,1,1);let p=(s>>4)%6===0;e.drawImage(p?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[p,u]of jC)this.px(e,n.used[1],
c.x+p,d+u,2,2)}}for(let c of t.pits){let d=c.c0*24,p=(c.c1-c.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],d,u,p,this.H-u);for(let h=0;h<p;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,u,1,1);for(let h=0;h<
p;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,u+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=zC[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let p=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(p)-6),Math.round(l.y-10-22*Math.sin(p)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,p;this.arriving?p=d.cheer[s>>4&1]:l.stun>0?p=d.hurt:l.ground?l.cheerT>0?p=d.cheer[l.cheerT>>3&1]:l.landT>0?p=d.land:l.skidT>0&&l.vx!==0?p=d.skid:
l.vx!==0?p=d.run[Math.floor((l.dist||0)/3)%8]:p=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:p=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let u=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(p=d.jumpTop);let h=p[u>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(qv(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of UC)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||$v(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,
r,s,i)},drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of WC)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,s.ledge[2],t+i,n+4,2,2)}};var sa=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ec(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=vv(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Go(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let i=s.x+s.vx;(i<s.x0||i>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(It(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let i=this.parts[s];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(sa.prototype,wv,kv,Hv);var Yv={id:"platformer",css:[av],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=pv({host:e,canvasEl:r,
makeWorld:o(i=>new sa(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Tc=[Yv];var Qv=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Vv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Jv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${te};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vi\
sible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ue};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${Ue};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${Ue};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${te};letter-spacing:\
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ue};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${te};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-tex\
t-primary);
font:700 22px/1 ${Ue};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${te};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border\
:0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${Ue};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${te};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(-\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Xv=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
cursor:pointer;font:700 18px/.9 ${Ue};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${te};gap:7px;letter-spacing:.12em;\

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
display:inline-flex;font:400 11px/1 ${te};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgr\
ound:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${te};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${te};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:\
var(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Zv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${te};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--u\
i-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${te};letter-spacing:.08em}.cs-upd-\
relh
span{color:var(--ui-text-tertiary);font:11px ${te}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${te};letter-spacing:.14em;\

padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${te};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;heigh\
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
${te};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Ic="",Uu=new WeakMap,ew="hermretro-page-style";function qC(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[mc,Xv,Zv,Jv,Vv,...Tc.flatMap(n=>n.css??[]),...e.flatMap(
t),Qv].join("")}o(qC,"composeStyles");function tw(e){Ic=qC(e)}o(tw,"installPageStyles");function Dc(){return fe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Uu.get(e);if(!t){let n=e.
getElementById(ew);n||(n=e.createElement("style"),n.id=ew,e.head.appendChild(n)),t={count:0,node:n},Uu.set(e,t)}return t.node.textContent!==Ic&&(t.node.textContent=Ic),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Uu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Ic}):null}o(Dc,"PageStyle");var nw=he(!0),hr=he(0),ia=he({}),Oc=he({}),js=new Map,Gc=new Set,Wu=o(e=>`side:${e}`,"sideSurface"),rw=o(e=>`${W}.emulator.${e}`,"sideKey");var Lc=o((e,t)=>Oc.set({...Oc.get(),[e]:t}),"wait");function Fc(e,t){if(!t||typeof O.openWorkspace!="function")return!1;let n=rw(t.id),r=Wu(t.id),s=document.documentElement.dataset.shell==="portal";s?
Lc(t.id,!0):Et(r);try{let i=O.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(j,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(HC,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{js.delete(t.id),Lc(t.id,!1),Qt(r)},"onClose")});return js.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Lc(t.id,!1),Qt(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Fc,"openSideEmulator");function $C(e){let[t,n]=N(typeof ResizeObserver!=
"function");return T(()=>Kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o($C,"useOnScreen");function HC({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===yt,i=Wu(r),l=le(Bt),c=le(hr),[d]=N(()=>typeof O.
paneVisibility=="function"?O.paneVisibility(n):nw),p=F(null),u=$C(p),h=le(d)!==!1&&u,m=!!le(Oc)[r],g=l===i,b=g&&h&&!s;T(()=>{h&&(m||l===null)&&(Lc(r,!1),Et(i))},[l,h,m]),T(()=>()=>Qt(i),[]);let x=Ee({
queryKey:[W,"gameBuildStatus","side",r],queryFn:o(()=>kc(gt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=F({checking:b,tick:c}),A=x.data?.code==="NO_GAME";T(()=>Wo("game\
s.removed",Y=>Y?.id===r&&void x.refetch?.()),[r]),T(()=>{A&&!x.isError&&!x.isFetching&&js.get(r)?.()},[A,x.isError,x.isFetching]),T(()=>{let Y=y.current;y.current={checking:b,tick:c},b&&(!Y.checking||
c!==Y.tick)&&x.refetch?.({cancelRefetch:Y.checking})},[b,c]);let v=s?lo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[E,k]=N(0),[w,K]=N(null),[R,M]=N(!1),C=le(ia)[r]??null,S=F(C?.seq??
0),[D,_]=N(null);T(()=>{let Y=C?.seq??0;Y!==S.current&&(S.current=Y,K(null),k(ae=>ae+1))},[C?.seq]);let P=C?.note&&D!==C.seq?C.note:null,{player:B,opened:L}=Ns({scope:"side",id:r,reload:E,game:x.data?.
game,queryFn:o(async()=>(await Ft(tn,{id:r},3e4)).data,"queryFn"),enabled:g}),G=F(null),I=F(null),U=x.isError?null:Cs(x.data?.game,B.data),q=!!(g&&U&&w!==U),H=g&&B.data?.url?`${L}:${B.data.url}`:null,
X=En({ctx:e,frameKey:H,frameRef:G,onAnnotate:o(Y=>Ul(e,v,Y),"onAnnotate"),scopeRef:p,visible:g&&h}),Q=!!x.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Dc,{},"style"),...g?[a(Ac,{capturesOpen:R,ctx:e,focused:X.focused,game:v,hardwareOn:Q,onAsk:o(()=>Wl(e,v,X.snap),"onAsk"),onFull:o(()=>{I.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>M(Y=>!Y),"onToggleCaptures"),player:B},"bar"),P?f("div",{className:"cs-side-note",role:"note",children:[a(j,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>_(C.seq),"onClick"),title:"Dismiss",type:"button",children:a(j,{name:"close",size:12})})]},"note"):
null,a(Pn,{game:v,onRefresh:o(()=>k(Y=>Y+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(_n,{ctx:e,frameKey:H,frameRef:G,game:v,player:B,ready:X.frame.ready,stageRef:I,visible:!0,over:a(
Sc,{game:v,onLater:o(()=>K(U),"onLater"),onReload:o(()=>k(Y=>Y+1),"onReload"),rebuilt:q},"over")},"player")]:[a(jr,{onBring:o(()=>Et(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(HC,"SideE\
mulator");function ow({ctx:e,game:t,canMovePlayer:n}){let r=typeof O.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(z,{onClick:o(()=>{n()&&Fc(e,t)&&document.documentElement.dataset.shell==="portal"&&Vo("page",()=>O.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(j,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(ow,"SideEmulatorRow");function YC(e){let t=e?.name==="tool_call"?an(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==bi||e.error)return null;let n=Cn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(YC,"presentedGame");function sw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Gc.has(p))return!1;Gc.add(p);let u=ia.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return ia.set(
{...u,[t]:m}),Un("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),hr.set(hr.get()+1),i||ip()===t?!1:Fc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(sw,"presentGame");
var QC=vn();function iw(e){let t=QC(e,()=>{Gc.clear();for(let l of[...js.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?an(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Ch.has(p))hr.set(hr.get()+1);else if(p===bi){let u=YC(c);u&&sw(e,u,{fromBuild:u.buildConversation===!0||vi(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;hr.set(hr.get()+1);let p,u=s;try{p=(await Ft(Ca,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of m)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||vi(b.sessionId)||vi(b.conversationId);sw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(iw,"watchBuilds");function aw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=We(zr);return[a(Ac,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Pn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(aw,"Emulator");function lw({shell:e}){let{player:t}=e;return a(Sc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(lw,"EmulatorOverPlayer");var cw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${te};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:va\
r(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${te};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));posit\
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
margin:0 auto;max-width:560px;padding:24px}`;function VC({shell:e,canMovePlayer:t}){return a(ow,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(VC,"BelowPlayer");function JC({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(JC,"EmulatorBadge");var dw={id:"emulator",label:"Emulator",Page:aw,Badge:JC,pad:"flush",BelowPlayer:VC,OverPlayer:lw,css:[cw],register:iw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var la={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},ro=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Fo(e){if(!ro(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Fo,"d\
uration");var ca=o(e=>ro(e)?`$${e.toFixed(2)}`:"—","usd"),wt=o(e=>ro(e)?e.toLocaleString("en-US"):"—","count");function jc(e){return ro(e)?e<1e4?wt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(jc,"compact");function Dt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Dt,"batchTitle");var $u={gbdk:"GBDK",gbstudio:"GB Studio"},Ln=o(e=>ro(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),jt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Fo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ca},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:wt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:wt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:wt}],aa=o((e,t)=>ro(e.of(t))?e.of(t):null,"reported"),qu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),zc=o(e=>qu(e)===0,"isRanked");
function Hu(e,t){let n=t.filter(r=>zc(r)&&aa(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Hu,"best");function pw(e,t,n){let r=Math.max(0,...n.map(i=>aa(e,i)??0)),s=aa(e,t);
return s===null||r===0?0:s/r}o(pw,"share");function uw(e,t,n){let r=o(s=>aa(t,s),"value");return[...e].sort((s,i)=>qu(s)-qu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(uw,"boardOrder");
var fw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:ro(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function mw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>aa(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(jt[0]),usd:n(jt[1])}}o(mw,"totals");var XC=[{label:"\
Fastest",metric:jt[0]},{label:"Cheapest to finish",metric:jt[1]},{label:"Fewest mistakes",metric:jt[3]}],hw=o(e=>XC.map(({label:t,metric:n})=>({label:t,run:Hu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function gw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(ro(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(gw,"toolRows");function Yu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?la.stopped:
`${t} of ${e.runs.length} finished`}}o(Yu,"batchState");function Uc({batch:e}){let{state:t,told:n}=Yu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Uc,"BatchState");function Qu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ee({enabled:s,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Gf,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Qu,"useCover");function Wc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>at(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Wc,"run\
Labels");function zs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Qu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(cn,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?la[r.state]:"No game"})}o(zs,"RunCart");function Us({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(Vt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Us,"RunName");var qc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:la[e.state]??e.state}),"RunState");function $c({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Qu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=at(r.model);return a(
cn,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o($c,"StripCart");function bw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=us(),d=Dt(n),p=Ln(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a($c,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Uc,{batch:n})]})}o(bw,"BatchRow");function zt({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(zt,"useStoreChange");function Hc({target:e,store:t,reread:n,onDeleted:r}){let s=zt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Df,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(kt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(At,{children:[a(ut,{children:a(ft,{children:`Delete ${i.title}?`})}),a(Ot,{children:[a(z,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(z,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Hc,"useDeleteBatches");var ZC=8;function xw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),m=Hc({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;m.ask(u,x?Dt(x):`${u.length} batches`)},"askDelete"),b=d?[a(z,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(z,{disabled:u.
length<2||u.length>ZC,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(z,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(z,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(z,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(bw,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),m.dialog]})}o(
xw,"AllBatches");var eN=5,yw=212,tN=40,nN=6,rN=o(e=>Math.max(0,Math.min(nN,Math.floor((e+tN)/yw)-1)),"stacksThatFit");function oN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=us(),l=Dt(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,eN).map(c=>a($c,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Ln(n)}, ${Yu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Uc,{batch:n})]})]})}o(oN,"BatchStack");function vw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=F(null),[l,c]=N(5*yw);return T(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Kt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,rN(l)).map(d=>a(oN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(vw,"BatchShelf");var Vu="benchmark",sN=2e4,iN=3e3,ww=o(e=>Et(Vu,e),"takePlayer"),da=o(({onClick:e})=>f(z,{onClick:e,size:"sm",variant:"default",children:[a(j,{name:"play",size:14}),"Play"]}),"PlayButton");function kw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=le(Bt)===Vu,[d,p]=N(0),[u,h]=N(null),m=F(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};T(()=>()=>Qt(Vu),[]);
let b=F(c);T(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=N({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};T(()=>{let M=c;return M&&t.call(Uf,{store:n,batch:r.id,run:s.folder}).then(C=>({data:C?.
ok?C:{error:C?.error||"This game could not be played."}}),C=>({isError:!0,error:C})).then(C=>M&&y({attempt:d,...C})),()=>{M=!1}},[d,c]);let v=c&&A.data?.url?`${d}:${A.data.url}`:null,k=En({ctx:e,frameKey:v,
frameRef:m,visible:c}).frame.ready,w=o(()=>p(M=>M+1),"again"),K=F({heard:!1,wait:null});T(()=>{let M=K.current={heard:!1,wait:null},C=o(S=>{m.current&&S.source===m.current.contentWindow&&S.data?.cs===
Rt.LISTENING&&(M.heard=!0)},"listen");return window.addEventListener("message",C),()=>{window.removeEventListener("message",C),clearTimeout(M.wait)}},[v]);let R=o(()=>{let M=K.current,C=o(()=>{M.heard||
h(v),M.heard=!1},"judge");clearTimeout(M.wait),M.heard?C():M.wait=setTimeout(C,iN)},"onLoad");return T(()=>{if(!v||k)return;let M=setTimeout(()=>h(v),sN);return()=>clearTimeout(M)},[v,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(z,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Pn,{game:g,onRefresh:w,
player:A,refreshing:A.isFetching}),v&&u===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(da,{onClick:w})]})}):a(_n,{ctx:e,frameKey:v,frameRef:m,game:g,onLoad:R,player:A,ready:k,visible:!0})]})}o(kw,"PlayView");var aN=[1,2,3,4,5];function Yc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=zt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask($f,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:aN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Yc,"Stars");var Aw=o(e=>e.stopPropagation(),"keep"),lN={key:"time",down:!1};function cN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(pw(e,t,n)*100)}%`}})})]})}o(cN,"Measure");function dN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...jt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(j,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(dN,"Head");function pN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Aw,role:"cell",children:!i&&r.result?a(Yc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Aw,role:"cell",children:r.game?.playable?a(da,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(pN,"After");function Sw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=lN,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=jt.
find(v=>v.key===d.key),x=c?r:uw(r,b,d.down),y=new Map(jt.map(v=>[v.key,c?null:Hu(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(dN,{onSort:o(v=>p({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((v,E)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:o(()=>u(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&zc(v)?E+1:""}),a("span",{role:"cell",children:a(zs,{batch:n.id,label:s.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Us,{catalog:i,label:s.
get(v.folder),marks:l,run:v}),a(qc,{run:v})]}),...jt.map(k=>a(cN,{metric:k,off:!c&&!zc(v),run:v,runs:r,top:y.get(k.key)===v},k.key)),a(pN,{batch:n,label:s.get(v.folder),onPlay:h,refresh:m,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}o(Sw,"Board");var Ew="Other",Kw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],uN=o(e=>Kw.find(([,t])=>t.test(e))?.[0]??Ew,"kindOf"),fN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Cw(e){let t=gw(e);return[...Kw.map(([n])=>n),Ew].map(n=>({name:n,tools:t.
filter(r=>uN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>fN(n.tools.map(i=>i.counts[s])))}))}o(Cw,"toolKinds");var mN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function hN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(j,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:mN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(hN,"kindRows");function Nw({runs:e,labels:t,open:n=[],onOpen:r}){let s=Cw(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>hN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Nw,"ToolTable");function gN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=hw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(zs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(gN,"Verdicts");
function bN({batch:e,runs:t}){let n=mw(t),r=e.effort?Pr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Fo(n.seconds)],["Cost",
ca(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(bN,"Asked");function Bw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:x,again:y}){let A=zt(
{call:t.call,store:n,reread:x}),v=Hc({target:t,store:n,reread:x,onDeleted:h}),E=A.busy||v.busy,k=A.problem||v.problem,w=r.state==="running",K=ln(w),{runs:R}=r,M=R.filter(P=>!["waiting","running"].includes(
P.state)).length,C=w?R.map(P=>fw(P,K)):R,S=o(async()=>{await A.ask(Yf,{batch:r.id}),b()},"stop"),D=o(async()=>{let P=await A.ask(Lf,{batch:r.id});P&&await Mn(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),_=o(async()=>{let P=await A.ask(Ka,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:B,model:L})=>({provider:B,model:L})),effort:r.effort,turns:r.turns});P?y.started(P.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(z,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Dt(
r)}),a("span",{className:"cs-bm-note",children:Ln(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(M+1,R.length)}\
 of ${R.length}`:r.state}),w?a(z,{disabled:E,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(z,{disabled:E,onClick:D,size:"sm",variant:"outline",children:"Export"}),w?null:a(z,{disabled:E,
onClick:o(()=>v.ask([r.id],Dt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(z,{disabled:E||y.off,onClick:_,size:"sm",variant:"default",children:"Run again"})]})]}),a(bN,{batch:r,
runs:C})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(gN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(Sw,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:x,running:w,runs:C,sort:c.sort,store:n,target:t}),w?null:a(Nw,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:R}),v.dialog]})}o(Bw,"BatchView");var xN="custom";function Qc(e){let t=Ee({...Fa(Fe(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==xN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Qc,"useCatalog");var Mw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Pw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function yN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(jt.map(c=>[c.key,
Mw(l.map(c.of).filter(Pw))])),rating:Mw(i.map(c=>c.rating).filter(Pw))}})}o(yN,"modelRows");var vN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function _w({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ee({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Of,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=pe(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=pe(()=>yN(c??[]),[c]),p=pe(()=>Wc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(z,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Dt(m)}),a("span",{className:"cs-bm-note",children:Ln(m)}),a("span",{className:"cs-bm-note",children:$u[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...jt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Us,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:$u[m.kind]},"kind")]})}),a("td",{children:`${wt(m.finished)} of ${wt(
m.runs)}`}),...jt.map(g=>a("td",{className:vN(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Ye,{quiet:!0,children:"Reading the batches…"},"wait")]}o(_w,"CompareVie\
w");var Tw=o((e,t)=>e.map((n,r)=>a(Jt,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Iw({items:e,running:t}){let n=rr(e);return n.flatMap((r,s)=>{let i=Ii(r,null),l=t&&
s===n.length-1;return[...Tw(i.intro,`i${r.key}`),i.entries.length||l?a(ji,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Tw(i.outro,`o${r.key}`)]})}o(Iw,"SimpleChat");var wN=6,kN=600,AN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Ju=o(e=>e<10?`${e.toFixed(1)} s`:Fo(e),"stepSeconds");function SN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(SN,"sentCode");function EN(e){let t=Cn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(EN,"returnedCode");function KN(e){let t=e.split(AN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(KN,"colored");function Dw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,wN).join(`
`).slice(0,kN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?KN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Dw,"Clamped");var Ow=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Gw=xr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},m=SN(e,h.args),g=pe(()=>typeof h.returned=="string"&&h.returned?EN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(ps,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Ju(d)}`}):null,g?a("span",{children:`returned ${jc(r??n.length)} characters`}):null]}),a(Ow,
{label:"Sent",children:m?a(Dw,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Ow,{label:"Returned",children:a(Dw,{bad:l==="failed",code:g,more:b})}):null]})});var CN=[];function NN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Co,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(So,{assets:CN,named:!0,tool:e}),a(Gw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(NN,"stepView");function BN(e){return a(Co,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Ju(e.took)}`}):null]})},`call${e.number}`)}o(BN,"callView");function RN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>NN(s,n,r)):e.kind==="call"?BN(e):e.kind==="thought"||e.
kind==="assistant"?a(Co,{at:e.at,since:n,children:a(Vl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(RN,"itemView");function Lw({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>RN(s,i,n,r))})})}o(Lw,"TechnicalChat");var MN=2e3,PN=200,_N=32e3,TN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function IN(e){let{message:t,notLoaded:n}=ye(e);return n||e?.code===4007||TN.test(t.trim())}o(IN,"ref\
used");function DN(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=F(e.call),d=F({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,T(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:PN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),m=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(IN(x)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(MN*2**m,_N)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(DN,"useChatRows");var Fw=[["s\
imple","Simple"],["technical","Technical"]],ON=Fw.map(([e])=>e);function jw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=DN(e,t,n),d=pe(()=>Xn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=N("simple"),m=F(null),g=F(!0);return fe(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Fw.map(([b,x],y)=>a("button",{...Mi(ON,u,y,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Iw,{items:d,running:n}):a(Lw,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(jw,"LiveChat");async function GN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(hd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(GN,"readStored");function zw({target:e,store:t,batch:n,run:r}){
let s=F(e.call);s.current=e.call;let i=pe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ee({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>GN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=pe(()=>c?Xn(c.messages,!1,null,!0,!0):null,[c]),p=Me(async u=>{let h=await s.current(hd,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:an(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(zw,"useStoredChat");function LN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(LN,"clockAt");var FN=o(e=>_t({name:e})[1],"words");function Uw({target:e,store:t,batch:n,run:r}){let s=Ee({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Jf,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Uw,"useTimeline");function Ww({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:LN(t.at)}),a("span",{children:FN(t.tool)}),t.calls>1?a("small",{children:`×${wt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${wt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${wt(e.more)} more`}):null]}):null}o(Ww,"Timeline");var jN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],qw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),wt(n)]),"byUse"),jo=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Xu({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Xu,"List");function zN({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(jo,{label:"Time",value:Fo(t)}),a(jo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ca(e.cost?.usd)}),a(jo,{label:"Model calls",value:wt(e.calls)}),a(jo,{label:"Tool calls",value:wt(e.tool_calls)}),a(jo,{bad:e.tool_errors>0,label:"Mistakes",value:wt(e.tool_errors)}),a(jo,
{label:"Builds",value:wt(e.builds)}),e.kind?a(jo,{label:"Made with",value:bp[e.kind]}):null]})}o(zN,"Facts");function $w({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Fe(),m=zt({call:e.call,store:t,reread:u}),g=Uw({target:e,store:t,batch:n.id,run:r}),b=zw({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,v=ln(y),E=o(
async()=>{await m.ask(Ff,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[W,"games"]}),p())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=qw(A?.tools),
K=qw(g?.errors),R=a(Ww,{data:g}),M=[r.game?.playable?a(da,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(z,{disabled:m.busy||r.kept,onClick:E,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(z,{onClick:o(()=>Nn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(z,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Dt(n)} · ${Ln(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(zs,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Us,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
qc,{run:r}),x?a(Yc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),M.length?a("div",{className:"cs-bm-bar",children:M}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),A?a(zN,{numbers:A,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(jw,{
fallback:R,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):R,f("aside",{className:"cs-bm-side",children:[A?a(Xu,{label:"Tokens",rows:jN.map(([C,S])=>[C,jc(A.tokens?.[S])])}):
null,w.length?a(Xu,{label:"Tools",rows:w}):null,K.length?a(Xu,{label:"Mistakes",rows:K}):null]})]})]})}o($w,"RunView");var UN=600,WN=new Set(["STORE_CHANGED","FLAG_OFF"]),pa={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Hw=o(e=>Object.keys(pa).find(t=>pa[t].fields.includes(e)),"groupOf"),qN={prompt:null,text:"",models:[],
effort:"high"},Zu=new Map;function $N(e,t){let n=new Set,r=new Set,s={...qN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(w=>w())},"show"),v=o(w=>{let K=JSON.stringify(s.models);for(let[R,{fields:M}]of Object.entries(pa))r.has(R)||(s={...s,...Object.fromEntries(M.filter(C=>C in w).
map(C=>[C,w[C]]))});g+=JSON.stringify(s.models)===K?0:1},"refresh");async function E(){if(u){h=!0;return}if(p||!c||!r.size)return;let w=[...r],K=Object.fromEntries(w.flatMap(C=>pa[C].fields.map(S=>[S,
s[S]]))),R=[];r.clear(),u=!0,h=!1;try{let C=await c(Vf,{store:e,...K});if(C?.ok){i=null,R=w.filter(D=>!pa[D].kept(C.setup,K));let S=g;v(Object.fromEntries(Object.entries(C.setup).filter(([D])=>!w.includes(
Hw(D))))),b=g===S?b:Date.now()}else R=w,WN.has(C?.code)?(p=!0,d()):i=C?.error||"The benchmark could not be saved.";A()}catch{R=w}finally{u=!1,x=Date.now()}let M=r.size>0||h;R.forEach(C=>r.add(C)),M&&E()}
o(E,"send");let k=o(()=>{clearTimeout(y),y=setTimeout(()=>{E()},UN)},"later");return{get:o(()=>l,"get"),listen:o(w=>(n.add(w),()=>n.delete(w)),"listen"),change:o(w=>{m+="prompt"in w?1:0,Object.keys(w).
forEach(K=>r.add(Hw(K))),s={...s,...w},A(),k()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(y),E()},"flush"),reach:o((w,K)=>{c=w,d=K},"reach"),answered:o((w,K)=>{p=!1,!u&&K>x&&(v(w),
A()),r.size&&k()},"answered")}}o($N,"makeDraft");function Yw(e,t){let n=JSON.stringify([e,t.store]);return Zu.has(n)||Zu.set(n,$N(t.store,t.setup)),Zu.get(n)}o(Yw,"draftFor");function ua({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
j,{name:"check",size:13}):null},"tick"),r]})}o(ua,"MenuChoice");var ef="[role^=menuitem]";function Vc(){let[e,t]=N(!1),n=F(null),r=F(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return T(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(ef))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Vc,"usePop");var Jc=o(e=>e.target.matches(ef)?Cl(e,e.currentTarget,ef):null,"menuKeys");function Qw({effort:e,onChange:t}){let n=Vc(),r=Pr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(j,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Jc,role:"menu",children:Pr.map(([i,l])=>a(ua,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Qw,"EffortMenu");function Vw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Sl(e),d=F(null),{providers:p}=t,u=pe(()=>Ir(p),[p]),h=pe(()=>new Set(n.map(g=>Dr(g.provider,g.model))),[n]),m=El(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Kl,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Ri(()=>{}):null,onStar:c,picked:o(g=>h.has(Dr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Vw,"ModelPanel");var HN=80;function Xc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=Vc(),[g,b]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;T(()=>{m.open||(b(null),h())},[m.open]);let v=o(async R=>{let M=m.opening(),C=await R;M()?C&&m.close():h()},"answered"),E=o((R,M)=>{v(p(R,M))},"save"),k=o(R=>{m.close(),d(R)},"\
choose"),w=o((R,M,C)=>f("button",{disabled:M,onClick:C,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),K=g===null?[n?w("Save changes",A||!r||!s,()=>E(
n.name,n.id)):null,w("Save as new",A||!r,()=>b("")),n?w("Delete",A,()=>{v(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:HN,onChange:o(
R=>b(R.target.value),"onChange"),onKeyDown:o(R=>{R.key==="Enter"&&g.trim()&&!A&&E(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(z,{disabled:A||!g.trim(),onClick:o(()=>E(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(j,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:Jc,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(R=>a(ua,{disabled:A,on:R.id===n?.id,onClick:o(()=>k(R.id),"onClick"),children:R.name},R.id)),a(ua,{disabled:A,on:!n,onClick:o(()=>k(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),K,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Xc,"SavedMenu");var Jw=24,YN=6,Zw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(j,{name:"warning",size:12})}),"NotAvailable"),Xw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function QN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=at(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Zw,{}):a(Vt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(j,{name:"close",size:11})})]})}o(QN,"ModelChip");function e1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=zt({call:l,store:n.store,reread:c}),[m,g]=N(!1),b=F(null),[x,y]=N(null),A=n.lineups!==null&&n.asked>=s.alone,v=A?p.find(S=>x?S.id===x.id:Xw(S.models,
u))??null:null;T(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let E=pe(()=>Ir(i.providers),[i.providers]),k=o(S=>{let D=u.filter(_=>_.provider!==S.provider||_.model!==S.model);(D.length<u.length||u.length<
Jw)&&(y({id:v?.id??null}),r.change({models:D.length<u.length?D:[...u,S]}))},"toggle"),w=o(async(S,D)=>{let _=await h.ask(zf,{id:D,name:S,models:u});return _&&(d({lineups:_.lineups}),y({id:_.lineup})),
!!_},"save"),K=o(async()=>{let S=await h.ask(jf,{id:v.id});return S&&(d({lineups:S.lineups}),y({id:null})),!!S},"remove"),R=o(S=>{let D=p.find(_=>_.id===S);y({id:D?.id??null}),D&&r.change({models:D.models})},
"choose"),M=o(S=>E.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),C=o(S=>`${S.provider}:${S.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,YN).map(S=>a("i",{children:a(Vt,{className:"cs-bm-chip-mark",letters:M(S),slug:S.
provider})},C(S)))},"marks"):null,u.every(i.available)?null:a(Zw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(j,{name:"chevron-down",
size:12},"more")]},"pill"),a(kt,{open:m,onOpenChange:g,children:m?f(At,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ut,{children:a(ft,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Xc,{busy:h.busy,changed:v?!Xw(v.models,u):!0,chosen:v,items:p,off:!A,onChoose:R,onClosed:h.forget,onDelete:K,onSave:w,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(z,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(QN,{mark:M(S),missing:!i.available(S),onRemove:o(()=>k(S),"onRemove"),pair:S,provider:i.providers.find(D=>D.slug===S.provider)},C(S)))}),a(
Vw,{catalog:i,ctx:e,full:u.length>=Jw,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(e1,"ModelsBox");var VN=8e3;function t1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=zt({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),x=await c.
ask(qf,{id:g,name:m,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(Wf,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Xc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:VN,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(t1,"PromptBox");function n1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ka,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(z,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(j,{name:"play",size:13}),"Run"]})}o(n1,"RunBox");function r1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Yw(t.key,n),c=le(l),d=Qc(t),p=zt({call:t.call,reread:r,store:n.store});return T(()=>l.reach(t.call,r)),T(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),T(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(t1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
e1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Qw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(n1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(r1,"Setup");function o1(){let e=Be(),t=ht(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new wn;if(Be()!==e)throw new Error(
"The connection changed.");return n?O.requestProfile(n,s,i):O.request(s,i)},"call")}}o(o1,"benchmarkTarget");var s1=2e3,Zc="plugin.hermretro.benchmark";function i1({target:e,store:t,open:n}){let r=Ee({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Qf,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?s1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ee({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Hf,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?s1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");T(()=>typeof O.
onEvent=="function"?O.onEvent(Zc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return T(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(i1,"useWatch");var JN=o(()=>ao().replaceAll("-","").slice(0,16),"requestId");function XN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[m,g]=N(!1),[b,x]=N({}),y=F(
null),[A]=N(()=>Date.now()),v=Qc(t),E=pe(()=>Ir(v.providers),[v.providers]),{history:k,batch:w,refresh:K}=i1({target:t,store:n.store,open:l?.batch??null}),R=k.data?.ok?k.data.batches:null,M=R?.find(Q=>Q.
state==="running")??null,C=!!R&&k.dataUpdatedAt>=A;T(()=>{l===void 0&&C&&c(M?{batch:M.id}:null)},[l,C,M]);let S=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,D=S&&l.run?S.runs.find(Q=>Q.folder===
l.run):null,_={catalog:v,marks:E,store:n.store,target:t},P=o(Q=>(y.current?.asked!==Q&&(y.current={asked:Q,request:JN()}),y.current.request),"requestFor"),B=o(Q=>{y.current=null,K(),c({batch:Q.id})},"\
started"),L=o(Q=>{c(null),h(Q)},"compare"),G=o(Q=>{c(Y=>Y&&Q.includes(Y.batch)?null:Y),p(Y=>Y&&Q.includes(Y.batch)?null:Y),h(Y=>Y?.some(ae=>Q.includes(ae))?null:Y)},"close"),I=o(Q=>{K(),G(Q)},"left");
T(()=>typeof O.onEvent=="function"?O.onEvent(Zc,Q=>Q?.payload?.deleted&&G(Q.payload.batches??[Q.payload.batch])):void 0,[]),T(()=>{R&&!R.length&&g(!1)},[R]);let U=pe(()=>Wc(S?.runs??[],v),[S,v]),q=m?"\
All batches":"Benchmark",H=d&&S?.id===d.batch?S.runs.find(Q=>Q.folder===d.run):null,X=o(Q=>{ww(()=>p(null)),p({batch:S.id,run:Q})},"onPlay");if(H)return a(kw,{..._,back:D?U.get(D.folder):Dt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:H},`play ${H.folder}`);if(D)return a($w,{..._,batch:S,label:U.get(D.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:X,refresh:K,reread:r,run:D},"run");
if(S)return a(Bw,{..._,again:{off:!!M,requestFor:P,started:B},arranged:b.batch===S.id?b:{},back:q,batch:S,ctx:e.ctx,labels:U,onArrange:o(Q=>x(Y=>({...Y.batch===S.id?Y:{},...Q,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:I,onPlay:X,onRun:o(Q=>c({batch:S.id,run:Q}),"onRun"),refresh:K,reread:r},"batch");if(u&&!l)return a(_w,{..._,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){
let Q=w.data?.error||w.error?.message;return Q?[a("div",{className:"cs-bm-top",children:a(z,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${q}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Q},"note")]:[i,a(Ye,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&R?.length?a(xw,{batches:R,onBack:o(()=>g(!1),"onBack"),onCompare:L,onDeleted:I,onOpen:o(
Q=>c({batch:Q}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(yr,{id:"platformer"},"level"),i,a(r1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:C,
running:!!M,requestFor:P,started:B,refresh:K}},"setup"),R?.length?a(vw,{batches:R,onAll:o(()=>g(!0),"onAll"),onOpen:o(Q=>c({batch:Q}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(XN,"Views");var tf=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function a1({shell:e}){let t=Fe(),n=o1(),r=[W,"benchmark",n.key],s=Ee({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(If),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(T(()=>typeof O.onEvent=="function"?O.onEvent(Zc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return tf(a(XN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?tf([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):tf([i,a(Ye,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(a1,"Benchmark");var l1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${te};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-r\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${te};lette\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${te}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${te};text-align:right}.cs-bm-play{display:flex;flex-dir\
ection:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${te};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-te\
rtiary);
font:12px ${te}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var c1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${te};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${te};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:a\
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${te}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pr\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${te};min-height:24px;padding:5px 9px}.cs-bm-kind-tool\

code{color:var(--ui-text-tertiary);font:11.5px ${te};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked\
{
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var d1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${te};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-temp\
late-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${te};padding:3px 0;text-a\
lign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${te};gap:\
14px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${te};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:i\
nherit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${te};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,\
var(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var ZN="96px",eB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",tB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",p1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${eB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${tB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${ZN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${te};justify-co\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var u1={id:"benchmark",label:"Benchmark",Page:a1,pad:"flush",css:[l1,p1,c1,d1],flag:"benchmark"};var nf=[A0,iv,dw,u1];var f1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),m1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var nB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),rB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),h1=/^[a-z][a-z0-9-]*$/,oB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Ws=o(e=>typeof e=="function","isFunction");function sB(e,t=f1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!h1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Ws(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...g1(l,d,
nB,n,t,u).map(m=>({...m,owner:l.id}))),!Ws(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!h1.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Ws(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...g1(m??{},g,rB,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!oB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Ws(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Ws))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(sB,"pageProblems");function g1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Ws(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(g1,"describe");function iB(e,{events:t,slots:n}){let r=sB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(iB,"wirePages");var rf=iB(nf,{events:ei,slots:zd});tw(nf);var b1=rf.pages,of=o(e=>b1.find(t=>t.id===e)??null,"pageById");function x1(e,t=b1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(x1,"visiblePages");var aB=vn();function y1(e){let t=aB(e);for(let n of rf.
registers)n(e);for(let{name:n,fn:r}of rf.listeners)t.add(ei.on(n,s=>{t.active()&&r(s,e)}))}o(y1,"startPages");var ed=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var zo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],lB=["games","benchmark"],td=Object.fromEntries(zo.map(e=>[e.id,lB.includes(e.id)?"keep":"delete"])),cf=o(
e=>zo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ma(e){return e?.route?.connectionId||O.activeConnectionId?.()||"local"}o(ma,"connectionOf");function df(){try{return O.
state.profile?.get?.()??null}catch{return null}}o(df,"appProfile");var fa="resetDone",af=["history","logs","games","benchmark","chats","settings","toolchain"],cB=6e5,lf=o(e=>zo.find(t=>t.id===e)?.label??
e,"label");function v1(e,t={},n=zo){let r={...e},s={};for(let{id:c}of zo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(v1,"settleChoices");function pf(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...af.filter(t).map(n=>({id:n,label:lf(n)})),...t("profile")?[{id:"profile",label:lf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(pf,"resetSteps");
async function dB(e,t){if(typeof O.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await O.deleteProfile(e.route??Ce),wm(
t,e.route)}o(dB,"deleteStudioProfile");async function sf(e,t,n={}){let r=await Xt(e,gm,{part:t,...n},cB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${lf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(sf,"backendPart");function w1(e){let t=je(e,fa);return t&&typeof t=="object"?t:null}o(w1,"pendingReset");function uf(e){we(
e,fa,null)}o(uf,"forgetReset");function pB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ma(t)}o(pB,"sameInstall");async function k1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Be(),h=pf(t),m=new Set,g=o(()=>cf(d).filter(y=>!m.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of h.entries()){p(y);try{if(A.id!=="update"&&!m.has("profile")){let v=await hn(i);if(v.length)throw new Error(Ds(v,"reset hermretro"))}if(A.
id==="stop")await sf(s,"stop",{parts:h.map(v=>v.id).filter(v=>af.includes(v))});else if(af.includes(A.id))b.deleted+=await sf(s,A.id);else if(A.id==="profile")await dB(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ce&&(b.ambient="default"),l&&await sf(l,"links");else if(l){let v=je(e,mn);if(v&&!pB(v,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let E=o(k=>we(e,mn,{at:Date.now(),error:k,connectionId:ma(l),profile:l.profile}),"mark");we(e,fa,b),b.update=await oc({install:l,resume:!!v,studio:x?null:i,busy:o(
()=>hn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>E(null),"installed"),refused:o(()=>we(e,mn,null),"refused"),remember:o(k=>{we(e,mn,null),we(e,Hr,{...k,
from:c}),we(e,fa,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&E(b.update.error??null)}}catch(v){b.failed={step:A.label,error:String(v?.message??v)},b.deleted+=
v?.removed??0,v?.partly&&(m.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(m.add(A.id),b.kept=g())}return b.update&&we(e,fa,b),b}o(k1,"runReset");var ff=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],S1="reset",nd=o(e=>e.typed.trim().toLowerCase()===S1,"typedReset");function uB(e,t){let n=t[e]??{},r=n.bytes>0?dt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(uB,"detail");function fB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[uB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Kf,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:ff,sizing:"equal",value:e.choices[n]})})]},n))})}o(fB,"Choose");function A1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:zo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?dt(r[i].bytes):
"")})]},i))})]})}o(A1,"Column");function mB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(A1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(A1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:S1})]}),a(ka,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(mB,"Confirm");function hB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(j,{name:"check",size:13}):n===e.step?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(hB,"Steps");function gB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(gB,"versionLine");function bB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",dt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",gB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(bB,"Done");function xB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(j,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(fB,{reset:e});case"confirm":return a(mB,{reset:e});case"running":return a(hB,{
reset:e});default:return a(bB,{reset:e})}}o(xB,"body");function yB(e){let t=a(z,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(z,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(z,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(z,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(z,{disabled:!nd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(z,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(yB,"footer");var vB={running:"Resetting hermretro",done:"hermretro is reset"};function rd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(kt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(At,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ut,{children:a(
ft,{children:n?"The reset stopped":vB[e.phase]??"Factory reset hermretro"})}),xB(e),a(Ot,{className:"cs-rst-foot",children:yB(e)})]})})}o(rd,"ResetDialog");var wB="No studio profile",kB="Not made by hermretro";async function mf(e,t){let r=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).find(s=>Je(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(mf,"profileOn");async function E1(e,t,n=[]){let s=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Je),
i=[...new Set([Ce,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await mf(l,e);if(c)try{let d=await Xt(c,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(E1,"\
statusOn");async function K1(e){let t;try{t=await Xt(e,bd,{},12e4)}catch(n){throw ye(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(K1,"readPlan");async function AB(){let e=ma({route:null}),t=df(),n=await E1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ce?s:await mf(Ce,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await K1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await E1(e,t,[Ce]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await K1(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await mf(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Xt(g,bd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?kB:wB,y=!!h?.linked||h?.profile===
Ce;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof O.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(AB,"readContext");
function od(e){let t=Fe(),[n,r]=N(()=>{let A=w1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=N(td),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=cf(u?.parts),m=v1(s,u?.locked,h);T(()=>{
if(n.phase!=="loading")return;let A=!0;return AB().then(v=>A&&r({phase:"choose",context:v}),v=>A&&r({phase:"failed",error:String(v?.message??v)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";T(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&Xt(A,Ct,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(E=>({...E,version:v.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=pf(m.choices);r(E=>({...E,phase:"running",steps:A,step:0})),rn(!0);let v;try{v=await k1({ctx:e,choices:m.choices,...u,onStep:o(E=>r(k=>({...k,step:E})),"onStep")})}finally{rn(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:uo})}r(E=>({...E,phase:"done",summary:v}))},"run"),x=o(()=>{n.phase!=="running"&&(uf(e),i(td),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(A&&ma({route:null})!==A||v&&df()!==v)throw new Error("Hermes is on another connection now.");await O.restartGateway()!==!1&&(uf(e),await rc())}catch(A){
O.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((A,v)=>{p(""),i(E=>({...E,[A]:v}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(td).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof O.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(od,"useReset");function C1({ctx:e}){let t=od(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:ed}),a(yu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(wf,{title:"Factory reset",action:a(z,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(rd,{reset:t})]})}o(C1,"SettingsPage");var N1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var B1={hermes:N1};var M1="background",sd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],R1=he(null);function SB(e){let t=je(e,M1);return sd.some(n=>n.id===t)?t:sd[0].id}o(SB,"storedLook");function id(e){
let t=le(R1)??SB(e),n=Me(r=>{e.storage.set(M1,r),R1.set(r)},[]);return[t,n]}o(id,"useLook");var ad=new Map(Tc.map(e=>[e.id,e]));function EB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.nodeType===1&&(m.matches?.(l)||m.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(EB,"browserEnv");function P1({background:e,shown:t}){let n=F(null);return fe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:EB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(P1,"BackgroundSlot");var KB=1230;function _1({id:e}){let t=F(null),[n,r]=N(0);return fe(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/KB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(P1,{background:ad.get(e),shown:!0})})})}o(_1,"BackgroundPreview");function T1({ctx:e}){let[t]=id(e),[n,r]=N(Id),s=t==="blank"?null:n,[i,l]=N([]);fe(
()=>{let d=o(()=>r(Id()),"update");return d(),Vm(d)},[]),s&&!ad.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&ad.has(s)&&!i.includes(s)?[...i,
s]:i;return fe(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(P1,{background:ad.get(d),shown:d===s},d))}o(T1,"BackgroundLayer");function I1({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(j,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(I1,"SettingsButton");var D1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function O1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=D1[n]??D1.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(j,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(O1,"UpdateChip");function hf({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let d=s.open?null:t.page,p=F(null);return T(()=>{let u=p.current?.querySelector("[aria-current\
]")?.getBoundingClientRect(),h=p.current?.getBoundingClientRect();u&&u.left<h.left?p.current.scrollLeft-=h.left-u.left:u&&u.right>h.right&&(p.current.scrollLeft+=u.right-h.right)},[d]),f("header",{className:"\
cs-top",children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("spa\
n",{children:"retro"})]}),l?a(St,{label:`Showing the "${l}" profile, where hermretro is switched on.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"\
cs-top-profile",children:[a(j,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:h,Badge:m})=>f("button",{"aria-current":d===
u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onClick"),type:"button",children:[h,m?a(m,{nav:t}):null]},u))}),f("div",{className:"cs-top-end",children:[i,!i&&a("b\
utton",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f("span",{children:[a(j,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio con\
nection"})]})}),!i&&c?a(O1,{update:c}):null,!i&&a(I1,{onToggle:s.toggle,open:s.open})]})]})}o(hf,"StudioNav");function G1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(z,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(j,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Ye,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ye,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(vt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ye(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ye(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(vt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(z,{onClick:o(()=>O.navigate(Ho),"onClic\
k"),size:"sm",variant:"default",children:[a(j,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Cb,{command:Rf})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(G1,"NotRunning");var CB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ha({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(ha,"row");function xt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ha({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(xt,"choiceR\
ow");function ga({on:e,set:t,...n}){return xt({...n,choices:CB,current:e,choose:t})}o(ga,"toggleRow");function ot({run:e,...t}){return{...ha(t),open:e??null}}o(ot,"actionRow");function oo({screen:e,...t}){
return{...ha(t),screen:e}}o(oo,"screenRow");function bn(e){return ha(e)}o(bn,"infoRow");function qs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?xt(
{...c,choices:s,current:i,choose:l}):{};return{...ha(c),title:n,picked:e,pick:t,verb:r,change:d}}o(qs,"itemRow");function xn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Fe(),d=i?.[t],p=o(async u=>{let h=await Ge(mm,{key:t,value:u}).catch(m=>({ok:!1,error:Ve(m,"change this sett\
ing")}));if(!h?.ok){O.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:An})},"set");return r?
ga({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?bn({id:t,label:n,gap:s}):ga({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(xn,"useHermesSetting");function NB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(NB,"shown");function BB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[_s[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(BB,"action");function RB({studio:e}){let t=xn({studio:e,setting:"hardware_enabled",label:Ts.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>ot({id:s.id,label:Ts[s.id],...NB(s),run:BB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(RB,"useSetupRows");var L1={
title:"Set up",useRows:RB};function MB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[xn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),oo({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:L1})]}}o(MB,"useChromaticRows");var F1={id:"chromatic",label:"Chromatic",useRows:MB};function PB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Al(e),l=r.flatMap(c=>c.models.map(d=>qs({id:`${c.slug}:${d}`,label:ks(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(PB,"useModelRows");var j1={title:"Model",useRows:PB};var _B=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function TB(e){let t=_r(e)?[]:Tr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:ws("")},...t]}o(TB,"efforts");function IB({ctx:e,studio:t}){
let[n,r]=sh(),s=Al(e),i=xn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[xt({id:"start",label:"Start with",choices:_B,current:n,choose:r}),oo({id:"mod\
el",label:"Model",value:s.pick.model?ks(s.pick.model):"",screen:j1}),s.effortOpen?xt({id:"effort",label:"Effort",choices:TB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):bn({id:"effor\
t",label:"Effort"}),s.fastOffered&&ga({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(IB,"useGameRows");var z1={id:"game",label:"Game",useRows:IB};function DB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[xn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),xn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(DB,"useLabsRows");var U1={id:"labs",label:"Labs",useRows:DB};function OB({ctx:e}){let[t,n]=id(e);return{rows:[xt({id:"background",label:"Background",choices:sd,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(_1,{id:t},t)})}}o(OB,"useLookRows");var W1={id:"look",label:"Look",useRows:OB};var GB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],LB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],FB=Wr.map(e=>({id:e,label:ql(e)}));async function jB(e){let t=await gt(bm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){O.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Mn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(jB,"openSkinsFolder");function zB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(zB,"SkinArt");function UB({ctx:e,studio:t}){let[n,r]=$l(e),s=Ee({queryKey:[W,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(tn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=fs(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[xt({id:"view",label:"View",choices:GB,current:n.view,choose:o(d=>r({view:d}),"choose")}),xt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),xt({id:"scale",label:"Scale",choices:FB,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),xt({id:"panel",label:"Playtest panel",choices:LB,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),ot({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{jB(e)},"run")})],beside:a(zB,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(UB,"usePlayerRows");var q1={id:"player",label:"Player",useRows:UB};function $s({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=F(null);T(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o($s,"OptionsDialog");function $1({request:e,ready:t}){let[n,r]=N("");return T(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o($1,"useImageProvider");function Hs(e){T(()=>{e&&O.notify({kind:"error",message:e})},[e])}o(Hs,"useNotifyError");var ld=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function WB(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>O.navigate(Sa),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Zt(t))return ot({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=ld.find(d=>d.id===n.routes[t.id])??ld[0];return qs(
{...l,value:c.label,verb:c.label,choose:c===ld[0]?s:i,choices:ld,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?ot({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?ot({...l,value:"Sign in",run:i}):ot(l)}o(WB,"otherRow");function qB({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:uc(l)}));return[bn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),xt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(qB,"chosenRows");function $B({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a($s,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(pc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o($B,"KeyDialog");function HB(){let e=Qr({checks:!1}),[t,n]=N({}),r=F(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=fc(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(u=>u.id===l.adding),d={routes:t,route:o((u,h)=>n(m=>({...m,[u]:h})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(Hs(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?ot({id:"refresh",label:"Refresh",run:l.busy?null:i?l.reload:e.refresh}):bn({id:"finding",label:"Finding image providers…"})]};let p=l.others.sort((u,h)=>Number(Zt(h))-Number(
Zt(u)));return{rows:[...qB(l),...p.map((u,h)=>WB(l,u,{...d,gap:h===0&&!!l.chosen}))],dialog:c&&r.current&&a($B,{image:l,held:r.current,row:c})}}o(HB,"useImagesRows");var H1={title:"Images",useRows:HB};function YB(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return qs({id:t.provider,label:t.label,value:r?`Added · ${au(n)}`:au(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(YB,"providerRow");function QB(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return xt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(QB,"\
modelRow");function VB(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&ot({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),ot({id:"import",label:Gs(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&ot({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(VB,"act\
ionRows");function JB({ctx:e,back:t}){let n=Qr({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=ac({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return Hs(n.error||i.error),i.inventory?{rows:[],below:f("div",{children:[a("style",{children:Ro}),a(cc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>YB(i,l)),
i.opts.length>0&&QB(i),...VB(i)]}:{rows:[n.error||i.error?ot({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):bn({id:"finding",label:"Finding providers…"})]}}o(JB,"useProvidersRo\
ws");var Y1={title:"Providers",useRows:JB};var XB=["loading","choose","confirm"];function ZB({reset:e}){let t=o(()=>nd(e)&&e.run(),"go");return a($s,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!nd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(ZB,"TypeReset");
function e2({studio:e,back:t}){let{reset:n}=e,r=F(n),s=F(!1);return r.current=n,T(()=>(n.phase==="closed"&&n.open(),()=>XB.includes(r.current.phase)&&r.current.close()),[]),T(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>xt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:ff,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),ot({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),ot({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(ZB,{reset:n})}}o(e2,"useResetRows");var Q1={title:"Reset",useRows:e2};function t2({removal:e}){return a($s,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:bu})})}o(t2,"RemoveDialog");function n2({studio:e}){let t=Qr({checks:!1}),n=F(null),r=xu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=$1({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return Hs(
t.error),{rows:[xn({studio:e,setting:"auto_update",label:"Auto update"}),bn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&oo({id:"providers",label:"Model providers",gap:!0,screen:Y1}),
l&&oo({id:"images",label:"Image generation",value:c,screen:H1}),ot({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),$r(s)&&ot({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&ot({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),oo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:Q1})],dialog:r.state==="confirm"&&a(t2,{removal:r})}}o(n2,"useStudioRows");var V1={id:"studio",label:"Studio",
useRows:n2};var J1=[z1,q1,W1,F1,V1,U1];var r2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Z1(e,t=!1,n=!1){return r2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Z1,"footHints");function o2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(o2,"Value");var X1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function ek({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=F(
null);return fe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:X1(["Enter"," "]),onKeyUp:c===
t?void 0:X1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(o2,{row:l})]},l.id)])})}o(ek,"OptionRows");var cd=-1;function s2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(s2,"nextTab");function i2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:v,start:E=0}=e.useRows({ctx:t,studio:n,back:u}),k=x.filter(Boolean).map((S,D)=>{let _=S.screen?()=>h(S.screen):S.open,P=S.change&&
(B=>{R(D),S.change(B)});return{...S,change:P,open:_&&(()=>{R(D),_(),m()})}}),w=p?s:s==null?E:Math.max(0,k.findIndex(S=>S.id===s)),K=k[w],R=o(S=>{i(p?S:k[S]?.id),c(!0)},"point"),M=o(S=>Math.max(p?cd:0,
Math.min(k.length-1,w+S)),"next"),C=o(S=>M(S)!==w&&R(M(S)),"move");return d.current=(S,D)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")C(-1);else if(S==="ArrowDown")C(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let _=S==="ArrowLeft"?-1:1;w===cd?p(_):K?.change?.(_)}else if(S==="Enter"&&D)(K?.pick??K?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(ek,{at:l?w:null,onHover:o((S,D)=>{R(S),g(D)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:R,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:Z1(k,!!p,!l).map(([S,D])=>f("span",{children:[a("kbd",{children:S}),
D]},D))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:v},"dialog")]}o(i2,"OptionsBody");function a2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(a2,"Title");function tk({ctx:e,studio:t,
onClose:n,tabs:r=J1}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=F(null),m=F(null),g=F(!1),b=F(!1),x=F(null),y=r.find(C=>C.id===s),A=d.at(-1);T(()=>h.current?.focus?.(
{preventScroll:!0}),[d.length]);let v=o((C,S)=>{i(C),c(S),E(!1)},"pick"),E=o(C=>u(S=>({...S,lit:C})),"setLit"),k=o(C=>u(S=>({...S,screens:C(S.screens)})),"setScreens"),w=o(C=>{let S=!g.current;u(D=>{let _=C(
D.screens);return _===D.screens?D:{screens:_,lit:S}})},"turn"),K=o(C=>{v(C,cd),h.current?.focus?.({preventScroll:!0})},"switchTab"),R=A?{at:A.at,onBack:o(()=>w(C=>C.at(-1)?.key===A.key?C.slice(0,-1):C),
"onBack"),setAt:o(C=>k(S=>[...S.slice(0,-1),{...S.at(-1),at:C}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(C=>K(s2(r,s,C)),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",children:f("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:o(C=>{x.current=b.current?C.target:null},"onFocus"),onKeyDown:o(C=>{g.current=!1,b.current=
!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&m.current?.(C.key,C.target===C.currentTarget)&&(E(!0),C.preventDefault(),C.stopPropagation(),C.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,tabIndex:-1,children:[a(a2,{screens:d}),a(i2,{...R,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===cd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",{"aria-selected":C.id===s,onClick:o(()=>v(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,
keys:m,lit:p,onHover:o(C=>{let S=h.current?.querySelector("button:focus");S&&!C.contains(S)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(C=>{let S=C.ownerDocument.activeElement;S===x.current&&
C.contains(S)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(C=>w(S=>[...S,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:E,
studio:t},A?d.map(C=>C.title).join("/"):s)]})})}o(tk,"OptionsMenu");function l2(e,t){let n=je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(l2,"storedTab");function c2({page:e,shell:t}){let[n,r]=N(()=>l2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),we(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(c2,"TabbedPage");function gf({page:e,shell:t}){return Array.isArray(e.tabs)?a(c2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(gf,"PageView");var d2=he(null),pd="emulatorGame";function nk(e){let t=je(e,pd);return typeof t=="string"&&t?t:null}o(nk,"pickedGame");function rk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=F(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return fe(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(rk,"useMountedGame");function ba(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(ba,"playerBackend");var dd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function ok({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Fe(),l=F(null),c=F(!1),d=F(null),p=Be(),u=mt().selection,h=ba(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&kn(p,h.route,m),x=g||e==="checking",y=l.current,A=y&&kn(y.owner,y.route,y.revision),
v=A&&y.key===h.key,E=v||A&&y.owner===p&&y.connection===h.connection&&!!y.route!=!!h.route,k=A&&(x&&y.owner===p||(u?.route?v:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
w=b?{...h,owner:p,revision:m,frameKey:E?y.frameKey:JSON.stringify([h.key,m]),token:v?y.token:{}}:(x||e==="failed")&&k?y:null,K=b;fe(()=>(l.current=w,c.current=K,()=>{c.current=!1}),[w,K]);let R=le(Bt),
M=R==="page",C=F(null),S=le(s?.mountedGame??d2),D=!K&&!!(w&&M&&C.current),_=!K&&!!(w&&r==="build"&&s&&(S||d.current===s));fe(()=>{d.current=_?s:null},[_,s]);let P=o(()=>!!(w&&p===Be()&&l.current?.token===
w.token&&kn(w.owner,w.route,w.revision)),"stillCurrent"),B=o(()=>ba(p,mt().selection).key===w.key,"onServingBackend"),L=o(()=>c.current&&P()&&t()&&B(),"canUseBackend"),G=o(()=>{if(!P()||!dd(w,l.current))
return!1;let q=O.state.focusedSessionId.get()??null,H=i.getQueryData([...An,q,p.profile,p.connectionId]);return H?.routeVisit!==p.stamp||dd(w,ba(p,H.doctorTarget))},"metadataCurrent");return{liveOwner:R,
pageLive:M,frameRef:C,buildFrame:S,retainingEmulator:D,retainingBuild:_,canUseBackend:L,actionsReady:K,canMovePlayer:o(()=>G()&&dd(w,ba(p,mt().selection)),"canMovePlayer"),readMetadata:o((q,H)=>ii(q,G,
()=>H((X,Q)=>{let Y=ba(p,mt().selection),ae=dd(w,Y)?Y.route:w.route;return ae?O.requestProfile(ae,X,Q):O.request(X,Q)})),"readMetadata"),canHandoff:!!(w&&h.key===w.key),playerTarget:w?.frameKey??"null",
gamesProfile:w?.viaProfile??null,metadataScope:w?.key??null}}o(ok,"usePlayerContinuity");function sk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[W,"games",r,s],d=JSON.stringify(c),[p,u]=N(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),m=Ee({...h(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,w=>Ed(w,{catalog:!0})),"query\
Fn")}),g=Ee({...h(n&&!t),queryKey:c,queryFn:o(k=>i(k,Ed),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??m.data)?.demo,A={...lo,...y&&typeof y=="object"?y:{},id:yt},v=p?.scope===d&&p.id===l?m.data?.games.find(k=>k.id===l):null;return{games:g,demo:A,gameList:x,shelf:t?b:g,catalogPick:v,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(sk,"useGamesShelf");function ik({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Fe();T(()=>Wo("games.removed",l=>{let c={queryKey:[W,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(ik,"useRemovedGames");function ak(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(ak,"shrinkFrame");function lk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=F(null),u=F(new Set),h=Fe();return fe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,x=o(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async v=>{
if(!x(v))return;let E=await i(),k=x(v)?await ak(E):"";if(x(v)){if(!k){m.attempts+=1,A();return}u.current.add(r);try{await gt(dm,{id:r,png:k}),h.invalidateQueries({queryKey:[W,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",ye(w).message)}}},"capture"),A=o(()=>{let v=++g;b?.(),x(v)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(v)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
lk,"useTitleScreen");function ck({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:m,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:A,retainingEmulator:v,running:E}){let k=g==="emulator",[w,K]=N(()=>({id:nk(s),reload:0})),[R,M]=N(!1),[C,S]=N(null),[D,_]=N(!1),P=!!(w.id&&w.id!==yt),B=e&&P,L=Ee({queryKey:[
W,"gameBuildStatus",c,w.id,h],queryFn:o(Ke=>y(Ke,$e=>kc($e,w.id)),"queryFn"),enabled:B,refetchInterval:B&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),G=L.data?.game,{games:I,shelf:U,demo:q,gameList:H,
catalogPick:X,seedPlay:Q}=sk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:w.id});ik({emulator:v?w.id:null,inline:A?
t:null,refetchBuild:L.refetch,refetchShelf:I.refetch,isCurrentGateway:p});let Y=U.isError?Ve(U.error,"list your games"):null,ae=H.find(Ke=>Ke.id===w.id),ce=L.data?.code==="NO_GAME"&&!L.isFetching&&!L.
isError,re=P&&(E||v)&&ce,ke=re||w.id===yt||!w.id?q:G?{...X??ae,...G}:X??ae??null,Z=rk({frameRef:b?i:null,target:x,profile:c,selection:w,game:ke}),$=Z?null:L.isError?Ve(L.error,"read the game build"):Y;
T(()=>{re&&(K(Ke=>({id:null,reload:Ke.reload})),we(s,pd,null))},[re,w.id]),T(()=>{k&&Z&&M(!0)},[k,Z?.id]),T(()=>{k&&E&&u===null&&Et("page")},[k,E,u]),T(()=>()=>Qt("page"),[]);let{player:ie,opened:ue}=Ns(
{id:Z?.id??null,reload:w.reload,game:G,queryFn:Oa(Z?.id,()=>!!ke&&n()),enabled:(E||v)&&R&&!!Z&&b,canRequest:e&&!!ke,target:x}),ve=F(null),De=Cs(L.isError?null:G,ie.data),J=!!(b&&De&&C!==De),oe=E&&!l&&
(R||k),V=(oe||v)&&b&&Z&&ie.data?.url&&!ie.isError&&!ie.data.error?`${ue}:${ie.data.url}`:null,ne=!!(oe||V)&&b&&k,de=En({ctx:s,frameKey:V,frameRef:i,onAnnotate:o(Ke=>Ul(s,Z,Ke,r),"onAnnotate"),visible:ne&&
!m}),me=o(()=>Wl(s,Z,de.snap,r),"ask"),qe=L.isError?null:G,Pe=fs(qe,e&&k&&b),ze=e&&k&&b&&qe?.id===Z?.id&&Pe&&!Pe.thumb?qe?.id:null,se=ne&&de.frame.ready&&!de.frame.paused,ge=lk({ctx:s,frameKey:V,frameRef:i,
gameId:ze,playing:se,snap:de.snap,canUseBackend:r});return{ask:me,bridge:de,capturesOpen:D,currentBuild:De,frameKey:V,game:Z,gameError:$,gameList:H,games:I,libraryError:Y,onEmulator:k,onFrameLoad:ge,play:o(
Ke=>{Vo("page",()=>{Q(Ke),K($e=>({id:Ke,reload:$e.reload+1})),we(s,pd,Ke)}),d("emulator")},"play"),player:ie,playerVisible:ne,rebuilt:J,selected:ke,setCapturesOpen:_,setDismissed:S,setEmu:K,shelf:U,showPlayerStage:oe,
stageRef:ve}}o(ck,"useStudioEmulator");var p2=["failed","running","done"];function dk({reset:e}){return p2.includes(e.phase)&&[a("style",{children:ed},"style"),a(rd,{reset:e},"dialog")]}o(dk,"ResetRun");function pk({ctx:e,flow:t}){let n=le(Bt),r=n==="setup",s=F(null);T(()=>{n===null&&Et("setup")},[n]),T(()=>()=>Qt("setup"),[]);let i=Ee({queryKey:[W,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(tn,{id:yt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=En({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Pn,{game:lo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(_n,{ctx:e,game:lo,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(jr,{onBring:o(()=>Et("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(pk,"SetupDemo");function uk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=F(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=F(null),h=F({fetching:!1,at:0,answerAt:0});T(()=>{let m=h.current;e.isFetching&&!m.fetching?m.at=Date.now():!e.isFetching&&m.fetching&&(m.answerAt=
m.at),m.fetching=!!e.isFetching},[e.isFetching]),T(()=>{let m=c.current;c.current=l,r&&m&&!l&&e.refetch?.()},[l,r]),T(()=>{if(!p||u.current===p)return;let m=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=m:!!(e.data||e.isError)&&b>=m;u.current=p,(!m||!x)&&e.refetch?.()},[p,e.isFetching]),T(()=>{let m=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!m,pollDoctor:!!m&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(uk,"useInstallVerification");var fk=o(e=>[An[1],uo[1]].includes(e.queryKey[1]),"backendQuery");async function mk(e,t,n){if(!n())return;let r=Be(),s=vm({rescan:!0}),i=o(()=>mt()===s,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:fk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&kn(r,c.route,
d)&&Ad(r,c),"routeCurrent");e.prefetchQuery(Sd(l.data)),Jb(e,c,p)}e.invalidateQueries({queryKey:[W],predicate:o(c=>!fk(c)&&c.queryKey[1]!=="player","predicate")})}}o(mk,"refreshStudio");var u2=[["new","New"],["fixed","Fixed"]];function f2({release:e,dated:t}){let n=u2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(f2,
"Release");function xa({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(f2,{dated:t.length>1,release:n},n.version))}):null}o(
xa,"ReleaseNotes");function Fn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(j,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(j,{name:"close",size:16})}):null]})}o(Fn,"UpdateHead");var jn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),gr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function ya({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(j,{name:"clock",size:13}),e]}):null}o(ya,"WaitLine");function ud({
update:e}){return e.queued?a(z,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(z,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(ud,"UpdateButton");function hk({update:e}){let t=F(null),{card:n,later:r}=e,s=F(r);return s.current=r,T(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Fn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(xa,{releases:e.notes},"n"),a(ya,{text:e.blocked},"w"),a(jn,{children:[a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(gr,{},"fill"),a(ud,{update:e},"go")]},"f")]})}):
null}o(hk,"UpdateCard");function m2({step:e,waiting:t}){let n=t?.length?tc.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):tc;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(j,{name:"check",size:13}):s===e?a(j,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(m2,"Steps");function h2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(h2,"Findings");var fd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function g2(e,t){let n={from:e.version,to:e.latest},r=a(z,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Fn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/tc.length*100}%`}})},"bar"),a(m2,{step:e.step,waiting:e.waiting},"s"),a(jn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Fn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[fd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(h2,{review:e.review},"f"):null]},"b"),a(jn,{children:[a(z,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(gr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Fn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:fd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
jn,{children:[r,a(gr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Fn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:fd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(ya,{text:e.blocked},"w"),a(jn,{children:[r,a(gr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Fn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:fd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(jn,{children:[a(gr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Fn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(xa,{releases:e.
installedNotes},"n"),a(jn,{children:[f("span",{className:"cs-upd-ok",children:[a(j,{name:"check",size:13}),"Ready to use"]},"ok"),a(gr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Fn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(xa,{releases:e.notes},"n"),e.notes.length?null:f(z,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(j,{name:"link-external",size:12})]},"new"),a(ya,{text:e.blocked},"w"),a(jn,{children:[a(z,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(gr,{},"fill"),a(ud,{update:e},"go")]},"f")]}}o(g2,"content");var b2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function gk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=F(null),c=t&&!(n==="idle"&&!e.ready);return T(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(b2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),T(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:g2(e,s?i:null)})}):null}o(gk,"UpdateDialog");function bk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=F(null),[m,g]=N(0);return T(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,rn(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[W,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[W]:null}catch{h.current=null}finally{l.current=!1,rn(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(bk,"useMaintenance");function xk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(xk,"parts");function yk(e,t){let[n,r]=[xk(e),xk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(yk,"isNewer");function bf(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>yk(r.version,t)&&(!n||!yk(r.version,n)))}o(bf,"releasesBetween");var md=30*6e4,x2=15*6e4,y2=5e3,v2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),vk="updateLater";function xf(e){let t=je(e,mn);return t&&typeof t=="\
object"?t:null}o(xf,"pendingUpdate");function w2(e){let t=je(e,Hr);return t&&we(e,Hr,null),t&&Date.now()-Number(t.at??0)<x2?t:null}o(w2,"takeMarker");function k2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(k2,"queuedSentence");var yf={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function wk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Fe(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=Ee({queryKey:[W,"plugin-update",p],queryFn:o(async()=>{let $=await iu(
d);return $?{target:$,row:My(await Xt($,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:md,staleTime:md/2,refetchOnWindowFocus:!1,retry:!1}),m=Ee(
{queryKey:[W,"releases"],queryFn:o(async()=>(await Ft(hm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:md,staleTime:md/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let $=w2(e);if($)return{
phase:$.restart?"restart":"done",step:0,announce:!!$.restart,restartFor:"hermes",from:$.from??null};let ie=xf(e);return ie?{phase:"partial",step:0,error:ie.error??null}:{phase:"idle",step:0}}),[x,y]=N(
()=>g.phase==="done"),[A,v]=N(()=>je(e,vk)),E=!!t.data?.restart_needed,k=F(!1),w=F({tried:!1,after:-1}),K=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);T(()=>{g.announce&&O.notify({kind:"\
warning",message:`hermretro was updated. ${yf.hermes} to finish loading it.`})},[]);let R=h.data?.row??null,M=h.data?.target??null,C=m.data?.ok?m.data.releases:[],S=bf(C,u),D=S[0]?.version??null,_=!!M&&
(R?.update_available===!0||S.length>0&&!!R&&!R.pinned_sha),P=R?.update_target??null,B=!!(A&&(D&&A.version===D||P&&A.target===P||!D&&!P&&A.version===null)),L=n&&E&&!!d&&!d.linked,G=_&&g.phase==="idle"&&
(!B||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||L,I=Ee({queryKey:[W,"update-busy"],queryFn:o(async()=>hn(await nc(K)),"queryFn"),enabled:n&&G,refetchInterval:y2,retry:!1}),U=g.raced&&
(I.dataUpdatedAt??0)>g.racedAt,q=!U&&g.raced||(Array.isArray(I.data)?I.data:[]);T(()=>{U&&b($=>({...$,raced:void 0,racedAt:void 0}))},[U]);let H=o($=>r?v2($):s||(q.length?Ds(q,$):null),"blockedFor"),X=H(
"update"),Q=bk({maintain:l,running:n,ready:_,revision:P??D,blocked:X,busy:k,phase:g.phase,enabled:!E&&t.data?.auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(I.data),sampledAt:I.dataUpdatedAt,confirmInstallIdle:i,
queryClient:c}),Y=o(()=>{let $={version:D,target:P};v($),we(e,vk,$)},"later"),ae=o(async($={})=>{if(k.current||!M)return;if(y(!0),X){s||b(De=>({...De,queued:$}));return}k.current=!0,rn(!0),b({phase:"u\
pdating",step:0});let ie=!!xf(e),ue;try{let De=null;try{De=await nc(K)}catch(J){ue={kind:"failed",error:`Could not reach the hermretro profile (${String(J?.message??J)})`}}ue??=await oc({install:M,studio:De,
options:$,resume:ie,busy:o(()=>hn(De),"busy"),confirmInstallIdle:i,onStep:o(J=>b(oe=>({...oe,step:J})),"onStep"),onWaiting:o(J=>b(oe=>({...oe,waiting:J})),"onWaiting"),installed:o(()=>we(e,mn,{at:Date.
now(),error:null}),"installed"),refused:o(()=>we(e,mn,null),"refused"),remember:o(J=>{we(e,mn,null),we(e,Hr,{...J,from:u})},"remember")})}finally{k.current=!1,rn(!1)}c.invalidateQueries({queryKey:[W]}),
ue.kind==="partial"||xf(e)&&["failed","blocked"].includes(ue.kind)?(we(e,mn,{at:Date.now(),error:ue.error??null}),b({phase:"partial",step:0,error:ue.error??null})):ue.kind==="updated"?b({phase:ue.restart||
!ue.pageRefreshed?"restart":"done",step:2,restartFor:ue.restart?"hermes":"app",from:u}):ue.kind==="current"?(b({phase:"idle",step:0}),y(!1),Y(),O.notify({kind:"success",message:"hermretro is already u\
p to date."})):ue.kind==="busy"?b(De=>({phase:ie?"partial":"idle",step:0,error:ie?De.error??null:null,queued:ie?!1:$,raced:ue.chats,racedAt:I.dataUpdatedAt??0})):ue.kind==="review"?b({phase:"review",step:0,
review:ue}):b({phase:"failed",step:0,error:ue.error})},"start"),ce=o(async()=>{if(k.current)return;k.current=!0,rn(!0),b({phase:"updating",step:1});let $;try{let ie=null;try{let ve=Be();ie=await nc(K)??
{...ve.discovery.selection,owner:ve}}catch(ve){$={kind:"failed",error:`Could not reach the hermretro profile (${String(ve?.message??ve)})`}}let ue=await iu(d);!$&&!ue&&p&&p!==Ce&&($={kind:"failed",error:`\
Could not reach the ${p} profile, where hermretro is installed`}),$??=await sc({install:ue,studio:ie,busy:o(()=>hn(ie),"busy"),confirmInstallIdle:i,loadedNow:o(()=>we(e,Hr,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{k.current=!1,rn(!1)}($.kind!=="reloaded"||!$.pageRefreshed)&&we(e,Hr,null),$.kind==="busy"?(w.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
$.kind==="failed"?b({phase:"partial",step:0,error:$.error,reloadOnly:!0}):b({phase:$.kind==="reloaded"&&$.pageRefreshed?"done":"restart",step:2,restartFor:$.kind==="restart"?"hermes":"app",from:u}),c.
invalidateQueries({queryKey:[W]})},"reload"),re=L&&["idle","failed"].includes(g.phase)&&Array.isArray(I.data)&&(I.dataUpdatedAt??0)>w.current.after&&!H("reload");T(()=>{E||(w.current={tried:!1,after:-1})},
[E]),T(()=>{re&&!w.current.tried&&!k.current&&(w.current={...w.current,tried:!0},ce())},[re,Q]),T(()=>{g.queued&&g.phase==="idle"&&!X&&!k.current&&ae(g.queued)},[g.queued,g.phase,X]);let ke=g.phase,Z=o(
()=>b($=>$.phase==="done"?{phase:"idle",step:0}:$),"finished");return{visible:ke!=="idle"||_,ready:_,card:_&&ke==="idle"&&!g.queued&&!x&&!B,checked:!!R,linked:!!d?.linked,phase:ke,step:g.step,blocked:g.
queued&&X&&!s?k2(q,r):X,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:D,notes:S,installedNotes:g.from?bf(C,g.from,u):C.filter($=>$.version===
u),restartAdvice:yf[g.restartFor]??yf.hermes,open:x,setOpen:o($=>{y($),$||Z()},"setOpen"),start:o(()=>{ae()},"start"),finish:o(()=>{g.reloadOnly?ce():ae()},"finish"),agree:o(()=>{ae(g.review?.retry??{})},
"agree"),cancel:o(()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:Y,whatsNew:o(()=>{e.os?.openExternal?.(Es.releases)},"whatsNew"),openPlugins:o(()=>O.navigate(Ho),"openPlugins")}}o(wk,"usePlugin\
Update");function vf(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?zm():null}}o(vf,"pageVisit");function kk({ctx:e}){let[t,n]=N({fast:!0,pollDoctor:!1}),
r=mu(e),s=Pm({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a(Gi.Provider,{value:s.backend==="ok",children:a(Da.Provider,{value:s.canOpenPlayer,children:a(A2,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(kk,"StudioPage");function A2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Fe(),[i,l]=qi(e),[c,d]=N(()=>{let Se=je(e,"page","build");return vf(of(Se)?Se:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:h,doctor:m,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,A=x.isFetching||m.isFetching,v=u==="ok",E=$i({backend:u,doctor:m,memory:i,status:x}),k=mt(),
w=v?x.data.via_profile??null:null,K=v?!w&&!!x.data.profile?.is_studio:null;fe(()=>{K!==null&&km(k,K)},[k,K]);let R=F(null);(R.current===null||x.data&&!x.isFetching)&&(R.current=m1(x.data));let M=x1(R.
current),C=M.find(Se=>Se.id===p)??M[0],S=C.id,D=pe(()=>S===p?c:vf(S,c.visit+1),[S,p,c]);fe(()=>{v&&D!==c&&d(Se=>Se===c?D:Se)},[v,D,c]);let{buildSelection:_,buildPending:P,buildPlayer:B,visit:L}=D,G=Me(
Se=>{d(Ze=>Ze.page==="build"&&Ze.visit===L?Se(Ze):Ze)},[L]),I=Me(Se=>{G(Ze=>Ze.buildSelection===Se?Ze:{...Ze,buildSelection:Se})},[G]),U=o(Se=>{G(Ze=>({...Ze,buildPending:Se(Ze.buildPending)}))},"chan\
geBuildPending"),q=!!x.data?.hardware_enabled,H=v&&(!!m.data||m.isError),[X,Q]=N(null),Y=F(null),ae=!!X&&X.session===r.data?.session&&X.installation===r.data.installation&&X.owner===r.binding?.owner&&
X.revision===r.binding.revision,ce=Qi(r.data)&&(!r.buildReady||ae)||ae&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";T(()=>{X&&(!ae||!ce)&&Q(null)},[X,ae,ce]);let re=ce||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,ke=ae?"emulator":"build",Z=E.find(Se=>Se.id==="toolchain"),$=v&&Z?.state==="todo",ie=r.state==="ready"&&v,ue=eu({ctx:e,enabled:ie,polling:ie&&$}),ve=wk({ctx:e,installing:ue.
starting||ue.busy,installError:ue.updateBlock,confirmInstallIdle:ue.confirmIdle,maintain:r.request,running:ie,status:x}),De=tr(v?gt:null);uk({doctor:m,install:ue,setPolling:n,studioActive:ie,toolchainStep:Z});
let J=o((Se,Ze=null)=>{if(!M.some(be=>be.id===Se))return;let wa=o(()=>{d(be=>Se===be.page&&Ze===null?be:vf(Se,be.visit+1,Ze)),we(e,"page",Se)},"visitPage");B&&(Se!==p||Ze!==null)?B.leave(wa):wa()},"go"),
oe=F(J);oe.current=J,T(()=>_m((Se,Ze)=>oe.current(Se,Ze)),[]);let V=F(null);fe(()=>{if(!r.arrived)return;let Se="buildHandoff:"+r.data.installation,Ze=r.data.session;V.current===Se+Ze||je(e,Se)===Ze||
(V.current=Se+Ze,we(e,"buildSelected","new"),we(e,Se,Ze),oe.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let ne=o(()=>mk(s,x,b),"refresh"),de=o(()=>{l({hardwareWanted:!0}),
O.navigate($o)},"setUpDevice"),me=ok({backend:u,canOpenPlayer:h,status:x,page:S,buildPlayer:B}),{pageLive:qe,frameRef:Pe,readMetadata:ze,retainingBuild:se,actionsReady:ge,canUseBackend:_e,canHandoff:Ke,
canMovePlayer:$e}=me,[Xe,Oe]=N(!1),He=String(le(_a).id),br=od(e),yn=tu({canUseBackend:_e,ready:ge,scope:me.metadataScope,onSignedIn:ne}),nt=hu(e,gu,Ga(x.data?.doctorTarget?.route??null,h)),Re=ck({...me,
canOpenPlayer:h,ctx:e,gated:re,go:J,isCurrentGateway:b,optionsOpen:Xe,page:S,running:v}),zn=se||!v&&Re.playerVisible,Ut={ambientStudio:!!K,draftFocus:Y,preparing:ce?r.data:null,ctx:e,page:S,go:J,refresh:ne,
refreshing:A,backend:u,doctor:m,gateway:g,status:x,viaProfile:w,install:ue,pluginUpdate:ve,hardwareOn:q,setUpDevice:de,buildSelection:_,buildPending:P,buildPlayer:B,retainingBuild:se,changeBuildPending:U,
selectBuild:I,games:Re.shelf,gameList:Re.gameList,libraryError:Re.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:Re.play,player:{game:Re.game,gameError:Re.
gameError,query:Re.player,focused:Re.bridge.focused,rebuilt:Re.rebuilt,capturesOpen:Re.capturesOpen,ask:Re.ask,fullScreen:o(()=>{Re.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Re.setDismissed(Re.currentBuild),"later"),reload:o(()=>Re.setEmu(Se=>({id:Re.game.id,reload:Se.reload+1})),"reload"),refresh:o(()=>{ne(),Re.setEmu(Se=>({id:Se.id,reload:Se.reload+1}))},
"refresh"),toggleCaptures:o(()=>Re.setCapturesOpen(Se=>!Se),"toggleCaptures")}},Wt=!re&&(v||zn),Ys=pe(()=>({key:me.playerTarget,actionsReady:ge,canUseBackend:_e}),[me.playerTarget,ge,_e]),Qs=v?null:a(
G1,{backend:u,gateway:g,onRefresh:ne,refreshing:A,status:x},"off"),va=Wt?a(zr.Provider,{value:Ys,children:a(gf,{page:C,shell:Ut},S)},"page"):ce?ae?a(pk,{flow:r,ctx:e},r.data.session):a(gf,{page:of("bu\
ild"),shell:Ut},"draft"):re?a(uu,{flow:r,ctx:e},"first-run"):Qs,so=ce?ae?"flush":"build":re?"cs-fr-pad":Wt?C.pad??null:null,Vs=ie&&H&&!re?E.find(Se=>!Se.hardware&&!Se.complete):null,io=Wt&&C.OverPlayer?
a(C.OverPlayer,{shell:Ut},"over"):null,en=Re.showPlayerStage||Re.frameKey?qe?a(_n,{ctx:e,frameKey:Re.frameKey,frameRef:Pe,game:Re.game,gameError:Re.gameError,onLoad:Re.onFrameLoad,player:Re.player,ready:Re.
bridge.frame.ready,stageRef:Re.stageRef,visible:Re.playerVisible,over:io},"player"):Re.onEmulator?a(jr,{onBring:o(()=>Et("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(
Ef,{className:"h-full",style:{height:"100%"},children:f("div",{className:"cs-page","data-page":ce?ke:S,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${B1.
hermes}")`,"--cs-cart":De?`url("${De.cart}")`:void 0},children:[a(Dc,{},"style"),!re&&a(hk,{update:ve},"update-card"),!re&&a(gk,{update:ve},"update-dialog"),a(dk,{reset:br},"reset-run"),ce?a(hf,{pages:M.
filter(Se=>["build","games","emulator"].includes(Se.id)),nav:{page:ke},options:{open:!1},progress:a(su,{flow:r,onBuild:ae?()=>Q(null):null},r.data.operation),onGo:o(Se=>Q(Se==="emulator"?{session:r.data.
session,installation:r.data.installation,owner:r.binding.owner,revision:r.binding.revision}:null),"onGo")},"early-nav"):re?null:a(hf,{nav:{page:S,playing:!!(en&&Re.game&&Re.player.data?.url)},onGo:o(Se=>{
Oe(!1),J(Se)},"onGo"),onRefresh:ne,progress:r.buildReady?a(su,{flow:r},r.data.operation):null,options:{open:Xe,toggle:o(()=>Oe(Se=>!Se),"toggle")},pages:M,update:ve,viaProfile:w},"nav"),f("div",{className:[
"cs-pad",so,!re&&Xe?"cs-opt-open":null].filter(Boolean).join(" "),children:[a(T1,{ctx:e},"background"),!re&&Xe?a(tk,{ctx:e,onClose:o(()=>Oe(!1),"onClose"),studio:{games:Re.gameList,read:ze,ready:ge,scope:me.
metadataScope,status:x.data,statusKey:y,steps:E,updateSetup:l,deviceSoftware:nt,reset:br}},He):null,Vs?a(nu,{step:Vs,profile:x.data?.profile,signIn:yn},"repair"):null,va,re?null:en,!re&&so&&Ke&&Re.selected&&
C.BelowPlayer?a(C.BelowPlayer,{shell:Ut,canMovePlayer:$e},"side"):null,!re&&zn?Qs:null,so?null:a(Nb,{ctx:e},"foot")]},"pad")]})})}o(A2,"StudioContents");var pae={id:W,name:"hermretro",register(e){Mm(e),y1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(C1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Af,data:{
path:qo},render:o(()=>a(kk,{ctx:e}),"render")},{id:"nav",area:Cf,order:60,data:{codicon:"game",label:"HermRetro",path:qo}},{id:"open",area:kf,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>O.navigate(qo),"run")}}])}};export{pae as default};
