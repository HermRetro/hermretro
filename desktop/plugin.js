/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 a5399dfee0218d0a84e668134fddea114a1b4ca7f15ce8cf217d21585752515a
 * body: sha256 b1cae1677206e82c04439fa8376950ec734782bd04a4f93ecacde9373a3da5a2
 */
var mA=Object.defineProperty;var s=(e,t)=>mA(e,"name",{value:t,configurable:!0});import{atom as ye,Button as j,Codicon as O,CopyButton as il,Dialog as bt,DialogContent as xt,DialogFooter as It,DialogHeader as mt,DialogTitle as ht,host as F,Input as al,ListRow as Bm,MessageTextContent as Ci,
PALETTE_AREA as Mm,randomUuid as er,ROUTES_AREA as Pm,SandboxedFrame as Tm,ScrollArea as $B,SegmentedControl as _m,SIDEBAR_NAV_AREA as Im,Tip as Dt,ToolsetConfigPanel as Dm,useQuery as we,useQueryClient as ze,
useTheme as Om,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as YB,memo as Fr,useCallback as _e,useContext as et,useEffect as _,useId as ll,useLayoutEffect as de,useMemo as fe,
useRef as I,useState as R,useSyncExternalStore as Gm}from"react";import{Fragment as He,jsx as a,jsxs as f}from"react/jsx-runtime";var H="hermretro",ys="/hermretro",Mt="demo",So={id:Mt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",Lm=`hermes plugins enable ${H}`,Fm=`/settings?tab=plugins&agent=${H}&profi\
le=${ke}`,Eo=`/capabilities?tab=plugins&plugin=${H}`,Ke="HermRetro";function zr(e="accounts",t=ke,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(zr,"providerSettings");function hA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(hA,"createEv\
ents");var Ki=hA(),vs=s((e,t)=>Ki.on(e,t),"on"),tr=s((e,t)=>Ki.emit(e,t),"emit");function xn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(xn,"createRegistration");var Ae=Object.freeze({asset:`plugin.${H}.asset`,asset_info:`plugin.${H}.asset_info`,asset_restore:`plugin.${H}.asset_restore`,assets:`plugin.${H}.assets`,benchmark:`plugin.${H}.benchmark`,benchmark_batch_delete:`\
plugin.${H}.benchmark_batch_delete`,benchmark_compare:`plugin.${H}.benchmark_compare`,benchmark_cover:`plugin.${H}.benchmark_cover`,benchmark_export:`plugin.${H}.benchmark_export`,benchmark_keep:`plug\
in.${H}.benchmark_keep`,benchmark_lineup_delete:`plugin.${H}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${H}.benchmark_lineup_save`,benchmark_play:`plugin.${H}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${H}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${H}.benchmark_prompt_save`,benchmark_rate:`plugin.${H}.benchmark_rate`,benchmark_run:`plugin.${H}.benchmark_run`,benchmark_run_start:`\
plugin.${H}.benchmark_run_start`,benchmark_run_stop:`plugin.${H}.benchmark_run_stop`,benchmark_runs:`plugin.${H}.benchmark_runs`,benchmark_setup_save:`plugin.${H}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${H}.benchmark_timeline`,benchmark_transcript:`plugin.${H}.benchmark_transcript`,build:`plugin.${H}.build`,build_restore:`plugin.${H}.build_restore`,builds:`plugin.${H}.builds`,capture_image:`p\
lugin.${H}.capture_image`,captures:`plugin.${H}.captures`,device_install:`plugin.${H}.device_install`,device_software:`plugin.${H}.device_software`,doctor:`plugin.${H}.doctor`,first_run:`plugin.${H}.f\
irst_run`,game_build_status:`plugin.${H}.game_build_status`,game_check_updates:`plugin.${H}.game_check_updates`,game_contributions:`plugin.${H}.game_contributions`,game_delete:`plugin.${H}.game_delete`,
game_go_back:`plugin.${H}.game_go_back`,game_image:`plugin.${H}.game_image`,game_inspect:`plugin.${H}.game_inspect`,game_install:`plugin.${H}.game_install`,game_jobs:`plugin.${H}.game_jobs`,game_share:`\
plugin.${H}.game_share`,game_share_setup:`plugin.${H}.game_share_setup`,game_thumb:`plugin.${H}.game_thumb`,game_update:`plugin.${H}.game_update`,game_updates:`plugin.${H}.game_updates`,games:`plugin.${H}\
.games`,install:`plugin.${H}.install`,page_art:`plugin.${H}.page_art`,player:`plugin.${H}.player`,plugin_setting:`plugin.${H}.plugin_setting`,presentations:`plugin.${H}.presentations`,recorder:`plugin\
.${H}.recorder`,releases:`plugin.${H}.releases`,remove_tools:`plugin.${H}.remove_tools`,reset:`plugin.${H}.reset`,reset_plan:`plugin.${H}.reset_plan`,skins_folder:`plugin.${H}.skins_folder`,status:`pl\
ugin.${H}.status`,studio_profile:`plugin.${H}.studio_profile`}),zm=Ae.asset,Um=Ae.asset_info,jm=Ae.asset_restore,qm=Ae.assets,Wm=Ae.benchmark,$m=Ae.benchmark_batch_delete,Hm=Ae.benchmark_compare,Ym=Ae.
benchmark_cover,Vm=Ae.benchmark_export,Qm=Ae.benchmark_keep,Jm=Ae.benchmark_lineup_delete,Xm=Ae.benchmark_lineup_save,Zm=Ae.benchmark_play,eh=Ae.benchmark_prompt_delete,th=Ae.benchmark_prompt_save,nh=Ae.
benchmark_rate,rh=Ae.benchmark_run,cl=Ae.benchmark_run_start,oh=Ae.benchmark_run_stop,sh=Ae.benchmark_runs,ih=Ae.benchmark_setup_save,ah=Ae.benchmark_timeline,Qd=Ae.benchmark_transcript,Jd=Ae.build,lh=Ae.
build_restore,ch=Ae.builds,dh=Ae.capture_image,uh=Ae.captures,ws=Ae.device_install,Xd=Ae.device_software,Ni=Ae.doctor,Gn=Ae.first_run,ph=Ae.game_build_status,fh=Ae.game_check_updates,Co=Ae.game_contributions,
Ri=Ae.game_delete,ks=Ae.game_go_back,mh=Ae.game_image,nr=Ae.game_inspect,Ot=Ae.game_install,Zd=Ae.game_jobs,Ko=Ae.game_share,rr=Ae.game_share_setup,hh=Ae.game_thumb,Bi=Ae.game_update,tM=Ae.game_updates,
gh=Ae.games,Cn=Ae.install,bh=Ae.page_art,Ln=Ae.player,dl=Ae.plugin_setting,ul=Ae.presentations,xh=Ae.recorder,yh=Ae.releases,Mi=Ae.remove_tools,vh=Ae.reset,eu=Ae.reset_plan,wh=Ae.skins_folder,wt=Ae.status,
pl=Ae.studio_profile;var gA=xn(),No,bA=0,fl,dt=ye(0),Ro=ye(0),As=new Map,or=new Map;function kh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(kh,"newDiscovery");function Ss(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(Ss,"activeProfile");var sn=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function pe(){let e=sn(),t=Ss();
if(No?.connectionId!==e||No?.profile!==t){let n=No,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?As.set(n.key,o):As.delete(n.key)}No=
{connectionId:e,profile:t,key:r,id:++bA,stamp:Symbol(),discovery:kh(As.get(r))},n&&fl?.(n)}return No}s(pe,"routingVisit");var yn={get:pe,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Ah(e,t){fl=t;let n=gA(e,()=>{let r=No;No=void 0,fl=void 0,As.clear();for(let{pending:o}of or.values())for(let i of o)i();or.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(pe)),n.add(F.state.profile?.listen?.(pe))}s(Ah,"watchRouting");var ut=s(()=>pe().discovery,"currentRouting");function Sh({owner:e=pe(),rescan:t=!1}={}){if(e!==pe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=kh(null,t?0:r,n),fl?.(e),e.discovery}s(Sh,"forgetRoute");var tu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ml=s((e,t)=>tu(t?.connectionId??
e.connectionId,lt(t)??e.profile),"targetRouteKey"),hl=s((e,t)=>(or.get(e)?.deletedAt??0)>t,"deletedAfter"),an=s((e,t,n=0)=>!hl(ml(e,t),n),"routeStillPresent");async function Pi(e,t,n={},r,o=dt.get()){
let i=ml(e,t),l=s(()=>!hl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=or.get(i)??{deletedAt:0,pending:new Set};or.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let h={...n,sync:!1},m=yt(t,wt,h,r);p=await Promise.race([m,d])}catch(h){if(l())throw h}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&or.get(i)===c&&or.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Pi,"readRouteStatus");function yt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(yt,"requestRoute");function Eh(e,t){let n=pe(),r=tu(t?.connectionId??e.connectionId,lt(t)??ke),o=or.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,or.set(r,o);let i=s(
(c,d)=>c?.route&&tu(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of As)i(d)&&As.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(Eh,"forgetDeletedStudio");var Fn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Ch(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ro.set(Ro.get()+1))}s(Ch,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=ut();
return e?.profile===ke?e:t||Ss()===ke?{route:null,profile:null}:null}s(pt,"studioTarget");var sr=s(()=>pt()?.route?.connectionId??sn(),"studioConnection"),Kh=3e4;function lt(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(lt,"routeProfile");async function xA(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(lt(o)===ke)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(xA,"profileRoutes");async function*Nh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await xA(e,t),c=n?l.filter(d=>lt(d)===ke):l.filter(d=>(d?.profile??lt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=ml(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:h}=await Pi(e,d,{},void 0,r),m=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;h()&&m&&(yield{
data:p,route:d,profile:lt(d),stillPresent:h,revision:r})}catch{}if(n&&!hl(u,r))return}}if(!c.some(d=>hl(ml(e,d),i)))return}}s(Nh,"probeRoutes");async function nu(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=nu(e),"resume")}}s(nu,"nextCandidate");function Rh(e,t){return nu(Nh(e,t,!1))}s(Rh,"findRoute");function Bh(e,t){return nu(Nh(e,t,!0))}s(Bh,"readStudioRoute");var gl=ye(0),bl=s(()=>gl.set(gl.get()+1),"toolsChanged"),Bo=15e4;function Mo(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||lt(e.route)===ke))}s(Mo,"verifiedStudio");function Mh(e){if(!Mo(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?ke:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===pe()&&r===dt.get()&&d===ut(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>yt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Pi(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let h={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:h}}}}}s(Mh,"returningStudio");var wl=Bt(()=>!0);function Ee(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ee,"describeRequestError");var Ph=ye(
null);function _h(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ss(),connectionId:sn()}}s(_h,"backendTarget");async function ru(e,t,n,r,o=null,i=null){let l=_h(
o,i);return t===wt?{...await Pi(e,o,n,r),profile:i,target:l}:{data:await yt(o,t,n,r),profile:i,target:l}}s(ru,"requestBackend");function Zt(e,t={},n){let r=pe(),o=r.discovery;return Ih(r,o,()=>ut()===
o,e,t,n)}s(Zt,"callBackend");function Th(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Th,"keepFallbackProbe");async function yA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Kh)return;t.scannedAt=Date.now(),Th(t,Rh(e,()=>ut()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Th(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(yA,"discoverFallback");async function Ih(e,t,n,r,o,i){let l=t.selection;if(l?.profile===ke)try{return await ru(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ee(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await ru(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===wt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ee(d).notLoaded||!n()||!t.selection?.route&&(await yA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await ru(e,r,o,i,u.route,u.profile)}catch(p){throw Ee(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Ih,"callDiscoveredBackend");async function vA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Ih(e,t,n,wt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){let u=t.adoption??=
{first:Bh(e,()=>ut()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:p.route,profile:ke}),t.selection.route===p.route))return{data:{...p.data,via_profile:ke,doctorTarget:_h(p.route,ke)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(vA,"fetchStatus");var ln=[H,"status"],Po=[H,"doctor"],wA=xn(),xl;
function ou(e,t){return!t?.doctorTarget||an(e,t.doctorTarget.route,t.routeRevision)}s(ou,"statusTargetPresent");function yl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(yl,"statusMatchesSelection");function Dh(e){Ah(e,n=>{xl?.cancelQueries(
{queryKey:ln,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),wA(e,()=>{xl=void 0}).add(dt.listen(()=>{xl?.invalidateQueries({queryKey:ln,predicate:s(({queryKey:n,state:r})=>!ou(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Dh,"startBackend");function vl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(vl,"\
cancelQuery");async function kA(e,t,n,r){let o=pe();if(o.profile!==t||o.connectionId!==n)return vl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ut()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await vA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(kA,"fetchStatusForQuery");async function To(e,t,n){
if(!t())return vl(e),null;try{let r=await n();return t()?r:null}finally{t()||vl(e)}}s(To,"fetchWhileCurrent");async function AA(e,t){if(e?.route)return F.requestProfile(e.route,Ni,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return To(t,()=>e.profile===Ss()&&e.connectionId===sn(),()=>F.request(Ni,{},6e4))}s(AA,"fetchDoctor");function su(e,t=Ss()){let n=e?.doctorTarget;return{queryKey:[
...Po,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>AA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(su,"doctorQueryOptions");function SA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:ln}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(SA,"lastStatus");function Oh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=ze();_(()=>{xl=l},[l]);let c=oe(F.state.gateway);oe(F.state.connectionId??Ph),oe(F.state.
profile??Ph),oe(dt);let d=pe(),{connectionId:u,profile:p}=d,h=oe(F.state.focusedSessionId),m=c==="open",g=s(()=>d===pe(),"isCurrentGateway"),x=[...ln,h??null,p,u];o&&x.push(o.key);let y=we({queryKey:x,
queryFn:s(T=>kA(T,p,u,o),"queryFn"),enabled:n&&m,refetchInterval:s(T=>e?4e3:o&&T.state?.data?.ok&&!T.state.error?Bo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>SA(l,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,E=!!b?.ok,w=b?.doctorTarget,k=s(()=>g()&&n&&m&&E&&!y.isError&&ou(d,b)&&(!w||yl(d,w)&&(b.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),A=!!(w&&ou(d,b)&&(w.route||w.connectionId===
u&&w.profile===p)),v=o&&A&&E&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,S=su(y.data,p),N=l.getQueryState?.(S.queryKey),C=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),M={...we({...S,enabled:n&&r&&(!v||t||!!C)&&m&&E&&!y.isError&&A,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:v},
U="checking";return m?i?U="checking":y.isError?U=Ee(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?U="error":E&&(!o||A&&yl(d,w))&&(U="ok"):U="offline",{backend:U,canOpenPlayer:k,connected:m,
doctor:M,gateway:c,isCurrentGateway:g,status:y,statusKey:x}}s(Oh,"useBackend");async function Gt(e,t={},n){let r=ut().selection?.route;return yt(r,e,t,n)}s(Gt,"callStudio");function kl(e,t){let n=pe();
return r=>n!==pe()||!t()?(vl(r),null):Gt(Ln,{id:e},3e4)}s(kl,"studioPlayerRequest");async function iu(e=Gt,{catalog:t=!1}={}){let n=await e(gh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(iu,"readGamesShelf");async function ve(e,t={},n,r){let o=pt();if(!o)throw new Fn;return yt(o.route,e,t,n,r)}s(
ve,"callStudioOnly");function tt(e,t){let{message:n,notLoaded:r}=Ee(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(tt,"studioEr\
ror");function Ge(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Ge,"stored");function Me(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Me,"remember");var Ti=null;function Gh(e){return Ti=e,()=>{Ti===e&&(Ti=null)}}s(Gh,"lendGo");async function lu(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(lu,"insertText");
async function EA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await lu(t,n))return!0}return!1}s(EA,"insertWhenMount\
ed");var au=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function CA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await lu(null,t)){au();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await lu(c,t)){au();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await EA(e,"new",t,o)){au();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(CA,"\
sendPromptToChat");var Ut=s(e=>!!e&&e.id!==Mt&&e.source!==!0,"chatless");function en(e,t,n=null,r=()=>!0){if(r()){if(t.id===Mt)return n?CA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Ut(t)){if(n&&tr("g\
ames.chatPromptRequested",{game:t,prompt:n}),Ti){Ti("build",t.id);return}Me(e,"page","build")&&Me(e,"buildSelected",t.id),F.navigate(ys)}}}s(en,"openGameChat");var ir=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ar=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function lr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...ir,["ultra","Ultra","Maximum reasoning"]]:ir).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(lr,"effort\
Levels");var _o=s(e=>ir.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function kt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(kt,"modelName");
var Es=s(e=>{let{name:t,tags:n}=kt(e);return[t,...n].join(" ")},"modelTitle"),cu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Ur(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Ur,
"providerMarks");var KA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},NA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},RA=new Map(Object.entries(NA).flatMap(([e,t])=>t.map(n=>[n,e]))),Lh=s(e=>KA[RA.get(String(e??"").toLowerCase())]??null,"providerBrand");var BA=[`${H}-session`,"page-art"];function Io(e=null){let{data:t}=we({queryKey:BA,queryFn:s(()=>e(bh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Io,"usePageArt");function Fh(e){let t=Io()?.logos,n=Lh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Fh,"useProvider\
Logo");function cn({slug:e,letters:t,className:n,fallback:r}){let o=Fh(e),i=Om().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(cn,"ProviderMark");var Do="*starred",cr=s((e,t)=>`${e}:${t}`,"starKey");function zh(e,t,n,r){return fe(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||kt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Do)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(cr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(zh,"useModelRows");function Uh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Do,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(cn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(Uh,"ProviderRail");function MA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=kt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(cn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(MA,"ModelRow");function jh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:h,onStar:m,empty:g,withProvider:x}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!c(y))&&(b.preventDefault(),h(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(E=>a(MA,{closed:u&&!c(E),many:d,
mark:t.get(E.provider),on:c(E),onChoose:h,onStar:m,row:E,starred:p.has(cr(E.provider,E.model)),withProvider:x},cr(E.provider,E.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(jh,"ModelList");
var Cs=s(e=>()=>{e(),F.navigate?.(zr("accounts",void 0,sr()))},"connectProvider");function _i(e){let[t,n]=R(()=>{let o=Ge(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Me(e,"buildModelStars",[...i])},
"toggle")]}s(_i,"useModelStars");function Ii(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===Do||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=zh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(h=>{o(h),l("")},"openTab"),query:i,setQuery:l}}s(Ii,"useModelBrowse");function PA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Do)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(PA,"listHead");function TA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Do?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(TA,"\
listEmpty");function Di({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:h,known:m,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:E,needle:w,openTab:k,query:A,setQuery:v}=e,S=t.find(N=>N.slug===b)??null;return[a(Uh,{marks:n,onConnect:d,onTab:k,providers:t,tab:w?null:b},"rail"),a(jh,{empty:TA(e,p,h,m),full:y,groups:E,
head:PA(e,S,g,u),many:x,marks:n,onChoose:c,onStar:s(N=>o(cr(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:i,setQuery:v,stars:r,withProvider:!w&&b===Do},"list")]}s(
Di,"ModelBrowser");var qh=5e3,Wh="modelCatalogs",_A=4,du=new Map,uu=null,Oi=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),Al=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),pu=s((e,t)=>Al(e).find(n=>n?.slug===
t.slug),"rowOf");function fu(e){uu=e??null,du.clear()}s(fu,"keepCatalogs");function $h(){let e=Ge(uu,Wh);return Array.isArray(e)?e.filter(Array.isArray):[]}s($h,"saved");var Hh=s(e=>du.get(e)??{providers:$h().
find(([t])=>t===e)?.[1]},"settledOn");function Yh(e,t){let n=Oi(e),r=Oi(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Yh,"keepListed");function IA(e,t){let n=Hh(e),r=Al(t).map(o=>o.total_models>Oi(o).length?Yh(pu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));du.set(e,{providers:r}),Me(uu,Wh,[...$h().filter(([o])=>o!==e).slice(1-_A),[e,r]])}s(IA,"settle");var DA=s((e,t)=>Al(
t).length?{...t,providers:t.providers.map(n=>Yh(pu(e,n),n))}:t,"keepModels"),OA=s((e,t)=>Al(t).some(n=>Oi(pu(e,n)).some(r=>!Oi(n).includes(r))),"leavesOut");function Gi(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Hh(c),since:null},h=await r(),m=p.since!==null,
g=m&&d-p.since<qh;return m&&!g&&!OA(p.first,h)?(i?.promise===l&&o()&&IA(c,h),{answer:h,source:c,since:null}):{answer:DA(p.answer,h),latest:h,source:c,since:g?p.since:Date.now(),first:g?p.first:m?null:
h}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?qh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Gi,"catalogRead");var Sl=new Set(["openai-codex","openai-api"]),jr=s((e,t)=>Sl.has(e)&&t?.fast===!0,"hasFastMode"),Ks=s((e,t)=>({model:t.model,provider:t.provider,...e&&!jr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function El(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(El,"confirmedProvider");function mu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=El(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(mu,"allowedDraft");function hu(e,t){if(!pt()||!e?.latest()||e.owner!==pe()||e.source!==sr()||e.revision!==dt.get()||e.studio!==Ro.get()||!mu(e,t))throw new Error("Choose \
an available studio model.")}s(hu,"requireDraftRoute");function Li(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Li,"useModelReturn");var gu=0,Vh=ye(0);function bu(e,t){let n=fe(()=>ye(++gu),
[e,t]);return Li(!0,()=>n.set(++gu)),de(()=>()=>n.set(++gu),[n]),n}s(bu,"useDraftCatalogVisit");function Oo(e,t=!0,n=Vh){let r=oe(yn),o=oe(F.state.gateway),i=oe(dt),l=oe(Ro),c=pt(),d=sr(),u=ze(),p=oe(
n),h=[H,"models",d,e??"profile",r.id,i,l,p],m=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&sr()===d&&pe()===r&&dt.get()===i&&Ro.get()===l,"current"),x=Gi(u,h,()=>d,()=>ve("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(k=>To(k,g,x.queryFn),"queryFn"),b=we({...x,select:e?x.select:k=>k.latest??k.answer,queryFn:y,enabled:m,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Li(m&&
n===Vh,()=>b.refetch?.({cancelRefetch:!1}));let E=u.getQueryState?.(h)?.dataUpdateCount,w=fe(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!c)return null;let k=s((v,S)=>({...v,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(h);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===S},"latest")}),
"proof"),A=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:h,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:h,queryFn:y,staleTime:0,retry:!1});let v=u.getQueryState(h);return!g()||!v?.
data?null:k(v.data.latest??v.data.answer,v.dataUpdateCount)},"afterInstall");return{...k(b.data,E),afterInstall:A}},[e,b.data,b.isError,b.isPending,c,r,i,l,d,E,n,p]);return{...b,data:w}}s(Oo,"useModel\
Options");var Jh="buildModel",xu=ye({saves:0,unsaved:null});function Cl(e){let t=Ge(e,Jh);return t&&typeof t=="object"?t:{}}s(Cl,"savedDraftModel");function Kl(e,t){xu.set({saves:xu.get().saves+1,unsaved:Me(e,Jh,
t)?null:t})}s(Kl,"saveDraftModel");var GA=s((e,t)=>!e||!ar(e)&&lr(e).some(([n])=>n===t),"effortAllowed");function Qh({effort:e,...t},n){return e&&GA(n,e)?{...t,effort:e}:t}s(Qh,"withEffort");var Go=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Fi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),yu=s((e,t,n)=>Fi(e,t)?.capabilities?.[n]??null,"modelCaps"),zi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Nl(e,t){let{unsaved:n}=oe(xu),r=Oo(null,t,e.modelVisit),o=n??Cl(e),i=o.provider||o.model?o:r.data,l=mu(r.data,i)?i:null,c=Go(r.data),d=yu(c,l?.provider,
l?.model),u=Qh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(h=>{(h.effort??"")!==(u.effort??"")&&!zi(h,r)||Kl(e,Qh(h,yu(c,h.provider,h.model)))},"update"),r]}s(Nl,"useDraftPick");
function Rl(e){let[t,n,r]=Nl(e,!0),o=fe(()=>Go(r.data),[r.data]),i=Fi(o,t.provider)?.slug??t.provider,l=yu(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:jr(i,l),effortOpen:zi(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Ks(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(Rl,"useNewChatModel");var Xh="buildStartWith",qr=ye(!1),vu=null,Zh=null;function wu(e){Zh=e}s(wu,"setStartPlanListener");function ku(e){vu=e??null;try{qr.set(vu?.storage?.get(Xh,null)==="plan")}catch{}}s(ku,"restoreStartPl\
an");function Au(){let e=s(t=>{qr.set(t),Me(vu,Xh,t?"plan":"build"),Zh?.(t)},"choose");return[oe(qr),e]}s(Au,"useStartPlan");async function Ui(e,t){let n=await e(ph,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Ui,"readGameBuildStatus");async function dr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Gt(dh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:tt(n,"save screenshots")}}}s(dr,"saveCapture");function LA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(LA,"annotationText");async function ji(e,t,n,r=()=>!0){if(!t||Ut(t)||!r())return;let{path:o,failure:i}=await dr(t,typeof n.image=="string"?n.image:"");r()&&(await en(e,t,LA(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(ji,"annotateGame");async function qi(e,t,n,r=()=>!0){if(!t||Ut(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await dr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await en(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(qi,"askAboutGame");var jt=ye(null),Ns=new Set,Wi=new Map;function Bl(e,t=()=>{}){let n=[...Ns].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Bl,"afterSaves");var Lt=s((e,t=()=>{})=>{if(jt.get()!==e&&!Wi.has(e)){let n=s(o=>()=>{Wi.delete(e),o()},
"settled"),r=Bl(n(()=>jt.set(e)),n(t));r&&Wi.set(e,r)}},"claimLive"),vn=s(e=>{Wi.get(e)?.(),Wi.delete(e),jt.get()===e&&jt.set(null)},"releaseLive"),Rs=s((e,t)=>jt.get()===e?Bl(t):t(),"leaveLive");var FA=ye(null),Pl="emulatorGame";function eg(e){let t=Ge(e,Pl);return typeof t=="string"&&t?t:null}s(eg,"pickedGame");function tg({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return de(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(tg,"useMountedGame");function $i(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s($i,"playerBackend");var Ml=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Su({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=ze(),c=I(null),d=I(!1),u=I(null),p=pe(),h=ut().selection,m=$i(p,h),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&an(p,m.route,g),b=x||e==="checking",E=c.current,w=E&&an(E.owner,E.route,E.revision),
k=w&&E.key===m.key,A=k||w&&E.owner===p&&E.connection===m.connection&&!!E.route!=!!m.route,v=w&&(b&&E.owner===p||(h?.route?k:p.connectionId===E.owner.connectionId&&(E.route||p.profile===E.owner.profile))),
S=y?{...m,owner:p,revision:g,frameKey:A?E.frameKey:JSON.stringify([m.key,g]),token:k?E.token:{}}:(b||e==="failed")&&v?E:null,N=y;de(()=>(c.current=S,d.current=N,()=>{d.current=!1}),[S,N]);let C=oe(jt),
K=C==="page",M=I(null),U=oe(i?.mountedGame??FA),T=!N&&!!(S&&K&&M.current),B=!N&&!!(S&&o==="build"&&i&&(U||u.current===i));de(()=>{u.current=B?i:null},[B,i]);let P=s(()=>!!(S&&p===pe()&&c.current?.token===
S.token&&an(S.owner,S.route,S.revision)),"stillCurrent"),z=s(()=>$i(p,ut().selection).key===S.key,"onServingBackend"),G=I(null);de(()=>{G.current=()=>d.current&&P()&&t()&&z()});let D=S?.token,q=_e(()=>!!(D&&
p===pe()&&D===c.current?.token&&G.current?.()),[p,D]),$=s(()=>{if(!P()||!Ml(S,c.current))return!1;let Y=F.state.focusedSessionId.get()??null,V=l.getQueryData([...ln,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||Ml(S,$i(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:K,frameRef:M,buildFrame:U,retainingEmulator:T,retainingBuild:B,canUseBackend:q,actionsReady:N,
canMovePlayer:s(()=>$()&&Ml(S,$i(p,ut().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>To(Y,$,()=>V((re,ee)=>{let te=$i(p,ut().selection),ge=Ml(S,te)?te.route:S.route;return yt(ge,re,ee)})),"readM\
etadata"),canHandoff:!!(S&&m.key===S.key),playerTarget:S?.frameKey??"null",gamesProfile:S?.viaProfile??null,metadataScope:S?.key??null}}s(Su,"usePlayerContinuity");var ur=ye({});function Eu({gameId:e,...t}){ur.set({...ur.get(),[e]:t})}s(Eu,"notePresented");function ng(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ve(
ul,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ee(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:ur.get(),since:n,
capture:o,startedChat:e}}s(ng,"selectionState");async function Tl(e,t){let n=ng(e,t);return await n.capture(),n}s(Tl,"playerSelection");function Cu(){let e=ye(ng()),t=ye(null),n=null,r=s(i=>Rs(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Tl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(Cu,"createBuildPlayerVisit");var St=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),qt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),mT=Object.freeze(["full","screen","device"]),hT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Lo=160,Kn=144,rg=850/1440,og=.621177;var Wr=Object.freeze(["fit",2,3,4]),_l=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),zA=s(e=>({width:Lo*e,height:Kn*e}),"screenAt"),UA=s(e=>{let t=Lo*e/og;return{width:t,height:t/rg}},"deviceAt");function jA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(jA,"largestStep");function sg(e,t,n){let r=e==="device"?UA:zA,o=jA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:Wr.filter(l=>l==="fit"||l<=o)}}s(sg,"playerSize");var lg="inlinePlayer",ig={view:"screen",scale:"fit",finish:"",panel:!1},Ku=ye(null);function cg(e){let t={...ig,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Wr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:ig.finish,panel:t.panel===!0}}s(cg,"clean");var ag=s(e=>Ku.get()??cg(e.storage.get(lg,null)),"current");function Hi(e){
let t=oe(Ku)??ag(e),n=_e(r=>{let o=cg({...ag(e),...r});e.storage.set(lg,o),Ku.set(o)},[]);return[t,n]}s(Hi,"usePlayerPrefs");var Il=new Map,Yi;function qA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Yi??=new IntersectionObserver(n=>{for(let r of n)Il.get(r.target)?.(r.isIntersecting)}),Il.set(e,t),Yi.
observe(e),()=>{Il.delete(e),Yi.unobserve(e),Il.size||(Yi.disconnect(),Yi=null)}}s(qA,"observe");function Fo(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?qA(t.current,r):void 0,[e]),[t,n]}
s(Fo,"useOnScreen");var WA={get:s(()=>null,"get")};function dg(e,t){let n=oe(F.state.profile??WA),r=ut().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=we({queryKey:[H,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Gt(
mh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(dg,"useGameImageQuery");function dn(e,t){return dg(e,t).image}s(dn,"useGameImage");function pr(e){let[t,n]=Fo(!!e?.imageVersion),{image:r,pending:o}=dg(
e,n);return[t,r,o]}s(pr,"useVisibleGameImage");function zo({game:e,...t}){let[n,r,o]=pr(e);return a(Ft,{...t,image:r,imageRef:n,pending:o})}s(zo,"Cartridge");function Ft({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,h=e?.cover,m=I(!1);return m.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!h?f("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(Ft,"CartridgeButton");var Nu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Bs(e){return`Build ${Nu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Bs,"buildPrompt");function Ru({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[H,"games",t.profile,t.scope,t.key]:[H,"games",o,i],u=ut(),p=s((N,C)=>t?
To(N,()=>t.current(u),()=>C(t.request)):l(N,C),"read"),h=JSON.stringify(d),[m,g]=R(null);m&&e&&(m.scope!==h||m.id!==c)&&g(null);let x=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?C=>t&&C.state?.data&&
!C.state.error?Bo:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=we({...x(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,C=>iu(C,{catalog:!0})),"queryFn")}),b=we({...x(r&&!n),queryKey:d,
queryFn:s(N=>p(N,iu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),E=!y.data&&b.data?{...y,data:b.data}:y,w=Array.isArray(b.data?.games)?b.data.games:[],k=(b.data??y.data)?.demo,A={...So,
...k&&typeof k=="object"?k:{},id:Mt},v=m?.scope===h&&m.id===c?y.data?.games.find(N=>N.id===c):null;return{games:b,demo:A,gameList:w,shelf:n?E:b,catalogPick:v,seedPlay:s(N=>g({id:N,scope:h}),"seedPlay")}}
s(Ru,"useGamesShelf");function Ct(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Ct,"formatBytes");function ug(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(ug,"ago");function Bu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Bu,"useVisibleInterval");function Nn(e,t=1e3){let[n,r]=R(()=>Date.now());return Bu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Nn,"useNow");function Ms(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Ms,"spanWords");function Vi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Vi,"clock");function Ps(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ps,"timeOfDay");function Ts({since:e}){let t=Nn(!!e);return e?Vi(t-e):""}s(Ts,"Elapsed");function Dl(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Dl,"useVisibleRefresh");var Ol={gbstudio:"GB Studio",gbdk:"GBDK"},_s={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Mu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Ol[e.kind]??e.kind??null:null,e.rom?.size?Ct(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${ug(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(Mu,"gameMeta");function Pu(e){return`The last build of ${Nu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Pu,"fixPrompt");function Tu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=ze();_(()=>vs("games.removed",l=>{let c={queryKey:[H,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[H,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Tu,"useRemovedGames");var _u={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",$e="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var wn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function zt({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(zt,"ExternalLink");function pg({command:e}){return f("div",{style:{..._u.row,gap:4},children:[a("code",{className:"font-mono",style:_u.code,children:e}),a(il,{appearance:"icon",label:"Copy command",
text:e})]})}s(pg,"CommandLine");async function un(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(un,
"revealOrCopy");function fg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(zt,{ctx:e,href:wn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(fg,"Footer");function Is({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Is,"PageHead");function Ds({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Dt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Ds,"AsyncButton");function Rn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Rn,"Lede");function Qi({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(Qi,
"Small");var mg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:mg,pathLength:100}),a("path",{className:"run",d:mg,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function Gl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Gl,"playableSha");function Ll(e){return e?.web?.buildId??Gl(e)}s(Ll,"playableIdentity");function Uo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Ll(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Uo,"playableUpdate");function gg(e,t){return t?.isError?Ee(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":tt(t.error,"run the player"):e?.
id===Mt&&t?.data?.error?String(t.data.error):null}s(gg,"playerFailure");function Bn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||gg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Bn,"PlayerNotice");function hg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(hg,"Starting");
var $A=8e3;function HA(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),$A);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(HA,"useFrameShown");function Mn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:h=null}){let m=HA(c??null,o),g=null;if(e){let x=n?.data;gg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Rn,{children:x.error}),Ut(e)?null:a(Ds,{icon:"comme\
nt-discussion",run:s(()=>en(u,e,Bs(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[m?null:a(hg,{game:e},"starting"),a(Tm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(hg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}s(Mn,"PlayerStage");function fr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Rn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(fr,"PlayerAway");var Gs=ye(new Map),Os=null;function bg(e){return oe(Gs).get(e)??{}}s(bg,"useInstallation");function xg(e,t){de(()=>{if(t)return Os=e,()=>{Os===e&&(Os=null)}},[e,t])}s(xg,"usePlayingRequest");function Iu(e,t){
Gs.set(new Map(Gs.get()).set(e,t))}s(Iu,"update");function Du(e,t){return Gs.get().get(e)?.pending?!1:(Iu(e,{pending:t,held:null,saving:[]}),!0)}s(Du,"restoreSwap");async function Ou(e,t){let n=Gs.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Os?.id===e?Os:null,o=r?[...Ns].map(l=>l()).filter(Boolean):[];if(Iu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Ji(e,t,!1),"Could not save the game. Try again."}s(Ou,"holdForSwap");function Ji(e,t,n){let r=Gs.get().get(e);if(r?.pending===t){if(!n&&r.held===Os)for(let o of r.
saving)o.resume();Iu(e,{revision:n?t:r.revision})}}s(Ji,"finishSwap");var yg=0,Ls=Bt(!0),mr=Bt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),vg=ye(null),kg=ye(null),Ag=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function YA(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||Ag(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>yt(i.route,Ln,c,d),"queryFn")}).catch(()=>{})}s(YA,"recoverOpen");function Gu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[H,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:Ag(l)+ +(l.state.fetchStatus!=="idle")}]));kg.set({target:t,isCurrent:n,attempts:i})}s(Gu,"recoverPlayerOpens");function wg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(wg,"unavailable");function jo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=et(Ls),{revision:p,
pending:h,held:m}=bg(t),g=u&&d&&!h,x=ze(),y=oe(kg);oe(F.state.connectionId??vg),oe(F.state.profile??vg);let b=pe(),[E,w]=R(null),[k,A]=R(()=>({target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:wg(
o,null),key:++yg})),[v,S]=R(null),N=E?.key===k.key?E:null,C=wg(o,N),K=l&&g?Uo(o,N):null,M=k.visit!==b&&(!N||c===null&&k.visit.connectionId!==b.connectionId),U=k.id===t&&k.revision!==p,T=U||M||k.target!==
c||k.id!==t||k.reload!==n||k.enabled!==r||k.empty!==C||K&&K!==k.build,B=T&&!U&&r&&!!N&&v!==k.key,P=T&&!B?{target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:C,build:K,key:++yg}:k;P!==k&&A(P),_(
()=>{B&&Bl(()=>S(k.key))},[B,k.key,c,t,n,K]);let z=fe(()=>[H,"player",...e?[e]:[],P.id,P.reload,P.key],[e,P]),G=we({queryKey:z,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),D=h&&P!==m?{isPending:!0}:G,{url:q,buildId:$,romSha256:W,builtAt:le}=D.data??{};return xg(P,r&&!!q),_(()=>{if(!r||!g||!y)return;let Y=x.getQueryCache().find({queryKey:z,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),YA(x,Y,P.id,V,y))},[r,g,y,x,z,P.id]),_(()=>{r&&q&&w({key:P.key,url:q,buildId:$,romSha256:W,builtAt:le})},[P.key,r,q,$,W,le]),{player:D,opened:`${P.target}:${P.id}:${P.reload}\
:${P.revision??""}`}}s(jo,"usePlayerQuery");function Sg(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Sg,"shrinkFrame");function Xi({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=I(null),p=I(new Set),h=ze();return de(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let m=u.current,g=0,x,y=s(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),b=s(async w=>{
if(!y(w))return;let k=await i(),A=y(w)?await Sg(k):"";if(y(w)){if(!A){m.attempts+=1,E();return}p.current.add(r);try{await Gt(hh,{id:r,png:A}),h.invalidateQueries({queryKey:[H,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",Ee(v).message)}}},"capture"),E=s(()=>{let w=++g;x?.(),!document.hidden&&m.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(w)},m.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",E),E(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",E)}},[e,t,n,r,c,o,h,i,l]),m=>{m.currentTarget===t.current&&d({frame:m.
currentTarget,key:n})}}s(Xi,"useTitleScreen");function Fl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Fl,"backgroundOf");var VA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,QA=/^#[0-9a-f]{6}$/i;var $r=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Zi=s(e=>typeof e=="string"&&e.length<=4e6&&VA.test(e)?e:"","cleanImage"),Eg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&QA.test(t)):null,"cleanColors");function Cg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[$r(t,40),Number.isFinite(n)||typeof n=="boolean"?n:$r(
n,600)]))}s(Cg,"cleanMetadata");function JA(e,t){let n=Eg(e?.colors),r=Eg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:$r(e?.id,200),name:$r(e?.name,120),role:$r(e?.role,40),
metadata:Cg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Zi(e?.image)}}s(JA,"cleanMark");var Lu=s(e=>Array.isArray(e)?e.slice(0,20).map(JA).filter(t=>t.id):[],"cleanMarks");function Kg(e){
return{target:{name:$r(e?.target?.name,120),role:$r(e?.target?.role,40),metadata:Cg(e?.target?.metadata)},note:$r(e?.note,2e3),image:Zi(e?.image)}}s(Kg,"cleanNote");var Ng={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Rg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Bg=s(e=>Object.hasOwn(Rg,e)?Rg[e]:e.length===1?e.toUpperCase():e,"cap"),XA=new Set(["shift","control","alt","meta","tab","escape"]);function Fu(e){
let t=new Map;for(let[r,o]of Object.entries(Ng)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!XA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Ng).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(Bg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Fu,"bindingsFor");var Mg=Fu(),ea=Mg.buttons;function Pg(e,t=Mg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Bg(n):null}
s(Pg,"gameKey");var eS="input, textarea, select, [contenteditable]",tS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",nS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Tg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),rS=2500;function oS(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Fl(e.parentElement,getComputedStyle).css,ink:t.color}}s(oS,"appColours");function sS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(sS,"themeCss");function zu(e,t){let n=e.target;return!Pg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(eS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(tS):!e.key.startsWith("Arrow")||!n?.closest?.(nS)}s(zu,"forwardsGameKey");function zn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(Tg),[p,h]=R([]),m=I(new Map),g=I(0),x=I({}),y=I(),b=I(!o),E=I(!1),w=I(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let k=_e(P=>{try{t.current?.contentWindow?.postMessage(P,"*")}catch{}},
[]),A=_e((P,z={})=>k({cs:"cmd",...z,type:P}),[]),v=_e(()=>A(x.current.visible?St.RELEASE:St.HOLD),[]),S=I(""),N=_e(P=>{let z=t.current?sS(oS(t.current)):"";z&&!(P&&z===S.current)&&(S.current=z,A(St.THEME,
{css:z}))},[]),C=_e(()=>{for(let{key:P,code:z}of w.current.values())A(St.KEY,{key:P,code:z,down:!1});w.current.clear()},[]),K=_e(()=>{y.current=void 0,u(Tg),h([]),w.current.clear(),E.current=!1;for(let P of m.
current.values())P();m.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let P=s(z=>{b.current=!!(o.current&&z.target&&o.current.contains(z.target)),b.current||C()},"arm");return window.addEventListener(
"pointerdown",P,!0),window.addEventListener("focusin",P,!0),()=>{window.removeEventListener("pointerdown",P,!0),window.removeEventListener("focusin",P,!0)}},[]);let M=_e((P,z,G=rS)=>new Promise(D=>{let q=++g.
current;m.current.set(q,($=z)=>D($)),A(P,{id:q}),e.setTimeout(()=>{m.current.has(q)&&(m.current.delete(q),D(z))},G)}),[]);_(()=>{let P=s((D,q)=>{let $=m.current.get(D);$&&(m.current.delete(D),$(q))},"\
answer"),z={[qt.LISTENING]:D=>{K(),E.current=D.saves===!0,v(),N(!1)},[qt.FOCUS]:D=>c(!!D.value),[qt.SNAP]:D=>P(D.id,Zi(D.url)),[qt.STATE]:D=>{N(!1),y.current=Fu(D.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.recording})},[qt.MARKS]:D=>h(Lu(D.marks)),[qt.TAKEN]:D=>P(D.id,{image:Zi(D.image),marks:Lu(D.marks)}),
[qt.FLUSHED]:D=>P(D.id,D.kept===!0),[qt.NOTE]:D=>{x.current.onAnnotate?.(Kg(D))},[qt.LOG]:D=>D.level==="error"&&console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},G=s(D=>{let q=t.current,
$=D.data;q&&D.source===q.contentWindow&&$&&typeof $=="object"&&z[$.cs]?.($)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),_(()=>{if(!n)return;
let P=s(z=>{let G=z.type==="keydown",D=z.code||z.key,q=w.current.get(D);if(!G&&q){w.current.delete(D),A(St.KEY,{...q,down:!1});return}!t.current||!b.current||!zu(z,y.current)||(z.preventDefault(),z.repeat||
(G&&w.current.set(D,{key:z.key,code:z.code}),A(St.KEY,{key:z.key,code:z.code,down:G})))},"forward");return window.addEventListener("keydown",P),window.addEventListener("keyup",P),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",P),window.removeEventListener("blur",C),C()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let P=new MutationObserver(()=>N(!0));return P.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>P.disconnect()},[n,i]),
_(v,[n,i]),_(()=>{let P=s(()=>E.current?{kept:M(St.FLUSH,!1),resume:s(()=>A(St.RESUME),"resume")}:null,"save");return Ns.add(P),()=>Ns.delete(P)},[]);let U=_e(P=>A(St.PRESS,{action:P}),[]),T=_e(()=>M(
St.SNAP,""),[]),B=_e(()=>M(St.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:U},marks:p,snap:T,send:A,press:U,takeMarks:B}}s(zn,"usePlayerBridge");function Uu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:h,optionsOpen:m,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:E,retainingBuild:w,retainingEmulator:k,running:A}){let v=g==="emulator",[S,N]=R(()=>({id:eg(o),reload:0})),[C,K]=R(!1),[M,U]=R(null),[T,B]=R(!1),P=!!(S.id&&S.id!==Mt),z=e&&P,G=we(
{queryKey:[H,"gameBuildStatus",c,S.id,h],queryFn:s(Oe=>b(Oe,rt=>Ui(rt,S.id)),"queryFn"),enabled:z,refetchInterval:z&&v&&x?5e3:!1,refetchOnWindowFocus:v&&x,retry:!1}),D=G.data?.game,{games:q,shelf:$,demo:W,
gameList:le,catalogPick:Y,seedPlay:V}=Ru({enabled:e,returning:E,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:b,selectedId:S.
id});Tu({emulator:k?S.id:null,inline:w?t:null,refetchBuild:G.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let re=$.isError?tt($.error,"list your games"):null,ee=le.find(Oe=>Oe.id===S.id),te=G.data?.
code==="NO_GAME"&&!G.isFetching&&!G.isError,ge=P&&(A||k)&&te,ue=ge||S.id===Mt||!S.id?W:D?{...Y??ee,...D}:Y??ee??null,L=tg({frameRef:x?i:null,target:y,profile:c,selection:S,game:ue}),Z=L?null:G.isError?
tt(G.error,"read the game build"):re;_(()=>{ge&&(N(Oe=>({id:null,reload:Oe.reload})),Me(o,Pl,null))},[ge,S.id]),_(()=>{v&&L&&K(!0)},[v,L?.id]),_(()=>{v&&A&&p===null&&Lt("page")},[v,A,p]),_(()=>()=>vn(
"page"),[]);let{player:se,opened:Re}=jo({id:L?.id??null,reload:S.reload,game:D,queryFn:kl(L?.id,()=>!!ue&&n()),enabled:(A||k)&&C&&!!L&&x,canRequest:e&&!!ue,target:y}),Se=I(null),Ze=Uo(G.isError?null:D,
se.data),ne=!!(x&&Ze&&M!==Ze),he=A&&!l&&(C||v),ae=(he||k)&&x&&L&&se.data?.url&&!se.isError&&!se.data.error?`${Re}:${se.data.url}`:null,ce=!!(he||ae)&&x&&v,be=zn({ctx:o,frameKey:ae,frameRef:i,onAnnotate:s(
Oe=>ji(o,L,Oe,r),"onAnnotate"),visible:ce&&!m}),We=s(()=>qi(o,L,be.snap,r),"ask"),Je=G.isError?null:D,Ie=dn(Je,e&&v&&x),X=e&&v&&x&&Je?.id===L?.id&&Ie&&!Ie.thumb?Je?.id:null,xe=ce&&be.frame.ready&&!be.
frame.paused,Ue=Xi({ctx:o,frameKey:ae,frameRef:i,gameId:X,playing:xe,snap:be.snap,canUseBackend:r});return{ask:We,bridge:be,capturesOpen:T,currentBuild:Ze,frameKey:ae,game:L,gameError:Z,gameList:le,games:q,
libraryError:re,onEmulator:v,onFrameLoad:Ue,play:s(Oe=>{Rs("page",()=>{V(Oe),N(rt=>({id:Oe,reload:rt.reload+1})),Me(o,Pl,Oe)}),d("emulator")},"play"),player:se,playerVisible:ce,rebuilt:ne,selected:ue,
setCapturesOpen:B,setDismissed:U,setEmu:N,shelf:$,showPlayerStage:he,stageRef:Se}}s(Uu,"useStudioEmulator");var _g="96px",Ig=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${$e};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Q};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${$e};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${$e};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
-ui-yellow)}`,Dg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Og=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${_g}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${_g}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,Gg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Fs=[],ju=new Set,Lg=s(()=>{for(let e of ju)e()},"changed");function qu(){return Fs.length?Fs[Fs.length-1].id:null}s(qu,"wantedBackground");function Fg(e){return ju.add(e),()=>ju.delete(e)}s(Fg,"on\
BackgroundChange");function Hr({id:e}){return de(()=>{let t={id:e};return Fs.push(t),Lg(),()=>{Fs.splice(Fs.indexOf(t),1),Lg()}},[e]),null}s(Hr,"Background");function iS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(iS,"noProviderReady");function zg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!iS(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${Ke} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${ke}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(zr("accounts",void 0,sr())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(zg,"ProviderNoti\
ce");function Ug(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",ke,t.installation,t.session])}s(Ug,"studioWorkspace");function Yr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Yr,"workspaceKey");function jg(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Ge(e,t);if(n==null)continue;let r=Yr(e,t);Me(e,r,n)&&Me(e,
t,null)}}s(jg,"restoreWorkspace");var ta=new Map;function qg(e){ta.clear(),ku(e),wu(t=>{for(let n of ta.values())n.value.get().idea||n.edit({plan:t})})}s(qg,"registerDrafts");function Wg(e){let t=Yr(e,"buildNewGame");if(!ta.has(t)){let n=Ge(
e,t),r=ye({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:qr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Me(e,t,c.idea||c.plan!==qr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:qr.get()})},"clear");ta.set(t,{value:r,starting:ye(!1),edit:o,clear:i})}return ta.get(t)}s(Wg,"newGameDraft");var aS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function zl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Wg(e),h=oe(c),m=h.idea,g=h.plan?"plan":"build",x=s(A=>u({idea:A}),"setIdea"),y=s(A=>u({plan:A==="plan"}),"setMode"),b=oe(d),E=I(null);de(()=>{let A=E.current;A&&(A.style.height="auto",A.style.
height=`${Math.min(Math.max(A.scrollHeight,66),220)}px`)},[m]),de(()=>{let A=E.current;if(!(!A||!t)){if(t.current){let{start:v,end:S,direction:N}=t.current;t.current=null,A.focus(),A.setSelectionRange(
v,S,N)}return()=>{!n&&A.ownerDocument.activeElement===A&&(t.current={start:A.selectionStart,end:A.selectionEnd,direction:A.selectionDirection})}}},[]);let w=s(async()=>{if(!(!n||!r||d.get()||!m.trim()||
l)){d.set(!0);try{await n({idea:m,name:"",plan:g==="plan"})===!0&&p(h)}finally{d.set(!1)}}},"start"),k=s(A=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(A.key)){A.preventDefault();let v=g===
"build"?"plan":"build";y(v),A.currentTarget.parentElement?.querySelector(`[data-mode="${v}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(A=>x(
A.target.value),"onChange"),onKeyDown:s(A=>{A.key==="Enter"&&!A.shiftKey&&!A.nativeEvent?.isComposing&&(A.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:E,rows:3,value:m}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||b||l||!m.trim(),onClick:s(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(zg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:aS.map(A=>f("button",{"aria-checked":g===A.id,className:g===A.id?"cs-b-opt on":"cs-b-opt","data-mode":A.id,onClick:s(
()=>y(A.id),"onClick"),onKeyDown:k,role:"radio",tabIndex:g===A.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:A.title}),a("span",
{children:A.text}),a("em",{children:A.ends})]})]},A.id))})]})}s(zl,"BuildNewGame");function lS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(lS,"createSlots");var Wu=lS();
function Vr({name:e,props:t={},slots:n=Wu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Vr,"Slot");var pn=Bt(null),Ju=Bt(!1),hr=new Map,Un=new Map,jl=new Set,Qr=new Set,Yu=ye(0),$g=200,$u=32*1024*1024,cS=15e3,na={state:"loading"},Hg={state:"none"},Ul=0,Hu=0,Vu=!1,Yg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Qu=s(e=>hr.get(e)??Un.get(e),"findAsset"),Vg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>cS,"expired");function Xu(e){let t=Un.get(e);t&&(Ul-=t.bytes,Un.delete(e),jl.delete(e))}s(Xu,"dropCac\
hedAsset");function dS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=Un.size<$g&&Ul+r<=$u;if(!(r>$u||!e.listeners.size&&!o))for(e.bytes=r,Un.set(e.
key,e),e.listeners.size||jl.add(e.key),Ul+=r;Un.size>$g||Ul>$u;)Xu(jl.values().next().value??Un.keys().next().value)}s(dS,"keepCachedAsset");async function uS(e){let{path:t,version:n,root:r}=e,o=Hg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ve(zm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(hr.get(e.key)===e&&!(!e.listeners.size&&(hr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),dS(e);for(let i of e.listeners)i(o)}}s(uS,"loadAsset");
function pS(){for(Vu=!1;Hu<4&&Qr.size;){let e=Qr.values().next().value;if(Qr.delete(e),!e.listeners.size){hr.delete(e.key);continue}Hu+=1,uS(e).finally(()=>{Hu-=1,Qg()})}}s(pS,"pumpAssets");function Qg(){
!Vu&&Qr.size&&(Vu=!0,queueMicrotask(pS))}s(Qg,"scheduleAssetPump");function Zu(e,t,n,r){let o=Yg(e,t,n),i=Qu(o),l=Vg(i);if(i?l?(Xu(o),i.result=na,i.failedAt=0,Qr.add(i)):Un.delete(o)&&(Un.set(o,i),jl.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:na,failedAt:0},Qr.add(i)),hr.set(o,i),i.listeners.add(r),Qg(),l)for(let c of i.listeners)c(i.result);else i.result!==na&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||hr.get(o)!==i||(Qr.delete(i)||i.result!==na)&&hr.delete(o)})}}s(Zu,"subscribeAsset");function ql(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of Un)n(o)&&Xu(r);for(let[r,o]of hr)n(o)&&(hr.delete(r),Qr.delete(o));Yu.set(Yu.get()+1)}s(ql,"forgetAsset");
function ep(){return oe(Yu)}s(ep,"usePutBack");function Wt(e,t){let n=ep(),r=et(pn),o=et(Ju),i=e?Yg(e,t,r):null,l=i&&!o?Vg(Qu(i)):!1,c=_e(d=>e&&!o?Zu(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Gm(c,()=>i?Qu(
i)?.result??na:Hg)}s(Wt,"useAsset");function Jr(e,t){let n=et(pn),r=Wt(e,t),{state:o,asset:i}=r,l=I(null);de(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Jr,"useAssetPreview");function Wl(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Wl,"parts");function tn(e,t){let[n,r]=[Wl(e),Wl(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(tn,"isNewer");function tp(e,t,n){return Wl(n)?(Array.isArray(e)?e:[]).filter(r=>tn(r.version,t)&&!tn(r.version,n)):[]}s(tp,"releasesBetween");function $t(e){
return Wl(e)?.join(".")??null}s($t,"stable");async function ra(e){let n=(await yt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===H);return n?.catalog_name&&n.update_available&&(await yt(e.route,wt,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(ra,"readPlugin");function np(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=$t(n?e.catalog_version:r);return o&&t&&!tn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(np,"offerFor");function zs(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(zs,"sameOffer");var Jg=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function rp(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||($t(r)?null:r),expected:n??e?.latest}}s(rp,"activationTarget");function op(e,t){let n=$t(t.version);return e.source&&Jg(t)!==e.source||e.sha&&t.installed_sha&&
e.sha!==t.installed_sha||e.revision&&!$t(e.revision)&&e.sha&&e.revision!==e.sha||e.expected&&n&&e.expected!==n&&n!==$t(e.from)}s(op,"differentInstall");function Xg(e,t){let n=$t(t.version);return!t.installed_sha&&
!tn(n,e.from)?null:{external:!0,replaced:!0,source:Jg(t),expected:n,sha:t.installed_sha,root:e.root,from:e.from,at:Date.now()}}s(Xg,"replacementFor");async function Zg(e,t,n,r){let o=await ra(e);if(!o)
throw new Error("Hermes could not confirm the installed plugin.");let i=np(o,t);if(r){let l=rp(r.offer,r.sha,r.expected),c=l.sha,d=tn(o.version,r.from??t);if(op({...l,from:r.from},o)||o.pinned_sha&&!o.
catalog_name)return{changed:o};if(r.confirmed||c&&o.installed_sha===c||!c&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d;return{reload:!0,restart:r.restart,external:u?
$t(o.version):null}}if(i&&r.offer&&!zs(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market befor\
e continuing.")}return n&&!zs(n,i)?{changed:o}:{offer:i}}s(Zg,"checkOffer");var $l=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],Xr="update",qo="updatePending",fS=3e5;function Ht(e,t,n,r){return yt(e.route,t,n,r)}s(
Ht,"requestOn");async function Wo(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")
return null;let i=(await F.profileRoutes().catch(()=>[])??[]).find(l=>lt(l)===n&&(l.connectionId??"local")===r);return i&&t===pe()?{route:i,profile:n}:null}s(Wo,"installTarget");async function Us(e=!1){
let t=pe(),n=pt();if(n?.route?.connectionId===(t.connectionId??"local")&&lt(n.route)===ke)return{route:n.route,profile:ke,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>lt(i)===ke&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==pe())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(Us,"studioReloadTarget");var mS=new Set(["starting","working","waiting","streaming"]);async function Yt(e){if(!e)return[];let t=await Ht(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>mS.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Yt,"busyChats");function jn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(jn,"busySentence");function sp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(sp,"activationProblem");async function hS(e){if(e.owner&&e.owner!==pe())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!=
"function")return!1;let i=lt(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&lt(c)===i),!t||o!==pe())return!1}let n=s(o=>F.requestProfile(t,
"plugins.manage",{action:"toggle",name:H,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!sp(r)}s(hS,"reloadStudio");async function eb({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),waitMs:i=2e3,
checkTries:l=5}){for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;
u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}if(o(null),e&&t.profile===ke&&e.profile!==ke){let d=await r();if(d)return{ok:!1,error:d};if(t.owner&&t.owner!==pe())return{ok:!1,error:"The act\
ive Hermes profile changed."};let u;try{u=await Ht(e,pl,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??
"no answer"})`};try{let p=await n();if(p.length)return{ok:!1,error:jn(p,"reload")}}catch(p){return{ok:!1,error:String(p.message??p)}}}let c=await r();if(c)return{ok:!1,error:c};try{return{ok:!0,reloaded:await hS(
t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(eb,"loadIntoStudio");async function ip(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.map(async i=>{let l=await Ht(i,wt,
{sync:!1,activation_only:!0},15e3);if(!l?.ok||l.plugin?.root!==n||l.plugin.installed_in?.profile!==e.profile)throw new Error("Check the HermRetro installation for each profile in Hermes Market.");return[
i.profile,l.process]}));return Object.fromEntries(o)}s(ip,"checkInstallation");async function oa({install:e,studio:t,options:n={},version:r,expected:o,latest:i,root:l,owner:c,pending:d,busy:u=s(async()=>[],
"busy"),confirmInstallIdle:p,onStep:h=s(()=>{},"onStep"),onWaiting:m=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:E=5}){
let w,k=d?.processes;try{if(d?.root&&d.root!==l)throw new Error("The HermRetro installation changed.");if(w=await Zg(e,r,o,d),l&&!w.changed&&(w.offer||w.reload)){let T=await ip(e,t,l);k??=T}}catch(T){
return{kind:d?"partial":"failed",error:String(T.message??T)}}if(w.changed)return d&&x(),{kind:"changed",row:w.changed,error:"Check for updates again on the hermretro page."};if(!w.reload&&!w.offer)return{
kind:"current"};let A;try{A=await u()}catch(T){return{kind:"failed",error:`Could not check whether a game is being built (${String(T?.message??T)})`}}if(A.length)return{kind:"busy",chats:A};let v=await p();
if(v)return{kind:"failed",error:v};if(c&&c!==pe())return{kind:"failed",error:"The active Hermes profile changed."};h(0);let S;if(w.reload)S={ok:!0,restart_required:w.restart};else{if(g({root:l,processes:k,
offer:w.offer,expected:i,from:r})===!1)return{kind:"failed",error:"Could not save update progress."};let T=s(B=>(d||x(),B),"refuse");try{S=await Ht(e,"plugins.manage",{action:"update",name:H,...n},fS)}catch(B){
let P=String(B?.message??B??"The update did not finish.");return typeof B?.code=="number"?T({kind:"failed",error:P}):{kind:"partial",error:`Hermes's answer was lost (${P}), so the update may not have \
finished`}}if(S?.scan_blocked){let B=Array.isArray(S.scan_findings)?S.scan_findings:[];return T(S.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"bl\
ocked",error:`Hermes's security check stopped this version (${S.scan_verdict??"blocked"}).`})}if(S?.consent_required)return T(n.accept_capabilities?{kind:"failed",error:S.error??"Hermes did not apply \
the update."}:{kind:"review",findings:[],lines:Array.isArray(S.delta_lines)?S.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!S?.ok)return T({kind:"failed",error:S?.error??"The update did not\
 finish."});if(S.unchanged)return T({kind:"current"});if(g({root:l,processes:k,offer:w.offer,expected:i,from:r,confirmed:!0,restart:sp(S),sha:S.sha})===!1)return{kind:"partial",error:"Could not save u\
pdate progress."}}if(c&&c!==pe())return{kind:"partial",error:"The active Hermes profile changed."};let C=(w.reload?w.restart:sp(S))?[e.profile]:[];if(h(1),t&&t.profile!==e.profile){let T=await eb({install:e,
studio:t,busy:u,confirmInstallIdle:p,onWaiting:m,waitMs:b,checkTries:E});if(!T.ok)return{kind:"partial",error:T.error};T.reloaded||C.push(t.profile)}h(2);let K=w.offer??d?.offer,M=C.length>0,U=w.external?
{external:!0,expected:w.external}:rp(K,S.sha??d?.sha,d?d.expected:i);return y({result:"updated",restart:M,gateways:C,processes:k,at:Date.now(),...U}),{kind:"updated",restart:M}}s(oa,"runUpdate");async function sa({
install:e,studio:t,busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Co\
uld not check whether a game is being built (${String(p?.message??p)})`}}if(d.length)return{kind:"busy",chats:d};let u=await eb({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});
return u.ok?u.reloaded?(o(),{kind:"reloaded"}):{kind:"restart"}:{kind:"failed",error:u.error}}s(sa,"runReload");var ap="0.28.2:a5399dfee0218d0a84e668134fddea114a1b4ca7f15ce8cf217d21585752515a",tb=s(e=>Ht(e,wt,{sync:!1,activation_only:!0},15e3),"identity");async function nb(e,t,n){let r=pe(),o=await Wo(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)
throw new Error("Installation unavailable.");let i=n&&e.profile!==ke?await Wo({profile:ke},r):null;if(n&&e.profile!==ke&&!i)throw new Error("Studio unavailable.");let[l,c,d]=await Promise.all([tb(o),i&&
tb(i),(t.source||t.sha)&&ra(o)]);if(r!==pe())throw new Error("The Hermes profile changed.");let u=[[l,e.profile]];if(i&&u.push([c,ke]),t.source||t.sha){if(!d)return{restartFor:"manager"};if(op(t,d)){let m=Xg(
t,d);return m?{replacement:m}:{restartFor:"manager"}}if(d.catalog_name&&!d.installed_sha||d.pinned_sha&&!d.catalog_name&&!t.replaced)return{restartFor:"manager"}}let p=t.gateways??(t.restart?[t.gateway??
e.profile]:[]),h={...t.processes};for(let[m,g]of u){let x=m?.plugin;if(!m?.ok||!x?.root||x.installed_in?.profile!==e.profile||x.root!==l.plugin.root||t.root&&t.root!==x.root)return{restartFor:"manager"};
let y=h[g]??t.process,b=y?!!(m.process&&m.process!==y):!t.gateways&&tn(x.version,t.from);if(m.restart_needed||p.includes(g)&&!b)return h[g]??=y??m.process,{restartFor:"hermes",gateway:g,processes:h};if(m.
restart_needed!==!1||!m.desktop_build||!x.version||x.version!==l.plugin.version||m.desktop_build!==l.desktop_build)return{restartFor:"manager"}}return d?.version&&d.version!==l.plugin.version?{restartFor:"\
manager"}:t.expected&&t.expected!==$t(l.plugin.version)?{restartFor:"manager"}:l.desktop_build!==ap?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:l.plugin.version}}s(nb,"verifyActivat\
ion");function lp(e,t){return!!(t&&e.profile===t&&e.connectionId==="local"&&typeof F.restartGateway=="function")}s(lp,"canRestart");async function rb(e,t,n,r){if(e!==pe()||!lp(e,t))return!1;let o=await Us(
n),i=await Wo({profile:t},e);if(!i||(await Yt(i)).length||o&&t!==ke&&(await Yt(o)).length)throw new Error("Check that all chats are idle before restarting.");let l=await r();if(l)throw new Error(l);return e!==
pe()?!1:await F.restartGateway()===!0}s(rb,"restartHere");function cp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(cp,"belongs");var Hl=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function js(e,t){let n=Ge(
e,qo);return n&&cp(n,t)?qo:qo+Hl(t)}s(js,"pendingKey");function kn(e,t,n){return Me(e,Xr+Hl(t),n?{...n,...t}:null)}s(kn,"saveActivation");function gS(e,t){let n=Ge(e,Xr+Hl(t));if(n)return n;let r=Ge(e,
Xr);return!r||!cp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(kn(e,t,r)&&Me(e,Xr,null),r)}s(gS,"receipt");function ob({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:l,
resolving:c,state:d,setState:u,offer:p,latest:h}){let m=Hl(t),g=pe(),x=I(null),[y,b]=R(null),[E,w]=R(null),k=E?.key===m?E:Ge(e,"updateLater"+m)??Ge(e,"updateLater"),A=!!(p&&(k?.target===p.revision||h&&
k?.version===h)),v=JSON.stringify([m,p?.source,p?.revision]),S=d.phase==="idle"&&!d.queued,N=x.current?.key===m&&x.current.visit===g,C=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",K=S?!!(p&&(y===v||!c&&!A)):y===m,M=r?.desktop_build;_(()=>{if(!l)return;let T=Ge(e,"updateVersion"+m),B=!N;if(x.current={key:m,visit:g,connectionId:t.connectionId},!B&&!S)return;if(B){b(null);
let z=Ge(e,js(e,t));if(z&&cp(z,t)){u({phase:"partial",step:0,error:z.error??null});return}u({phase:"idle",step:0})}let P=gS(e,t);!P&&!i&&(tn(o,T)||M&&M!==ap)&&(P={result:"updated",from:T,external:!0,at:Date.
now(),root:r.plugin.root},kn(e,t,P)),P?u({phase:"verify",step:2,marker:P}):!i&&$t(o)&&!$t(T)&&Me(e,"updateVersion"+m,o)},[m,g,o,M,i,l]),_(()=>{if(d.phase!=="verify"||!N)return;let T=pe(),B=d.marker,P=!0,
z=s(G=>{if(!P||T!==pe())return;let D=Ge(e,Xr+m);if(D&&D.at!==B.at)return;if(G.replacement&&!d.followed&&kn(e,t,G.replacement)){u({phase:"verify",step:2,marker:G.replacement,followed:!0});return}G.replacement&&
(G={restartFor:"manager"});let q={step:2,from:B.from,external:B.external};if(!G.version){let $={...B,restart:G.restartFor==="hermes"||B.restart};G.gateway&&Object.assign($,{gateway:G.gateway,processes:G.
processes}),kn(e,t,$),u({...q,...G,phase:"restart",marker:$});return}if(!Me(e,"updateVersion"+m,G.version)||!kn(e,t,null)){u({...q,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!tn(G.version,B.from)){u({phase:"idle",step:0}),b(null);return}u({...q,phase:"done",activated:G.version,revision:B.revision??B.sha}),!B.deferred&&!D?.deferred&&b(m)},"finish");return nb(t,B,n).then(z,
()=>z({restartFor:"manager"})),()=>{P=!1}},[m,d.phase,d.marker,N]),_(()=>{d.phase==="done"&&!K&&p&&p.revision!==d.revision&&(!h||tn(h,d.activated))&&u({phase:"idle",step:0})},[d.phase,K,p?.revision,h]);
let U=s(()=>{if(p){let T={key:m,version:h,target:p.revision};w(T),Me(e,"updateLater"+m,T)}b(null)},"later");return{open:(N||C)&&K,initializedHere:N,later:U,show:s(()=>b(m),"show"),hide:s(()=>b(null),"\
hide"),setOpen(T){if(T)b(S?v:m);else if(S)U();else{if(d.phase==="restart"&&N){let B={...d.marker,deferred:!0};Ge(e,Xr+m)?.at===B.at&&(kn(e,t,B),Me(e,"updateLater"+m,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(ob,"useNotices");var sb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function dp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=sb[n]??sb.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(dp,"UpdateChip");var up=ye(!1);function Pt(){return!!up.get()}s(Pt,"isUpdating");function ia(){return!!oe(up)}s(ia,"useUpdating");function Pn(e){up.set(!!e)}s(Pn,"setUpdating");var fn="hermretro is updating. You can s\
tart again in a moment.";var bS=[["new","New"],["fixed","Fixed"]];function xS({release:e,dated:t}){let n=bS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(xS,
"Release");function pp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(xS,{dated:t.length>1,release:n},n.version))}):null}s(
pp,"ReleaseNotes");function yS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(yS,"ridge");var vS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:yS(t)}));function ib(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),vS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(ib,"Sunset");function fp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(pp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(O,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(O,{name:"chevron-down",size:16})]}),a(pp,{releases:t})]})]})}s(fp,"Highlights");function Zr({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(ib,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(O,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(Zr,"UpdateHead");var eo=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),$o=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function Yl({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(O,
{name:"clock",size:13}),e]}):null}s(Yl,"WaitLine");function ab({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(ab,"UpdateButton");function wS({step:e,waiting:t}){let n=t?.length?$l.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):$l;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(wS,"Steps");function kS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(kS,"Findings");var aa=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function AS(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Zr,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/$l.length*100}%`}})},"bar"),a(wS,{step:e.step,waiting:e.waiting},"s"),a(eo,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Zr,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[aa(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(kS,{review:e.review},"f"):null]},"b"),a(eo,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a($o,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Zr,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:aa(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
eo,{children:[r,a($o,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Zr,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?aa(e.error||"Hermes could not confirm the installation."):aa(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(Yl,{text:e.blocked},"w"),a(eo,{children:[r,a($o,{},"fill"),e.uncertain&&a(j,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",l=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",c=o&&e.commands?a(j,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(j,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(Zr,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:aa(l)},"b"),a(Yl,{text:e.restartError||i&&e.blocked},"w"),a(eo,{children:[a(j,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a($o,{},"fill"),!o&&a(j,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),c]},"f")]}case"done":return[a(Zr,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(fp,{releases:e.installedNotes},"n"),a(eo,{children:[f("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),
"Ready to use"]},"ok"),a($o,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(Zr,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
fp,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(Yl,{text:e.
blocked},"w"),a(eo,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a($o,{},"fill"),a(ab,{update:e},"go")]},"f")]}}s(AS,"content");var SS='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function mp({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",l=s(()=>r(!1),"close"),c=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...c.current?.querySelectorAll(SS)??[]],"inside");(p()[0]??c.current)?.
focus();let h=s(m=>{if(m.key!=="Tab")return;let g=p();if(!g.length){m.preventDefault();return}let x=g.indexOf(document.activeElement),y=m.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;m.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",h,!0),()=>{window.removeEventListener("keydown",h,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:AS(e,i?l:null)})}):
null}s(mp,"UpdateDialog");var hp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var Vl=30*6e4,ES=5e3,CS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function KS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
KS,"queuedSentence");function gp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=ze(),c=t.data?.plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,
u=t.data?.plugin?.version??null,p=pe(),h={connectionId:p.connectionId??"local",profile:d},m=js(e,h),g=[H,"plugin-update",d,h.connectionId],x=we({queryKey:g,queryFn:s(async()=>{let ne=await Wo(c,p);return ne?
{target:ne,row:await ra(ne)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:Vl,staleTime:Vl/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=R({phase:"idle",step:0}),E=!!t.data?.restart_needed,
w=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,k=x.data?.target??null,A=x.data?.row??null,v=n&&d&&k&&!E&&!x.isError?np(A,u):null,S=!!(v&&!v.latest),N=we({queryKey:[H,"releases",S],queryFn:s(
async()=>(await Zt(yh,{tags:S},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!v||y.phase==="done"),refetchInterval:Vl,staleTime:Vl/2,refetchOnWindowFocus:!1,retry:!1}),C=N.data?.ok?N.data.releases:[],K=v?.latest??
(S?$t(C.find(ne=>ne.sha===v.revision)?.version):null),M=!!v&&(!K||tn(K,u)),U=tp(C,u,K),T=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:P,later:z,show:G,hide:D,initializedHere:q}=ob(
{ctx:e,scope:h,version:u,stale:E,state:y,setState:b,settled:w,studioExists:T,status:t.data,resolving:S&&N.isFetching&&!N.data,offer:M?v:null,latest:K}),$=I(!1),W=I({tried:!1,after:-1}),le=w&&q&&E,Y=M&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||le,V=we({queryKey:[H,"update-busy",h.connectionId],queryFn:s(async()=>Yt(await Us(T)),"queryFn"),enabled:n&&Y,refetchInterval:ES,retry:!1}),re=y.
raced&&(V.dataUpdatedAt??0)>y.racedAt,ee=!re&&y.raced||(Array.isArray(V.data)?V.data:[]);_(()=>{re&&b(ne=>({...ne,raced:void 0,racedAt:void 0}))},[re]);let te=s(ne=>r?CS(ne):o||(ee.length?jn(ee,ne):null),
"blockedFor"),ge=te("update"),ue=s(async(ne={options:{},offer:v,latest:K,owner:p,profile:d})=>{if($.current||!k)return;let he=Ge(e,m),ae=!!he,{options:ce}=ne;if(ne.owner!==pe()||ne.profile!==d||!ae&&!zs(
ne.offer,v)){b({phase:"idle",step:0}),D();return}if(G(),ge){o||b(Ie=>({...Ie,queued:ne}));return}$.current=!0,Pn(!0),b({phase:"updating",step:0});let be,We;try{let Ie=null;try{Ie=await Us(T)}catch(X){
be={kind:"failed",error:`Could not reach the hermretro profile (${String(X?.message??X)})`}}be??=await oa({install:k,studio:Ie,options:ce,expected:ne.offer,latest:ne.latest,root:t.data?.plugin?.root,owner:p,
pending:he,version:u,busy:s(()=>Yt(Ie),"busy"),confirmInstallIdle:i,onStep:s(X=>b(xe=>({...xe,step:X})),"onStep"),onWaiting:s(X=>b(xe=>({...xe,waiting:X})),"onWaiting"),mark:s(X=>Me(e,m,{...h,...X,at:Date.
now()}),"mark"),refused:s(()=>Me(e,m,null),"refused"),remember:s(X=>{We={...X,from:he?.from??u,root:t.data?.plugin?.root},kn(e,h,We)&&Me(e,m,null)},"remember")})}finally{$.current=!1,Pn(!1)}if(p!==pe())
return;if(be.kind==="changed"){l.setQueryData(g,{target:k,row:be.row}),b({phase:"idle",step:0}),D();return}l.invalidateQueries({queryKey:[H]}),be.kind==="partial"||Ge(e,m)&&["failed","blocked"].includes(
be.kind)?(Me(e,m,{...Ge(e,m),at:Date.now(),error:be.error??null}),b({phase:"partial",step:0,error:be.error??null})):be.kind==="updated"?b({phase:"verify",step:2,marker:We}):be.kind==="current"?(b({phase:"\
idle",step:0}),z(),F.notify({kind:"success",message:"hermretro is already up to date."})):be.kind==="busy"?b(Ie=>({phase:ae?"partial":"idle",step:0,error:ae?Ie.error??null:null,queued:ae?!1:ne,raced:be.
chats,racedAt:V.dataUpdatedAt??0})):be.kind==="review"?b({phase:"review",step:0,review:be,attempt:ne}):b({phase:"failed",step:0,error:be.error,attempt:ne})},"start"),L=s(async()=>{if($.current)return;
$.current=!0,Pn(!0),b({phase:"updating",step:1});let ne;try{let he=null;try{let ce=pe();he=await Us(T)??{...ce.discovery.selection,owner:ce}}catch(ce){ne={kind:"failed",error:`Could not reach the herm\
retro profile (${String(ce?.message??ce)})`}}let ae=await Wo(c,p);if(!ne&&!ae&&d&&d!==ke&&(ne={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is installed`}),!ne&&ae&&t.data?.plugin?.
root)try{await ip(ae,he,t.data.plugin.root)}catch(ce){ne={kind:"failed",error:String(ce.message??ce)}}ne??=await sa({install:ae,studio:he,busy:s(()=>Yt(he),"busy"),confirmInstallIdle:i})}finally{$.current=
!1,Pn(!1)}if(p===pe()){if(ne.kind==="busy")W.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(ne.kind==="failed")b({phase:"partial",step:0,error:ne.error,reloadOnly:!0});else{let he={
result:"updated",external:!0,restart:ne.kind==="restart",gateway:ke,from:u,at:Date.now(),root:t.data?.plugin?.root};kn(e,h,he),b({phase:"verify",step:2,marker:he})}l.invalidateQueries({queryKey:[H]})}},
"reload"),Z=le&&["idle","failed"].includes(y.phase)&&Array.isArray(V.data)&&(V.dataUpdatedAt??0)>W.current.after&&!te("reload");_(()=>{w&&q&&!E&&(W.current={tried:!1,after:-1})},[w,q,E]),_(()=>{Z&&!W.
current.tried&&!$.current&&(W.current={...W.current,tried:!0},L())},[Z]),_(()=>{let ne=y.queued||y.attempt;ne&&(!zs(ne.offer,v)||ne.owner!==p||ne.profile!==d)?(b({phase:"idle",step:0}),D()):y.queued&&
y.phase==="idle"&&!ge&&!$.current&&ue(y.queued)},[y.queued,y.attempt,y.phase,p,d,ge,v?.revision,v?.source,v?.latest]);let se=s(async()=>{if(!($.current||ge)){$.current=!0,Pn(!0),b({...y,restarting:!0});
try{let ne=await rb(p,y.gateway,T,i);if(p!==pe())return;ne?(l.invalidateQueries({queryKey:[H]}),b(he=>({phase:"verify",step:2,marker:he.marker}))):b(he=>({...he,restarting:!1}))}catch(ne){p===pe()&&b(
he=>({...he,restarting:!1,restartError:String(ne.message??ne)}))}finally{$.current=!1,Pn(!1)}}},"restart"),Re=s(()=>{D(),e.runAction?.("nav.commandPalette")?.ok||F.navigate(Eo)},"commands"),Se=y.phase===
"verify"?"updating":y.phase,Ze=y.activated??u;return{visible:Se!=="idle"||q&&M,ready:M,external:y.external,from:y.from,checked:!!A,linked:!!c?.linked,phase:Se,step:y.step,blocked:y.queued&&ge&&!o?KS(ee,
r):ge,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(()=>{$.current||p!==pe()||!q||!w||Ge(e,m)?.confirmed||Me(e,m,null)&&(D(),b({phase:"idle",step:0}),l.invalidateQueries(
{queryKey:g}))},"discard"),uncertain:Se==="partial"&&!y.reloadOnly&&!Ge(e,m)?.confirmed,review:y.review??null,version:Ze,latest:K,notes:U,installedNotes:y.from?tp(C,y.from,Ze):C.filter(ne=>ne.version===
Ze),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,restart:lp(p,y.gateway)?se:null,commands:typeof e.runAction=="function"?Re:null,recheck:s(()=>b({phase:"\
verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:P,start:s(()=>{ue()},"start"),canFinish:w&&q&&(y.reloadOnly||!!k),finish:s(()=>{y.reloadOnly?L():ue()},"finish"),agree:s(()=>{ue({...y.attempt,
options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||zs(y.attempt.offer,v)?z():D()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(wn.releases)},"whatsNew"),openPlugins:s(
()=>{D(),F.navigate(Eo)},"openPlugins")}}s(gp,"usePluginUpdate");function bp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(bp,"containTab");function Ho({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),bp(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Ho,"Opt\
ionsDialog");var to="Restart Hermes to load the updated plugin.";function NS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(NS,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===pe()&&an(e,t,n)}s(nt,"bindingCurrent");function gr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(gr,"repairable");async function lb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await yt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(lb,"readAt");async function at(e,t,n,r){return NS(await lb(
e,t,n,r))}s(at,"requestAt");async function qs(e){return!!(await at(e,wt,{sync:!1,restart_only:!0})).restart_needed}s(qs,"restartNeeded");function RS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ut();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Mo(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return at(l,Gn,{},5e3).then(c=>!nt(
l)||i!==ut()||i.selection?.route!==o||r!==dt.get()||!Mo({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(RS,"returningProbe");function cb(e,t,n){let{owner:r,route:o}=e,i=lt(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(cb,"legacy");
async function la(e,t){let n=await BS(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await at(n,wt,{sync:!1}),o=typeof F.profileRoutes=="function"?await F.profileRoutes():[];return cb(
n,o??[],r)}s(la,"readFirstRun");async function BS(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},o=RS(r,t),i;try{if(i=await at(r,Gn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ee(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&nt(u)&&ut().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes=="function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(lt(p)===ke)-+(lt(u)===ke)),d=!1;for(let u of c){if(i&&lt(u)!==ke)continue;let p={owner:e,revision:n,route:u},h;try{h=await at(p,Gn)}catch(m){if(Ee(m).notLoaded)
continue;throw m}if(!(i&&h.installation!==i.installation)){if(h.studio_route||!i)return{...p,data:h,stale:!h.studio_route&&lt(u)===ke};d||=h.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>lt(p)===ke),null,...c.filter(p=>lt(p)!==ke)]){let p={owner:e,revision:n,route:u};try{let h=await at(p,wt,{sync:!1});if(h.plugin?.id==="hermretro")return cb(p,c,h)}catch(h){if(!Ee(h).notLoaded)
throw h}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(BS,"readBinding");async function db(e,t=!1){let n=await la(pe());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await lb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(db,"studi\
oModels");function ca(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(ca,"deviceSoftware");function MS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",h=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],m=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Ct(n.bytes)]}),n&&a(zt,{ctx:e,href:wn.terms,children:"ModRetro’s terms"}),!t&&a(zt,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Ho,{title:u,
onCancel:i,actions:h,children:m}):a(bt,{open:!0,onOpenChange:g=>{g||i()},children:f(xt,{children:[a(mt,{children:a(ht,{children:u})}),m,a(It,{children:h.map(({label:g,run:x,disabled:y},b)=>a(j,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(MS,"SetupDialog");function no(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=ze(),c=I(null),
[d,u]=R(null),[p,h]=R(!1),m=oe(yn);_(()=>(u(null),h(!1),()=>{c.current=null}),[m]);let g=s(v=>{c.current===v&&(c.current=null,u(null),h(!1))},"finish");_(()=>{let v=c.current;!i&&v&&!v.submitted&&g(v)},
[i]);let x=s(v=>{if(c.current!==v||!nt(v.target)||(n?n.current!==v.target:pt()?.route!==v.target.route))throw new Error("The studio connection changed.")},"check"),y=s((v,S)=>{c.current===v&&(g(v),v.submitted&&
l.invalidateQueries({queryKey:ln}),F.notify({kind:"error",message:tt(S,"set up your Chromatic")}))},"failed"),b=s(v=>{x(v),g(v),l.invalidateQueries({queryKey:ln}),r?.(),v.ready?.(v.target)},"done"),E=s(
async(v,S)=>{if(c.current)return;let N=n?n.current:{owner:pe(),revision:dt.get(),route:pt()?.route},C={target:N,ready:S};c.current=C,h(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");x(C);let K=v?await at(N,ws,{action:"prepare",game:v.id}):await at(N,Xd,{action:"prepare"});x(C);let{download:M,hardware_enabled:U}=K;if(typeof U!="boolean"||M!==null&&M?.terms!==wn.
terms)throw new Error("Could not verify the Chromatic setup.");let T=!o&&!U;if(!M&&!T)return b(C);h(!1),u({task:C,download:M,enable:T})}catch(K){y(C,K)}},"start"),A=d&&a(MS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:v,download:S,enable:N}=d;if(!v.submitted){v.submitted=!0,h(!0);try{if(x(v),S){let C=await at(v.target,Xd,{action:"install",reviewed:S,acceptVendorTerms:!0},24e4);if(x(v),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await at(v.target,dl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(v)}catch(C){y(v,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:E,pending:p,dialog:A}}s(no,"u\
seDeviceSetup");function xp({ctx:e,flow:t}){let n=oe(jt),r=n==="setup",o=I(null);_(()=>{n===null&&Lt("setup")},[n]),_(()=>()=>vn("setup"),[]);let i=we({queryKey:[H,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Ln,{id:Mt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=zn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(Bn,{game:So,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Mn,{ctx:e,game:So,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(fr,{onBring:s(()=>Lt("setup"),"onBring"),where:"Playing beside the chat"})}s(xp,"SetupDemo");function da({binding:e}){let t=e?.route?.connectionId??sn(),n=fe(()=>({profile:ke,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(Dm,{toolset:"image_gen",profile:n},
t)}s(da,"ImageSettings");var yp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Ql(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):yp[e.key]&&r.length?r[(o+yp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Ql,"moveFocus");function ua(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=yp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(ua,"radioProps");var Ws="[role^=menuitem]";function br(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let h=i??window,m=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(c&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return h.addEventListener(r,m,o),l&&window.addEventListener("keydown",g,o),()=>{h.removeEventListener(r,m,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(br,"useDismiss");function vp(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return br(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Ws))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(vp,
"usePop");var wp=s(e=>e.target.matches(Ws)?Ql(e,e.currentTarget,Ws):null,"menuKeys");var Yo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},PS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function ub(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(ub,"componentState");var pb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function kp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,h)=>p+(h[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Yo[u.id]).join(" + "),detail:Ct(l)+(c?" / "+Ct(c):"")+(d?" · "+Ct(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=pb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Yo[r.id]}}s(kp,"instal\
lActivity");function TS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(TS,"statusLabel");function Jl({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=I(null),{data:u,progress:p,retry:h}=e,m=Object.keys(Yo).find(S=>ub(p,S)==="failed"),g=kp(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=TS(e,m,x,g);br(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let E=s(async S=>{i(!0),c("");try{await S(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),w=s((S,N,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{E(N)},"onClick"),children:S},S),"action"),k=p?.state==="cancelled",A=m&&p.run.components[m].error,
v=l||e.error||h&&(A||!k&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(S=>{S.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||h),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:y||h?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Yo).map(([S,N])=>{let C=ub(p,S);return f(
"div",{children:[N,a("span",{"data-state":C,children:C==="running"&&pb[p.run?.components?.[S]?.activity?.stage]||PS[C]})]},S)}),v&&a("p",{role:"alert",children:v}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):h?w(m&&!k?"Retry "+Yo[m]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&w("Pause",e.cancel,!!p.cancel_requested_at),gr(u)&&
w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Jl,"InstallStatus");var fb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var mb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Zl=[H,"install"],pa="installStartPending",hb="start_admitted",_S=6e4,IS=new Set(["idle","running","done","failed","cancelled","interrupted"]),qn="The install status could not be confirmed.",bb="Th\
e game tools are being installed.";function fa(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&IS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(fa,"confirmedInstall");function $s(e){return fa(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?bb:null:qn}s(
$s,"installBlock");function Tn(e){return e.storage.get(pa,null)}s(Tn,"pendingStart");function xb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(xb,"val\
idAdmission");function ro(e,t){return xb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(ro,"sameAdmission");function Ap(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Ap,"installBusy");async function gb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await Zt(Cn,o,3e4);if(fa(i))return i;n=i}catch(o){let{message:i,
notLoaded:l}=Ee(o);n={error:i,unsupported:l}}let r=e.getQueryData(Zl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||qn}}s(
gb,"fetchInstall");function Xl(e,t){return e&&t?.ok===!0&&ro(e.admission,t.expired_admission)}s(Xl,"expired");function Sp({ctx:e,enabled:t,polling:n}){let r=ze(),o=I(!1),[i,l]=R(null),c=Tn(e),d=we({queryKey:Zl,
queryFn:s(()=>gb(r,Tn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let k=w?.state?w.state.data:w;return Tn(e)||k?.ok===!1||Ap(k)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&fa(d.data),p=Ap(
d.data),h=c&&!Xl(c,d.data),m=i===!0||!!h&&ro(i,c.admission),g=d.isError?Ee(d.error).message:d.data?.error,x=h&&(c.error||qn)||!u&&(g||d.data&&qn)||null,y=!h&&!p&&u;return _(()=>{Xl(c,d.data)&&ro(c.admission,
Tn(e)?.admission)&&e.storage.set(pa,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||Tn(e)||Pt())return null;o.current=!0,l(!0);let w=null;try{let{data:k}=await Zt(
Cn,{action:"prepare_start"},3e4);if(k?.ok!==!0||!xb(k.admission))return{ok:!1,error:k?.error||qn};if(Tn(e)||Pt())return null;if(e.storage.set(pa,{admission:k.admission}),!ro(k.admission,Tn(e)?.admission))
return{ok:!1,error:qn};w=k.admission}catch(k){return{ok:!1,error:Ee(k).message||qn}}finally{o.current=!1,l(w)}try{let k;try{k=(await Zt(Cn,{action:hb,admission:w},_S)).data}catch(S){k={error:Ee(S).message}}
let A=ro(w,k?.admission)&&fa(k,!0),v=k?.ok===!1&&(ro(w,k.admission)&&typeof k.code=="string"&&!!k.code&&k.code!=="UNAVAILABLE"||k.error===`Unknown action '${hb}'.`);if(!ro(w,Tn(e)?.admission))return null;
if(A){if(await r.cancelQueries({queryKey:Zl}),!ro(w,Tn(e)?.admission))return null;r.setQueryData(Zl,k)}if(A||v)e.storage.set(pa,null);else{let S=k?.error||qn;e.storage.set(pa,{admission:w,error:S}),k=
{...k,ok:!1,code:"UNAVAILABLE",error:S}}return d.refetch?.(),k}finally{l(k=>k===w?null:k)}},"start"),starting:m,unavailable:x,confirmIdle:s(async()=>{let w=Tn(e),k=await gb(r,w),A=Tn(e);return o.current||
Ap(k)?bb:w&&!Xl(w,k)||A&&!Xl(A,k)?A?.error||w?.error||qn:fa(k)?null:k.error},"confirmIdle"),updateBlock:x||(u?null:qn)}}s(Sp,"useInstall");async function DS(e){let{status:t}=e.data,n=lt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(to);let o={profile:n,route:r,owner:e.owner},i=await sa({install:null,studio:o,busy:s(()=>Yt(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await at({...e,route:r},Cn,{action:"status"});return $s(l)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
jn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(to)}s(DS,"activate");function yb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{
r(!0);try{await DS(e),nt(e)&&t()}catch(c){nt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(Eo),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(yb,"LegacyGateway");function ma(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=ze(),p=I(null),h=e?.data.session,m=e?.data.studio_route,g=e?.route?.connectionId??sn(),x=s(()=>u.invalidateQueries(
{queryKey:[H,"models",g]}),"invalidate"),y=s(()=>F.navigate(zr("accounts",void 0,g)),"manage"),b=s(async E=>{let w={again:!1};p.current=w;let k=s(()=>p.current===w,"current");l(!0),d("");try{if(n&&!await n(
k)){w.again=!1;return}if(!m&&!E)return;let A=await db(h,E);if(!k()||!nt(e))return;w.again||o(A),E&&x()}catch(A){k()&&!w.again&&(o(null),d(A.message))}finally{k()&&(p.current=null,w.again&&nt(e)?b(!1):
l(!1))}},"load");return Li(!t&&m,()=>{p.current?p.current.again=!0:b(!1)}),de(()=>(o(null),e&&b(!1),()=>{p.current=null}),[h,m]),{catalog:r,busy:i,error:c,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(ma,"useProviderCatalog");function vb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),h=El(t?.providers??[],u?.provider??t?.provider),m=e.includes(h)?h:null,g=u?
m:m??e[0],x=m?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],E=!y||ar(b)?[]:lr(b),w=u?.effort??"",k=y&&(!w||E.some(([S])=>S===w)),A=s(
()=>{if(!k)return;let S={provider:g.slug,model:y,...w?{effort:w}:{}};p(S),n(S)},"submit"),v=s(S=>{let N=e.find(C=>C.slug===S);p({provider:S,model:N.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(He,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:S=>v(S.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(S=>a("option",{value:S.slug,children:S.name||S.slug},S.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:S=>p(
{provider:g.slug,model:S.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(S=>a("option",{value:S,children:Es(S)},S))]})]}),!!y&&(!!E.length||!k)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...E].map(([S,N])=>a("button",{"ari\
a-pressed":S===w,onClick:()=>p({provider:g.slug,model:y,effort:S}),children:N},S))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!k,onClick:A,children:"Use for new games"})]})]})}s(vb,"ProviderDefaults");function ec({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),h=!n,m=s(async v=>n&&await qs(t)?(v()&&d(!0),!1):v(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:E,refresh:w}=ma(t,{paused:c,beforeLoad:m}),k=I(0);_(()=>()=>{k.current++},[t.data.session]);let A=s(async v=>{if(!nt(t))return;let S=++k.current,N=s(()=>S===k.current,"current");l(!0),p("");
try{if(r?.(v),v&&(Kl(e,v),h&&E()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!nt(t))return;o()}catch(C){N()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:to}):f("section",{className:"cs-fr-providers",onKeyDown:v=>{v.key!=="Escape"&&v.key!=="Tab"&&v.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(vb,{saved:Cl(e),saving:i,options:Go(g),catalog:g,busy:x,
save:A,settings:h,refresh:()=>{p(""),w()},manage:b})]})}s(ec,"ProviderPicker");var ha=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var OS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],wb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function GS({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...OS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Ct(e.bytes,
{approx:!0})} download · ${Ct(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(GS,"Welcome");function Ep({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=kp(u),h=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,m=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ha}),a(st,{quiet:!0,children:wb.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:
void 0,children:[a("style",{children:ha}),a(Hr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${mb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:fb,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(GS,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(yb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(ec,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:wb[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),gr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:m.length?`Installing ${m.map(x=>Yo[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(h===null?"":`${h}%`)}),a("progress",{max:100,value:h??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Ep,
"FirstRunScreen");var tc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function nc({status:e,removeTools:t}){let n=ze(),[r,o]=R("idle"),i=ia(),l=s(async()=>{if(Pt()){
F.notify({kind:"error",message:fn}),o("idle");return}o("working");try{let c=t?await t():(await Zt(Mi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Ct(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ee(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),bl(),n.resetQueries({queryKey:Po})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(nc,"useRemoveTools");function kb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=nc(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:tc}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(kb,"RemoveTools");function Ab(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return at(e,Gn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Ab,"sender");function Vo({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=oe(F.state.connectionId),d=oe(F.state.profile),u=I(null),p=I(0),h=_e(async()=>{let w=++p.current;try{let k=await la(pe()),A,v;e&&k.data.completed&&k.data.studio_route&&
(A=await at(k,wt,{sync:!1}),v=await at(k,Ni)),w===p.current&&(u.current=k,n({first:k.data,data:A,report:v}),o(""))}catch(k){w===p.current&&o(k.message)}},[e]);_(()=>(u.current=null,n(null),h(),()=>{p.
current++}),[h,c,d]);let m=_e((...w)=>Ab(u.current)(...w),[]),g=s(async w=>{l(!0);try{await w(),await h()}catch(k){o(k.message)}finally{l(!1)}},"act"),x=_e(()=>qs(u.current),[]),y=_e(()=>at(u.current,
Mi,{},12e4),[]),b=_e((w,k,A)=>at(u.current,w,k,A),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:h,request:m,read:b,act:g,removeTools:y,hold:s(()=>{let w=u.current;return{request:Ab(
w),removeTools:s(()=>at(w,Mi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(Vo,"useStudioSetup");var Sb=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var rc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Sb}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Q};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${$e};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Cp({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:h,request:m,act:g,removeTools:x}=Vo({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=no(e,{softwareOnly:!0,binding:d,refresh:h}),E=i?.data?.deps?.device_cli,w=ca(E),k={data:i?.data,refetch:h},A=(i?.report?.components??[]).filter(v=>v.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:rc+ha}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...A.map(v=>`${v.label??v.id} ${v.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await m(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>m("retry_install"))},"onClick"),children:"Repair game tools"}),gr(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>m("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(ec,{ctx:e,binding:y,onDone:s(()=>{n(!1),
h()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(da,{binding:y}),
a(kb,{status:k,removeTools:x}),f("details",{children:[a("summary",{children:"Chromatic"}),E?.state==="unsupported"?a(Qi,{tone:"warn",children:E.detail}):a(j,{disabled:c||!w.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:w.missing?"Install device software":`Device software · ${w.value}`}),a(zt,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Cp,"Setu\
pSettings");var LS=new Set(["failed","cancelled","interrupted"]),Eb="Restart Hermes to finish.",Hs=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),FS={state:"checking"},xr=null;function Qo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Qo,"canDraft");function oc(e,t){let n=!!(Qo(
e)&&e.studio_route&&e.build_ready&&!Hs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(oc,"buildAccess");function sc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(sc,"sameOperation");function zS(e,t,n){if(Hs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(zS,"nextDelay");function Kp(e){let t=oe(F.state.gateway),n=oe(dt),r=oe(yn),o=oe(gl),i=I(null),[l,c]=R(null),d=I(null),[u,p]=R(null),[h,m]=R(0),g=_e(()=>m(T=>T+1),[]),x=_e(async(T,B={},P)=>{let z=i.
current;if(!z||z.owner!==r)throw new Error("Reconnect to the current studio.");let{session:G,operation:D,snapshot:q}=z.data;return at(z,Gn,{session:G,operation:D,snapshot:q,...B,action:T},P)},[r]),y=_e(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return qs(i.current)},[r]),b=I(null),E=I(null),w=I(null),k=I({}),A=I(null),v=I(null);_(()=>{let T=s(()=>{A.current=
v.current},"online"),B=s(()=>{A.current=null},"offline");return window.addEventListener("online",T),window.addEventListener("offline",B),()=>{window.removeEventListener("online",T),window.removeEventListener(
"offline",B)}},[]),_(()=>{let T=!0,B,P,z=!1,G=!1,D="",q=s(ee=>{if(T){if(ee.state==="ready"){let te=JSON.stringify([r,n,ee.arrived??!1,ee.data]);if(te===D)return;D=te}else D="";p({owner:r,revision:n,tools:o,
...ee})}},"publish"),$=s(ee=>{T&&(clearTimeout(B),G=ee===3e4||ee===Bo,B=setTimeout(re,ee))},"later"),W=s(()=>{if(T){if(document.visibilityState==="hidden"){G&&(clearTimeout(B),z=!0);return}z&&(z=!1,$(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",W);function le(ee){xr={owner:r,revision:n,route:i.current.route,data:ee,workspace:d.current};let te=!!(ee.session&&
b.current===ee.session);q({data:ee,state:"ready",returning:te?null:Mh(i.current),arrived:te}),typeof document<"u"&&document.visibilityState==="hidden"?z=!0:$(Mo(i.current)?Bo:3e4)}s(le,"ready");async function Y(ee,te){
let ue=await x(te?"verify_build":"verify");if(T){if(ue?.studio_route&&nt(ee)&&sc(ee.data,ue)&&ee.data.snapshot===ue.snapshot&&!Hs(ue)){if(!te&&ue.completed&&ue.state==="ready"){i.current={...ee,data:ue},
le(ue);return}if(te?.state==="running"&&ue.build_ready&&ue.state==="installing"){i.current={...ee,data:ue},q({data:ue,state:ue.state,progress:te,...oc(ue)}),$(500);return}}$(0)}}s(Y,"verify");let V=!u&&
!v.current?xr:null;async function re(){G=!1;let ee=V;V=null;let te=!1,ge=!1;try{let ue=P?{...P,data:await at(P,Gn)}:await la(r,ee);if(!T)return;i.current=ue,d.current=Ug(ue),jg({storage:e.storage,workspace:d.
current});let L=ue.data;if(v.current={installation:L.installation,session:L.session,operation:L.operation},sc(A.current,L)||(A.current=null),P){let ce=P.data;if(ue.data.installation===ce.installation&&
ue.data.state===ce.state&&ue.data.snapshot===ce.snapshot&&ue.data.studio_route===ce.studio_route&&ue.data.session===ce.session&&ue.data.operation===ce.operation){q({state:"error",data:L,...oc(L),error:P.
problem||"Studio verification could not be confirmed."}),$(4e3);return}P=null}let Z=L.state;if((Z!=="ready"||!L.studio_route)&&(xr=null),Z==="ready"&&L.studio_route){le(L);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(Z)){q({data:L,state:Z,shown:ue}),$(4e3);return}if(!L.completed&&L.session&&L.provider_decision!=="legacy"&&(b.current=L.session),Z==="recover"||Z==="installing"&&
L.profile_state==="missing"){q({data:L,state:"profile"}),await x("profile"),$(0);return}if(Z==="verify"||Z==="connect"){if(ue.stale){q({data:L,state:"error",error:Eb}),$(1800);return}q({data:L,state:"\
connect"}),L.studio_route?(te=!0,await Y(ue)):$(1800);return}if(!["installing","repair"].includes(Z))throw new Error("Reconnect to the updated HermRetro plugin.");Z==="installing"&&L.profile_state==="\
owned"&&!L.completed&&!L.build_ready&&(L.provider_decision==="pending"||Qo(L))&&p(ce=>ce?.owner===r&&ce.revision===n&&ce.state===Z&&sc(ce.data,L)&&ce.data.snapshot===L.snapshot&&ce.data.studio_route===
L.studio_route&&ce.data.provider_decision===L.provider_decision&&ce.data.image_decision===L.image_decision&&!ce.buildReady?ce:{owner:r,revision:n,state:Z,data:L});let se=(await at(ue,Cn,{action:"statu\
s",progress_only:!0})).install;if(!T)return;if(!se||typeof se.state!="string")throw new Error("The installer could not be reached.");let Re=se.state==="running"||se.elsewhere||se.worker_left,Se=se.state===
"interrupted"&&se.resumable,Ze=se.state==="failed"&&se.code==="NETWORK"&&se.retry_network&&sc(A.current,L)&&window.navigator.onLine!==!1,ne=L.admitted&&se.run_id===L.operation&&(Se||Ze),he=Z==="repair"&&
!["cancelled","interrupted"].includes(se.state);if(!Re&&(he||ne)&&!se.cancel_requested_at&&!L.repair_paused&&E.current!==L.operation){A.current=null,E.current=L.operation;let ce=await x("retry_install",
{automatic:!0});E.current=ce.operation??L.operation,$(0);return}if(!Re&&Z==="installing"&&(!L.admitted||se.run_id!==L.operation)&&(se=(await x("install")).install,!T))return;let ae=!Re&&(LS.has(se.state)||
Z==="repair");if(ue.stale&&se.state==="done"&&!Re&&!ae&&!Hs(L)){q({data:L,state:"error",error:Eb}),$(1500);return}if(q({data:L,state:"installing",progress:se,retry:ae,...oc(L)}),Qo(L)&&L.image_decision===
"pending"){ge=!0,await x("skip_image"),$(0);return}if(Qo(L)&&L.studio_route&&L.build_ready===!1&&!Hs(L)&&se.state!=="done"&&se.run_id===L.operation&&!se.worker_left&&w.current!==L.operation&&["gbdk","\
cli"].every(ce=>se.run?.components?.[ce]?.state==="done")){await Y(ue,se),T&&(w.current=L.operation);return}if(ae){$(4e3);return}se.state==="done"&&L.studio_route&&!Hs(L)&&!Re?(te=!0,await Y(ue)):$(zS(
L,se,k.current))}catch(ue){if(ue.code==="SETUP_CHANGED"||ue.code==="INSTALL_IN_PROGRESS")$(1500);else if(T){xr=null,D="";let L=i.current,Z=L?.owner===r&&L.revision===n?L.data:null,se=oc(Z,ue.code),Re=!te&&
!ge&&Z?.state==="installing"&&Z.profile_state==="owned"&&Z.provider_decision==="pending";q({state:Re?"installing":"error",error:ue.message,data:Z,...se}),te&&(!ue.answered||se.buildReady)&&(P={...L,problem:ue.
message}),(!te||P)&&$(4e3)}}}return s(re,"tick"),t==="open"?re():(i.current=null,p(null)),()=>{T=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",W)}},[t,r,n,o,h,
x]);let S=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&xr?.owner===r&&xr.revision===n,C=S?u:N?{data:xr.data,state:"ready"}:FS,K=!S&&u?.state==="ready",M=S?i.current:null,U=N?Mo({data:xr.
data}):K&&!!u.returning;return{...C,workspace:N?xr.workspace:d.current,awaiting:U,reconciling:K,state:t==="open"||C.state==="ready"?C.state:"offline",request:x,reload:g,restartNeeded:y,binding:M,selectModel:s(
T=>c({owner:r,session:C.data.session,pick:T}),"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:M?(T,B,P)=>at(M,T,B,P):null,adopt:s(()=>at(C.shown,Gn,{action:"adopt",
session:C.data.session,snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let T=i.current;if(!T||C.progress?.run_id!==T.data.operation)throw new Error("This install chan\
ged.");await at(T,Cn,{action:"cancel",run_id:T.data.operation}),g()},"cancel")}}s(Kp,"useFirstRun");async function US(e){if(Pt())throw new Error(fn);let{data:t}=await Zt(pl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(US,"createStudioProf\
ile");var Np=null;function Rp(e){return Np??=US(e).finally(()=>{Np=null}),Np}s(Rp,"createStudioProfileOnce");function jS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(jS,"nodeState");var Cb={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function qS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(qS,"toolchainState");function Bp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?jS(r.node).ok?qS(r,n):"blocked":"waiting"};return Object.keys(
Cb).map(i=>({id:i,title:Cb[i],state:o[i],complete:o[i]==="done"}))}s(Bp,"computeSteps");var Kb={profile:"Studio profile",toolchain:"Game toolchain"};function Mp({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${Kb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Fm),"onClick"),children:"Repair"})]})}s(Mp,"RepairBanner");function Pp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=I(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),h=I(!1),m=I({fetching:!1,at:0,answerAt:0});_(()=>{let g=m.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(h.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=m.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let E=!h.current&&e.verified&&e.verified===t.data.install.run_id;
h.current=!1,!E&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,l])}s(Pp,"useInstallVerification");var ga=new WeakMap;async function Nb(e){if(!e)return null;let{owner:t}=e;try{if(!await WS()&&!ga.has(t))return e;let r=Symbol();ga.set(t,r);let o=await e.afterInstall();return o?.latest()&&ga.get(t)===
r&&ga.delete(t),o}catch(n){throw ga.set(t,Symbol()),n}}s(Nb,"prepareBuildChat");async function WS(){let e=await ve(Jd,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(to):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(WS,"waitForPlugins");async function Wn(e){let t=await ve(Jd,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Wn,"buildRpc");var oo=s(e=>e.key??e.path,"attachmentKey");function Tp(e,t){let n=new Set(e.map(oo));return[...e,...t.filter(r=>!n.has(oo(r)))]}s(Tp,"mergeAttachments");var Rb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ba="chromatic_present_game",Jo="chromatic_rom_build",Bb=new Set([Jo,"chromatic_web_preview"]),ic="chromatic_build_report",so="delegate_task";var ac=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Ip="async_delegation_complete",$S=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var ct=s(e=>typeof e=="string"?e:"","text"),_n=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),yr=s((e,t=220)=>{let n=ct(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function xa(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(xa,"helperStatus");var Pb=s(e=>e.status!=="working","settled");function HS(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(HS,"withTail");
function YS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(YS,"activityOf");function Tb(e={},t,n=Date.now()){let r=t.payload??{},o=ct(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Pb(i))return e;let c=t.type==="subagent.complete",d=c?xa(ct(r.status),!0):
"working",u=t.type==="subagent.tool"&&ct(r.tool_name)?{name:r.tool_name,text:yr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&yr(r.text)?{text:yr(r.
text)}:null,h=_n(r.duration_seconds),m={id:o,parentId:ct(r.parent_id)||i?.parentId||null,depth:_n(r.depth)??i?.depth??1,goal:ct(r.goal)||i?.goal||"",model:ct(r.model)||i?.model||null,delegationId:ct(r.
delegation_id)||i?.delegationId||null,childSession:ct(r.child_session_id)||i?.childSession||null,taskIndex:_n(r.task_index)??i?.taskIndex??0,taskCount:_n(r.task_count)??i?.taskCount??1,status:d,activity:YS(
i?.activity??null,t.type,u,p),tail:u?HS(i?.tail??[],u):i?.tail??[],summary:c&&yr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[o]:m},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(Tb,"reduceHelpers");function _b(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=ct(o?.subagent_id),l=r[i];
if(!i||l&&Pb(l))continue;let c=xa(ct(o.status)),d=_n(o.started_at),u=ct(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:ct(o.parent_id)||l?.parentId||null,depth:_n(o.depth)??l?.depth??1,goal:ct(o.goal)||l?.goal||"",model:ct(o.model)||l?.model||null,delegationId:ct(o.delegation_id)||l?.delegationId||null,childSession:ct(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(_b,"rosterHelpers");function Mb(e,t){return{
index:_n(e.task_index)??t,status:xa(ct(e.status)||(e.error?"failed":"completed"),!0),summary:yr(e.summary||e.error,400)||null,duration:_n(e.duration_seconds),subagentId:ct(e.subagent_id)||null,model:ct(
e.model)||null}}s(Mb,"outcomeOf");var _p=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Ib(e){if(!e||typeof e!="object")return null;let t=_p(e.results),n=ct(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>yr(d,400)):[],o=_p(e.refused).map(Mb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>ct(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:_p(e.units).
map(d=>({delegationId:ct(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>_n(u)!=null):[]})),results:t.map(Mb)}}s(Ib,"delegationOf");var VS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},QS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,JS=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function XS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(XS,"metadataOf");function ZS(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(JS)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:xa(l[2],!0),summary:yr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:xa(t,!0),summary:yr(
r,400)||null,duration:o?Number(o):null}]:[]}s(ZS,"noticeTasks");function lc(e){return e?.display_kind?e.display_kind===Ip:$S.test(ct(e?.text??e?.content))}s(lc,"isHelperNotice");function cc(e,t=ct(e?.
text)||ct(e?.content)){let n=XS(e),r=ct(e?.display_text)||ct(n.display_text),o=QS.exec(r.trim()),i=ZS(t),l=_n(n.task_count)??(i.length||1),d=(_n(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?VS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:ct(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:yr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(cc,"helperNotice");function dc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(dc,"noticesOf");function uc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(uc,"noticedTask");var eE=new Set(["added","changed","removed"]),tE=new Set(["passed","failed","not run","blocked","needs review"]),nE=100,rE=9,oE=160,mn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Ys=s((e,t,n)=>Array.isArray(e)?e.map(r=>mn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Dp(e,t,n=null){let r=mn(e,oE);return r?{reason:r,notVerified:Ys(t,8,300),notCurrent:mn(n,300)}:null}
s(Dp,"normalizeUnfinished");function Op(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Op,"mergeUnfinished");function Gp(e){if(!e||typeof e!="object")return null;let t=mn(e.title,60),n=mn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:mn(o?.id,rE),text:mn(o?.text,100),result:tE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,nE);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:eE.has(o?.kind)?o.kind:"changed",text:mn(o?.text,140),asset:mn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:mn(o?.
check,80),question:mn(o?.question,140),works:mn(o?.works,32),issues:Ys(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:Ys(e.tested,6,100),untested:Ys(e.untested,6,100),
checks:r,difficulty:mn(e.difficulty,240),notes:Ys(e.notes,3,200),suggestions:Ys(e.suggestions,4,60),unfinished:Dp(e.unfinished,e.notVerified)}}s(Gp,"normalizeReport");var ya=s(e=>`${e.id} · ${e.text}`,
"checkLine");function Db(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ya)],failed:t.filter(r=>r.result==="failed").map(
ya),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ya(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(Db,"reportLines");var Vs=s((e,t)=>String(e??"")===ic?Gp(t):null,"rep\
ortOf");function $n(e){if(e&&typeof e=="object")return e._multimodal?$n(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s($n,"toolResultObject");function Gb(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(Gb,"toolBuildRef");function Lb(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Lb,"jsonValue");function Ob(e){let t=Lb(e);return t&&typeof t=="object"?t:null}s(Ob,"callArgs");function In(e,t,n){let r=Ob(n);if(t==="to\
ol_call"){let o=Lb(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Ob(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(In,"unwrapCalls");function pc(e){let t=$n(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(pc,"toolFailed");function sE(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(sE,
"engineError");var iE=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
aE=16;function Xo(e){if(!e||typeof e!="object")return null;let t={};for(let n of iE){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,aE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(Xo,"stepArgs");function fc(e,t,n=!0){let r=$n(t),o=n&&e===Jo?Gb(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===ic&&i.ok===!0?
Gp(i.report):null,p=String(e??"")===ba&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===so?Ib(i):null;return{error:(c(i.error)??sE(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Dp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}s(fc,"step\
Info");function vr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(vr,"withInfo");var mc=ye(null),Lp=s(()=>mc.get(),"buildShowing"),io=ye({});function Js(e,t){let n=io.get();io.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Js,"injectBuildDraft");var je=ye({}),hc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),ao=ye(new Set),hn=new Map,va=s(e=>hn.has(e),"isBuildSession"),Qs=new Map,Fb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ac],Xs=ye(null),Fp=s((e,{key:t,id:n,origin:r})=>Xs.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),gc=s(()=>Xs.set(null),
"closeHelperPanel"),zb=s(()=>typeof er=="function"?er():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function zp(){let e=pt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??sn(),lt(e)??"default"]),n=Qs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{Qs.get(t)===r&&Qs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ee(o).message)});Qs.set(t,r),await r}s(zp,"retainChatRoute");function bc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(bc,"detachedChat");function Ub(){for(let n of Qs.values())n.then(r=>r?.()).catch(
()=>{});Qs.clear(),hn.clear();let e=je.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=bc(o);je.set(n)}}s(Ub,"releaseBuildChats");async function ft(e,t={},n){
let r=pt();if(!r)throw new Fn;return yt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function jb(e=[]){let t=new Set(e);for(let[n,r]of hn)t.has(r)&&hn.delete(n);for(let n of t)je.get()[n]&&
qe(n,r=>({...bc(r),busy:!1,missing:!0,deleted:!0}))}s(jb,"forgetDeletedChats");function qe(e,t){let n=je.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&je.set({...n,[e]:o})}s(qe,"\
patchChat");function qb(e,t){return hu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Sl.has(e?.provider)?{fast:e.fast}:
{}}}s(qb,"newChatChoice");var Wb=new Map;async function xc(e,t){let n=je.get()[e];return n?.runtime?(qe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:wr(e)):{ok:!1}}s(xc,"pic\
kBuildModel");async function wr(e,{confirmed:t=!1}={}){let n=je.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};qe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return qe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};qe(e,c=>vr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),qe(e,l=>vr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),qe(e,l=>vr(l,{fast:o}))),qe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,h=c&&c!==r?c:null;return h?{...p,heldPick:h}:p});let i=je.get()[e];return i?.
heldPick&&!i.busy&&wr(e),{ok:!0}}catch(o){let{message:i}=Ee(o);return Wb.set(e,Date.now()),qe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(wr,"applyBuildPick");async function $b(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=je.get()[e];if((Wb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await wr(e)}return{ok:!0}}s($b,"settleBuildPick");function Hb(e){qe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Hb,"cancelBuildPick");var lE=200;function cE(e){let t=dc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===so&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!uc(t,
o,i)))}))}s(cE,"helpersMayRun");async function Yb(e){let t=je.get()[e];if(!(!t?.runtime||!cE(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&qe(e,
r=>({...r,helpers:_b(r.helpers,n.subagents)}))}catch{}}s(Yb,"refreshHelpers");async function yc(e,t){let n=je.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ee(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(yc,"stopHelpers");async function Vb(e,t,n=null){let r=je.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:lE,...n?{cursor:n}:{}}):
null}s(Vb,"readHelperTranscript");var dE=new Set(["signature","projection","data","type"]);function Up(e,t){if(Array.isArray(e))e.forEach(n=>Up(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))dE.has(n)||Up(r,t)}}s(Up,"nestedReasoning");function uE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Up(o,r);return n.join(`

`)}s(uE,"detailsText");function Qb(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Qb,"displayRows");function Jb(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??uE(n?.reasoning_details)}s(Jb,"storedThough\
t");function jp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(jp,"settledThoughts");function Xb({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Xb,"thoughtBeforeWords");function pE(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(pE,"messageText");function fE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(fE,"matchingStep");function kr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Qb(n),c=new Map,d=!1,u=null,p=0,h=0,m=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.
findLast(E=>E.kind==="user"&&!E.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((b,E,w,k,A)=>{let v={id:`history-${p++}`,gatewayId:b.
id,name:b.name,args:Xo(b.args),report:Vs(b.name,b.args),state:b.name===Jo?"unknown":"done",startedAt:E},S=i[i.length-1];return r&&Object.assign(v,{sent:b.args,call:`${k}:${w}`,member:A}),S?.kind==="to\
ols"?S.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let b of Array.isArray(e)?e:[]){if(!b||b.display_kind==="hidden")continue;let E=pE(b),w=Number.isFinite(b.timestamp)&&b.timestamp>
0?b.timestamp:null,k=w===null?null:w*1e3;if(b.role==="user"){if(!E.trim())continue;if(lc({...b,text:E})){let v=cc(b,E);x(),i.push({kind:"user",text:v.title,at:k,notice:v});continue}let A=b.display_kind===
"steer";A||x(),i.push({kind:"user",text:E,at:k,followup:A})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++h,at:k,took:k&&m?(k-m)/1e3:null});let A=Jb(b,l);A&&i.push({kind:"thought",
open:!1,held:!0,text:A,at:k}),E.trim()&&i.push({kind:"assistant",open:!1,text:E,at:k});for(let v of Array.isArray(b.tool_calls)?b.tool_calls:[]){let S=v?.id??null,N=v?.function?.name??v?.name,C=g?.get(
S)??0,K=In(S,N,v?.function?.arguments??v?.args).map((M,U)=>y(M,k,S,C,U));g?.set(S,C+1),S&&c.set(S,{name:N,steps:K,finished:new Set})}}else if(b.role==="tool"){d=!0;let A=b.tool_call_id??null,v=b.name??
b.tool_name,S=c.get(A),N=In(A,v,b.args),C=E||b.content,K=$n(C),M=pc({result:K}),U=N.length===1&&(!S||S.steps.length===1),T=S?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(N[0].name),
B;T&&(U||M)?B=S.steps.filter(P=>!S.finished.has(P)):B=N.map((P,z)=>{let G=fE(S,P,z,N.length)??y(P,k,A,(g?.get(A)??0)-1);return G.args=G.args??Xo(P.args),r&&(G.sent=G.sent??P.args),G});for(let P of B)P.
finishedAt=k,k&&P.startedAt&&(P.duration=Math.max(0,(k-P.startedAt)/1e3)),U&&typeof A=="string"&&w!==null&&(P.resultCall={id:A,timestamp:w}),C&&(r&&(P.returned=C),P.info=fc(P.name,C,U)??P.info,M?P.state=
"failed":P.state==="unknown"&&(P.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(P.state="done")),S?.steps.includes(P)&&S.finished.add(P);S&&(T||S.finished.size===S.steps.length)&&c.
delete(A)}k&&(u=k),o&&(m=k)}if(t)for(let[b,{steps:E,finished:w}]of c)for(let k of E.filter(A=>!w.has(A)))Object.assign(k,{state:"running",callId:b,turn:null});else x();return i}s(kr,"historyItems");async function vc(e,t){let n=await ve(ch,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(vc,"requestBuildSnapshots");function wc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(wc,"snapshotFor");var mE=400;async function Zb(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Zb,"thoughtsShown");async function hE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Jo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await vc(t,e).catch(()=>!1);return new Set(
r.filter(i=>wc(i,o)))}s(hE,"confirmedBuilds");function ex(e,t,n,r){return[r.some(o=>o.held)?Zb(n).then(o=>({shown:o,confirmed:new Set})):null,hE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(ex,"historyAnswers");function tx(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=je.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,mE);Promise.all(t).then(r)})}s(tx,"answersSo\
on");function nx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:jp(r,t)}s(
nx,"answered");async function rx(e,t){if(!je.get()[e]?.items.some(r=>r.held))return;let n=await Zb(t);n!==null&&qe(e,r=>({...r,items:jp(r.items,n)}))}s(rx,"settleThoughts");var Zs=s(e=>e.items[e.items.length-1],"lastItem");function kc(e){let t=Zs(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(kc,"closeThought");function gt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:kc(e)}s(gt,"sealText");function gE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...kc(
e),reply:{text:t,at:n}}}s(gE,"holdWords");function bE(e,t,n){let r=Zs(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=gt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(bE,"appendThought");function qp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(qp,"updateTool");function Zo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Zo,"touched");function xE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===so&&r.state==="running"))return!0}return!1}s(xE,"waitsOnHelpers");function wa(e,t){
return e.activity===t?e:{...e,activity:t}}s(wa,"withActivity");function ei(e,t,n=Date.now()){let r=gt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(ei,"endTurn");function Ac(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(Ac,"lostTurns");function ox(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>lc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(ox,"queuedTurns");var Wp=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function sx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Zs(e)?.kind==="end"&&!e.reply))return e;if(ac.includes(t.type)){let i=Tb(e.helpers,t,o);return i===e.helpers?e:xE(e)?Zo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||Zs(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Ip){let d=cc(n);e={...gt(e),items:[...gt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...gt(e),items:[...gt(e).items,d],queued:c}}return{...gt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return gt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Zo(wa({...gE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Zo(wa(i?bE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Zo({...e,items:Xb(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Zo(wa(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?wa(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?gt(e):{...gt(e),items:[...gt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Zo(wa(gt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&qp(e,n.tool_id,u=>u)!==
e)return e;let i=gt(e),l=In(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Xo(u.args),report:Vs(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=Zs(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Zo(qp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=In(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??Xo(n.args),report:u.report??Vs(u.name,i[0]?.args),state:pc(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:fc(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=qp(e,n.tool_id,l);return{...c!==e?c:{...gt(e),items:[...gt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:Xo(u.args),report:Vs(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&Zs(e)?.kind==="end"&&!e.reply)return e;let i=gt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),ei(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...gt(e),waiting:!0,lastEventAt:o,items:[...gt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=vr(e,n);if(!Array.
isArray(n.pending))return i;let l=Ac(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,h)=>p.id!==c[h].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...gt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...gt(e),items:[...gt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?ei(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(sx,"reduceChat");var Ar=null;function ix(){Ar??=new Map}s(ix,"startPromptChecks");function ax(){for(let e of Ar.values())clearTimeout(e);Ar=null}s(ax,"stopPromptChecks");function yE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(yE,"toolRunning");function vE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?gt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(vE,"mergeOpenRequests");async function wE(e,t){
if(Ar!==t)return;t.delete(e);let n=je.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(Ar!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));qe(e,i=>{let l=vE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
ei(l,"complete"):l}),Ar===t&&!je.get()[e]?.busy&&je.get()[e]?.heldPick&&wr(e)}catch{if(Ar!==t)return;qe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Ar===t&&je.get()[e]?.busy&&ti(e,yE(je.get()[e])?
2500:4e3)}}s(wE,"checkOpenRequests");function ti(e,t=1200){let n=Ar;n&&!n.has(e)&&n.set(e,setTimeout(()=>{wE(e,n)},t))}s(ti,"schedulePromptCheck");var ka={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function Sc(e,t){let n=je.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>je.get()[e]?.openId===r,"active");qe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await zp(),!o())return;let i=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&hn.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!je.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=kr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(qe(e,g=>({...vr(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:ox(d,u),lost:Ac(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&ti(e),Yb(e);let m=ex(e,t,l,p);for(let g of m)g.then(x=>{o()&&qe(e,y=>({...y,items:nx(y.items,x)}))});if(h){if(await tx(e,m),!o())return;qe(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=Ee(i),c=i?.code===4007||/^session not found$/i.test(l.trim());qe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(Sc,"openBuildChat");async function Aa(e){if(!je.get()[e]?.opening){for(let[n,r]of hn)r===e&&hn.delete(n);qe(e,bc),await Sc(e)}}s(Aa,"reopenBuildChat");async function $p(e,t,n){await zp();let r=await Nb(
n);if(Pt())throw new Error(fn);let o=qb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==
o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return hn.set(c,l),qe(l,u=>({...vr(u,d),runtime:c,title:e,items:[]})),
l}s($p,"createBuildChat");async function es(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Pt())return F.notify({kind:"warning",message:fn}),!1;if(!je.get()[e]?.
runtime&&(await Sc(e),Pt()))return F.notify({kind:"warning",message:fn}),!1;let d=je.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await $b(e):{ok:!0},p=je.get()[e];if(i&&(p?.assetChange!==i||!hc(p)))return!1;
let h=Date.now(),m=!!p?.runtime,g=!!p?.lost?.length,x=!!p?.busy||g,y=zb(),b={kind:"user",text:n,at:h,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};qe(e,w=>({...w,busy:m&&!g,activity:m&&!g?"thinking":w.activity,turnStartedAt:m&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:h:w.turnStartedAt,lastEventAt:h,
failedTurn:null,items:[...kc(w).items,b]})),c?.();function E(w){let k={kind:"error",text:w};l||(k.resend={text:t,shown:n,attachments:r}),qe(e,A=>{let v=ei({...A,items:[...A.items,k]},"error");return{...v,
failedTurn:[{...b,followup:!1},k,v.items.at(-1)]}})}if(s(E,"failed"),!p?.runtime)return E("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return E("The model change \
did not go through, so the message was not sent."),!o;ti(e);try{let w=r.length?`${r.map(Rb).join(`
`)}
${t}`:t,k=await ft("prompt.submit",{session_id:p.runtime,submission_id:y,text:w});x&&(k?.status==="queued"||k?.status==="streaming")&&qe(e,A=>{let v=A.items.findIndex(M=>M.submission===y);if(v===-1)return A;
let S={...A.items[v],followup:!1},N=A.items.filter(M=>M.submission!==y);if(k.status==="queued")return{...A,items:N,queued:[...A.queued??[],S]};let C=N.findIndex((M,U)=>U>=v&&M.kind==="end"),K=C===-1?v:
C+1;return{...A,items:[...N.slice(0,K),S,...N.slice(K)]}})}catch(w){let{message:k}=Ee(w);return E(k),/not.?found|4007|unknown session/i.test(k)&&Aa(e),!o}return!0}s(es,"sendBuildChat");async function Hp(e){
let t=je.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Hp,"stopBuildChat");async function lx(e){let t=je.get()[e];if(!(!t?.runtime||t.resuming)){if(Pt()){F.
notify({kind:"warning",message:fn});return}qe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of Ac(o)){if(Pt()){qe(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:fn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");qe(e,l=>({...l,lost:[],resuming:!1})),i||await es(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){qe(e,r=>({...r,resuming:!1,lostFailure:Ee(n).message}))}}}s(lx,"resumeBuildChat");async function Yp(e,t,n){let r=je.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ee(l).notLoaded)throw l;if((await ft(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ka[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));qe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${Ee(l).message}`})}}s(Yp,"answerBuildPrompt");function Hn(e){let t=pt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${Ee(n).message}`}))}s(Hn,"openInFullChat");var Vp=s(e=>hc(e)&&!e.assetChange,"canSendAssetChange");async function cx(e,t,n,r){if(!Vp(je.get()[e]))return!1;let o={path:r[0].path,text:n};qe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=je.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&ql(o.path),qe(e,h=>({...h,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=je.
listen(d);try{return c=await es(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(cx,"sendAssetChange");async function dx(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ve(lh,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ee(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ee(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(dx,"restoreProjectBuild");function ux({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ts,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(ux,"BuildPill");var kE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function px({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,h]=R(null),[m,g]=R(!1),x=I(null);br(l,
x,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){h(null);return}let A=!0;return u(null),vc(n.id,r).then(v=>A&&u(v)).catch(()=>A&&u(!1)),()=>{A=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(A=>({build:A,snapshot:wc(A,d),key:A.key})),E=b.find(({build:A,snapshot:v})=>A.state==="built"||A.state==="unknown"&&v)?.build??null,w=new Set(b.map(A=>A.snapshot?.id)),k=[];for(let A of Array.
isArray(d)?d:[]){let v=String(A.id),S=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,N=A.reason==="before-restore"||Number.isFinite(A.backup?.at),C=Number.isFinite(A.backup?.at)?A.backup.at:
A.at,K=new Date(C);(N||S&&!w.has(v))&&Number.isFinite(C)&&Number.isFinite(K.getTime())&&k.push({key:`snapshot:${v}`,snapshot:{id:v},at:C,savedAt:kE.format(K),backup:N})}return b.push(...k.sort((A,v)=>v.
at-A.at)),f("div",{className:"cs-b-swwrap",ref:x,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:A,snapshot:v,key:S,savedAt:N,backup:C})=>{let K=A===
y,M=A===E,U=!A||A.state!=="failed"&&!(M&&K&&n.state!=="changed"),T=v?.id===p?.snapshot.id&&v?.buildRef===p?.snapshot.buildRef,B=A?.title??(C?"Before-restore backup":"Saved snapshot"),P=A?`build #${A.n}`:
`${B.toLowerCase()} from ${N}`,z=A?[A.endAt?Ps(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!v?"outcome unknown":M?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${N} · ${v.id}`:N;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`cs-b-bn${A.state===
"failed"?" bad":K?"":" old"}`,children:`#${A.n}`}):a(O,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:z})]}),p?.key===S?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":m?"Restoring…":`Restore ${P}`,disabled:m||t||!T||!U,onClick:s(async()=>{g(!0);try{await i(v,P,A?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:m?
"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(j,{disabled:m,onClick:s(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
A?a(j,{onClick:s(()=>{c(!1),o(S)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,U?a(Dt,{label:t?`Wait until ${Ke} finishes`:v?`Put the game back to ${P}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||m||!v,onClick:s(()=>h({key:S,snapshot:v}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},S)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(px,"BuildsMenu");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Nt,"watchSize");function fx({game:e}){let[t,n]=pr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(fx,"SwitcherThumb");function mx(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ke} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(_s[i.state]??_s.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(mx,"switcherEntries");var Qp=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ke} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),AE=s(e=>(_s[e.state]??_s.unbuilt)[1],"libraryWhen");function hx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,h]=R(!1),[m,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),u())},[d?.seq]);let[x,y]=R(""),[b,E]=R(null),w=I(null),k=I(null),A=e.filter(W=>W.key!==n),v=A.filter(W=>W.state?.waiting).length,S=A.filter(W=>W.state?.busy&&!W.
state?.waiting).length,N=A.some(W=>W.state?.unread),C=x.trim().toLowerCase(),K=C?t.filter(W=>W.title.toLowerCase().includes(C)):t,M=s(()=>{h(!1),g("menu"),y(""),E(null)},"close");_(()=>{if(!p)return;let W=s(
()=>[...w.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),le=s(V=>{w.current&&!w.current.contains(V.target)?M():b&&!V.target.closest?.(".cs-b-ctx")&&
E(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),b?E(null):m==="library"?(g("menu"),y("")):(M(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let re=W(),ee=re.indexOf(document.activeElement);V.preventDefault(),re[(ee+(V.key==="ArrowDown"?1:-1)+re.length)%re.length]?.focus?.()}},"key");return document.addEventListener("mousedown",le),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",le),window.removeEventListener("keydown",Y)}},[p,m,!!b]),_(()=>{if(p)if(b)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let W=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(W.find(le=>le.
getAttribute("aria-current")==="true")??W[0])?.focus?.()}},[p,m,b?.key]);let U=s(W=>{M(),o(W)},"pick"),T=s((W,le,Y)=>{if(!W.stored)return;let V=k.current?.getBoundingClientRect?.();E({key:W.key,x:V?le-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),B=b?e.find(W=>W.key===b.key):null,P=B?f("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[
f("button",{onClick:s(()=>{M(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!B.
state?.busy,onClick:s(()=>{M(),B.pending?c(B.pending):l(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${Ke} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,G=e.filter(W=>W.game).map(W=>W.title),D=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>U("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((W,le)=>f("button",{"aria-current":n===W.key?"true":void 0,className:`cs-b-game${W.
state?.waiting?" wait":""}`,onClick:s(()=>U(W.key),"onClick"),onContextMenu:s(Y=>{W.stored&&(Y.preventDefault(),T(W,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(W.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();T(W,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(fx,{game:W.game}),
f("span",{className:"nm",children:[a("b",{children:W.title}),a("small",{children:W.sub})]}),Qp(W.state),le<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",le+1]}):null]},W.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],$=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(W=>y(W.target.value),"onChange"),onKeyDown:s(W=>{W.key==="Enter"&&K[0]&&(W.preventDefault(),U(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(W=>f("button",{className:"cs-b-game",onClick:s(()=>U(W.id),"onClick"),role:"menuitem",type:"button",children:[a(fx,{game:W}),f("span",{className:"nm",children:[a("b",{children:W.
title}),a("small",{children:AE(W)})]}),a("span",{className:"go",children:"Start editing"})]},W.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),D?a("p",{className:"cs-b-sw-foot",children:D},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?M():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:s(()=>h(!0),"onClick"),title:A.filter(W=>W.state?.waiting).map(W=>W.title).join(", "),type:"button",children:`${v} needs you`}):S?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${S} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:k,role:"menu",children:[...m==="library"?$:q,P]}):null]})}s(hx,"BuildSwitcher");var Jp=126,gx=560;function SE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(SE,"shelfOrder");function EE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(EE,"labelNote");function CE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Jp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(CE,"shelfFit");function bx({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,l]=R({width:5*Jp,height:gx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let h=s(()=>l({width:Math.min(p.clientWidth-48,8*Jp),height:p.clientHeight}),
"measure");return h(),Nt(h,p)},[]);let c=SE(e);if(!c.length||i.height<gx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,CE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(zo,{game:p.game,label:`${p.title}, ${p.sub}`,note:EE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Qp(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(bx,"CartShelf");var Xp=Bt(new Set),Yn=s(e=>et(Xp).has(e),"useFlag");var Ec=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function xx(e,t,n){try{let r=await ve(Ko,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:tt(r,"reach Discover")}}}s(xx,"discover");function KE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let h=p?.commit===n&&p.screenshots?.length;i(h?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),de(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(KE,"useGallery");function yx(e,t,n,r,o){let[i,l]=R(!1),c=t?.github?.login,d=t?.published?.commit,u=o&&
i&&!!c,p=t?.card||e.card,h=u&&t.hasGallery,{gallery:m,loading:g,retry:x}=KE(e.id,c,h?d:null,n.verify),y=m?.listing||(n.commit&&n.commit!==d?null:n.listing),[b,E]=R(!1),[w,k]=R({}),[A,v]=R(null),S=e.rom?.
sha256,N=A?.build===S?A?.answer:null,[C,K]=R(0),M=I(null);de(()=>{c&&(M.current?.account!==c||M.current.commit!==d)&&(k({}),E(!1),M.current={account:c,commit:d})},[c,d]),de(()=>{o||(i&&r(),l(!1),k({}),
v(null),E(!1))},[o]),_(()=>{if(!u)return;let q=!0;return xx("discoverCheck",e.id).then($=>{q&&v({build:S,answer:$})}),()=>{q=!1}},[u,C,e.id,S]);function U(q){r(),k($=>({...$,...q}))}s(U,"edit");function T(q){
l(q),v(null),U({rights:!1,mirror:!1})}s(T,"toggle");function B(){r(),v(null),K(q=>q+1)}s(B,"recheck");let P=[...new Set([...m?.screenshots||[],...N?.screenshots||[]])],z=d?m?.screenshots||[]:P.slice(0,
1),G={title:w.title??(y?.title||p?.title||e.displayTitle||e.title||N?.title||""),description:w.description??(y?.description||p?.description||N?.description||p?.tagline||""),genre:w.genre??(y?.genre||p?.
genres?.find(q=>Ec.includes(q))||"Other"),screenshots:w.screenshots??z,rights:w.rights||!1,...w.mirror===!0?{mirror:!0}:{}},D=!g&&!b&&N?.ok&&!N.checks.some(q=>q.status==="failed")&&G.title.trim()&&G.title.
length<=64&&G.description.trim()&&G.description.length<=500&&Ec.includes(G.genre)&&G.screenshots.length&&G.screenshots.length<=3&&G.rights;return{enabled:u,toggle:T,reading:b,setReading:E,edit:U,captured:P,
local:N,recheck:B,listing:G,ready:D,loading:g,galleryError:!w.screenshots&&m?.error,retry:x}}s(yx,"useListing");function Cc(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,
failed:"discoverSubmit"}:r||{}),l=!!r,c=I(0),d=I(null),u=I(null);de(()=>(u.current={started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=_e(async(x,y)=>{let b=u.current,E=++b.started,
w=b.renamed,k=await xx(x,e,y);return b!==u.current||(k.code==="REPO_RENAMED"&&E>b.verified&&(b.renamed=E,d.current=null,i(A=>({error:k.error,busy:A.busy}))),(k.ok||k.code==="REPO_RENAMED")&&(b.verified=
Math.max(b.verified,E)),E<b.renamed||!k.ok&&b.renamed!==w)?null:k},[e]);function h(){if(d.current)return d.current;let x=m("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.
current=x,x}s(h,"checkStatus");async function m(x,y,b=!1){let E=++c.current;b||i(k=>x==="discoverSubmit"?{busy:x,listing:y.commit===n?k.listing:null}:{...k,busy:x,error:null,backoff:0});let w=await p(
x,{account:t,...y});if(E===c.current){if(!w||w.code==="REPO_RENAMED"){b||i(k=>({...k,busy:null}));return}if(b&&(w.error||w.status===o.status&&w.number===o.number)){i(k=>({...w.error?k:{...w,listing:w.
listing||k.listing},backoff:Math.min(3,(k.backoff||0)+1)}));return}i(k=>w.error?{...k,busy:null,error:w.error,failed:x}:{...w,listing:w.listing||k.listing})}}s(m,"run");let g=s(()=>m("discoverStatus"),
"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,checkStatus:h,verify:p,submit:s(x=>m("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submi\
t"),withdraw:s(()=>m("discoverWithdraw",{number:o.number}),"withdraw")}}s(Cc,"useSubmission");var NE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Zp({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Zp,"Rights");function Kc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:h,error:m,busy:g,number:x,feedback:y,url:b,listing:E,failed:w}=t,k=["checking","inReview","publishing","awaitingApproval"].includes(h),A=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(h),v=A&&c===x;Dl(k&&!g&&!v&&(!m||w==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=w===
"discoverSubmit",C=!r&&h==="changesRequested",K=!r&&(E||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(h),M=h==="unavailable"?"Retry checks":h==="none"?"Submit":"Resubmit",U={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function T(B){p(!1),d(B)}return s(T,"choose"),!o&&!m&&!g&&(!h||h==="none"&&!E)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",U[g]||NE[h]||(N?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?f(zt,{ctx:e,href:b,children:["#",x]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{T(null),t.refresh()},children:[
a(O,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,m?a("div",{role:"alert",children:m}):null,!g&&v?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>T(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{T(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&c==="submit"?f(He,{children:[f("strong",{children:[E?.title&&E.title+" · ","v",n]}),a(Zp,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>T(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{T(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(C||N||K||A)?f("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:l,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?f("button",{type:"button",onClick:()=>T(
"submit"),children:[M," v",n]}):null,A?a("button",{type:"button",onClick:()=>T(x),children:"Withdraw"}):null]}):null]})}s(Kc,"DiscoverStatus");function RE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Cc(t,n.account,n.commit,n.submission);return Yn("discover")?a(Kc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(RE,"SubmissionResult");function vx({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(RE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,f("div",{className:"cs-share-ac\
tions",children:[i.url?a(zt,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{un(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(j,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(vx,"ShareResult");var tf="gameJobs",Sa=ye(null),Rc=new Set,lo=ye({}),Nc=new Map,ef=0,ts=ye(0),BE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},po=s(e=>BE[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function wx(e){for(let[n,r]of Object.entries(e.storage.get(tf,{})??{})){let o=lo.get()[n];if(o&&!it(o))continue;
let i=kx(r?.method,r?.params??{});i&&Du(i,n)&&Ax(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Bc(e,n.
payload)}),t("plugin.hermretro.updates",()=>ts.set(ts.get()+1)))}s(wx,"watchJobs");function Bc(e,t){let n=lo.get()[t.id];n&&!it(n)||(lo.set({...lo.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(ts.set(
ts.get()+1),rf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),ME(t),PE(e,t)))}s(Bc,"record");function ME(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";tr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&tr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(ME,"removed");function PE(e,t){co(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&uo(e,t.id))}s(PE,"settle");function co(e){return Sa.get()===null&&Sa.set(e.storage.get(tf,{})??{}),Sa.get()}s(co,"started");function nf(e,t){e.storage.set(tf,t),Sa.set(
t)}s(nf,"keep");function uo(e,t){let{[t]:n,...r}=co(e);rf(t,!1),nf(e,r)}s(uo,"forget");function An(e){return co(e),oe(Sa)}s(An,"useStarted");function kx(e,t){if(e===Bi)return t.updateId;if(e===ks)return t.
id;if(e===Ot)return t.holder}s(kx,"swapTarget");function Ax(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(ef||r||Rc.has(n))){r=!0;try{let i=await ve(Zd,{ids:[n]});if(!Nc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Bc(e,l):Sx(e,n)}catch{}finally{r=!1}}},2e3);Nc.set(n,{id:t,stop:o})}s(Ax,"followSwap");function rf(e,t){let n=Nc.get(e);n&&(Nc.delete(e),n.stop(),Ji(n.id,
e,t))}s(rf,"endSwap");function Sx(e,t){rf(t,!0),uo(e,t)}s(Sx,"lostSwap");async function Vt(e,t,n){let r=er(),o=kx(t,n);if(o){let l=pe(),c=await Ou(o,r);if(c)return{error:c};if(l!==pe())return Ji(o,r,!1),
{error:"The connection changed. Try again."};Ax(e,o,r)}nf(e,{...co(e),[r]:{method:t,params:n}}),Rc.add(r);let i;try{i=await ve(t,{...n,requestId:r})}catch(l){return l instanceof Fn||Ee(l).notLoaded?(uo(
e,r),{error:tt(l,"install games")}):{requestId:r}}finally{TE(e,r)}return i?.ok===!0&&i.job?(Bc(e,i.job),{job:i.job}):(uo(e,r),{error:i?.error||"The change could not start."})}s(Vt,"startJob");function TE(e,t){
Rc.delete(t);let n=co(e)[t];n&&nf(e,{...co(e),[t]:{...n,sentAt:Date.now()}})}s(TE,"sent");function _E(e,t,n){return!Rc.has(t)&&(co(e)[t]?.sentAt??0)<n}s(_E,"couldSee");function Sr(e,t,n){let r=ze(),o=oe(
lo),i=oe(ts),l=An(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>(ef++,()=>{ef--}),[]);let u=we({queryKey:[H,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await ve(Zd,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(x=>x.id)),h=u.data.askedAt??0,m=s(x=>!p.has(x)&&_E(e,x,h),"gone");for(let x of u.data.jobs)Bc(e,x);for(let x of Object.keys(co(e)))m(x)&&Sx(e,x);let g=Object.values(
lo.get()).filter(x=>it(x)&&m(x.id));g.length&&(lo.set(Object.fromEntries(Object.entries(lo.get()).filter(([x])=>!g.some(y=>y.id===x)))),ts.set(ts.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
H,"games"]}),r.invalidateQueries({queryKey:[H,"gameBuildStatus"]}))},[i]),o}s(Sr,"useJobs");function fo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(fo,"jobFor");var Mc=s(e=>"data:image/png;base64,"+e,"png");async function IE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Mc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(IE,"readScr\
eenshot");function DE({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(h){let m=[...h.target.files];if(h.target.
value="",!!m.length){if(i.length+m.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(m.map(IE));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");l({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(h){r(""),l({screenshots:i.includes(h)?i.filter(
m=>m!==h):[...i,h]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(O,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((h,m)=>{let g=i.indexOf(h)+1;return f("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(m+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(h),children:[a("img",{alt:"",src:Mc(h)}),g?a("span",{children:g}):null]},m)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(DE,"Screenshots");function OE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(O,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(OE,"Checks");function Ex({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=I(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Ec.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(DE,{editor:e}),a(OE,{local:i,recheck:l}),a(Zp,{checked:r.rights,onChange:d=>o({rights:d})}),f("label",{className:"cs-share-check",children:[a("input",{type:"chec\
kbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No AI training\
."]})]}):null]})}s(Ex,"DiscoverListing");function Cx({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},[]),f("s\
ection",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Mc(n)}),f("div",{children:[a("h3",{children:e.title}),
f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discover hosti\
ng enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Mc(i)},l))})]})}s(Cx,"DiscoverPreview");function Ea({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(He,{children:[a("cod\
e",{children:o}),a(il,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(He,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(zt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(He,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(zt,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Ea,"GithubSetup");function Pc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=I(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(He,{children:[a(O,{name:"\
link-external",size:r?14:13}),"Share"]});return f(He,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(bt,{open:o,onOpenChange:i,children:a(zE,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Pc,"ShareButton");function Kx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(Kx,"size");function of({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(of,"Choices");function Er({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Er,"Row");function GE({game:e,report:t,github:n}){let r=dn(e,!0),o=Io(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&Kx(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(Ft,{disabled:!0,
image:r,title:l}):a(O,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(O,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(GE,"GameSummary");function sf(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(sf,"setupProblem");function LE({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Er,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",Kx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(LE,"ReviewDetails");var FE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function zE({ctx:e,game:t,close:n,
opener:r}){let o=Sr(e,"share",[t]),i=An(e),[l,c]=R(()=>Object.keys(i||{}).find(ie=>i[ie].params.id===t.id&&[Ko,rr].includes(i[ie].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===rr?
"publish":"export")),h=u==="publish",[m,g]=R(()=>["ready","unchecked"].includes(t.state)),[x,y]=R(()=>({mode:t.source===!1?"game":"source",format:m?"zip":"folder"})),[b,E]=R(null),[w,k]=R(!1),[A,v]=R(
null),[S,N]=R(!1),[C,K]=R(""),[M,U]=R(null),T=M!==null,[B,P]=R(0),[z,G]=R(null),D=I(0),q=s(()=>P(ie=>ie+1),"refresh"),$=!!(l&&(!d||it(d))),W=["installCli","installGit"].includes(d?.kind),le=d?.result&&
!W?d.result:b?.settled?b:null,Y=h&&b?.github?.signedIn?b.github.login:null,V=Yn("discover"),re=Cc(t.id,V&&!le?Y:null,b?.published?.commit),ee=yx(t,b,re,ue,V),te=Y&&ee.enabled?ee.listing:null;_(()=>{d?.
state==="failed"?(G(null),K(d.error?.error||"Try again."),c(null),k(!1),E(ie=>z&&ie?{...ie,review:null}:null)):W&&d?.state==="succeeded"?(c(null),q()):l&&!d&&!i?.[l]&&(G(null),c(null),k(!1),E(null),K(
"Connection lost. Check the destination before retrying."))},[l,d,i,W]);async function ge(ie){let Ve=++D.current;U("review"),K("");try{if(h&&!ie){let Te=await ve(rr,{action:"status"});if(Ve!==D.current)
return;if(!Te?.ok)throw new Error(Te?.error||"Could not check GitHub setup.");if(v(Te),!Te.git||!Te.gh){E(null);return}}let Xe=ie&&te?{...te,title:te.title.trim(),description:te.description.trim()}:null,
Ne=await ve(Ko,{...x,id:t.id,kind:u,action:"review",...Xe?{account:Y,discover:Xe}:{}},Xe?12e4:void 0);if(Ve!==D.current)return;if(!Ne||Ne.error){K(Ne?.error||"Could not review the game."),E(Te=>Te&&{...Te,
review:null});return}let Qe=Ne.warnings?.some(Te=>Te.code==="ROM_OMITTED"),Fe=Ne.blocking?.some(Te=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(Te.code));if(Ne.rom?g(!0):(Qe||Fe)&&g(!1),
!h&&!B&&!ie&&x.mode==="source"){let Te=Ne.blocking?.some(bn=>bn.code==="NO_SOURCE");if(Te||x.format==="zip"&&Qe){y(Te?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),q();return}}h&&Ne.blocking?.
some(sf)?N(!0):h&&Ne.github?.signedIn&&N(!1),E(Ne),G(ie&&Ne.review?Xe:null),k(!!(ie&&Ne.review&&(!ee.enabled||Xe)))}catch(Xe){Ve===D.current&&K(tt(Xe,"review the game"))}finally{Ve===D.current&&U(null)}}
s(ge,"review"),_(()=>(l||ge(!1),()=>{D.current+=1}),[u,B]);function ue(){D.current+=1,G(null),U(ie=>ie==="review"?null:ie),K(""),k(!1),E(ie=>ie&&{...ie,review:null,blocking:[],warnings:[],manifest:null,
removed:[]})}s(ue,"invalidate");function L(ie,Ve){ie==="account"?(ee.toggle(!1),E(null)):ue(),y(Xe=>({...Xe,[ie]:Ve,...ie==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","b\
ump"].includes(ie)&&q()}s(L,"change");function Z(){N(!1),E(ie=>ie&&{...ie,blocking:ie.blocking?.filter(Ve=>!sf(Ve))}),q()}s(Z,"signedIn");function se(ie){ie!==u&&(ee.enabled&&ee.toggle(!1),G(null),E(null),
v(null),N(!1),k(!1),p(ie))}s(se,"tab");async function Re(ie){if(z&&!V)return;U(ie),K("");let Ve=ie!=="confirm",Xe=await Vt(e,Ve?rr:Ko,Ve?{action:ie,id:t.id}:{action:ie,id:t.id,kind:u,review:b.review,...z?
{submit:!0}:{}});U(null),Xe.error?(G(null),K(Xe.error),k(!1),E(Ne=>z&&Ne?{...Ne,review:null}:null)):c(Xe.job?.id||Xe.requestId)}s(Re,"begin");function Se(){ee.toggle(!0),c(null),E(null),y({account:le.
account,mode:le.mode||x.mode,format:x.format,destination:x.destination,name:x.name}),q()}s(Se,"editPublished");async function Ze(){try{let ie=await ve(Ko,{action:"cancel",id:t.id,requestId:l});ie?.ok||
K(ie?.error)}catch(ie){K(tt(ie,"cancel sharing"))}}s(Ze,"cancel");async function ne(){let ie=await e.os.pickOpenPath({directories:!0,title:"Export destination"});ie&&L("destination",ie)}s(ne,"browse");
function he(ie,Ve,Xe,Ne){let Qe=(w&&Ve!=="bump"?Xe:x[Ve])??Xe??"",Fe=Ve==="changes"&&At;return a(Er,{name:Fe?ie+" *":ie,children:Ve==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":ie,value:Qe,onChange:Te=>L(Ve,Te.target.value)}),f("button",{type:"button",onClick:()=>{ne()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):w?a("strong",{children:Qe}):
Ne?a("select",{"aria-label":ie,value:Qe,onChange:Te=>L(Ve,Te.target.value),children:Ne.map(Te=>a("option",{value:Te,children:Te},Te))}):a("input",{"aria-label":ie,value:Qe,required:Fe,maxLength:Ve==="\
changes"?300:void 0,onChange:Te=>L(Ve,Te.target.value)})})}s(he,"field");let ae=b?.manifest,ce=m?"Game + Source":"Source only",be=[...new Set([b?.github?.login,...A?.accounts||[]].filter(Boolean))],We=b?.
blocking||[],Je=h&&A&&(!A.gh||!A.git||S),Ie=Je?We.filter(ie=>!sf(ie)):We,X=b?.warnings?.find(ie=>ie.code==="PUBLIC_HISTORY"),xe=(b?.warnings||[]).filter(ie=>ie.code!=="PUBLIC_HISTORY"),Ue=b?.repo?.state===
"missing"?"Create & publish":b?.published?"Publish update":"Publish",De=x.format==="zip"?"Export ZIP":"Export folder",Oe=b?.review&&(!h||w)&&(!z||V),rt=h&&Y&&!w,At=!!rt&&(!te||!!b.published),me=T||At&&
!x.changes?.trim()||rt&&te&&!ee.ready||h&&V&&["discoverSubmit","discoverWithdraw"].includes(re.busy),vt=$||M==="confirm";function Ce(ie){r.current?.isConnected&&(ie.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Ce,"restoreFocus"),f(xt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Ce,children:[f(mt,{className:"c\
s-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!le&&!vt?f(He,{children:[a(of,{label:"Destination",value:u,change:se,choices:[["export","Export","desktop-download"],
["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),le?a(vx,
{onEdit:Se,ctx:e,result:le,close:n,game:t.id}):vt?f("div",{className:"cs-share-result",role:"status",children:[FE[d?.step]||"Connecting…",d&&!W&&["starting","checking"].includes(d.step)?a(j,{variant:"\
outline",onClick:()=>{Ze()},children:"Cancel"}):null,C]}):f(He,{children:[f("div",{className:"cs-share-body",children:[a(GE,{game:t,report:b,github:h}),a(Er,{name:"Contents",children:w?a("strong",{children:x.
mode==="source"?ce:"Game only"}):a(of,{label:"Contents",value:x.mode,change:ie=>L("mode",ie),choices:[["source",ce],["game","Game only"]]})}),ae?a(Er,{name:"ROM",children:a("code",{children:b.rom||"No\
t included"})}):null,h?Je?f(He,{children:[A.git&&A.gh&&be.length?a(Er,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:ie=>L("account",ie.target.value),children:[a("option",
{value:"",disabled:!0,children:"Choose account"}),be.map(ie=>a("option",{value:ie,children:ie},ie))]})}):null,a(Ea,{ctx:e,setup:A,install:Re,refresh:Z})]}):b?.github?.signedIn?f(He,{children:[be.length>
1&&!w?he("Account","account",b.github.login,be):f(Er,{name:"Account",children:["@",b.github.login]}),b.published||w?a(Er,{name:"Repository",children:a("code",{children:b.repo.name})}):he("Repository",
"repo",b.repo.name),he("License","license",b.licence,b.licenses),he("Copyright","copyright",b.copyright),b.published?he("Version bump","bump","patch",["patch","minor","major"]):null,he("Changelog","ch\
anges",b.changes||x.changes),V&&!w&&b.published?a(Kc,{ctx:e,submission:re,version:b.published.version,commit:b.published.commit,editing:ee.enabled,onEdit:()=>ee.toggle(!0)},Y):null,V&&(w?z&&a(Cx,{listing:z,
report:b}):a(Ex,{editor:ee})),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(ie=>a(Er,{name:"v"+ie.version,children:f("code",
{children:[ie.commit.slice(0,8)," · ",ie.source?"Source":"Game only"]})},ie.commit))]}):null]}):null:f(He,{children:[a(Er,{name:"Format",children:a(of,{label:"Format",value:x.format,change:ie=>L("for\
mat",ie),choices:[["folder","Folder"],["zip","ZIP"]]})}),he("Destination","destination",b?.destination),he("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,Ie.map((ie,Ve)=>a("div",{
role:"alert",children:ie.message},Ve)),X?a("div",{className:"cs-share-warn",children:X.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this versio\
n (",b.removed.length,")"]}),b.removed.map(ie=>a("div",{children:ie},ie))]}):null,ae||xe.length?a(LE,{files:ae,changed:h&&b.changed,warnings:xe}):null]},u+w),f("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:w?()=>k(!1):n,children:w?"Back":"Cancel"}),Je?a("button",{type:"button",disabled:T,onClick:q,children:"Check again"}):f("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!me,onClick:()=>Oe?void Re("confirm"):void ge(!0),children:[a(O,{name:h?"cloud-upload":"desktop-download",size:15}),T?"Checking…":Oe?z?"Publish & submit":h?Ue:De:te?"Preview listing":
h?"Review upload":"Review export"]})]})]})]})}s(zE,"SharePanel");var Nx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${$e};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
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
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${$e};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var Rx=Nx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
kground:color-mix(in
srgb,black 58%,transparent)}:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto 50%;transla\
te:-50%
-50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-\
bg-editor)
70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0}.cs-share .cs-share-head\
er{
align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share .cs-share-header .cs-share-heading,.cs-\
share
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${$e};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${Q};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${$e};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Q};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${Q};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${$e};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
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
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${$e};letter-spacing:.015em;padding:0 19px;\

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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Bx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
font:700 20px/1 ${$e};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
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
text-overflow:ellipsis;white-space:nowrap}`;var Mx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Q};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Ka=new Map,UE=xn();function Ca(e){clearTimeout(Ka.get(e)?.timer),Ka.delete(e)}s(Ca,"forget");function Px(e){let t=UE(e,()=>Ka.forEach((r,o)=>Ca(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Ka)
an(o.owner,null,o.revision)?pe().key===o.owner.key&&(Ca(r),Vn("cancel",{session:r},o)):Ca(r)},"resume");t.add(yn.listen(n)),t.add(dt.listen(n))}s(Px,"watchDeviceCleanup");async function Vn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ve(ws,o,r);if(!an(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,ws,o,r);
if(e==="cancel"&&pe().key!==n.owner.key){let{session:i}=t;return Ca(i),Ka.set(i,{target:n,timer:setTimeout(()=>Ca(i),12e4)}),{ok:!1}}return await F.request(ws,o,r)}catch(o){return{ok:!1,error:tt(o,"in\
stall on your Chromatic")}}}s(Vn,"askDevice");var af=ye(0),lf=ye(0),Na=new Map,jE=["scanning","dispatching","flashing"],qE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},WE=s(
()=>af.set(af.get()+1),"followFlashes"),Tx=s(()=>lf.set(lf.get()+1),"forgetDeviceStatus");function _x(e){e?.requestId&&Na.set(e.requestId,Dn(e)?"following":"told"),WE()}s(_x,"followFlash");var Dn=s(e=>!!e&&
e.phase!=="settled","writing");function Tc(e){return Dn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":qE[e?.outcome]??null}s(Tc,"flashLabel");function Ix(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Ix,"tell");function $E(e){for(let t of e){let n=Na.get(t.requestId);Dn(t)?n!=="told"&&Na.set(t.requestId,"following"):n==="following"&&(Na.set(t.requestId,"told"),Ix(t))}}s($E,
"observe");function cf(e){let t=ze(),n=oe(af),r=oe(lf),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=we({queryKey:[H,"deviceInstall",r],queryFn:s(()=>Vn("status"),"queryFn"),enabled:n>
0||o.some(Dn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Dn)||jE.includes(p?.session?.state)||o.some(Dn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{$E(l),l.some(u=>u.phase==="\
settled"&&Na.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[H,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Vn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Ix(p.record),t.invalidateQueries({queryKey:[
H,"games"]}),i.refetch?.()},"check")}}s(cf,"useDeviceOps");function Dx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(Dx,"Art");function Ox({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{un(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Ox,"GamesFolder");var Cr=ye(null);function Gx(){let e=oe(Cr),t=oe(yn),n=oe(dt);return _(()=>{e&&e===Cr.get()&&!nt(e.target)&&Ba()},[e,t,n]),e&&nt(e.target)?e:null}s(Gx,"useFlash");var HE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function Ic(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?HE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(Ic,"installBlocked");var _c=s(e=>Cr.get()===e&&nt(e.target),"current");function ni(e,t){let n={...e,...t};return Cr.set(n),
n}s(ni,"show");async function Ra(e,t,n){if(!nt(n))return;let r=ni({surface:t,game:e,target:n},{step:"finding"}),o=await Vn("devices",{game:e.id},n,12e4);if(!_c(r)){o.session&&Vn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?ni(r,{step:"none",diagnostics:o.diagnostics??[]}):(Cr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=ni(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await df(l,i[0].choice)}s(Ra,"startFlash");
async function df(e,t){if(!_c(e))return;let n=ni(e,{step:"reading"}),r=await Vn("confirm",{session:e.session,choice:t},e.target);if(_c(n)){if(r.ok!==!0){Ba(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}ni(n,{step:"confirm",facts:r})}}s(df,"chooseDevice");async function Lx(e){if(!_c(e))return;let t=ni(e,{step:"sending"}),n=await Vn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Cr.get()===t&&Cr.set(null),nt(e.target)&&(_x(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(Lx,"confirmFlash");function Ba(){let e=Cr.get();
!e||e.step==="sending"||(Cr.set(null),e.session&&Vn("cancel",{session:e.session},e.target))}s(Ba,"closeFlash");var YE=36e5,Dc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Oc=s(e=>!e?.local&&Dc(e?.origin),"fromDiscover");function Fx(e){let t=Yn("discover"),n=ze();we({queryKey:[H,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ve(fh,{});return r&&n.invalidateQueries({queryKey:[H,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:YE,refetchOnWindowFocus:!1,retry:!1})}s(
Fx,"useUpdateCheck");function zx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(zx,"updateLabel");var jx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Ux={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function VE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Ut(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>en(e,t,Pu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>en(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>en(e,t,Bs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ke}\
 shows it beside the chat when it is built.`,run:s(()=>en(e,t,Bs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(VE,"prim\
aryAction");function QE(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(QE,"changeRows");function JE({title:e,children:t}){let n=I(
null);return de(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),h=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),m=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",h>m),r.style.maxHeight=Math.max(0,Math.max(h,
m)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(JE,"GameMenu");function XE({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:h,onMakeCover:m}){let[g,x]=R(!1),[y,b]=R(!1),E=I(null),w=I(
null),k=t.displayTitle||t.title,A=VE(e,t,h),v=!["failed","unbuilt","romChanged"].includes(t.state),S=t.card??null,N=n?.cover??t.cover,C=S?.complete&&(t.imageVersion?N:!0),K=!Ut(t),M=K&&t.section!=="do\
wnloaded",U=Ic(t,{busy:r});_(()=>{if(!g)return;if(r){x(!1);return}let D=s(()=>[...w.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(W=>{w.current&&!w.current.contains(
W.target)&&x(!1)},"onDown"),$=s(W=>{if(W.key==="Escape")x(!1),E.current?.focus();else if(W.key==="ArrowDown"||W.key==="ArrowUp"){let le=D(),Y=le.indexOf(document.activeElement);W.preventDefault(),le[(Y+
(W.key==="ArrowDown"?1:le.length-1))%le.length]?.focus?.()}},"onKey");return D()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",$),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",$)}},[g,r]);let T=s(async D=>{x(!1),b(!0);try{await D()}finally{b(!1)}},"run"),B=s((D,q,$,{disabled:W=!1,why:le,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:W,onClick:s(()=>{T($)},"onClick"),role:"menuitem",title:le,type:"button",children:[a(O,{name:D,size:13}),a("span",{children:q}),le&&W?a("em",{children:le}):null]},q),"item"),P=s(
()=>(E.current?.focus({preventScroll:!0}),un(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),z=[...QE(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>h(t.id)):null,v?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!U,why:U??void 0}):null,l?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,K&&
!M?B("comment-discussion","Open its chat",()=>en(e,t)):null,K&&!C&&m?B("sparkle",N?"Finish card":"Make cover art",()=>m(t)):null,t.projectRoot?B("folder-opened","Show in folder",P):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Vr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:B}},"more")].filter(Boolean),G=A.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:w,onBlur:s(D=>{D.relatedTarget&&!D.currentTarget.contains(D.relatedTarget)&&x(!1)},"onBlur"),children:[a(Dt,{label:A.title,children:f("button",
{className:`main ${G}`,disabled:r||y||A.disabled===!0,onClick:s(()=>{T(A.run)},"onClick"),type:"button",children:[!M||v?a(O,{name:A.icon,size:14}):null,A.label]})}),a("button",{ref:E,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${k}`,className:`caret ${G}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(O,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
JE,{title:k,children:z})]}),M&&!A.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>en(e,t),"onClick"),type:"button",children:[a(O,{name:"edit",size:14}),"Edit"]}),a(Pc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(XE,"GameActions");function ZE({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(ZE,"LayoutTag");function eC({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(eC,"DuplicateTag");var tC={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function nC({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),po(t)]});let o=Tc(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return Dn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",zx(e.install.update)):o?i(tC[n.outcome]??"bad",o):null}s(nC,"ChangeTag");function qx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let h=Yn("discover")||!Oc(t.install),[m,g,x]=pr(t),y=t.displayTitle||t.title,b=t.card??null,E=b?.tagline||b?.description,w=it(n)||
Dn(o),k=!["unbuilt","failed","romChanged"].includes(t.state),A=k&&!w,[v,S]=Ux[t.state]??(t.state==="unchecked"?[]:Ux.unbuilt),N=S?Mu(t,{kind:!1}):[],C=N[N.length-1];return f("article",{className:"cs-g\
card",children:[a(Ft,{disabled:!A,image:g,imageRef:m,pending:x,label:A?`Play ${y}`:y,note:k?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:A,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):E?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:E}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:N.join(" · "),children:[S?f("span",{className:`cs-gst ${v}`,children:[a("i",{}),S]}):
null,a("span",{children:C}),a(nC,{deviceOp:o,game:t,job:n,canUpdate:h}),a(ZE,{layout:t.layout}),a(eC,{folders:t.duplicateId})]})]}),a(XE,{ctx:e,game:t,image:g,busy:w,canUpdate:h,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(qx,"GameCard");var mo=ye(null),rC={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function $x(e){let t={
game:e,plan:null};mo.set(t);let n;try{n=await ve(Ri,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:tt(r,"delete games")}}if(mo.get()===t){if(n?.ok!==!0){mo.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}mo.set({game:e,plan:n})}}s($x,"askDelete");var Wx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function oC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:rC[e.code]??"Not now"}s(oC,"why");function Hx({ctx:e}){let t=oe(mo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{mo.
set(null);let c=await Vt(e,Ri,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=oC(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Wx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Wx(l.part,
n.choices.length===1)},l.part)}):[];return a(bt,{open:!!t,onOpenChange:s(l=>{l||mo.set(null)},"onOpenChange"),children:t?f(xt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(It,{children:[...i,a(j,{onClick:s(()=>mo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Hx,
"DeleteDialog");var Yx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function sC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(sC,"lastFlashedLine");function Gc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Gc,"Fact");function Lc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Lc,"Notes");function iC(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Lc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{df(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Yx(t)},t.choice))}),a(Lc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Gc,{label:"Version",value:t.version??"—"}),a(Gc,{label:"Device",value:Yx(t.device)}),
a(Gc,{label:"ROM size",value:Ct(t.sizeBytes,{unit:"KB"})}),a(Gc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:sC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Lc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(Lc,{diagnostics:e.diagnostics})]})}s(iC,"body");function aC(e){let t=a(j,{disabled:e.step==="sending",onClick:Ba,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{Ra(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{Lx(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(aC,"actions");function uf({surface:e}){let t=Gx(),n=!!(t&&t.surface===e);return a(bt,{open:n,
onOpenChange:s(r=>{r||Ba()},"onOpenChange"),children:n?f(xt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),iC(t),a(It,{children:aC(
t)})]}):null})}s(uf,"FlashDialog");var lC=64*1024*1024,pf=192*1024;function Vx(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Vx,"selected");function ff(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>cC(t);let n=Vx(e.files);return()=>n}s(ff,"gameDrop");async function cC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(cC,"folderFiles");async function dC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(dC,"encode");async function Qx(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((m,{file:g})=>m+g.size,0);if(l>lC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function h(){if(!n())throw new Error("Cancelled");let m=await ve(nr,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!m?.ok)throw new Error(m?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(h,"flush");try{for(let{file:m,path:g}of o)for(let x=0;x<m.size||x===0;x+=pf){if(!n())return null;let y=m.slice(x,x+pf);(u+y.size>pf||
d.length>=64)&&await h(),d.push({path:g,offset:x,data:await dC(y)}),u+=y.size}return d.length&&await h(),n()?await ve(nr,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ve(nr,{action:"discard",requestId:t}).catch(()=>{})}}s(Qx,"transferFiles");function Jx({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(Vx(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(ff(i.dataTransfer)())},children:[!t&&a(O,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(He,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(O,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(O,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Jx,"Import");function uC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(uC,"blocker");var pC=60,Xx=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function fC(e,t){return[...e].length>pC?"Too long":t.some(n=>Xx(n)===Xx(e))?"Taken":null}s(fC,"titleBlocker");var mC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function mf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(mf,"List");function hC({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(mf,{items:[...e.deleted,...n?[mC(n,"chat")]:[]],title:"Deleted"}),a(mf,{items:e.replaced,title:"Replaced"}),a(mf,{items:e.added,title:"Added"})]})}
s(hC,"Changes");function Zx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,h]=R(()=>new Set);_(()=>h(new Set),[e]),_(()=>vs("game\
s.removed",k=>{k?.left&&h(A=>new Set(A).add(k.id))}),[]);let m=s(()=>{i(null),r()},"close"),g=s(k=>{i(null),n(k)},"choose"),x=s(async()=>{let k={plan:null};i(k);let A;try{A=await ve(Ri,{action:"plan",
id:l.id})}catch(v){A={ok:!1,error:tt(v,"overwrite games")}}if(A?.ok!==!0){m(),F.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(v=>v===k?{plan:A}:v)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${l.title}`})},"head"),a(It,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let k=u?uC(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${l.title}?`})},"head"),u?a(hC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(It,{children:[a(j,{disabled:!u||
!!k,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:k??void 0,variant:"destructive",children:k?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:k})]}):"Overwrite"},"overwrite"),a(j,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),E=s(()=>{let k=o.title.trim(),A=fC(k,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),v=!!k&&!A,S=s(()=>{v&&g({choice:"rename",holder:l.id,title:k})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(al,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),S())},"onKeyDown"),value:o.title},"\
title"),a(It,{children:[a(j,{disabled:!v,onClick:S,size:"sm",title:A??void 0,variant:"default",children:A?f("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
j,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(bt,{open:!!(t&&d),onOpenChange:s(k=>{k||m()},"onOpenChange"),children:t&&d?a(xt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?E():b(),"shown")()}):null})}s(Zx,"ConflictDialog");var Kr="game+source",ey=s(e=>e.version&&"v"+e.version,"version"),gf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),ty=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),hf=s(e=>e.filter(Boolean).join(" · "),"join"),Fc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function ny({game:e,library:t}){let n=Io(),
r=dn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Ft,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(ny,"Cart");function ns({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(ns,"Row");function ry({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(ny,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:hf([e.author,ey(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:hf([ty(e),gf(e),e.licence])})]})]})}s(ry,"Hero");function gC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return f(He,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Fc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Fc(o.size)})]},o.path))}):
null]})}s(gC,"Files");function oy({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],h=[Kr,"game"].filter(y=>c[y]?.ok),m=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Kr]?.ok&&!d))],g=[...new Set(m.map(y=>y.message))],x=l.url.startsWith("https://github.com/");return f(He,{children:[f("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(ry,{game:e}),h.length?a(ns,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(ns,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Fc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Kr&&e.project?a(ns,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(ns,{name:x?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(O,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Kr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(gC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(oy,"PackageDetails");function sy({answer:e,mode:t,
result:n}){let r=t===Kr;return f("div",{className:"dl-hero",children:[a(ny,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:hf([ey(e),r?gf(e):ty(e),Fc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(sy,"Ready");function iy({game:e,approval:t}){return f(He,
{children:[a(ry,{game:{...e,...t},library:e}),a(ns,{name:"Imported from",children:a("code",{children:t.origin})}),a(ns,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(ns,{name:"\
Build tools",children:a("div",{className:"dl-label",children:gf(t)})}),f("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(iy,"BuildDetails");function bC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(bC,"origin");var ay=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),ly=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Ma({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(Ma,"Primary");function cy({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,h]=R(()=>bC(t.game)),[m,g]=R(null),[x,y]=R(null),[b,E]=R(null),[w,k]=R(
"game"),[A,v]=R(!1),[S,N]=R(null),[C,K]=R(null),[M,U]=R(!1),[T,B]=R(!1),[P,z]=R(null),[G,D]=R(t.build?t.game:null),[q,$]=R(null),W=I(0),le=An(e),Y=r[P],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,re=ay(b),ee=o.find(me=>me.id===(re?.id??b?.conflict?.holder.id)),te=Object.values(r).find(me=>me.kind==="install"&&me.game===b?.id&&it(me)),ge=T||it(Y)||!!(P&&!Y&&le[P]),ue=ge||!!te||ee&&it(fo(r,
ee)),L=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),Z=re&&re.commit===b.commit&&(b.local||re.ref===b.source.ref)&&re.mode===w,se=Z&&(re.repair??ee?.install?.repair),Re=Z&&!se,Se=u?"Impo\
rt":"Download",Ze=w==="game"?"game":b?.rom?"game + source":"source",ne=se?"Restore ROM":Re?"Installed":re?.mode===w?"Update":Se+" "+Ze,he=V&&!G,ae=V?.playable===!0,ce=G?"Allow build?":he?(ae?"Game":"S\
ource")+(u?" imported":" downloaded"):t.game?"Download game":"Add game";function be(){W.current++,v(!1),N(null),E(null),g(null),y(null),K(null),z(null),l(null)}s(be,"reset");async function We({selection:me,
access:vt=null,build:Ce,chooseAccount:ie=!1}={}){be();let Ve=W.current,Xe=s(()=>Ve===W.current,"active");v(!0),g(vt);try{if(ie){let Fe=await ve(nr,{action:"accounts"});if(!Xe())return;Fe?.accounts?.length?
y(Fe.accounts):K({message:Fe?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Ne=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...vt?{account:vt}:{}},Qe=me?await Qx(
me,er(),Xe,N):await ve(nr,Ne,66e4);if(!Xe())return;if(Qe?.ok)if(Ce)$(Qe.approval);else{let Fe=ay(Qe),bn=t.source&&Fe&&Fe.id===t.game.id&&!Qe.local?Kr:Fe?.mode??Kr;k(Qe.modes[bn]?.ok?bn:Qe.modes.game?.
ok?"game":Kr),E(Qe),l(Qe.id)}else{let Fe=Ne.previewLink&&Ne.previewLink.length<=2048&&Qe?.code==="BAD_PARAMS";K({message:Fe?"Reload HermRetro to preview this game.":ly(Qe),code:Qe?.code})}}catch(Ne){Xe()&&
K({message:me?Ne.message:tt(Ne,"read game links")})}finally{Xe()&&v(!1)}}s(We,"preview"),_(()=>(t.build?We({build:t.game}):t.drop?We({selection:t.drop()}):p&&We(),()=>{W.current++}),[]),_(()=>{(Y?.state===
"needsChoice"||Y?.state==="succeeded"&&(!V||G))&&n()},[Y?.state]);async function Je(me){if(ge)return;if(!G&&b.conflict&&!me){U(!0);return}U(!1),B(!0),K(null);let vt=G?{action:"build",id:G.id,approval:q}:
{reviewedSource:b.source,commit:b.commit,mode:w,title:b.title,identity:b.id,...re?{holder:re.id,reviewedMode:!0}:{},...me?{conflict:me}:{}},Ce=await Vt(e,Ot,vt);B(!1),Ce.error?K({message:Ce.error}):z(
Ce.job?.id??Ce.requestId)}s(Je,"start");async function Ie(){if(!ge||G)return n();if(it(Y))try{let me=await ve(Ot,{action:"cancel",requestId:Y.id,game:Y.game});me?.ok?n():K({message:ly(me)})}catch(me){
K({message:tt(me,"cancel download")})}}s(Ie,"cancel");function X(me){be(),d(me)}s(X,"tab");function xe(me){be(),h(me)}s(xe,"change");function Ue(){n(),ae?i(V.id):en(e,{id:V.id,source:!0})}s(Ue,"finish");
function De(){let me=o.find(vt=>vt.id===V.id)??{...b,id:V.id};D(me),We({build:me})}s(De,"build");let Oe=C?.message||Y?.error?.error,rt=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),At=A&&S!==null&&S<100?"Import\
ing "+S+"%":"Reading…";return a(bt,{open:!0,onOpenChange:me=>{me||n()},children:f(xt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal \
cs-share-overlay",onCloseAutoFocus:me=>{t.opener?.isConnected&&(me.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:ce})}),
f("div",{className:"cs-share-body",children:[!he&&!G&&f("div",{className:"dl-sources",children:[f("button",{disabled:ge,"aria-pressed":u,onClick:()=>X("local"),children:[a(O,{name:"folder-opened",size:16}),
"Import from computer"]}),f("button",{disabled:ge,"aria-pressed":c==="github",onClick:()=>X("github"),children:[a(O,{name:"github",size:16}),"Download from GitHub"]})]}),G?q?a(iy,{game:G,approval:q}):
null:he?a(sy,{answer:b,mode:w,result:V}):b?a(oy,{answer:b,mode:w,setMode:k,edit:be,account:m,busy:ge}):c!=="github"?A?null:a(Jx,{compact:!c,select:me=>{d("local"),We({selection:me})}}):f("div",{className:"\
dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(O,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/ga\
me",spellCheck:!1,value:p,onChange:me=>xe(me.target.value),onKeyDown:me=>{me.key==="Enter"&&p.trim()&&!A&&We()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>xe(""),children:a(O,{name:"close",
size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),rt?"SSH":m?"@"+m:"No GitHub account access"]}),x?f("div",{className:"cs-share-row",children:[a("span",{
children:"GitHub account"}),a("div",{className:"dl-buttons",children:x.map(me=>f("button",{className:"dl-browse",onClick:()=>We({access:me}),children:["@",me]},me))})]}):null]}),A&&(u||G)?a("p",{role:"\
status",children:At}):null,te&&!ge?a("p",{role:"status",children:po(te)}):null,Oe?a("p",{role:"alert",children:Oe}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:ge&&!it(
Y),onClick:Ie,children:he?"Done":G?ge?"Close":"Not now":"Cancel"}),ge&&!G?a("button",{onClick:n,children:"Hide"}):null,G?a(Ma,{icon:"tools",disabled:!q||ge,onClick:()=>Je(),children:ge?"Building…":"\
Allow build"}):he?f("div",{className:"dl-buttons",children:[ae?null:f("button",{onClick:De,children:[a(O,{name:"tools",size:15}),"Build ROM"]}),a(Ma,{icon:ae?"play":"folder-opened",onClick:Ue,children:ae?
"Play":"Open project"})]}):L?a(Ma,{icon:"refresh",onClick:()=>u?be():We(),children:u?"Choose again":"Preview again"}):b?a(Ma,{icon:"cloud-download",disabled:ue||Re||!b.modes[w]?.ok,onClick:()=>Je(),children:ge?
po(Y):ne}):c==="github"?f("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>We({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Ma,{icon:"arrow-right",
disabled:A||!p.trim(),onClick:()=>We(),children:A?At:"Preview"})]}):null]}),b?.conflict?a(Zx,{conflict:b.conflict,mode:M?w:null,onChoose:Je,onClose:()=>U(!1)}):null]})})}s(cy,"DownloadDialog");var xC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function yC(e,t,n){let r=t.expect?.baseline??{},o=e?fo(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(yC,"changedSince");var vC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function wC(e){if(!e?.saveWarning)return xC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(wC,"choices");function kC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${vC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(kC,"choiceTitle");function Pa({ctx:e,jobs:t,games:n}){let r=An(e),o=Object.values(t).find(h=>h.state==="needsChoice"&&r[h.id])??null,i=o?n.find(h=>h.id===o.game)??
null:null,l=Yn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==ks&&(Oc(i?.install)||Dc(o.expect?.source?.url)||Dc(c.params?.reviewedSource?.url)),u=o?d||yC(i,o,t):!1;_(()=>{o&&u&&uo(e,o.id)},[o?.id,u]);let p=s(
async h=>{if(u||(uo(e,o.id),h==="keep_mine"||!c))return;let m=await Vt(e,c.method,{...c.params,choice:h,expect:o.expect});m.error&&F.notify({kind:"error",message:m.error})},"choose");return a(bt,{open:!!(o&&
!u),onOpenChange:s(h=>{!h&&o&&uo(e,o.id)},"onOpenChange"),children:f(xt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:kC(o?.expect,i)})}),a(It,{children:wC(o?.expect).map(([h,m])=>a(
j,{onClick:s(()=>{p(h)},"onClick"),size:"sm",variant:h==="keep_mine"?"outline":"default",children:m},h))})]})})}s(Pa,"ChoiceDialog");async function zc(e,t,n){let r=await Vt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(zc,"changeGame");var dy=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>zc(e,Ot,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return zc(e,Bi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>zc(e,ks,{id:n.id}),"goBack"),reinstall:s(n=>zc(e,Bi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function AC({job:e}){return f("article",{className:"cs-gcard",children:[
a(zo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),po(e)]})})]})]})}s(AC,"Installing");function SC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>fo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${po(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(SC,"Announcer");function uy({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(AC,{job:l},l.id))]}):null,a(Pa,{ctx:e,games:n,jobs:r}),
a(SC,{games:n,jobs:r})]})}s(uy,"Downloaded");function EC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(EC,"DeviceStrip");function py({ctx:e,game:t,label:n="Install"}){let r=no(e),{ops:o}=cf([t]),i=Ic(t,{busy:it(t.job)||Dn(o[t.id]??t.deviceOp)});return[a(Ds,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Ra(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(uf,{surface:"bar"},"dialog"),r.dialog]}s(py,"InstallButton");function CC({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(CC,"DeviceChip");function KC({games:e,ops:t}){let n=e.map(r=>[r,Tc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(KC,"FlashAnnouncer");function NC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(NC,"NewGameCard");function RC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=no(e),p=s(
()=>{u.start()},"onSetUpDevice"),h=t.data?.games,m=a(Ox,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=R(null),[y,b]=R(null),E=dy(e,x),w=f(j,{onClick:s(K=>x({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Add game"]},"add"),k=f(j,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),A=[g?a(cy,{ctx:e,
initial:g,games:h??[],jobs:n,onPlay:l,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(uf,{surface:"shelf"},"flash"),u.dialog,a(Hx,{ctx:e},"delete"),a(KC,{games:h??[],ops:r.ops},"\
announce")],v=s(K=>a(qx,{ctx:e,game:K,job:fo(n,K),changes:E,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:$x,onInstall:s(M=>u.start(M,U=>Ra(M,"shelf",U)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),S=a(uy,{ctx:e,reviewing:y,cards:(h??[]).filter(K=>K.section==="downloaded").map(v),games:h??[],jobs:n},"downloaded"),N=o?a(Rn,{children:o}):null;if(o&&!h?.length)return[a(Is,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:k})]},"err")];if(!h)return[a(Is,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(K=>a("div",{className:"cs-library",onDragOver:s(M=>{M.dataTransfer.types.includes("Files")&&M.preventDefault()},"onDragOver"),onDrop:s(
M=>{M.dataTransfer.types.includes("Files")&&(M.preventDefault(),!g&&M.currentTarget.contains(M.target)&&x({drop:ff(M.dataTransfer),opener:M.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return h.length?C([a(Is,{title:"Your games",children:[a(CC,{hardwareOn:i,onSetUpDevice:p},"hw"),w,a("span",{style:{display:"contents"},children:k},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...h.filter(K=>K.section!==
"downloaded").map(v),a(NC,{onNewGame:c},"new")]})]},"mine"),S,m,...A]):C([a(EC,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Rn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[w,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),m]}),a(Dx,{})]},"empty"),S,...A])}s(RC,"GamesPage");function fy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Sr(
e.ctx,e.viaProfile,e.games.data?.games),o=cf(e.games.data?.games);return Fx(e.viaProfile),a(RC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{tr("games.coverRequested",{game:i,prompt:jx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(fy,"Games");var my=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var hy={id:"games",label:"Games",Page:fy,css:[Bx,my,Mx,Rx],register(e){wx(e),Px(e)},listens:{"games.removed":Tx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Pc],"emulator.barActions":[py]}};var BC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),by=s(e=>new Date(e).toLocaleString(),"date"),bf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),MC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function xy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?bf(t,"commit")+" · ":"",bf(e.length,"file"),e.some(r=>r.added||r.removed)?f(He,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(xy,"Files");function PC({ctx:e,game:t,pull:n}){let r=dn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(zt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:by(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(xy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(He,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(PC,"PullCard");function TC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(He,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(xy,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",bf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:MC[r.kind]})]})]})}s(TC,"Review");function _C({ctx:e,act:t}){let n=we(
{queryKey:[H,"contributionSetup"],queryFn:s(()=>ve(rr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Ea,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(_C,"Connect");function IC({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(h){
c(!0);try{if(h)i(await ve(Co,{id:e.id,local:!0,account:h}));else{let m=await ve(nr,{action:"accounts"});m?.accounts?.length?r(m.accounts):i({error:m?.error||"No signed-in GitHub accounts found."})}}catch(m){
i({error:tt(m,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(He,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(h=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(h)},children:["@",h]},h)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(h=>a("code",{children:h},h))]}):null}s(IC,"Comparison");function gy({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Sr(e,"contributions",[t]),u=An(e),[p,h]=R(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Co,rr].includes(u[C].method))),[m,g]=R(""),
[x,y]=R(!1),b=d[p],E=x||!!(p&&(!b||it(b)));_(()=>{!p||it(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),h(null),r())},[p,
b,u]);async function w(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let K=C==="installCli",M=await Vt(e,K?rr:Co,K?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
M.error?g(M.error):h(M.job?.id||M.requestId)}else{let K=await ve(Co,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(tt(K,"update cont\
ributions"))}finally{y(!1)}}s(w,"act");let k=n.pulls.filter(C=>C.state==="open"),A=n.pulls.filter(C=>C.state==="merged").sort((C,K)=>String(K.mergedAt).localeCompare(String(C.mergedAt))),v=n.pulls.filter(
C=>C.state==="closed"),S=s(C=>a(PC,{ctx:e,game:t,pull:C},C.number),"card"),N=f(He,{children:[E?a("span",{role:"status",children:"Working…"}):null,m?a("p",{role:"alert",className:"cs-error",children:m}):
null]});if(!l){let C=o.filter(B=>k.some(P=>P.number===B.number)&&(B.kind!=="offline"||n.error)),K=C.filter(B=>["opened","updated"].includes(B.kind)).at(-1),M=C.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),U=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),T=K&&k.find(B=>B.number===K.number);return!E&&!m&&!n.draft&&!n.setup&&!n.pending&&!T&&!M.length&&
!U.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,T?S(T):null,M.slice(-4).map(B=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",B.number]})," ",B.text]},
B.id)),U.map(B=>B.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{un(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(C.length||
U.length)?a(j,{size:"inline",variant:"link",disabled:E,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!E&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!E?a(_C,{ctx:e,act:w}):null,n.draft?a(TC,{draft:n.draft,act:w,waiting:E||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!k.length&&v.length?a(j,{size:"sm",variant:"ghost",disabled:E,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,k.length?f(He,{children:[f("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+by(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:E,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:E,onClick:()=>{w("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",k.length,")"]}),k.map(S)]}):null,a(IC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
un(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,A.length?f("details",{children:[f("summary",{children:["History (",A.length,")"]}),A.map(S)]},"merged"):null,v.length?f(
"details",{children:[f("summary",{children:["Closed (",v.length,")"]}),v.map(S)]},"closed"):null]})}s(gy,"Contributions");function yy(e,t,n,r){let o=ze(),i=s(()=>{o.invalidateQueries({queryKey:[H,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[H,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[H,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=we({queryKey:[H,"contributions",t?.id,n],queryFn:s(()=>ve(Co,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),h=we({queryKey:[
H,"contributionFiles",t?.id,n],queryFn:s(()=>ve(Co,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let m=p.data;if(!l||!m?.
ok)return{};let g=m.pulls.filter(w=>w.state==="open"),x=m.events.slice(m.events.findIndex(w=>w.id===m.ack)+1),y=x.some(w=>w.kind==="comment"&&g.some(k=>k.number===w.number)),b={game:t,ctx:e,data:m,unread:x,
busy:r||m.draft?.session&&m.draft.session!==n,refresh:i},E=t.id+":"+n;return{header:t.install?f(He,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":m.pulls.some(w=>w.state==="merged")?"History":"Contributions",y||g.some(BC)||m.error?a("span",{className:"cs-pr-dot"}):null]}),a(bt,{open:u,
onOpenChange:w=>d(w?t.id:null),children:u?f(xt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(gy,{...b,modal:!0,local:h},E)]}):null})]}):null,inline:a(gy,{...b},E)}}s(yy,"useContributions");var vy="buildDrafts",ri=new Map;function xf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(xf,"key");function wy(e){let t=Ge(e,vy);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(wy,"history");function ky(e,t,n){if(!e.workspace||!t.persistent)return;let r=wy(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Me(e,vy,r.slice(0,20))}s(ky,"save");function Ay(e,t,n,r){let o=xf(e,t,n),i=ri.get(o);i&&(ri.delete(o),i.key=xf(e,r),i.persistent=!0,ri.set(
i.key,i),ky(e,i,o))}s(Ay,"bindDraft");function DC(e,t,n){let r=xf(e,t,n);if(!ri.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&wy(e).find(l=>l.key===r);ri.set(r,{key:r,persistent:o,value:ye({text:i?.
text??"",attachments:[]})})}return ri.get(r)}s(DC,"messageDraft");function OC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&ky(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(OC,"editMessage");
function Sy(e,t,n){let r=DC(e,t,n);return OC(e,r,oe(r.value))}s(Sy,"useMessageDraft");var Rt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),oi=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),si=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Uc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Rt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(Uc,"AttachmentCh\
ip");var ii=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Ey=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Cy=new WeakMap;function ho(e,t){let n=t?t.join(","):"plain",r=Cy.get(e);if(r||(r=new Map,Cy.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Ey.has(p)){let h=d[Ey.get(p)];c[u]=h>>16&
255,c[u+1]=h>>8&255,c[u+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(ho,"paintSheet");function yf(e){return e<16?0:e/2-8}s(yf,"spriteOriginX");function Nr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=yf(r);for(let p of n??[]){let h=u+(Number(p.x)||0),m=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-h-8:h,y=o-16-m;e.save(),e.translate(i+(x+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Nr,"drawSpriteFrame");function jc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(jc,"spriteAnimations");function ai(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(ai,"spriteFrameMs");function Ta({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Jr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(go,{animate:n==="lg",loaded:i})})}s(Ta,"AssetThumb");function wf(e,t){let[n,r]=R(0);return Bu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(wf,"useSpriteTick");function GC({loaded:e,
animate:t=!1}){let n=I(null),r=rs(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=wf(!!l,ai(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,h=o.canvasHeight??o.frameHeight??16;return de(()=>{let m=n.current,g=m?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=h*x;m.width!==y&&(m.width=y),
m.height!==b&&(m.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height);let E=ho(r,o.palette??null);d?.length?Nr(g,E,d,{flip:u,height:h,left:0,scale:x,top:0,width:p}):g.drawImage(E,0,0,
o.frameWidth??p,o.frameHeight??h,0,0,p*x,h*x)},[r,d,u,p,h,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${h}`}})}s(GC,"SpriteImage");function go({
loaded:e,animate:t=!1}){return e.sprite?a(GC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(go,"SheetFrame");function li({asset:e}){let{state:t,asset:n}=Wt(e.path,e.version);return t===
"ok"?a(go,{loaded:n}):null}s(li,"AssetImage");function Ky({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Ta,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Ky,"AssetStrip");var vf=new WeakMap;function rs(e,t=null){let[n,r]=R(()=>(t&&vf.get(t))??null);return _(()=>{let o=(t&&vf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&vf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(rs,"useImage");function Ny({image:e,frame:t,scale:n}){let r=I(null);return de(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(Ny,"FrameCanvas");var qc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Ry=/(^|\s)@([^\s@]{0,40})$/;function By({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(LC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:qc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ke} draws them.`}):null]})}s(By,"MentionPicker");function ci(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return ve(qm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(ci,"useProjectAssets");function LC({asset:e}){let{state:t,
asset:n}=Wt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(go,{loaded:n}):null})}s(LC,"AssetTile");function Wc(e,t,n=""){let r=io.get(),o=r[e];io.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Wc,"attachToBuild");function My({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:h=null,review:m=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:E,setAttachments:w,submit:k}=Sy(g,x,p),[A,v]=R(
null),[S,N]=R(0),C=oe(io)[c??""]??null,K=I(null),M=ci(A&&p?p.id:null,A?"open":"closed"),U=(A?.query??"").toLowerCase(),T=Array.isArray(M)?M.filter(D=>!U||String(D.name).toLowerCase().includes(U)||String(
D.file??"").toLowerCase().includes(U)).slice(0,8):M===!1?[]:null;_(()=>{C&&!C.used&&(io.set({...io.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&w(D=>Tp(D,C.attach)),C.text&&b(D=>D.trim()?`${D.trimEnd()}\

${C.text}`:C.text),ii(()=>K.current?.focus?.()))},[C?.seq,c]),de(()=>{let D=K.current;D&&(D.style.height="auto",D.style.height=`${Math.min(D.scrollHeight,200)}px`)},[y]),de(()=>{n&&v(null)},[n]);let B=s(
(D,q)=>{let $=p?Ry.exec(D.slice(0,q??D.length)):null;$?(v({start:(q??D.length)-$[2].length-1,query:$[2]}),N(0)):v(null)},"track"),P=s(D=>{if(!D||!A||t)return;let q=K.current,$=q?.selectionStart??y.length,
W=`${y.slice(0,A.start)}${y.slice($)}`.replace(/^\s+$/,"");b(W),w(le=>Tp(le,[{path:D.path,name:D.name}])),v(null),ii(()=>{q?.focus?.(),q?.setSelectionRange?.(A.start,A.start)})},"choose"),z=s(()=>{let D=K.
current,q=D?.selectionStart??y.length,$=y.slice(0,q),W=$&&!/\s$/.test($)?" @":"@",le=`${$}${W}${y.slice(q)}`;b(le),v({start:q+W.length-1,query:""}),N(0),ii(()=>{D?.focus?.(),D?.setSelectionRange?.(q+W.
length,q+W.length)})},"openPicker"),G=s(async()=>{!y.trim()&&!E.length||t||r||(v(null),await k(i))},"send");return h?f("div",{className:"cs-b-comp asking",children:[d,h,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Dt,{label:`Stop ${Ke}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,m,A&&p&&!t?a(By,{index:S,items:T,onHover:N,onPick:P,query:A.query}):null,E.length?a("div",{className:"cs-b-ch\
ips",children:E.map(D=>a(Uc,{item:D,disabled:t,onRemove:s(q=>w($=>$.filter(W=>oo(W)!==oo(q))),"onRemove")},oo(D)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>v(null),
"onBlur"),onChange:s(D=>{b(D.target.value),t||B(D.target.value,D.target.selectionStart)},"onChange"),onKeyDown:s(D=>{if(!t&&A&&p){let q=T?.length??0;if(D.key==="Escape"){D.preventDefault(),v(null);return}
if(q&&(D.key==="ArrowDown"||D.key==="ArrowUp")){D.preventDefault(),N($=>($+(D.key==="ArrowDown"?1:q-1))%q);return}if(q&&(D.key==="Enter"||D.key==="Tab")&&!D.shiftKey){D.preventDefault(),P(T[Math.min(S,
q-1)]);return}}D.key==="Enter"&&!D.shiftKey&&!D.nativeEvent?.isComposing&&(D.preventDefault(),G())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Dt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:z,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Dt,{label:`Stop ${Ke}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!E.length,onClick:G,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(My,"BuildComposer");var FC="Quicker replies. Uses more of your plan";function Py({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ar(e),l=lr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:kt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],h)=>f("button",{...ua(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&o(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Py,"EffortColumn");function Ty({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],FC]].map(([c,d,u,p],h)=>a("button",{...ua(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ke} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s(Ty,"SpeedBar");var zC=560,UC=500,jC=440;function qC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(qC,"panelArea");function _y({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:x=!1}){let[y,b]=R(!1),[E,w]=_i(e),k=I(null),A=I(null),v=i?.data,S=fe(()=>Go(v),[v]),N=x?null:v,
C={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=fe(()=>Ur(S),[S]),M=Fi(S,C.provider),U=M?.
slug??C.provider,T=!!(v&&C.provider&&!M&&Array.isArray(v.providers)),B=x&&!i?.isError&&!i?.isPending&&!C.model&&S.length>0,P=M?.capabilities?.[C.model]??null,z=Ii(S,E,M?.slug),G=!z.needle&&z.activeTab===
U&&jr(U,P),D=C.model?kt(C.model).name:"Default model",[q,$]=R(null),W=!!(q&&q.width<UC),le=!!(q&&q.width<jC);de(()=>{if(!y||!k.current?.getBoundingClientRect){$(null);return}let re=s(()=>{if(!k.current)
return null;let ge=k.current.getBoundingClientRect().left,{start:ue,end:L,clip:Z}=qC(k.current),se=Math.min(zC,L-ue-24),Re=Math.max(ue+12-ge,Math.min(0,L-12-ge-se));return $(Se=>Se&&Se.left===Re&&Se.width===
se?Se:{left:Re,width:se}),Z},"measure"),ee=re(),te=ee?Nt(re,ee):null;return window.addEventListener("resize",re),()=>{te?.(),window.removeEventListener("resize",re)}},[y]),br(y,k,()=>b(!1),{event:"mou\
sedown",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(z.openTab(null),ii(()=>A.current?.focus?.()))},[y]),_(()=>{o&&b(!0)},[o?.message]);let Y=s(re=>{b(!1),!h&&(x||re.model!==C.model||re.provider!==
U)&&l(Ks(C.fast,re),re)},"choose"),V=s(()=>b(!1),"close");return f("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:k,children:[B&&f("span",{className:"cs-b-model-warning",children:[a(O,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:h,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:C.model?`${C.model} · ${M?.name??C.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[T?a(O,{name:"war\
ning",size:12}):a(cn,{className:"cs-b-mp-mark",letters:K.get(M?.slug)??cu(U),slug:U}),a("span",{className:"cs-b-mp-name",children:T?`${C.provider} is signed out`:D}),T?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:_o(C.effort)}),!T&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ke} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${W?" narrow":""}${le?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(Di,{browse:z,failed:i?.isError,known:!!v,marks:K,narrow:W,onChoose:Y,onConnect:Cs(V),onStar:w,picked:s(re=>re.model===C.model&&re.provider===U,"picked"),providers:S,search:A,stars:E,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Py,{caps:P,disabled:h||m,narrow:W,onEffort:c,shown:C})]}),a(Ty,{disabled:h||!!o,fast:C.fast,held:r,narrow:W,
onFast:s(re=>d(re,{model:C.model,provider:C.provider}),"onFast"),onManage:Cs(V),speed:G})]}):null]})}s(_y,"ModelPicker");function Iy({ctx:e,stored:t,chat:n,disabled:r}){let o=Oo(n?.runtime??null,!!n?.
runtime);return a(_y,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Hb(t),"onCancelConfirm"),onConfirm:s(
()=>{wr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{xc(t,{effort:i})},"onEffort"),onFast:s(i=>{xc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{xc(t,{...i,fastOk:jr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(Iy,"ChatModelPicker");function kf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(_y,{ctx:e,draft:!0,disabled:i,effortLocked:!zi(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(kf,"DraftModelPicker");var Af={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var Dy=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Sf=s((e,t,n="a file")=>r=>{let o=Rt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
WC={music:"music",sound:"sound","music sound":"music and sound"},$C=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?WC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),HC={...Af,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:$C,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Dy(e)} guide`,`Read the ${Dy(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Sf("Writing","Wro\
te"),patch:Sf("Editing","Edited"),read_file:Sf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Rt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},_a=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Af))t===null&&_a.add(e);var Ef=new Set(["rom_build","web_build","web_preview","present_game"]),Cf=/\.(png|gif|jpe?g|webp)$/i,
Kt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Qt(e){let t=Kt(e.name),n=HC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Qt,"stepWords");function Oy(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(Kt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(Oy,"stepDetail");function Gy(e,t){return typeof e!="string"||!Cf.test(e)?null:oi(e)?e.replace(/^file:\/\//,""):si(t,e)}s(Gy,"image\
Path");function Ly(e,t){return e.state!=="done"||!Kt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Gy(n,t)).filter(n=>n&&Rr(n)==="Playtest frame")}s(Ly,"capturedFrames");function Fy(e,t){
let n=[],r=s(o=>{let i=Gy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Fy,"stepImages");function Rr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Rr,"assetKind");var YC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function zy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(YC)){let i=o[2].trim().replace(/^file:\/\//,""),l=oi(i)?
i:si(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(zy,"replySegments");function Ia(e,t){return e.flatMap(n=>zy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Rr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ia,"replyAssets");function VC({asset:e,line:t,onOpen:n,featured:r}){let o=ll(),{state:i,code:l,asset:c}=Jr(e.path,e.version);if(i==="none")return Ci?a(Ci,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(go,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(VC,"ReplyImage");var Sn=Fr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=zy(e.text,t),i=Ia(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(m=>m.path===c.path),p=a(VC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(Ci?a(Ci,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Hc=Bt(!1),di=Bt({aside:null,tail:null}),$c=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],bo=Object.fromEntries($c),ui=["style","title","cover"],Yc="Approved: ",QC=new RegExp(`^${Yc}(${$c.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Uy=s(e=>QC.test(e),"isApproval");function JC(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(JC,"planStep");var XC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function jy({plan:e,work:t,onWork:n}){let r=$c.findIndex(([o])=>o===JC(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:$c.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(jy,"PlanTrack");function ZC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(ZC,"sections");function qy({plan:e}){let t=ui.map(
n=>[n,e.approved.includes(n)?XC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...ZC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:bo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Ke}`})]})]})}s(qy,"PlanSheet");function Br(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Br,"deriveTurns");function Da(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(S=>S.kind==="clarify");for(let S of e.items)if((S.kind==="assistant"||S.kind==="thought")&&!S.held&&S.text.trim())n.push({type:S.kind==="thought"?"thought":"text",item:S});else if(S.
kind==="tools")for(let N of S.tools){let C=Kt(N.name),K=C==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(l=K,c=N.info?.reportedAt??N.finishedAt??N.startedAt??null),!_a.has(C)&&
!(C==="clarify"&&d)&&n.push({type:"step",tool:N})}else S.kind==="clarify"||S.kind==="approval"?S.answered?n.push({type:"asked",item:S}):r.push(S):S.kind==="error"?o.push(S):S.kind==="end"&&(i=S);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(S=>S.type!=="text"),h=p===-1||p>=u?u:p,m=Math.max(h,n.slice(0,u).findLastIndex(S=>S.type!=="text")+1),g=n.slice(0,h),x=n.slice(m,u),y=[
...n.slice(h,m),...n.slice(u)].map(S=>S.type==="text"?{type:"note",item:S.item}:S),b=y.filter(S=>S.type==="step").map(S=>S.tool),E=[],w=[];for(let S of b){let N=Ly(S,t),C=new Map;for(let K of Fy(S,t)){
let M=E.findIndex(B=>B.path===K),U=tK.test(Kt(S.name))&&(M===-1||E[M].looked);M!==-1&&E.splice(M,1);let T={path:K,version:S.id,kind:Rr(K),step:Qt(S)[1],at:S.startedAt??null,looked:U};E.push(T),C.set(K,
T),!N.length&&!U&&T.kind==="Playtest frame"&&w.push(T)}for(let K of N)w.push(C.get(K))}let k=b.filter(S=>Ef.has(Kt(S.name))),A=k[k.length-1]??null,v=[...b].reverse().find(S=>Kt(S.name)==="present_game"&&
S.state==="done")??null;return{intro:g.map(S=>S.item),outro:x.map(S=>S.item),replies:n.filter(S=>S.type==="text").map(S=>S.item),entries:y,steps:b,prompts:r,errors:o,end:i,assets:E,frames:w,built:k.some(
S=>S.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??"The build failed.":null,buildState:Nf(Kf(e)),report:l,reportAt:c,note:v?.info?.note??null,delivery:v?.args?.unfinished?null:v?.info?.
delivery??null,unfinished:Op(l?.unfinished,v?.info?.unfinished),running:b.find(S=>S.state==="running")??null}}s(Da,"turnParts");var eK=new Set(["rom_build","web_build"]);function Kf(e){let t=null;for(let n of e.
items)if(n.kind==="tools")for(let r of n.tools)eK.has(Kt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(Kf,"lastCompile");function Nf(e){return e?e.state==="done"?"built":e.
state:null}s(Nf,"compileState");function Wy(e){return Kt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(Wy,"isGameBuild");function Vc(e){let t=[];return e.forEach((n,r)=>{let o=Kf(n),
i=Nf(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind==="tools")for(let g of m.tools){Kt(g.name)==="build_report"&&g.state!=="failed"?l=g.
info?.report??g.report??l:Kt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let x of g.state==="failed"?[]:g.info?.images??[])Rr(x)==="Playtest frame"&&(u={path:x,version:g.
id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),h=Uy(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Op(l?.unfinished,c),buildRef:Wy(o)?o.info?.buildRef??
null:null,resultCall:Wy(o)?o.resultCall??null:null,thumb:u})}),t}s(Vc,"buildHistory");function $y(e){let t=Nf(Kf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Ef.has(Kt(r.name))))}s($y,"turnBuilt");var tK=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Qc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ia(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(Qc,"madeAssets");var nK={failed:"error",stopped:"debug-stop",unknown:"question"},rK=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),os=Fr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Qt(t),d=t.state==="running",u=Oy(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:nK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Kt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Ky,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Ms(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),rK);var oK=[];function Hy(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(os,{assets:oK,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(Sn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!_a.has(Kt(l.name))));return o(),n}s(Hy,"workBlo\
cks");var sK=s(e=>e.name===so&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Vy=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(sK):[]),"spawnSteps"),Jc=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Yy=s((e,t)=>!!Jc(e)&&Jc(e).slice(0,400)===Jc(t).slice(0,400),"sameGoal");function Qy(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Jc(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Qy,"helperOf");function iK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let x=i?.refused.find(S=>S.index===g)??null,y=i?.results.find(S=>S.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,E=c[g]??"",w=s(S=>b?S.id===b:!r.has(S.id)&&(l.size?l.has(S.delegationId)&&(S.taskIndex==null?Yy(S.goal,E):S.taskIndex===g):(S.taskIndex==null||S.taskIndex===g)&&Yy(S.goal,E)),"matc\
hes"),k=x?null:t.find(S=>!n.has(S.id)&&w(S))??null;k&&n.add(k.id);let A=i?uc(o,i,g):null,v={delegationId:u,callId:p,index:g,goal:E};h.push(Qy(`${e.id}:${g}`,g,E,{found:k,task:A,result:y,id:b,origin:v,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}s(iK,"spawnHelpers");function aK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(aK,"noticedHelper");function lK(e){let t=e.flatMap(Vy).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(lK,"namedIds");function Xc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:lK(e),notices:dc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=Vy(d).reverse().map(p=>iK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Qy(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:aK(i,d.user.notice)}:null;(p.length||h)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(m=>m.stepId),notice:h})}return c}s(
Xc,"helperGroups");var cK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Zc(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&cK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(Zc,"findHelper");function Jy(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Jy,
"withoutHelperSteps");var dK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function uK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return dK.find(([l])=>l.test(i))?.[1]??null}s(uK,"helperProvider");var pK=s(()=>null,"NO\
NE"),Oa=Bt(pK);function ed(e){let n=Oo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return fe(()=>{let i={model:r,provider:o};return l=>uK(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(ed,"useHelperProviders");var Xy=s(e=>et(Oa)(e),"useHelperProvider");var td={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Zy({name:e,text:t},n){let r=Qt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Rt(t))?`${r} · ${t}`:r}s(Zy,"toolLine");function e0(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Zy(t,!t.done):t?.text??""}s(e0,"helperLine");function t0(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Zy(n,t&&r===e.tail.length-1))}s(t0,"helperTail");function xo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(xo,"helperElapsed");function n0(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>xo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&xo(l,t)!=null?l.startedAt+xo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(n0,"groupElapsed");var pi=s(e=>e==null?"":Ms(e),"elapsedWords");function Ga({status:e,model:t=null}){let n=Xy(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(cn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Ga,"HelperAvatar");function fK({helper:e,now:t}){let n=xo(e,t),r=t0(e),o=[e.model?["Model",kt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",pi(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(fK,"HelperCard");function r0({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=e0(e),time:c=null}){let[d,u]=R(!1),p=td[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Ga,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??pi(xo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(fK,{helper:e,now:t}):null]})}s(r0,"HelperRow");function mK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(mK,"Summary");function o0({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=Nn(i),c=e.
map(d=>a(r0,{helper:d,now:l,onOpen:s(()=>Fp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Ga,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(mK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:pi(n0(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(o0,"HelperGroup");function s0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(r0,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Fp(n,e.helper):null,time:Ps(t),title:o})})}s(s0,"HelperNotice");function i0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await yc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(i0,"HelperWaiting");var a0="buildHelperWidth",nd=320,u0=420,l0=16,c0=s(e=>Number.isInteger(e)&&e>=nd?e:null,"saved"),d0=s((e,t)=>Math.round(Math.max(nd,Math.min(e,t-u0))),"fitWidth");function p0(e){let[t,n]=R(()=>c0(Ge(e,
a0))),r=_e((o,i=!0)=>{let l=c0(o);n(l),i&&Me(e,a0,l)},[]);return[t,r]}s(p0,"useHelperWidth");var f0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function hK(e){let[t,n]=R({now:null,max:null});return de(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(nd,i.clientWidth-u0);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Nt(l,o,i)},[]),t}s(hK,"useBounds");function m0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),l=hK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":nd,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?l0:u.key==="ArrowRight"?-l0:0;if(p&&!r.current){u.preventDefault();let{
room:h,width:m}=d(u.currentTarget),g=d0(m+p,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=d0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(m0,"PanelEdge");var gK=2500,bK=10;function xK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let h=!0;try{for(let m=0;m<bK;m++){let g=await Vb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(m){h=!Ee(m).notLoaded}!l&&r&&h&&(c=setTimeout(p,
gK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(xK,"useHelperTranscript");function h0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=et(pn),l=e?.items,c=e?.helpers,d=fe(()=>Br(
l??[]),[l]),u=fe(()=>Zc(Xc(d,c),n),[d,c,n]),p=u?.status==="working",h=Nn(p),m=ed(e),g=xK(t,e?.runtime??null,u?.id??null,p),x=fe(()=>kr(g,p).filter(k=>k.kind!=="user"),[g,p]),y=I(null),b=I(!0);if(de(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),_(()=>{u||gc()},[u]),!u)return null;let E=td[u.status],w=pi(xo(u,h));return a(Oa.Provider,{value:m,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(m0,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Ga,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${kt(u.model).name}`:"Helper"})]}),E?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:E}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:gc,type:"button",children:a(O,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
k=>{let A=k.currentTarget;b.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Hy(x,i),!p&&u.summary&&!x.some(k=>k.kind==="assistant")?a(Sn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Ga,{model:u.model,status:u.status}),a("span",{children:[E,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{yc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:gc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(h0,"HelperPanel");function rd(e,t){let n=et(pn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return ve(Um,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(rd,"useAssetInfo");function g0(e,t){let n=et(pn),r=ep(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>Zu(u,t,n,({asset:p})=>{if(!p)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[u]:h})),h.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(g0,"useImages");var Rf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],yK=["Right","Left","Up","Down"],vK=/^(.*?)\s*\b(right|left|up|down)$/i,od=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function b0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Rf.some(([u])=>u===d.kind)).map(d=>i(od(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Rf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(b0,"pieceSections");function sd(e){let t=[];for(let n of e){let r=n.name.match(vK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(sd,"spriteStates");var id=s(e=>yK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),fi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function x0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(x0,"livelyState");var y0=s(e=>Rf.find(([t])=>t===e)?.[1]??null,"sectionName");function v0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(v0,"isCurrent");var ss=Bt(()=>{}),w0=[1,2,3,4,6,8,12,16],ad=s(e=>w0.find(t=>t>e)??16,"zoomIn"),ld=s(e=>[...w0].reverse().find(t=>t<e)??1,"zoomOut");function k0(e){let[t,n]=R({width:0,height:0});return de(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Nt(o,r)},[]),t}s(k0,"useBoxSize");function A0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(A0,"fitScale");function S0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Ny,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(S0,"ImageStage");function mi({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return de(()=>{let p=c.current,h=p?.getContext?.("2d");if(!h||!e)return;let m=d*o,g=u*o;p.width!==m&&(p.width=m),p.height!==g&&(p.
height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,p.width,p.height);let x=ho(e,i);l&&(h.globalAlpha=.28,Nr(h,x,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),h.globalAlpha=1),Nr(h,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(mi,"SpriteFrameCanvas");function wK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(ld(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(ad(e)),"onClick"),type:"button",children:"+"})]})}s(wK,
"ZoomControl");function E0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=I(null);return _(()=>{let p=l.current;if(!p||!d)return;let h=s(m=>{m.preventDefault(),
i(m.deltaY<0?ad(o):ld(o))},"onWheel");return p.addEventListener("wheel",h,{passive:!1}),()=>p.removeEventListener("wheel",h)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let h=l.current;p.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:h.scrollLeft,top:h.scrollTop},
h.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let h=l.current;u.current&&h&&(h.scrollLeft=u.current.left-(p.clientX-u.current.x),h.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(wK,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ke} is working on it`})]}):null]})}s(E0,"StageViewport");function is(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(is,"useInList");function kK({piece:e}){let{asset:t}=Wt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Rt(e.path)})}s(kK,"PieceName");function Bf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(li,{asset:e}):null})}s(Bf,"PieceThumb");function AK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=is();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Bf,{near:l||
t,piece:e}),l||t?a(kK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Rt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(AK,"P\
ieceRow");function SK({sprite:e,state:t,position:n}){let r=fi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(mi,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(SK,"StateRow");function C0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
AK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,h)=>a(SK,{position:h,sprite:r,state:p},`${c.key}:${h}`)):[]]})])})}s(C0,"PieceList");var Mf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],EK=["all","new","noted"],CK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],K0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),N0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function KK(e,t,n){let r=(e||[]).filter(o=>Mf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(Mf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(KK,"artFilters");function R0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(R0,"artMarks");function NK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:CK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(NK,"ArtRail");function B0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=is(),l=et(ss),c=od(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(li,{asset:c}):null,...R0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(B0,"ArtTile");function RK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=fi(e,id(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(mi,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(RK,"StateTile");function BK({asset:e,awake:t}){let n=et(ss),r=od(e),
[o,i]=R(t);t&&!o&&i(!0);let l=rd(o?e.path:null,e.modifiedAt),{asset:c}=Wt(t?r.path:null,r.version),d=rs(c?.dataUrl,c),u=l?.sprite??null,p=fe(()=>sd(jc(u)),[u]),h=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),m=wf(h,ai(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(RK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:m},x)):a(B0,{asset:e,awake:t})})}s(BK,"SpriteSet");function MK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=is();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...R0({fresh:n,noted:r})]},"name"),i?a(BK,{asset:e,awake:t},"states"):null]})}s(MK,"SpriteRow");function M0({game:e,notes:t,
since:n}){let r=ci(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=is(()=>null),d=I(null),u=KK(r,t,n),p=new Set(u.new.map(m=>m.path)),h=s(m=>({asset:m,awake:c,fresh:p.has(m.path),noted:!!t[m.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(NK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Mf.
flatMap(([m,g])=>{let x=u[o].filter(y=>y.kind===m);return x.length?[EK.includes(o)?a("small",{children:g},`h:${m}`):null,...x.map(y=>a(m==="sprite"?MK:B0,h(y),y.path))]:[]})})]}):null]})}s(M0,"ArtCard");function P0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(P0,"Screen");function Qn(e,t=!1){return!!(e?.webExport&&Gl(e)||t&&e?.rom)}s(Qn,"canPlayInBuild");function PK({game:e}){let[t,n]=pr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(P0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(PK,"PlayScreen");function as({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(PK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(as,"PlayCard");var TK={done:"Done",now:"Building",next:"Next"};function _K(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Qt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(_K,"doing");function IK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(zo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Qn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Vr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(IK,"Ready");function T0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(IK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:_K(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:TK[u.state]})]},p))})]})}s(T0,"BuildProgress");var DK={...ea,"D-pad":["←","↑","↓","→"]},OK="ABCDEFGHIJKL",_0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),I0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function GK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:_0(DK[t.button]??[])}),a("td",{children:_0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(GK,"Controls");function LK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),I0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?I0("Controls",a(GK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(LK,"BriefCard");function FK({stage:e,option:t}){return e==="cover"?a(Ft,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(FK,"Picture");function zK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:bo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(FK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:OK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(zK,"OptionsCard");function UK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${bo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),bo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(UK,"SkipDialog");function D0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:bo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(UK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(D0,"ReviewBar");function Pf({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Pf,"LevelCard");function O0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(LK,{brief:c}):null:l==="art"?a(M0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(Pf,{tuning:c.tuning}):null:c.options?.length?a(zK,{onPick:ui.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(O0,"StageCard");function G0({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(G0,"PlanTail");var jK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function L0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=I(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((h,m)=>m===n?u:h);i(
p),c?t(jK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,h)=>h===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(L0,"QuestionForm");function qK(e,t,n){let r=ui.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${bo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Yc}${o}. Skip the rest of the reviews and build the\
 game.`:`${Yc}${o}.`}s(qK,"approvalMessage");var WK=150;function $K(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=fe(()=>({key:i,seq:0}),[i]),c=I(null);de(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?Wn({action:"plan",...JSON.parse(i)}).then(m=>{if(c.current!==l||h!==l.seq)return;let g=m?.
ok?{key:i,...m.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let h=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!h){p();return}let m=setTimeout(()=>{p()},WK);return()=>clearTimeout(m)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s($K,"usePlan");function F0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[h,m]=$K(u,p,u&&p?r?.items?.length??0:0),[g,x]=R(!1),[y,b]=R(
null),[E,w]=R({}),k=h?.shown??null;_(()=>{b(null),w({})},[k]),_(()=>{u&&!p&&c()},[p]);let A=h,v=A&&ui.includes(k)?A.cards[k]?.options??[]:[],S=!!(A&&k)&&!p,N=Object.keys(E).length,C=S&&k==="art",K=S&&
k==="level"?A.cards.level?.tuning??[]:null,M=fe(()=>K?.length?a(Pf,{tuning:K}):null,[K]),U=A&&S&&!A.building?N0(r?.items):null,T=fe(()=>{if(!A)return null;let z=null;return A.building?z=a(T0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:A}):S&&!(l&&K?.length)&&(z=a(O0,{game:t,notes:E,onPick:b,pick:y,plan:A,since:U})),z?a(G0,{children:z},A.building?"build":k):null},[A,p,A?.building?r:null,e,t,d,
i,S,l,K,E,y,U,k]),B=fe(()=>({aside:M,tail:T}),[M,T]);if(!A)return null;let P=s(async z=>{let G=await Wn({action:"approve",...u,pick:y,rest:z,review:A.review,stage:k}).catch(()=>null);G?.ok?o(qK(A,y,z)):
F.notify({kind:"error",message:G?.error??"Could not approve it."}),m()},"approve");return{ask:A.questions.length&&!p?a(L0,{onSend:s(z=>{o(z)},"onSend"),questions:A.questions},A.questions.join(`
`)):null,notes:C?E:null,onNotes:C?w:null,placeholder:S?"Or say what to change…":null,review:S?a(D0,{notes:N,onApprove:s(z=>{P(z)},"onApprove"),onNotes:s(()=>{o(K0(E)),w({})},"onNotes"),plan:A,ready:!v.
length||y!=null}):null,sheet:a(qy,{plan:A}),track:a(jy,{onWork:s(()=>x(!g),"onWork"),plan:A,work:g}),quiet:!g,view:B}}s(F0,"usePlanSession");var HK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Tf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Tf,"targetKind");function cd(e,t){let n=Tf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":HK[n]??"Part of the screen"}s(cd,"targetLabel");function z0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(z0,"targetRect");function U0(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:_e((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(St.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(St.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(St.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(St.MARK_REMOVE,{id:o}),"remove")}}s(U0,"useA\
nnotate");function j0(e){let t=z0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(j0,"markPosition");function YK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Tf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(YK,"markDetail");async function q0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await dr(t,d.image)),!!l())){if(!i()){c(p);return}VK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(q0,"sendMarks");function VK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${cd(p.
name,p.role)}`,image:p.image,detail:YK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Wc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(VK,"attachMarks");function _f({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=I(null),u=I(null),p=s((h=!0)=>{c(!1),h&&u.current?.focus()},"close");return br(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(Ws)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(h=>h.key==="Tab"?p(!1):Ql(h,h.currentTarget,Ws),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:s(
()=>{p(),o(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(O,{name:h.icon,size:13}):
null,a("span",{children:h.label}),h.checked?a(O,{name:"check",size:12}):null]},h.id))}):null]})}s(_f,"BarMenu");function Jn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Jn,"BarButton");function W0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:h,onMore:m,onFull:g,onClose:x}){let y=o.find(b=>b.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
_f,{icon:"symbol-color",items:o.map(b=>({id:b.id,label:b.name,swatch:b.swatch,checked:b.id===y.id})),label:"Chromatic finish",onPick:s(b=>r({finish:b}),"onPick"),text:y.name}):null,a(Jn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Jn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ke}`,onClick:p}),a(Jn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Jn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Jn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(_f,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Wr.map(b=>({id:b,checked:n.scale===b,disabled:!l.includes(b),label:_l(b)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ke}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(b=>{Wr.includes(b)?r({scale:b}):b==="ask"?u():m(b)},"onPick")}),a(Jn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Jn,{icon:"close",label:"\
Close the game",local:!0,onClick:x})]})}s(W0,"ControlBar");function $0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Jn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Jn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s($0,"AnnotateBar");function QK({mark:e,onColor:t}){let n=I(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(QK,"Colors");function JK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:cd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:j0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(QK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(JK,"MarkCard");function H0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(JK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ke}. Change its colours here to try them on the frozen frame.`})]})}s(
H0,"AnnotatePanel");var XK=12,Y0=s(e=>String(e).trim().toLowerCase(),"keyOf"),ZK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},V0={failed:0,untested:1,review:1,todo:2};function eN(e){
let t=s((o,i)=>(o??[]).map(l=>({key:Y0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${Y0(o.id)}`,text:ya(o),state:ZK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>V0[o.state]-V0[i.state])}s(eN,"reportChecks");var If=s(()=>({ticks:{},reported:{}}),"emptyBuild");function Q0(e,t,n={}){
let r=n[t]??If(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of eN(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(Q0,"checklist");function J0(e,t,n,r){let o=e[t]??If(),i={...o.ticks};return r?i[n]=!0:delete i[n],Z0(
{...e,[t]:{...o,ticks:i}})}s(J0,"withTick");function X0(e,t,n,r){let o=e[t]??If(),i={...o.ticks};return delete i[n],Z0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(X0,"withReport");function Z0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,XK).map(n=>[n,e[n]]))}s(Z0,"trim");function ev(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(ev,"promptFor");function tv(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(tv,"messageFor");var nv="playtest",tN=40,rv=s(e=>{let t=e.storage.get(nv,null);return t&&typeof t=="object"?t:{}},"readAll"),Mr=new Map,Df=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function ov(e,t,n){for(let[
r,o]of[...Mr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Mr.delete(r),Mr.set(Df(e,t,n,d,u),o))}}s(ov,"bindPlaytest");function nN(e){let t=Mr.get(e)??ye({entries:[],sending:!1});return Mr.delete(
e),Mr.set(e,t),Mr.size>6&&Mr.delete(Mr.keys().next().value),t}s(nN,"sessionFor");function rN(e,t,n,r){let o=rv(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?J0(i,n,c.key,!0):X0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(nv,Object.fromEntries([...l.slice(-(tN-1)),[t,i]]))}s(rN,"remember");function sv({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>nN(o)),{entries:u,sending:p}=oe(d),h=I(!1);_(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=u.map(([,w])=>w).filter(w=>w.text.trim()),g=rv(e)[t.id],
x=fe(()=>Q0(r,n,n?g:{}),[r,n,g]),y=x.filter(w=>["fixed","failed","untested","review"].includes(w.state)),b=s((w,k)=>{let A=d.get();if(A.sending)return;let v=new Map(A.entries);k?v.set(w,k):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),E=s(async()=>{if(!l()||d.get().sending||!m.length)return!1;let w=c.current,k=s(()=>h.current&&w&&c.current===w&&l(),"current"),A=[];d.set({entries:u,sending:!0});
try{for(let[N,C]of m.entries()){if(!C.image)continue;if(!k())return!1;let{path:K,failure:M}=await dr(t,C.image);if(!K)return F.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let U="F\
rame "+(N+1);A.push({path:K,name:U,image:C.image,detail:U+" for item "+(N+1)+": "+K})}if(!k())return!1;let v=tv(t,n,m);return await i(v,v,A,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&rN(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:m,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:E}}s(sv,"usePlaytest");var La=s((e,t)=>({x:Math.max(0,Math.min(Lo-1,Math.floor(e))),y:Math.max(0,Math.min(Kn-1,Math.floor(t)))}),"position");function Of({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Lo*100+"%",top:(e.y+.5)/Kn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Of,"Pin");function iv({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??La(80,72);r(La(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??La(80,72):La(Lo*(c.clientX-d.left)/d.width,Kn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Of,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:La(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(iv,"PinEditor");var Xn={key:null,text:"Report issue"},av={text:"",image:"",pin:null},oN=s(e=>e.state!=="done"&&e.state!=="reported","available");function lv({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Of,{point:e.pin})]}):null}s(lv,"Thumbnail");function sN({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(He,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(lv,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Xn),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s(sN,"Review");function iN({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(oN(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(iN,"CheckList");function cv(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:h,
drafts:m,items:g,pending:x,update:y,send:b,sending:E}=sv(e),[w,k]=R("question"),[A,v]=R(null),[S,N]=R(!1),C=I(null),[K,M]=R(!1),U=I(null),T=I(null),B=x.filter(ae=>!m.get(ae.key)?.text.trim()),P=A??B[0]??
x[0]??Xn,z=P===Xn,G=m.get(P.key)??av,D=z?{text:Xn.text,replies:[]}:ev(P,o),q=w==="review"&&h.length>0,$=w==="list"||!q&&!A&&!x.length&&g.length>0,W=x.findIndex(ae=>ae.key===P.key),le=!S&&!z&&x.slice(W+
1).find(ae=>!m.get(ae.key)?.text.trim()),Y=h.length,V=E||K,re=c&&z&&!$&&!q;de(()=>{re&&(C.current=m.get(null))},[re]);let ee=s((ae,ce=!1)=>{v(ae),N(ce),k("question"),d(!0)},"select"),te=s(()=>{k("revi\
ew"),d(!0)},"showReview"),ge=s(ae=>{v(P);let ce={item:z?null:P,question:D.text,...G,...ae},be=ce.choice==="Other"?"":ce.choice;ce.text=[be,ce.note?.trim()].filter(Boolean).join(" · "),y(P.key,ce)},"c\
hange"),ue=s(()=>{le?ee(le):Y?te():(v(null),d(!1))},"next"),L=s(async(ae,ce=P)=>{let be=u.current,We=m.get(ce.key);M(!0);try{let Je=ae&&We?.image||await t.snap();if(!be||u.current!==be)return;if(!Je){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Ie=s(X=>y(ce.key,{...av,item:ce===Xn?null:ce,question:ce===Xn?Xn.text:D.text,...We,image:Je,pin:X}),"apply");v(ce),
ae?l({image:Je,pin:We?.pin,apply:Ie}):Ie(null)}finally{M(!1)}},"capture"),Z=s(()=>{ee(Xn),n&&!m.get(null)?.image&&L(!1,Xn)},"reportIssue"),se=s(()=>{y(null,C.current),v(null),S?te():d(!1)},"cancelIssu\
e"),Re=s(async()=>{await b()&&(v(null),k("question"),d(!1))},"submit");_(()=>{if(!c||!T.current)return;let ae=T.current,ce=ae.closest(".cs-ip"),be=ae.closest(".cs-b-tx"),We=ce.offsetHeight;return Nt(Je=>{
let Ie=ce.offsetHeight-We;if(We=ce.offsetHeight,!Je.some(X=>X.target===ae)){if(Ie<=0)return;let X=ae.getBoundingClientRect(),xe=be.getBoundingClientRect();if(X.top-Ie>=xe.bottom||X.bottom-Ie<=xe.top)return}
ae.scrollIntoView?.({block:"nearest"})},ae,ce)},[c]);let Se=z||G.choice==="Other"||G.addNote||G.image||S;_(()=>{c&&Se&&!V&&!q&&!$&&U.current?.focus()},[c,Se,V,q,$,P.key]);let Ze=Y?f("button",{type:"bu\
tton",className:"cs-b-link",onClick:te,children:[a(O,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b\
-pm-btn","aria-label":"Playtest",onClick:()=>ee(null),children:[a(O,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Ze,f("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:Z,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let ne=s(()=>{B.length?ee(B[0]):g.length?k("list"):d(!1)},"back"),he=s(ae=>{y(ae.item?.key??null,null),Y===1&&ee(ae.item??Xn)},"remove");return f("fieldset",{ref:T,className:"cs-pt-panel",disabled:V,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":$?"All checks":z?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!$&&!q&&W>=0?f("span",{className:"cs-pt-progress",children:[W+1," of ",x.length]}):null,a("span",{className:"cs-grow"}),!q&&!$&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>k("list"),children:["All checks (",g.length,")"]}):null,q?null:Ze,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),q?a(sN,{answers:h,edit:ae=>ee(ae,!0),remove:he,send:Re,enabled:p,back:ne}):$?a(iN,{items:g,choose:ae=>ee(ae)}):f(He,{children:[z?null:f(He,{children:[a("div",{className:"c\
s-pt-question",children:D.text}),a("div",{className:"cs-pt-row",children:[...D.replies,"Other"].map((ae,ce)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===ae,onClick:()=>ge(
{choice:ae,outcome:ae==="Other"?null:ce===0?"works":"issue"}),children:ae},ae))})]}),Se?f("div",{className:"cs-pt-entry",children:[a(lv,{answer:G}),a("textarea",{ref:U,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:ae=>ge({note:ae.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>ge({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
L(!0)},children:[a(O,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{L(!1)},
children:a(O,{name:"device-camera",size:14})}),!Se&&G.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>ge({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),z?a("button",{type:"button",className:"cs-ip-btn",onClick:se,children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(P.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:ue,children:"Skip"}),G.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:ue,children:[le?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}s(cv,"PlaytestPanel");var aN=["Left","Up","Down","Right"],lN=["A","B","Start","Select"];function cN(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of aN){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===ea[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...lN.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(cN,"rows");function dv({controls:e,bindings:t=ea,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===qt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
qt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),cN(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(h=>a("div",{className:p?
"cs-pc-pad":"",children:h.map(m=>a("kbd",{className:r&&i.includes(m)?"held":"",children:m},m))},h[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(dv,"PcControls");async function dN({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await dr(e,n);o()&&(i?Wc(t,[{key:i,path:i,name:"this frame"}],r):(Js(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(dN,"attachFrame");async function uv({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await dN({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(uv,"askAboutMoment");var uN=300,pN=220,pv=176,Gf=16,fN=40,mN=760,hN=.74;function gN(e,t,n){let[r,o]=R({width:0,height:Kn});return de(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let h=Math.round(window.innerHeight*(t?.38:hN));if(t&&n==="screen"){let m=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),x=c.clientHeight-g-m-2*Gf-fN,y=Math.min(h,3*Kn);h=Math.max(y,Math.min(x,4*Kn))}o({width:i.clientWidth,height:h})},"measure"),p=Nt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(gN,"useRoom");function bN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(bN,"useFullScreen");function hi({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:l,onSend:c,
onClose:d,onFrame:u}){let p=`build:${t.id}`,h=oe(jt),m=h===p,g=et(wl);_(()=>{(h===null||h==="page")&&Lt(p)},[h,p]),_(()=>()=>vn(p),[p]);let[x,y]=R(0),[b,E]=Hi(e),w=g(),k=et(Ls)&&w,{key:A,actionsReady:v,
canUseBackend:S}=et(mr),{player:N,opened:C}=jo({scope:"build",id:t.id,reload:x,game:t,queryFn:kl(t.id,g),enabled:m,canRequest:w,followBuild:!0,target:A}),K=I(null),M=I(null),U=_e(Fe=>{M.current=Fe,u(Fe)},
[u]),T=I(null),B=`${C}:${N.data?.buildId??N.data?.romSha256}`,P=m&&N.data?.url?`${B}:${N.data.url}`:null,z=I([]);_(()=>{let Fe=z.current.filter(Te=>Te.frame===M.current);if(z.current=k?[]:Fe,k)for(let Te of Fe)
Te.submit()},[P,k]);let[G,D]=R(null),q=G&&G.frame===P&&m?G:null,$=zn({ctx:e,frameKey:P,frameRef:M,scopeRef:K,visible:m&&!q}),W=U0($),{aside:le}=et(di),[Y,V]=R(()=>!le&&b.panel),[re,ee]=R(!1),te=Y&&!q&&
!W.active,ge=gN(K,te,b.view),ue=bN(T),L=!!le&&!W.active&&!Y,Z=ge.width<(W.active?mN:pv+320+2*Gf),se=Df(A,t.id,n,i?.n,N.data?.buildId??N.data?.romSha256),Re=I(b.panel);_(()=>{Re.current!==b.panel&&(Re.
current=b.panel,V(b.panel))},[b.panel]),_(()=>D(null),[P,se]),_(()=>{if(!W.active)return;let Fe=s(Te=>{Te.key==="Escape"&&!Te.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.
addEventListener("keydown",Fe),()=>window.removeEventListener("keydown",Fe)},[W.active]);let Se=N.data?.skins??[],Ze=I(null),ne=s(Fe=>Se.some(Te=>Te.id===Fe),"has"),he=Ze.current?.frame===P?Ze.current.
id:null,ae=ne(b.finish)?b.finish:he??N.data?.skin??"";ne(ae)&&(Ze.current={frame:P,id:ae});let ce=fe(()=>`view=${b.view}&color=${ae}`,[P]),be=!!N.data?.url&&$.frame.ready,We=t.state==="ready"&&t.rom?.
sha256&&t.rom.sha256===N.data?.romSha256&&Ll(t)===(N.data.buildId??N.data.romSha256),Je=m&&be&&v&&k&&!$.frame.paused&&!q&&!W.active,Ie=oe(ur)[t.id],xe=l?.gameId===t.id&&l.at===t.presentedAt&&(!Ie||Ie.
t===l.at)&&We&&t.imageVersion!==void 0?t:null,Ue=dn(xe,Je),De=Xi({ctx:e,frameKey:P,frameRef:M,snap:$.snap,canUseBackend:S,gameId:Ue&&!Ue.thumb?xe.id:null,playing:Je}),Oe=s(()=>{$.send(St.VIEW,{view:b.
view}),$.send(St.FINISH,{id:ae})},"sync");_(()=>{be&&Oe()},[be,b.view,ae]);let rt=Z?0:L?pN:W.active?uN:pv,At=ue?{width:screen.width,height:screen.height}:{width:Math.max(160,ge.width-rt-2*Gf),height:Math.
max(Kn,ge.height)},me=sg(b.view,b.scale,At);_(()=>{L&&K.current?.scrollIntoView?.({block:"end"})},[L,me.height]);let vt={onAsk:s(()=>{uv({bridge:$,game:t,stored:n,canUseBackend:S})},"onAsk"),onAnnotate:W.
start,onShot:s(()=>$.press("screenshot"),"onShot")},Ce=s(async()=>{let Fe=M.current;if(Fe){ee(!0);try{await q0({bridge:$,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:S,sameFrame:s(()=>M.
current===Fe,"sameFrame"),defer:s(Te=>z.current.push({frame:Fe,submit:Te}),"defer")})}finally{ee(!1)}}},"done"),ie=a(dv,{controls:t.card?.controls,bindings:$.frame.buttons,frameRef:M,active:be&&!q&&!$.
frame.paused,stacked:te&&!Z},B),Ve=W.active?a(H0,{annotate:W,layout:Z?"tabs":"side"}):L?f("div",{className:"cs-ip-aside",children:[ie,le]}):ie,Xe=N.data?.url&&a(cv,{bridge:$,build:i?.n,canUseBackend:S,
ctx:e,enabled:k&&be,frameRef:M,game:t,note:r,onSend:c,open:Y,ready:be,report:o,sessionKey:se,setOpen:V,onPin:s(Fe=>D({...Fe,frame:P}),"onPin")},se),Ne=W.active?a($0,{busy:re,count:W.marks.length,onCancel:W.
cancel,onDone:s(()=>{Ce()},"onDone"),title:t.title}):a(W0,{...vt,fits:me.fits,finish:ae,frame:$.frame,build:i?.n,onClose:d,onFull:s(()=>{T.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(
Fe=>Fe==="restart"?$.press("restart"):$.press("record-video"),"onMore"),prefs:b,ready:be,setPrefs:E,skins:Se,title:t.title}),Qe=m?f("div",{className:q?"cs-ip-stage marking":"cs-ip-stage",children:[a(Bn,
{game:t,onRefresh:s(()=>y(Fe=>Fe+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:q?!0:void 0,ref:T,children:a("div",{className:"cs-ip-fit",
style:{width:`${me.width}px`,height:`${me.height}px`},children:a(Mn,{ctx:e,frameKey:B,frameRef:U,game:t,onLoad:De,player:N,query:ce,ready:be,visible:!0})})}),q?a(iv,{capture:q,cancel:s(()=>D(null),"ca\
ncel")}):null]}):a(fr,{onBring:s(()=>Lt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Z?" narrow":""}${te?" testing":""}`,ref:K,children:[
q?null:Ne,f("div",{className:"cs-ip-body",children:[Qe,Z?null:Ve]}),Z?Ve:null,a("div",{hidden:!!(q||W.active||!m),children:Xe})]})}s(hi,"InlinePlayer");var xN=new Set(["project_create","project_create_blank","project_select"]);function fv(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(xN.has(Kt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(fv,"rootOf");var dd=/\s*\((recommended|suggested)\)\s*$/i;function yN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(x=>o[x.qid]),h=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),m=I(null);_(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let E=Number(y.key),w=r.find(A=>!o[A.qid])??r[r.length-1],k=Array.isArray(w?.choices)?w.choices:[];E>=1&&E<=k.length&&(y.preventDefault(),h(w.qid,k[E-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await Yp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((x,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,E)=>{let w=dd.test(b),k=b.replace(dd,"");return f("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>h(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:E+1}),a("span",{className:"cs-grow",children:k}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let E=b.target.value;c(w=>({...w,[x.qid]:E})),h(x.qid,E.trim()?E:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[x.qid]??""})]},x.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ke} is waiting for you`}),a(j,{onClick:s(()=>Hn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(yN,"BuildQuestions");function mv({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ka[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ke} needs your OK`:`${Ke} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Yp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ka[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>Hn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(yN,{item:t,stored:e})]})}s(mv,"BuildPromptCard");function hv({chat:e,onStop:t}){let n=Nn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=o?[...o.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Ke} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ke} is ${Qt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Ke} is writing`:e.activity==="compacting"?`${Ke} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ke} is getting the next step ready`:`${Ke} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ke} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Vi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>Hn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(hv,"BuildStatus");var vN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function gv(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(gv,"firstVisibleTurn");function bv(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(vN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(bv,"placeFromTurns");function xv(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return bv(r,gv(r,t),t,n)}s(xv,"readingPlace");var Fa=new Map;function yv(e,t,n){if(n)return Fa.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=gv(i,r);return e&&l?Fa.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Fa.delete(e),bv(i,l,r,o)}s(yv,"trackScrollPlace");function Lf(e,t,n){let r=t.findIndex(o=>o.key===Fa.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Lf,"placeLimit");function vv(e,t){let n=Fa.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(vv,"returnToPlace");function wv(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(wv,"firstSend");function kv(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(kv,"settleEntries");var wN={added:"+",changed:"~",removed:"−"};function Av(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(oi(r)?r:si(t,r));return o?{path:o,version:n,kind:Rr(o),step:e.text}:null}s(Av,"changeImage");
function Sv(e,t){let n=Qc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Av(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Cf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(h=>h.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Rt(p),unlisted:!0,image:Av({asset:p,text:Rt(p)},t,c)}))],edited:l,primary:i}}s(Sv,"buildCardArt");function kN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Jr(t?e:null,c),p=Jr(e,d),h=et(pn),[m,g]=R(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=s(async()=>{g("busy");try{let k=await ve(jm,{path:e,root:h,version:u.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");ql(e,k.path),g("undone")}catch(k){g(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${Ee(k).message}`})}},"undo"),E=s((k,A,v)=>a("button",{"aria-label":x?`Look closer at ${A.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(S=>i?.({path:e,version:v?d:c,kind:Rr(e),step:A},S.currentTarget),"onClick"),type:"button",children:a(go,{loaded:k})}),"side"),w=x&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[x?E(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,E(p.asset,x?"A\
fter":y,!0),x?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&m!=="undone"?a(j,{disabled:m==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&m!==
"undone"?a(j,{disabled:m==="busy",onClick:s(()=>{b()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Rt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(kN,"BeforeAfter");function Ev({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:wN[e.kind]??"~"}),e.image?a(Ta,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(Ev,"ChangeRow");function AN({change:e,onOpen:t}){let{state:n}=Jr(e.image.path,
e.image.version);return n==="none"?null:a(Ev,{change:e,onOpen:t})}s(AN,"UnlistedRow");function SN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?AN:
Ev,{change:n,onOpen:t},r))})}s(SN,"ChangeList");function Cv({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(Cv,"Mark");function Ff({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(Cv,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Ff,"Lines");function gi({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(gi,"Section");function Kv({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:h,onSend:m,playLabel:g}){let[x,y]=R(!1),b=o?.state==="failed",{changes:E,edited:w}=e,{tested:k,failed:A,untested:v}=Db(l),S=l?.notes??
[],N=l?.difficulty,C=i.unfinished,K=b?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Rt(t):"Done"),M=l?.summary,U=[...new Set([t,...w])].filter(Boolean),T=[[k.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[S.length,"warning","warn",S.length===1?"note":"notes"]].filter(([G])=>G),B=M||E.length||T.length||N||C||n,P=U.map(G=>a(kN,
{actions:d&&!p,alone:!o&&G===t,from:i.startedAt,onOpen:h,onSend:m,path:G,to:i.endedAt},G)),z=u&&!b;return f("div",{className:b?"cs-b-bc bad":z?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
b?null:r,...z?P:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:z?K:void 0,children:K}),b?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Ps(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),b&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...z?[]:P,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([G,D,q,$])=>f("li",{children:[a(Cv,{icon:D,tone:q}),a("b",{children:G}),a("span",{children:$})]},$))}):null,b&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null,B?f("button",{"aria-expanded":x,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!x),"onClick"),type:"button",children:["Details",a(O,{name:x?"chevron-down":"chevron-right",size:11})]}):null]}),x?f("div",{className:"cs-b-bc-details",children:[M?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:M}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((G,D)=>a("p",{children:G},D))]}):null,E.length?a(gi,{heading:E.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(SN,{changes:E,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,k.length?a(gi,{heading:"Play-tested",wide:!0,children:a(Ff,{icon:"check",lines:k,tone:"ok"})}):null,A.length?a(gi,{heading:"Failed",wide:!0,children:a(Ff,{icon:"close",
lines:A,tone:"bad"})}):null,v.length?a(gi,{heading:"Not tested",children:a(Ff,{icon:"circle-large",lines:v,one:!0})}):null,S.length?a(gi,{heading:"You might notice",children:S.map((G,D)=>a("p",{children:G},
D))}):null,N?a(gi,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(Kv,"BuildCard");function Nv({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Js(e,n),"onClick"),type:"button",children:n},n))})}s(Nv,"NextSteps");function Rv({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Wt(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Ta,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Rv,"FrameReplay");var EN="800px 0px",Bv=new WeakMap;function CN(e,t){let n=e.closest(".cs-b-tx"),r=Bv.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:EN})},Bv.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(CN,"whenNear");function Mv(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:CN(e.current,()=>n(!0)),[t]),[e,t]}s(Mv,"useNearView");var zf=new Map;function Pv(e,t){let[n,r]=R(()=>e!=null&&zf.has(e)?zf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&zf.set(e,c),c}),"set")]}s(Pv,"useKeptState");var KN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Tv(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
KN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(Tv,"useFoldBody");var ud="cs-b-fold";function NN({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),l=I(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");de(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),de(()=>Nt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(ud,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(NN,"Thought");function pd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(NN,{text:e.text.trim()}):
a(Sn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(pd,"Said");function RN({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(dd,"")},r))}):null]})}s(RN,"Answered");function ls({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Vi(e-t):""}),n]})}s(ls,
"TraceRow");function BN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(li,{asset:n})},`${n.path}\
#${n.version}`))})}s(BN,"AssetStack");function za({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=ll(),[p,h]=Pv(c&&`fold:${c}`,null),m=p?.live===
t?p.shown:t&&!d,g=Tv(m&&e.entries.length>0),x=I(null),y=I(!1);de(()=>{let K=x.current?.parentElement.nextElementSibling;!m&&y.current&&(y.current=!1,x.current.focus()),K&&(K.inert=!m)},[m]);let b=e.steps.
length,E=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),k=n&&r?Ms(r-n):null,A=t?e.running?Qt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,v=b?`${b} ${b===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",S=new Map;for(let K of e.assets){let M=S.get(K.version)??
[];M.push(K),S.set(K.version,M)}let N=Qc(e,i),C=g.drawn?e.entries.map((K,M)=>K.type==="step"?a(ls,{at:K.tool.startedAt,since:n,children:a(os,{assets:S.get(K.tool.id)??[],freshFrom:E,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${M}`):a(ls,{at:K.item.at,since:n,children:K.type==="asked"?a(RN,{item:K.item}):a(pd,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${M}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:x,onClick:s(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:w}),A?a("b",{children:A}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Ts,{since:n})}):k?a("span",{className:"cs-b-dur",children:k}):null,a(O,{name:m?"chevron-down":"chevron-right",size:12})]}),N.length&&!m?f("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(N[0],K.currentTarget),"onClick"),type:"button",children:[a(BN,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(za,"Worked");function _v({user:e,notice:t=null,stored:n}){return e.notice?a(s0,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Uc,{item:r},oo(r)))}):null,a("span",{children:e.text})]})}s(_v,"UserMessage");function MN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:x,onOpenAsset:y,onSend:b,isLast:E,helpers:w=null,pickedHelper:k=null}){let A=w?.helpers??[],v=Jy(Da(e,d),w?.stepIds??
[]),S=A.filter(ne=>ne.status==="working"&&(ne.waited||!t)),N=e.user,C=v.end,K=C?.at??null,M=t||e.items.length>0,U=N?.at??C?.startedAt??null,T=et(Hc),B=t||!T&&v.entries.length>0,P=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,z=v.report,G=!t&&(l||z),D=t?null:Sv(v,d),q=l?.state==="failed"?null:D?.primary,$=v.frames,W=$.at(-1)??null,le=[...v.assets];for(let ne of[...$,...Ia(v.replies,
d),...D?.changes.map(he=>he.image)??[]])ne&&!le.some(he=>he.path===ne.path&&he.version===ne.version)&&le.push(ne);let Y=I(null);Y.current=le;let V=_e((ne,he)=>{let ae=Y.current,ce=ae.findIndex(be=>be.
path===ne.path&&be.version===ne.version);ce===-1?y([...ae,ne],ae.length,he):y(ae,ce,he)},[y]),re=h&&!o,[ee,te]=Mv(),ge=!t&&l?.state!=="failed"&&!q&&W?a(Rv,{frames:$,onOpen:V}):null,ue=q?l?[]:[q]:ge?$.
map(ne=>ne.path):[],L=null,Z=null;i&&c&&(o?Z=G?a("span",{children:`Playable again when ${Ke} finishes`}):null:re?L=a(hi,{onSend:b,build:l,ctx:u,game:c,note:v.note,onClose:g,onFrame:x,report:z,stored:p,
delivery:v.unfinished?null:v.delivery},`player:${c.id}`):Qn(c)?L=a(as,{game:c,onPlay:m,state:"ready"}):L=a(as,{game:c,state:"unplayable"}));let se=re||G||q?null:L,Re=G||q?a(Kv,{art:D,primary:q,replay:ge,
play:re?null:L,at:K,build:l,chatBusy:o,isLast:E,line:!!l&&!i,onOpenAsset:V,onSend:b,parts:{...v,startedAt:U??null,endedAt:C?.at??null},playLabel:Z,report:z}):ge,Se=v.outro.map((ne,he)=>a(Sn,{item:ne,featuredPaths:ue,
onOpenAsset:V,root:d},`o${he}`)),Ze=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ee,children:[N?a(_v,{notice:w?.notice,stored:p,user:N}):null,...e.items.filter(ne=>ne.
kind==="user"&&ne.followup).map((ne,he)=>a(_v,{user:ne},ne.submission??`followup${he}`)),M?f("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("\
div",{className:"cs-b-who",children:`${kt(N.model).name}${N.effort?` · ${_o(N.effort)}`:""}`}):null,...v.intro.map((ne,he)=>a(Sn,{item:ne,featuredPaths:ue,onOpenAsset:V,root:d},`i${he}`)),B?a(za,{endedAt:C?.
at??null,folded:T,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:V,parts:v,root:d,startedAt:U??n??(t?Date.now():null),status:P},"worked"):null,A.length?a(o0,{helpers:A,picked:k,stored:p},"helpers"):null,
S.length?a(i0,{helpers:S,stored:p},"waiting"):null,...Se,Re,re?L:null,se&&v.note?f("div",{className:"cs-b-bc",children:[se,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.
note})})]}):se,...v.errors.map((ne,he)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",
{className:"cs-small",children:ne.text}),E&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(ne.text)&&a(j,{size:"sm",variant:"outline",onClick:s(
()=>F.navigate(zr(/api key/i.test(ne.text)?"keys":"accounts",void 0,sn())),"onClick"),children:"Reconnect provider"}),E&&!o&&ne.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>b(ne.resend.
text,ne.resend.shown,ne.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${he}`)),v.buildFailed&&!t&&!G?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),E&&!o?a("div",{className:"cs-row",children:a(
j,{onClick:s(()=>b("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null]}):null,C?.status==="interrupted"&&E&&!o?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>b("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,E&&!o&&!t?a(Nv,{stored:p,suggestions:z?.suggestions}):null]}):null]});return a(Ju.Provider,{value:!te,children:Ze})}s(MN,"TurnView");var PN=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Iv=Fr(MN,(e,t)=>PN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var bi=40,Dv=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Ov({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:h=null,
onFocusHandled:m}){let g=et(di),x=t?.items??[],y=!!t?.busy,b=fe(()=>Br(x,y),[x,y]),E=I(new Map),w=fe(()=>{let L=new Map;for(let Z of Vc(b)){let se=JSON.stringify(Z),Re=E.current.get(Z.key),Se=Re&&Re.sig===
se?Re.build:Z;E.current.set(Z.key,{sig:se,build:Se}),L.set(Z.index,Se)}return L},[b]),k=I(new Map),A=fe(()=>{let L=new Map;for(let[Z,se]of Xc(b,t?.helpers)){let Re=JSON.stringify(se),Se=k.current.get(
Z);k.current.set(Z,Se&&Se.sig===Re?Se:{sig:Re,bundle:se}),L.set(Z,k.current.get(Z).bundle)}return L},[b,t?.helpers]),v=oe(Xs),S=fe(()=>v?.stored===r?Zc(A,v):null,[A,v,r]),N=et(pn),C=I(null),K=I(!0),[M,
U]=R(!1),[T,B]=R(()=>Lf(r,b,bi)??bi),P=I(!1);de(()=>{let L=Lf(r,b,bi);P.current=L!==null,K.current=L===null,B(L??bi),U(L!==null)},[r]),de(()=>{wv(x)||kv(C.current)},[r,T]);let z=I(null);de(()=>{let L=C.
current;L&&(P.current?(P.current=!1,vv(r,L),D()):z.current!=null?(L.scrollTop=L.scrollHeight-z.current,z.current=null):K.current?L.scrollTop=L.scrollHeight:U(!0))},[x,t?.queued,T]);let G=I(null),D=s(()=>{
G.current=xv(C.current)},"noteReading");_(()=>{let L=C.current,Z=L?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let se=new ResizeObserver(()=>{let Se=G.current;z.current==null&&(K.
current?L.scrollTop=L.scrollHeight:Se?.node.isConnected&&(L.scrollTop+=Se.node.getBoundingClientRect().top-L.getBoundingClientRect().top-Se.offset,K.current=!!Se.closing&&Dv(L),U(Ze=>Ze&&!K.current)))}),
Re=s(Se=>{K.current=!1,G.current={...Se.detail,node:Se.target,offset:Se.target.getBoundingClientRect().top-L.getBoundingClientRect().top}},"hold");return se.observe(Z),L.addEventListener(ud,Re),()=>{se.
disconnect(),L.removeEventListener(ud,Re)}},[r]);let q=s(()=>{let L=C.current;L&&(K.current=Dv(L),G.current=yv(r,L,K.current),K.current&&M&&U(!1))},"onScroll"),$=s(()=>{let L=C.current;K.current=!0,U(
!1),L?.scrollTo?.({behavior:"smooth",top:L.scrollHeight})},"jump"),[W,le]=R(null);_(()=>{if(!h)return;let L=b.findIndex(se=>se.key===h.key);if(L===-1)return;if(L<b.length-T){B(b.length-L);return}let Z=C.
current?.querySelector?.(`[data-turn="${h.key}"]`);Z&&(m(null),K.current=!1,Z.scrollIntoView?.({block:"start"}),D(),le({node:Z}))},[h,T,b,m]),_(()=>{if(!W)return;let{node:L}=W;L.setAttribute("data-fla\
sh","true");let Z=setTimeout(()=>L.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),L.removeAttribute("data-flash")}},[W]);let Y=et(ss),V=_e((L,Z,se)=>Y({assets:L,index:Z,opener:se}),[Y]),
re=fe(()=>{for(let L=b.length-1;L>=0;L-=1)if($y(b[L]))return L;return-1},[b]),ee=Math.max(0,b.length-T),te=b.length-1,ge=fe(()=>{let L=[],Z=null;return b.forEach((se,Re)=>{L[Re]=Z,se.user?.model&&(Z={
model:se.user.model,effort:se.user.effort??""})}),L},[b]),ue=ed(t);return a(Oa.Provider,{value:ue,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:C,children:f(
"div",{className:"cs-b-col",children:[ee>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let L=C.current;z.current=L?L.scrollHeight-L.scrollTop:null,B(Z=>Z+bi)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(ee,bi)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ee).map((L,Z)=>{let se=ee+Z;return a(Iv,{build:w.get(se)??null,chatBusy:y,ctx:e,game:se===re?o:
null,isLast:se===te,helpers:A.get(L.key)??null,pickedHelper:A.get(L.key)?.helpers.includes(S)?S:null,latestBuild:se===re,live:y&&se===te,turnStartedAt:y&&se===te?t?.turnStartedAt??null:null,previousModel:ge[se]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:V,onPlay:l,onSend:u,playerOpen:se===re&&i,root:N,stored:r,turn:L},L.key)}),n,...Wp(t).map((L,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Ke} reads this when it finishes`}),a("span",{children:L.text})]},`q${Z}`)),t?.lost?.length&&!y?a(TN,{chat:t,stored:r},
"lost"):null,re===-1&&(i||Qn(o))&&b.length&&!y?a("div",{className:"cs-b-her",children:i?a(hi,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(as,{game:o,
onPlay:l,state:"ready"})}):null,g.tail]})}),M?f("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(Ov,"Transcript");function TN({
chat:e,stored:t}){let n=Wp(e).length,r=ia();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Ke} stopped \
partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Ke} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?
"waiting message":`${n} waiting messages`}.`:`Continue to have ${Ke} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",
children:a(j,{disabled:!!(e.resuming||r),onClick:s(()=>{lx(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(TN,"LostTurnCard");function Gv({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=et(mr),u=oe(t),p=_e(v=>t.set(v?c:null),[t,c]),{openFor:h,since:m,capture:g}=oe(e),x=oe(m),y=oe(ur),b=y[c],E=b?.fromHistory?b:null;
_(()=>{g()},[g,E]),_(()=>{if(!c||o?.busy||o?.opening)return;let v=e.get(),S=b&&b.seq>(v.seen[c]?.seq??0),N=v.startedChat&&[b?.sessionId,b?.conversationId].some(K=>K===v.startedChat||hn.get(K)===v.startedChat),
C=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!E&&x!==void 0;v.since===m&&S&&(N||C)&&(e.set({...v,openFor:c,seen:y}),l())},[e,c,y,b,E,m,x,o?.busy,o?.opening,l]);let w=x!==void 0,k=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(w&&k&&c&&h===c&&Qn(r,u===c)),onBound:s(v=>ov(d,c,v),"onBound"),onFrame:p,onPlay:_e(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:ur.get()})),"onClosePlayer")}}s(Gv,"useInlinePlayer");function Lv(e,t,n){let[r]=R(()=>t!==null?t:Ge(e,Yr(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Me(e,Yr(e,"buildSelected"),t)},[e,n,o,t]),o}s(Lv,"useBuildSelection");function Fv({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:h}){let m=oe(je),g=oe(ao),[x,y]=R({
bound:{},released:{}}),b=Lv(n,p,c),E=fe(()=>r.map(X=>{let xe=X.session&&x.released[X.id]!==X.session.storedId?X.session:null,Ue=x.bound[X.id],De=xe?.storedId,Oe=(!De||De===Ue?.replaces?Ue?.stored:null)??
De??null;return{...X,session:xe,title:X.displayTitle||X.title,buildSession:Oe}}),[r,x.bound,x.released]),w=fe(()=>[...Array.isArray(d)?d:[],...i.filter(X=>!(d??[]).some(xe=>xe.storedId===X.storedId))].
filter(X=>!E.some(xe=>xe.buildSession===X.storedId)),[d,i,E]),k=b.startsWith("pending:")?b.slice(8):null,A=k?E.find(X=>X.buildSession===k):null;_(()=>{A&&c(A.id)},[A?.id]),_(()=>{w.some(X=>m[X.storedId]?.
busy===!1)&&l()},[w.map(X=>m[X.storedId]?.busy).join(",")]);let v=A??E.find(X=>X.id===b)??null,S=w.find(X=>X.storedId===k)??null,N=b!=="new"&&!v&&!S,C=o&&N&&!k&&h.includes(b),K=o&&N&&(k?!m[k]?.busy:!C),
M=N&&(!o||!k),U=s(X=>{e&&u.choose(X===b?null:()=>c(X))},"select");_(()=>{K&&U("new")},[K,b]),_(()=>(mc.set(v?.id??null),()=>mc.set(null)),[v?.id]);let T=!!(v?.session&&v.session.thisProfile===!1),B=T?
null:v?.buildSession??S?.storedId??null,P=B?m[B]:null,[z,G]=R({}),D=v&&B&&z[v.id]===B?B:null,q=!!(v&&!T&&(!B||D));_(()=>{G(X=>{let xe=Object.entries(X).filter(([Ue,De])=>E.some(Oe=>Oe.id===Ue&&Oe.buildSession===
De));return xe.length===Object.keys(X).length?X:Object.fromEntries(xe)})},[E]);let[$,W,le]=Nl(n,b==="new"||q),Y=g.has(v?.id),V=!!(P?.opening||B&&!q&&!P?.runtime&&!P?.failure&&!P?.missing&&!P?.deleted);
_(()=>{B&&P?.runtime&&rx(B,P.runtime)},[B]),_(()=>{!B||P?.runtime||P?.opening||P?.failure||P?.deleted||(v?.session?.storedId===B&&v.session.exists===!1?qe(B,X=>X.missing?X:{...X,missing:!0}):Sc(B,v?.id))},
[B,P?.runtime]),_(()=>{B&&P&&!P.busy&&(P.lastCompleteAt??0)>(P.seenAt??0)&&qe(B,X=>({...X,seenAt:Date.now()}))},[B,P?.lastCompleteAt,P?.busy]);let re=Gv(u,v,P,!M&&!T,l),ee=s(()=>Pt()?(F.notify({kind:"\
warning",message:fn}),!0):!1,"refuseWhileUpdating"),te=s(async({idea:X,name:xe,plan:Ue})=>{if(ee())return!1;let De=null;try{De=await $p(xe.trim()||"New game",$,le.data);let Oe=await Wn({action:"start",
stored:De,name:xe.trim()||null,plan:Ue}),rt=await Tl(De,Oe?.pending?.createdAt);if(!await es(De,X.trim(),X.trim(),[],{mustLand:!0}))return Wn({action:"cancel",stored:De}).catch(()=>{}),Pt()||F.notify(
{kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let At={storedId:De,name:xe.trim()||null,createdAt:Date.now()/1e3};return t(me=>[...me,At]),u.accept(
rt,()=>c(`pending:${De}`)),l(),!0}catch(Oe){return F.notify({kind:"error",message:`Could not start the conversation: ${Ee(Oe).message}`}),De&&Wn({action:"cancel",stored:De}).catch(()=>{}),!1}},"startG\
ame"),ge=s(async X=>{try{await Wn({action:"cancel",stored:X.storedId})}catch(xe){F.notify({kind:"error",message:`Could not discard it: ${Ee(xe).message}`});return}t(xe=>xe.filter(Ue=>Ue.storedId!==X.storedId)),
U("new"),l()},"discard"),ue=q?null:B,L=ue?P:null,Z=L?.unsettled?null:L?.items??null,se=x.bound[v?.id],Re=se&&se.stored===B?se.replaces??v.id:B??v?.id??"",Se=I(null);(!L?.busy||Se.current===null)&&(Se.
current=Z);let Ze=fe(()=>Vc(Br(Se.current??[])),[Se.current]),ne=s(async(X,xe=[],Ue=X,De)=>{if(ee())return!1;let Oe=u.state.get().capture();if(!q)return Oe&&await Oe,B?es(B,X,Ue,xe,De):!1;let{id:rt,title:At}=v;
if(ao.get().has(rt))return!1;ao.set(new Set([...ao.get(),rt]));try{let me=await $p(At,$,le.data);return ee()?!1:(await Promise.all([Wn({action:"bind",game:rt,stored:me,...D?{replace:D}:{}}),Oe]),re.onBound(
me),Ay(n,B,v,me),y(vt=>({...vt,bound:{...vt.bound,[rt]:{stored:me,replaces:B}}})),l(),await es(me,X,Ue,xe,De))}catch(me){return F.notify({kind:"error",message:`Could not start the conversation: ${Ee(me).
message}`}),!1}finally{ao.set(new Set([...ao.get()].filter(me=>me!==rt)))}},"send"),he=s(()=>{v&&B&&P?.missing&&!ao.get().has(v.id)&&G(X=>({...X,[v.id]:B}))},"startOver"),ae=s(async X=>{let xe=X?.buildSession;
if(xe){try{await Wn({action:"unbind",game:X.id,stored:xe})}catch(Ue){F.notify({kind:"error",message:`Could not stop editing ${X.title}: ${Ee(Ue).message}`});return}ft("session.set_hidden",{session_id:xe,
hidden:!1}).catch(Ue=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ee(Ue).message)),y(Ue=>{let De={...Ue.bound};return delete De[X.id],{...Ue,bound:De,released:{...Ue.
released,[X.id]:xe}}}),b===X.id&&U("new"),l()}},"stopEditing"),ce=I({key:"",value:{}}),be=fe(()=>{let X={};for(let[Ue,De]of Object.entries(m))X[Ue]={busy:!!De?.busy,waiting:!!De?.items?.some(Oe=>(Oe.kind===
"clarify"||Oe.kind==="approval")&&!Oe.answered),unread:Ue!==B&&(De?.lastCompleteAt??0)>(De?.seenAt??0)};let xe=JSON.stringify(X);return xe!==ce.current.key&&(ce.current={key:xe,value:X}),ce.current.value},
[m,B]),We=v?.title??S?.name??(M?"Build":"New game"),Je=fe(()=>mx(E,w,be,b),[E,w,be,b]),Ie=fe(()=>E.filter(X=>!X.buildSession&&X.id!==b),[E,b]);return _(()=>{if(!e)return;let X=s(xe=>{if(!(xe.ctrlKey||
xe.metaKey)||xe.altKey||xe.shiftKey||!/^[1-9]$/.test(xe.key))return;let Ue=Je[Number(xe.key)-1];Ue&&(xe.preventDefault(),U(Ue.key))},"onKey");return window.addEventListener("keydown",X),()=>window.removeEventListener(
"keydown",X)},[Je,e]),{builds:Ze,composerKey:Re,discard:ge,draftOptions:le,draftPick:$,elsewhere:T,entries:Je,fresh:q,game:v,inlinePlayer:re,library:Ie,opening:V,pendingItem:S,refuseWhileUpdating:ee,select:U,
selected:b,send:ne,setDraftPick:W,shownChat:L,shownStored:ue,startGame:te,startingGame:Y,startOver:he,stopEditing:ae,stored:B,title:We,unreadable:C,waitingForSelection:M}}s(Fv,"useBuildConversation");function zv({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=g0(o,`scene:${r}`),l=I(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return de(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let h=e.background?
i[e.background]:null;h&&p.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let x=(Number(m.x)||0)*8-yf(m.canvasWidth),y=((Number(m.y)||0)+
1)*8-m.canvasHeight;Nr(p,ho(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:x*t,scale:t,top:y*t,width:m.canvasWidth}),n&&m.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(zv,"SceneCanvas");function Uv({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(Uv,"CoverInGame");var _N=[["½×",.5],["1×",1],["2×",2]];function jv({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(jv,"HintBar");function Uf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Uf,"NoteBar");function IN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(IN,"Scrubber");function qv({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(IN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:_N.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(qv,"PlaybackBar");var On={width:160,height:144};function Wv({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=I(null),{asset:d}=Wt(e.path,e.version),u=rs(d?.dataUrl,d),{canvasWidth:p,canvasHeight:h}=t;
return de(()=>{let m=c.current,g=m?.getContext?.("2d");if(g&&(m.width=On.width*l,m.height=On.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height),u&&g.drawImage(u,0,0,On.width,On.height,
0,0,On.width*l,On.height*l),n&&i)){let x=Math.floor((On.width-p)/2),y=Math.floor((On.height-h)/2);Nr(g,ho(n,r),i,{flip:o?.flip,height:h,left:x*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(Wv,"OnBackground");function DN({background:e,on:t,onPick:n}){let[r,o]=is();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Bf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(DN,"BackgroundChoice");function $v({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(DN,{background:r,on:r===t,onPick:n},r.key))]})}s($v,"BackgroundStrip");var ON={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Hv(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=ON[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Hv,"usePopupKeys");var Zn="On a background";function fd({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(fd,"Segment");function Yv({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=ci(
i?.id,i?.sourceDigest),h=o?.lastAssetChange,[m,g]=R(()=>({last:h,paths:new Set}));h&&m.last!==h&&g({last:h,paths:new Set(m.paths).add(h.path)});let x=fe(()=>b0(e,e[t],p,m.paths),[e,t,p,m.paths]),y=x.flatMap(
([,Pe])=>Pe),[b,E]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=y.find(Pe=>Pe.key===b.key)??y.find(Pe=>Pe.path===b.path)??null,k=b.path,{state:A,asset:v}=Wt(k,m.paths.
has(k)?null:b.version),S=rs(v?.dataUrl,v),N=o?.lastCompleteAt??0,C=rd(k,N),K=C?.kind??(v?.sprite?"sprite":v?.kind)??"image",M=K==="sprite"?C?.sprite??null:null,U=fe(()=>sd(jc(M)),[M]),T=C?.scenes??[],
B=y.filter(Pe=>Pe.kind==="background"),P=K==="sprite"?["Alone",...M&&B.length?[Zn]:[],...T.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...T.length?["In game"]:[]]:
[],[z,G]=R(null),D=P.includes(z)?z:P[0]??"Image",[q,$]=R(null),[W,le]=R(null),[Y,V]=R(0),[re,ee]=R(!0),[te,ge]=R(1),[ue,L]=R("fit"),[Z,se]=R(null),[Re,Se]=R(0),Ze=I(null),ne=I(null),he=I(null),ae=k0(he),
ce=U[q]??U.find(Pe=>Pe.name===b.state)??U[x0(U)]??null,be=id(ce),We=be.includes(W)?W:be[0]??"",Je=fi(ce,We),Ie=Je?.frames??[],X=Ie.length?Y%Ie.length:0,xe=(D==="Alone"||D===Zn)&&Ie.length>1,Ue=D==="Al\
one"&&Ie.length>1,De=C?.palette?.colors??null,Oe=B.find(Pe=>Pe.key===Z)??B[0]??null,rt=T[Re]??T[0]??null,At=o?.assetChange?.path===k,me=!!c,Ce=v0(v,C)&&(me||!!(d&&Vp(o))),ie=w?.name??v?.name??Rt(k),Ve=M?.
name||ie,Xe=K==="sprite"?[Ve,U.length>1?ce?.name:""].filter(Boolean).join(" "):ie;_(()=>{G(null),L("fit"),V(0),$(null),Se(0),ee(!0)},[k,b.version]),_(()=>V(0),[q,We]),_(()=>{if(!xe||!re)return;let Pe=setInterval(
()=>V(Si=>(Si+1)%Ie.length),ai(M?.animSpeed)/te);return()=>clearInterval(Pe)},[xe,re,Ie.length,M?.animSpeed,te]),de(()=>{let Pe=r??document.activeElement,Si=Ze.current;return Si?.focus({preventScroll:!0}),
()=>{let Ei=document.activeElement;Pe?.isConnected&&(Si?.contains(Ei)||Ei===document.body)&&Pe.focus({preventScroll:!0})}},[r]);let Ne=[S?.naturalWidth??0,S?.naturalHeight??0,48];D===Zn?Ne=[On.width,On.
height,48]:D==="In game"&&rt?Ne=[(Number(rt.width)||20)*8,(Number(rt.height)||18)*8,48]:Je&&(Ne=[M.canvasWidth,M.canvasHeight,140]);let Qe=ue==="fit"?A0(ae,...Ne):ue,Fe=D!=="In game"||K!=="cover",Te=s(
Pe=>{G(Pe),L("fit")},"showView"),bn=s(Pe=>E({key:Pe.key,path:Pe.path,version:Pe.version}),"pick"),ki=s(Pe=>bn(y[(y.indexOf(w)+Pe+y.length)%y.length]),"stepPiece"),Ai=s(Pe=>{ee(!1),V((X+Pe+Ie.length)%Ie.
length)},"stepFrame"),Be=y.length>1&&w;Hv({background:P.includes(Zn)?()=>Te(D===Zn?"Alone":Zn):null,close:u,note:Ce?()=>ne.current?.focus():null,piece:Be?ki:null,play:xe?()=>ee(Pe=>!Pe):null,side:Ue?Ai:
Be?ki:null,zoom:Fe?Pe=>L(Pe>0?ad(Qe):ld(Qe)):null},ne);let ot;A==="loading"||!S&&A!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):S?D===Zn?ot=a(Wv,{animation:Je,background:Oe,colors:De,image:S,
scale:Qe,sprite:M,tiles:Ie[X]}):D==="In game"&&K==="cover"?ot=a(Uv,{game:i,image:S}):D==="In game"&&rt?ot=a(zv,{highlight:M?.id??null,refresh:N,scale:Qe,scene:rt}):Je?ot=a(mi,{colors:De,flip:Je.flip,image:S,
scale:Qe,sprite:M,tiles:Ie[X]}):ot=a(S0,{image:S,scale:Qe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Ao=null;D==="In game"&&K!=="cover"&&T.length>1?Ao=a(fd,{labels:T.
map(Pe=>Pe.name),onPick:Se,value:T.indexOf(rt)}):D!=="In game"&&be.length>1&&(Ao=a(fd,{labels:be,onPick:s(Pe=>le(be[Pe]),"onPick"),value:be.indexOf(We)}));let Lr=D!=="In game"&&U.length>1?a(fd,{className:"\
cs-v-states",labels:U.map(Pe=>Pe.name||Ve),onPick:$,value:U.indexOf(ce)}):null,fA=s(Pe=>{let{[k]:Si,...Ei}=l;return c(Pe?{...Ei,[k]:{name:ie,text:Pe}}:Ei),!1},"saveNote");return a("div",{className:"cs\
-b-dim",onClick:u,children:f("div",{"aria-label":Xe,"aria-modal":"true",className:"cs-v",onClick:s(Pe=>Pe.stopPropagation(),"onClick"),ref:Ze,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs\
-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Ve}`:y0(K)??qc[K]??"Image"}),a("h2",{className:"cs-v-name",title:k,children:Xe}),a("span",{className:"cs-grow"}),a(
"button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(C0,{notes:l,onPick:bn,sections:x,selected:w,
sprite:M&&U.length?{colors:De,direction:We,image:S,info:M,onState:$,stateIndex:U.indexOf(ce),states:U}:null}),f("div",{className:"cs-v-main",children:[P.length>1||Ao||Lr?f("div",{className:"cs-v-views",
children:[P.length>1?a(fd,{labels:P,onPick:s(Pe=>Te(P[Pe]),"onPick"),value:P.indexOf(D)}):null,Lr,a("span",{className:"cs-grow"}),Ao]}):null,a(E0,{dark:D===Zn,frameTag:Ue?`Frame ${X+1} / ${Ie.length}`:
null,onStep:Be?ki:null,scale:Qe,setZoom:L,stageRef:he,working:At,zoomable:Fe,children:ot}),D===Zn?a($v,{backgrounds:B,onPick:s(Pe=>se(Pe.key),"onPick"),picked:Oe}):null,Ue?a(qv,{frame:X,frames:Ie.length,
onFrame:s(Pe=>{ee(!1),V(Pe)},"onFrame"),onPlaying:ee,onSpeed:ge,onStep:Ai,playing:re,speed:te}):null,me?a(Uf,{action:"Save note",disabled:!Ce,initial:l[k]?.text??"",inputRef:ne,onSubmit:fA,placeholder:"\
Note on this piece"},k):a(Uf,{action:"Send",disabled:!Ce,inputRef:ne,onSubmit:s(Pe=>!!Pe&&d(Pe,Pe,[{path:k,name:v?.name??Rt(k)}]),"onSubmit"),placeholder:"Ask for a change"},k),a(jv,{hints:[Be?["↑ ↓",
"Pieces"]:null,Ue?["← →","Frames"]:Be?["← →","Pieces"]:null,xe?["Space","Play"]:null,Fe?["+ −","Zoom"]:null,P.includes(Zn)?["B","Background"]:null,Ce?["N",me?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(Yv,"AssetPopup");function Vv({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:h,playerVisit:m,hardwareOn:g=!1,backendReady:x=!0,
updating:y=!1}){let b=oe(Xs),[E,w]=p0(e),[k,A]=R(null),[v,S]=R(null),N=Fv({backendReady:x,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:o,pendingGames:i,playerVisit:m,
selection:r,unavailable:p}),{builds:C,composerKey:K,discard:M,draftOptions:U,draftPick:T,elsewhere:B,entries:P,fresh:z,game:G,inlinePlayer:{onClosePlayer:D,onFrame:q,onPlay:$,playerOpen:W},library:le,
opening:Y,pendingItem:V,refuseWhileUpdating:re,select:ee,selected:te,send:ge,setDraftPick:ue,shownChat:L,shownStored:Z,startGame:se,startingGame:Re,startOver:Se,stopEditing:Ze,stored:ne,title:he,unreadable:ae,
waitingForSelection:ce}=N,[be,We]=R(null);_(()=>We(null),[Z,G?.id]);let Je=s((Ne,Qe,Fe,Te)=>ge(Ne,Fe??[],Qe??Ne,Te),"sendFromTurn"),Ie=a(hx,{entries:P,library:le,onRequestSeen:s(()=>S(null),"onRequest\
Seen"),request:v,onDiscard:s(Ne=>M(Ne),"onDiscard"),onOpenChat:Hn,onSelect:ee,onStop:Ze,selected:te,title:he}),X=F0({chat:L,ctx:e,game:G,hardwareOn:g,onLibraryChanged:h,onPlay:$,pending:V,playing:W,send:s(
Ne=>ge(Ne),"send")}),xe=yy(e,!B&&x&&!y?G:null,Z,L?.busy),Ue=te==="new"?a("header",{className:"cs-b-head",children:Ie}):f("header",{className:"cs-b-head",children:[Ie,xe.header,X?X.track:a(ux,{builds:C,
chat:L,game:G}),X?null:a("span",{className:"cs-grow"}),G&&!B?a(Vr,{name:"build.gameActions",props:{ctx:e,game:G,busy:!!(y||L?.busy)}}):null,G&&!B?a(px,{builds:C,busy:!!(L?.busy||L?.opening||L?.missing||
L?.failure||Re||y),game:G,stored:Z,onRestore:s((Ne,Qe,Fe)=>!re()&&dx(G.id,Ne,Qe,Fe,(Te,bn)=>ge(Te,[],bn,{mustLand:!0}),h),"onRestore"),onShow:s(Ne=>A({key:Ne,stored:Z}),"onShow")},G.id):null,V&&!L?.busy?
a(j,{onClick:s(()=>{M(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),De=L?.runtime&&L.busy?L.items?.find(Ne=>(Ne.kind==="clarify"||Ne.kind==="approval")&&!Ne.answered):null,Oe=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Ke} what to make or change in ${he}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),rt=u||(ae?"Could not read the selected game.":null),At=rt?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:rt},"library-error"):null,me;ce?me=rt?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):B?me=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):L?.missing?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(j,{disabled:Re,
onClick:Se,size:"sm",children:"Start a new conversation"}):null]}):L?.failure?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${L.failure}`}),
a(j,{onClick:s(()=>{Aa(Z)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!L?.items?.length||L.unsettled)&&!L?.busy?me=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[Oe,xe.inline,(W||Qn(G))&&!Y?a("div",{className:"cs-b-her",children:W?a(hi,{delivery:null,ctx:e,game:G,onSend:Je,note:null,onClose:D,onFrame:q,stored:Z},`player:${G.id}`):a(as,{game:G,onPlay:$,
state:"ready"})}):null]})}):me=a(Ov,{chat:L,contributions:xe.inline,ctx:e,empty:Oe,game:G,onClosePlayer:D,onFrame:q,onPlay:$,onSend:Je,focusTurn:k?.stored===Z?k:null,onFocusHandled:A,playerOpen:W,stored:Z},
Z??"none");let vt=!!(T.model&&!U.isFetching),Ce=!x||y||Re||B||L?.missing||L?.failure||L?.deleted,ie=!ce&&a(My,{busy:!!L?.busy,game:G,disabled:!!(Ce||L?.opening||!z&&!L?.runtime),awaitingModel:z&&!vt,draftOnly:!!(!Ce&&
Z&&Y&&G?.session?.exists!==!1),onSend:ge,onStop:s(()=>{Hp(Z)},"onStop"),picker:B||L?.missing?null:z?a(kf,{ctx:e,disabled:Re||y,onPick:ue,options:U,pick:T}):Z?a(Iy,{chat:L,ctx:e,disabled:!L?.runtime,stored:Z}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":Re?"Starting the conversation…":L?.busy?`Reply to ${Ke}…`:X?.placeholder??`Tell ${Ke} what to change in ${he}…`,status:L?
a(hv,{chat:{...L,stored:Z},onStop:s(()=>{Hp(Z)},"onStop")}):null,ask:De&&Z?a(mv,{item:De,stored:Z},De.requestId??"prompt"):X?.ask??null,review:X?.review??null,stored:Z,ctx:e,conversation:ne},`composer\
:${K}`),Ve=te==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Hr,{id:"platformer"},"level"),Ue,At,a(zl,{ctx:e,draftFocus:t,onStart:se,modelReady:vt,options:U,updating:y,picker:a(kf,{ctx:e,
onPick:ue,options:U,pick:T,up:!1})},"new"),a(bx,{entries:P,onAll:s(Ne=>S(Qe=>({view:Ne,seq:(Qe?.seq??0)+1})),"onAll"),onSelect:ee,others:le},"shelf")]}):f("div",{className:"cs-b-chat",children:[Ue,At,
f("div",{className:"cs-b-body",children:[...X?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(di.Provider,{value:X.view,children:a(Hc.Provider,{value:X.quiet,
children:me})},"body"),ie]},"main"),X.sheet]},"plan")]:[me,ie],be?a(Yv,{...be,chat:L,game:G,notes:X?.notes,onClose:s(()=>We(null),"onClose"),onNotes:X?.onNotes,onSend:Z?(...Ne)=>cx(Z,...Ne):null},"pop\
up"):null]})]}),Xe=te!=="new"&&L&&b?.stored===Z?a(h0,{chat:L,onWidth:w,picked:b,stored:Z,width:E},`helper:${Z}:${b.key}`):null;return a(pn.Provider,{value:fv(G,L?.items??[]),children:a(ss.Provider,{value:We,
children:f("div",{className:"cs-b","data-helper":Xe?"true":void 0,style:Xe?f0(E):void 0,children:[Ve,Xe]})})})}s(Vv,"BuildPage");function Qv({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Rp(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Rn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Qv,"StudioNeeded");function Jv(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Jv,"blockRetainedControls");function GN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&zu(e)||Jv(e)}s(GN,"blockRetainedKeys");function Xv({shell:e}){if(!e.preparing)return a(LN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Hr,{id:"platformer"}),a(zl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Xv,"Build");function LN({shell:e}){let t=fe(()=>e.gameList.filter(o=>!Ut(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
Qv,{status:e.status},"studio-needed");let n=a(Vv,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Jv:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?GN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(LN,"ConnectedBuild");var Ua=new Map,yo=null,FN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function jf(){yo=null;let e=[...Ua];Ua.clear();
for(let[t,n]of e){qe(t,o=>n.reduce(sx,o));let r=je.get()[t];r&&!r.busy&&r.heldPick&&wr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&ti(t)}}s(jf,"flushChat\
Events");function zN(e,t){let n=Ua.get(e);if(n?n.push(t):Ua.set(e,[t]),!FN.has(t.type)){yo&&yo.cancel(),jf();return}if(!yo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(jf);yo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(jf,50);yo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(zN,"queueChatEvent");var UN=xn();
function Zv(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;ix();let n=UN(e,()=>{ax(),yo?.cancel(),yo=null,Ua.clear(),Ub()});if(t)for(let r of Fb)n.add(t(r,
o=>{if(!n.active())return;let i=hn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Aa(i);return}zN(i,o)}}))}s(Zv,"watchBuildChats");var ew=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,tw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var jN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",nw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
h3{font:400 20px/1.1 ${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${$e};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${$e};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${$e};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
align-items:center;aspect-ratio:1;background:${jN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${$e}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var rw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,ow=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${$e};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var sw=50,iw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${sw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
[data-tool-media-paragraph]){margin-block:var(--paragraph-gap, 0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md img{margin:0}@keyframes cs-b-in{from{opacity:0;transform:tran\
slateY(4px)}}
.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-start;ap\
pearance:none;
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${Q};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${Q}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${Q}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${Q};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--u\
i-text-quaternary);
font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px;border:0;border-radius:6px;box-\
shadow:inset
0 0 0 1px var(--ui-stroke-secondary);cursor:zoom-in;display:inline-flex;flex:none;height:40px;justify-content:center;overflow:hidden;padding:0;transition:box-shadow .15s ease,transform .15s ease;width\
:40px}
.cs-b-th:hover{box-shadow:inset 0 0 0 1px var(--ui-accent);transform:translateY(-1px)}.cs-b-th img{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-spr{display:block;height:10\
0%;
image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:100%}.cs-b-th.xs{border-radius:4px;height:20px;width:20px}.cs-b-th.lg{border-radius:8px;height:84px;width:112px}.cs-b-\
th.screen{
aspect-ratio:160 / 144;border-radius:4px;height:auto;width:100%}.cs-b-th.fresh{animation:cs-b-pop .35s ease-out;box-shadow:inset 0 0 0 1px var(--ui-accent),0 0 0 3px color-mix(in srgb,var(--ui-accent)\

22%,transparent)}.cs-b-th.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs\
-b-skel{50%{
opacity:.45}}`,aw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{anima\
tion:none;gap:8px;padding:2px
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,lw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,cw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${sw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var dw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",uw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Q};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${$e};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${dw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${$e};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${dw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function pw({game:e,prompt:t}){if(Ut(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Js(n?e.session.storedId:"",t)}s(pw,"coverRequested");var fw={id:"build",label:"Build",
Page:Xv,pad:"build",css:[Ig,iw,uw,rw,aw,ew,lw,Dg,tw,Og,cw,nw,ow,Gg],register:s(e=>{Zv(e),qg(e),fu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":pw,"games.chatPromptRequested":pw,"emulator.presented":s(e=>Eu(e),"emulator.presented"),"games.removed":s(e=>jb(e?.deleted),"games.removed")}};var qf=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function mw(e,t){let[n,r]=R(()=>({base:3e4,delay:qf(3e4)})),o=ze(),i=we({queryKey:[H,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await ve(Ot,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function h(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[H,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:qf(y)}),x}s(h,"refetch"),Dl(!0,n.delay,()=>h({cancelRefetch:!1}));function m(){o.invalidateQueries({queryKey:[H,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(m,"retryImages"),{...i,refetch:h,retryImages:m,needsDescriptions:l}}s(mw,"useCatalogue");function ja(e,t,n,r=!0,o){let i=ze();return we({queryKey:[H,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await ve(Ot,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>qf(2e3*2**l),"retryDelay")})}s(ja,"useImag\
e");function hw(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(hw,"results");function gw(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)qN(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(gw,"coverLoader");async function qN(e){let t=e.map(r=>r.file),n;try{let r=await ve(Ot,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(qN,"read");function WN({viaProfile:e,game:t,shot:n,index:r}){let o=ja(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(WN,"Screenshot");function $N({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[h,m]=R(null),[g,x]=R(null),y=I(!1),b=An(r),E=n[g],w=u||it(E)||!!(g&&!E&&b[g]),k=!!(d&&!c.repair||E?.
state==="succeeded"),A=k?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function v(){if(!w){if(k)return t.go("games");p(!0),x(null),m(null);
try{let N=await ve(Ot,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let C=N.alreadyInstalled?.find(M=>M.sameSource),K=await Vt(r,Ot,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);x(K.job?.id??K.requestId)}catch(N){m(N.message||"Could not add this game.")}finally{p(!1)}}}s(v,"add");let S=h||E?.error?.error;return f(He,
{children:[f(j,{size:"sm",variant:"outline",disabled:w,onClick:v,children:[a(O,{name:w?"loading":k?"check":"add",size:15,spinning:w}),u?"Verifying…":w?"Installing…":A]}),S?a("p",{className:"cs-err\
or",role:"alert",children:S}):null]})}s($N,"AddGame");function bw({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=we({queryKey:[H,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ve(Ot,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,h=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),m=h?c:p;return de(()=>{h||d(p)},[h,p]),m?a(HN,{game:m,shell:n,jobs:r,back:o},m.commit):f(He,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(O,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(bw,"ListingDetail");function HN({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=ja(o,e.id,e.cover.sha256),l=I(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),f(He,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(Ft,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a($N,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(WN,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(HN,"GameDetail");var qa=20;function YN({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=Fo(),l=ja(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(YN,"Cover");function xw({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Sr(t,n,r),[i,l]=R(""),c=mw(n,!!i.trim()),d=c.data?.games??[],u=fe(gw,[]),[p,h]=R(""),[m,g]=R("title"),[x,y]=R(qa),[b,E]=R(null),[w,k]=R(!1),A=I(null),v=I(null),S=[...new Set([...d.map(
P=>P.genre),p].filter(Boolean))].sort(),N=fe(()=>hw(d,i,p,m),[d,i,p,m]),C=c.isPending||c.needsDescriptions&&!c.isError,K=d.find(P=>P.id===b);de(()=>{if(K||!A.current)return;let P=N.findIndex(D=>D.id===
A.current);if(P>=x){y(Math.ceil((P+1)/qa)*qa);return}let G=[...v.current?.querySelectorAll("button")||[]].find(D=>D.dataset.game===A.current);G?.focus(),G?.scrollIntoView?.({block:"nearest"}),A.current=
null},[K,x,N]),de(()=>{c.isError||k(!1)},[c.isError]);async function M(){c.retryImages();let P=await c.refetch({cancelRefetch:!1});k(P.isError)}s(M,"refresh");function U(P){A.current=P.id,E(P.id)}s(U,
"open");function T(){A.current=N[x].id,y(x+qa)}s(T,"more");function B(P){return z=>{P(z.target.value),y(qa)}}return s(B,"filter"),f("section",{className:"cs-dis",children:[K?a(bw,{entry:K,snapshot:c.data,
shell:e,jobs:o,back:()=>E(null)},JSON.stringify([n,K.id])):f(He,{children:[a(Is,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{M()},children:[a(O,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(l)})]}),f("select",{"aria-label":"Genre",value:p,onChange:B(h),children:[a("option",{value:"",children:"All genres"}),S.map(P=>a("option",{children:P},P))]}),f("select",{"ar\
ia-label":"Sort by",value:m,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||w||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:C?a(st,{quiet:!0,children:"Loading games…"}):!N.length&&c.needsDescriptions?null:N.length?a("div",{ref:v,className:"cs-dis-grid",children:N.slice(0,x).map(P=>a(YN,{game:P,viaProfile:n,
open:U,batch:c.data.batchCovers?u:void 0},P.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&x<N.length?a(j,{size:"sm",variant:"outline",onClick:T,children:"Show \
more"}):null]}),e.games.data?a(Pa,{ctx:t,jobs:o,games:r}):null]})}s(xw,"DiscoverPage");var yw=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${$e};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var vw={id:"discover",label:"Discover",Page:xw,flag:"discover",css:[yw]};function VN({game:e,open:t}){let n=we({queryKey:[H,"captures",e?.id??null],queryFn:s(()=>Gt(uh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Qi,{children:tt(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(Qi,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(VN,"Captures");function md({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Mt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Dt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Vr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Ut(t)?null:a(Ds,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Dt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Dt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(VN,{game:t,
open:u&&i},"caps")]}s(md,"EmulatorBar");function hd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(hd,"OverPlayer");var gd="",Wf=new WeakMap,ww="hermretro-page-style";function kw(e){gd=e}s(kw,"installPageStyles");function bd(){return de(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Wf.get(e);
if(!t){let n=e.getElementById(ww);n||(n=e.createElement("style"),n.id=ww,e.head.appendChild(n)),t={count:0,node:n},Wf.set(e,t)}return t.node.textContent!==gd&&(t.node.textContent=gd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),Wf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:gd}):null}s(bd,"PageStyle");var Aw=ye(!0),Pr=ye(0),Wa=ye({}),xd=ye({}),xi=new Map,yd=new Set,$f=s(e=>`side:${e}`,"sideSurface"),Sw=s(e=>`${H}.emulator.${e}`,"sideKey");var vd=s((e,t)=>xd.set({...xd.get(),[e]:t}),"wait");function wd(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=Sw(t.id),r=$f(t.id),o=document.documentElement.dataset.shell==="portal";o?
vd(t.id,!0):Lt(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(JN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{xi.delete(t.id),vd(t.id,!1),vn(r)},"onClose")});return xi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return vd(t.id,!1),vn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(wd,"openSideEmulator");function QN(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(QN,"useOnScreen");function JN({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Mt,i=$f(r),l=oe(jt),c=oe(Pr),[d]=R(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):Aw),u=I(null),p=QN(u),h=oe(d)!==!1&&p,m=!!oe(xd)[r],g=l===i,x=g&&h&&!o;_(()=>{h&&(m||l===null)&&(vd(r,!1),Lt(i))},[l,h,m]),_(()=>()=>vn(i),[]);let y=we({
queryKey:[H,"gameBuildStatus","side",r],queryFn:s(()=>Ui(Gt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=I({checking:x,tick:c}),E=y.data?.code==="NO_GAME";_(()=>vs("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),_(()=>{E&&!y.isError&&!y.isFetching&&xi.get(r)?.()},[E,y.isError,y.isFetching]),_(()=>{let V=b.current;b.current={checking:x,tick:c},x&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[x,c]);let w=o?So:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[k,A]=R(0),[v,S]=R(null),[N,C]=R(!1),K=oe(Wa)[r]??null,M=I(K?.seq??
0),[U,T]=R(null);_(()=>{let V=K?.seq??0;V!==M.current&&(M.current=V,S(null),A(re=>re+1))},[K?.seq]);let B=K?.note&&U!==K.seq?K.note:null,{player:P,opened:z}=jo({scope:"side",id:r,reload:k,game:y.data?.
game,queryFn:s(async()=>(await Zt(Ln,{id:r},3e4)).data,"queryFn"),enabled:g}),G=I(null),D=I(null),q=y.isError?null:Uo(y.data?.game,P.data),$=!!(g&&q&&v!==q),W=g&&P.data?.url?`${z}:${P.data.url}`:null,
le=zn({ctx:e,frameKey:W,frameRef:G,onAnnotate:s(V=>ji(e,w,V),"onAnnotate"),scopeRef:u,visible:g&&h}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(bd,{},"style"),...g?[a(md,{capturesOpen:N,ctx:e,focused:le.focused,game:w,hardwareOn:Y,onAsk:s(()=>qi(e,w,le.snap),"onAsk"),onFull:s(()=>{D.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(V=>!V),"onToggleCaptures"),player:P},"bar"),B?f("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>T(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Bn,{game:w,onRefresh:s(()=>A(V=>V+1),"onRefresh"),player:P,refreshing:P.isFetching},"notice"),a(Mn,{ctx:e,frameKey:W,frameRef:G,game:w,player:P,ready:le.frame.ready,stageRef:D,visible:!0,
over:a(hd,{game:w,onLater:s(()=>S(q),"onLater"),onReload:s(()=>A(V=>V+1),"onReload"),rebuilt:$},"over")},"player")]:[a(fr,{onBring:s(()=>Lt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(JN,
"SideEmulator");function Ew({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&wd(e,t)&&document.documentElement.dataset.shell==="portal"&&Rs("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(Ew,"SideEmulatorRow");function XN(e){let t=e?.name==="tool_call"?In(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ba||e.error)return null;let n=$n(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(XN,"presentedGame");function Cw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
yd.has(u))return!1;yd.add(u);let p=Wa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let m={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Wa.set(
{...p,[t]:m}),tr("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),Pr.set(Pr.get()+1),i||Lp()===t?!1:wd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Cw,"presentGame");
var ZN=xn();function Kw(e){let t=ZN(e,()=>{yd.clear();for(let l of[...xi.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?In(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Bb.has(u))Pr.set(Pr.get()+1);else if(u===ba){let p=XN(c);p&&Cw(e,p,{fromBuild:p.buildConversation===!0||va(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Pr.set(Pr.get()+1);let u,p=o;try{u=(await Zt(ul,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let h=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of m)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>h&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||va(x.sessionId)||va(x.conversationId);Cw(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(Kw,"watchBuilds");function Nw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=et(mr);return[a(md,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Bn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(Nw,"Emulator");function Rw({shell:e}){let{player:t}=e;return a(hd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(Rw,"EmulatorOverPlayer");var Bw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function e2({shell:e,canMovePlayer:t}){return a(Ew,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(e2,"BelowPlayer");function t2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(t2,"EmulatorBadge");var Mw={id:"emulator",label:"Emulator",Page:Nw,Badge:t2,pad:"flush",BelowPlayer:e2,OverPlayer:Rw,css:[Bw],register:Kw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Ha={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},vo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function cs(e){if(!vo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(cs,"d\
uration");var Ya=s(e=>vo(e)?`$${e.toFixed(2)}`:"—","usd"),Tt=s(e=>vo(e)?e.toLocaleString("en-US"):"—","count");function kd(e){return vo(e)?e<1e4?Tt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(kd,"compact");function rn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(rn,"batchTitle");var Yf={gbdk:"GBDK",gbstudio:"GB Studio"},Tr=s(e=>vo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),nn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:cs},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Ya},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Tt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Tt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Tt}],$a=s((e,t)=>vo(e.of(t))?e.of(t):null,"reported"),Hf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Ad=s(e=>Hf(e)===0,"isRanked");
function Vf(e,t){let n=t.filter(r=>Ad(r)&&$a(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Vf,"best");function Pw(e,t,n){let r=Math.max(0,...n.map(i=>$a(e,i)??0)),o=$a(e,t);
return o===null||r===0?0:o/r}s(Pw,"share");function Tw(e,t,n){let r=s(o=>$a(t,o),"value");return[...e].sort((o,i)=>Hf(o)-Hf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(Tw,"boardOrder");
var _w=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:vo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Iw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>$a(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(nn[0]),usd:n(nn[1])}}s(Iw,"totals");var n2=[{label:"\
Fastest",metric:nn[0]},{label:"Cheapest to finish",metric:nn[1]},{label:"Fewest mistakes",metric:nn[3]}],Dw=s(e=>n2.map(({label:t,metric:n})=>({label:t,run:Vf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Ow(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(vo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(Ow,"toolRows");function on({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(on,"useStoreChange");function Qf({target:e,store:t,batch:n,folder:r,enabled:o}){let i=we({enabled:o,queryKey:[H,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Ym,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Qf,"useCover");function Sd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>kt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Sd,"run\
Labels");function yi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=Qf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Ft,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Ha[r.state]:"No game"})}s(yi,"RunCart");function vi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(cn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(vi,"RunName");var Ed=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Ha[e.state]??e.state}),"RunState");var r2=5,Gw=212,o2=40,s2=6,i2=s(e=>Math.max(0,Math.min(s2,Math.floor((e+o2)/Gw)-1)),"stacksThatFit");function Lw(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Ha.stopped:`${t} of ${e.runs.length} finished`}}s(Lw,"batchState");function Fw({batch:e}){let{state:t,told:n}=Lw(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(Fw,"BatchState");function zw({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=Qf({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=kt(r.model);return a(Ft,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(zw,"StripCart");function Uw({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Fo(),d=rn(n),u=Tr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(zw,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(Fw,{batch:n})]})}s(Uw,"BatchRow");function a2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Fo(),l=rn(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,r2).map(c=>a(zw,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Tr(n)}, ${Lw(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Fw,{batch:n})]})]})}
s(a2,"BatchStack");function jw({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[l,c]=R(5*Gw);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Nt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,i2(l)).map(d=>a(a2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(jw,"BatchShelf");var l2=8;function Jf({target:e,store:t,reread:n,onDeleted:r}){let o=on({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask($m,{batches:u});p&&r(p.deleted)},
"remove"),d=a(bt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(xt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(It,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Jf,"useDeleteBatches");function qw({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),h=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),m=Jf({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(E=>!y.includes(E))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;m.ask(p,y?rn(y):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:m.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>l2,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(Uw,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>h(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),m.dialog]})}s(qw,"AllBatches");var Xf="benchmark",c2=2e4,d2=3e3,Ww=s(e=>Lt(Xf,e),"takePlayer"),Va=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function $w({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(jt)===Xf,[d,u]=R(0),[p,h]=R(null),m=I(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>vn(Xf),[]);
let x=I(c);_(()=>{c?x.current=!0:x.current&&l()},[c]);let[y,b]=R({attempt:-1}),E=y.attempt===d?y:{isFetching:!0};_(()=>{let C=c;return C&&t.call(Zm,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>C&&b({attempt:d,...K})),()=>{C=!1}},[d,c]);let w=c&&E.data?.url?`${d}:${E.data.url}`:null,A=zn({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,v=s(()=>u(C=>C+1),"again"),S=I({heard:!1,wait:null});_(()=>{let C=S.current={heard:!1,wait:null},K=s(M=>{m.current&&M.source===m.current.contentWindow&&M.data?.cs===
qt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(C.wait)}},[w]);let N=s(()=>{let C=S.current,K=s(()=>{C.heard||
h(w),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?K():C.wait=setTimeout(K,d2)},"onLoad");return _(()=>{if(!w||A)return;let C=setTimeout(()=>h(w),c2);return()=>clearTimeout(C)},[w,A]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Bn,{game:g,onRefresh:v,
player:E,refreshing:E.isFetching}),w&&p===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Va,{onClick:v})]})}):a(Mn,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:N,player:E,ready:A,visible:!0})]})}s($w,"PlayView");var u2=[1,2,3,4,5];function Cd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=on({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(nh,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:u2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(Cd,"Stars");var Hw=s(e=>e.stopPropagation(),"keep"),p2={key:"time",down:!1};function f2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Pw(e,t,n)*100)}%`}})})]})}s(f2,"Measure");function m2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...nn.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(m2,"Head");function h2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:Hw,role:"cell",children:!i&&r.result?a(Cd,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Hw,role:"cell",children:r.game?.playable?a(Va,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(h2,"After");function Yw({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=p2,onSort:u,onRun:p,onPlay:h,refresh:m,reread:g}){let x=nn.
find(w=>w.key===d.key),y=c?r:Tw(r,x,d.down),b=new Map(nn.map(w=>[w.key,c?null:Vf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(m2,{onSort:s(w=>u({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,k)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:s(()=>p(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Ad(w)?k+1:""}),a("span",{role:"cell",children:a(yi,{batch:n.id,label:o.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(vi,{catalog:i,label:o.
get(w.folder),marks:l,run:w}),a(Ed,{run:w})]}),...nn.map(A=>a(f2,{metric:A,off:!c&&!Ad(w),run:w,runs:r,top:b.get(A.key)===w},A.key)),a(h2,{batch:n,label:o.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}s(Yw,"Board");var Vw="Other",Qw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],g2=s(e=>Qw.find(([,t])=>t.test(e))?.[0]??Vw,"kindOf"),b2=s(e=>e.reduce((t,n)=>t+n,0),"total");function Jw(e){let t=Ow(e);return[...Qw.map(([n])=>n),Vw].map(n=>({name:n,tools:t.
filter(r=>g2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>b2(n.tools.map(i=>i.counts[o])))}))}s(Jw,"toolKinds");var x2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function y2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:x2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(y2,"kindRows");function Xw({runs:e,labels:t,open:n=[],onOpen:r}){let o=Jw(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>y2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Xw,"ToolTable");function v2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=Dw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(yi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(v2,"Verdicts");
function w2({batch:e,runs:t}){let n=Iw(t),r=e.effort?ir.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",cs(n.seconds)],["Cost",
Ya(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(w2,"Asked");function Zw({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:h,onPlay:m,onRun:g,refresh:x,reread:y,again:b}){let E=on(
{call:t.call,store:n,reread:y}),w=Jf({target:t,store:n,reread:y,onDeleted:h}),k=E.busy||w.busy,A=E.problem||w.problem,v=r.state==="running",S=Nn(v),{runs:N}=r,C=N.filter(B=>!["waiting","running"].includes(
B.state)).length,K=v?N.map(B=>_w(B,S)):N,M=s(async()=>{await E.ask(oh,{batch:r.id}),x()},"stop"),U=s(async()=>{let B=await E.ask(Vm,{batch:r.id});B&&await un(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=s(async()=>{let B=await E.ask(cl,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:P,model:z})=>({provider:P,model:z})),effort:r.effort,turns:r.turns});B?b.started(B.batch):x()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:rn(
r)}),a("span",{className:"cs-bm-note",children:Tr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(C+1,N.length)}\
 of ${N.length}`:r.state}),v?a(j,{disabled:k,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:k,onClick:U,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:k,
onClick:s(()=>w.ask([r.id],rn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:k||b.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(w2,{batch:r,
runs:K})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,v?null:a(v2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(Yw,{batch:r,catalog:i,labels:o,marks:l,onPlay:m,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:x,reread:y,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(Xw,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:c.open,runs:N}),w.dialog]})}s(Zw,"BatchView");var k2="custom";function Kd(e){let t=we({...Gi(ze(),[H,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return fe(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==k2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(Kd,"useCatalog");var t1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),n1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function A2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(nn.map(c=>[c.key,
t1(l.map(c.of).filter(n1))])),rating:t1(i.map(c=>c.rating).filter(n1))}})}s(A2,"modelRows");var S2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function r1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=we({queryKey:[H,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Hm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=fe(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=fe(()=>A2(c??[]),[c]),u=fe(()=>Sd([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:rn(m)}),a("span",{className:"cs-bm-note",children:Tr(m)}),a("span",{className:"cs-bm-note",children:Yf[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...nn.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(vi,{catalog:r,label:u.get(m.run.folder),marks:o,run:m.run},"name"),a("span",{className:"cs-bm-note",children:Yf[m.kind]},"kind")]})}),a("td",{children:`${Tt(m.finished)} of ${Tt(
m.runs)}`}),...nn.map(g=>a("td",{className:S2(d.filter(x=>x.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(r1,"CompareVie\
w");var o1=s((e,t)=>e.map((n,r)=>a(Sn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function s1({items:e,running:t}){let n=Br(e);return n.flatMap((r,o)=>{let i=Da(r,null),l=t&&
o===n.length-1;return[...o1(i.intro,`i${r.key}`),i.entries.length||l?a(za,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...o1(i.outro,`o${r.key}`)]})}s(s1,"SimpleChat");var E2=6,C2=600,K2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Zf=s(e=>e<10?`${e.toFixed(1)} s`:cs(e),"stepSeconds");function N2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(N2,"sentCode");function R2(e){let t=$n(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(R2,"returnedCode");function B2(e){let t=e.split(K2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(B2,"colored");function i1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,E2).join(`
`).slice(0,C2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?B2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(i1,"Clamped");var a1=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),l1=Fr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),h=u??{args:t,returned:n},m=N2(e,h.args),g=fe(()=>typeof h.returned=="string"&&h.returned?R2(h.returned):null,
[h.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ts,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Zf(d)}`}):null,g?a("span",{children:`returned ${kd(r??n.length)} characters`}):null]}),a(a1,
{label:"Sent",children:m?a(i1,{code:m,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(a1,{label:"Returned",children:a(i1,{bad:l==="failed",code:g,more:x})}):null]})});var M2=[];function P2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ls,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(os,{assets:M2,named:!0,tool:e}),a(l1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(P2,"stepView");function T2(e){return a(ls,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Zf(e.took)}`}):null]})},`call${e.number}`)}s(T2,"callView");function _2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>P2(o,n,r)):e.kind==="call"?T2(e):e.kind==="thought"||e.
kind==="assistant"?a(ls,{at:e.at,since:n,children:a(pd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(_2,"itemView");function c1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>_2(o,i,n,r))})})}s(c1,"TechnicalChat");var I2=2e3,D2=200,O2=32e3,G2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function L2(e){let{message:t,notLoaded:n}=Ee(e);return n||e?.code===4007||G2.test(t.trim())}s(L2,"ref\
used");function F2(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,h=null,m=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:D2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),m=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(L2(y)){l(!0);return}m+=1}!p&&(n||!x)&&(h=setTimeout(g,Math.min(I2*2**m,O2)))},"pull");return g(),()=>{p=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}s(F2,"useChatRows");var d1=[["s\
imple","Simple"],["technical","Technical"]],z2=d1.map(([e])=>e);function u1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=F2(e,t,n),d=fe(()=>kr(l,n,null,!0),[l,n]),u=d.
find(x=>x.kind==="user")?.at,[p,h]=R("simple"),m=I(null),g=I(!0);return de(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:d1.map(([x,y],b)=>a("button",{...ua(z2,p,b,h,!1),"aria-checked":x===p,onClick:s(
()=>h(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(s1,{items:d,running:n}):a(c1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(u1,"LiveChat");async function U2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(Qd,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(U2,"readStored");function p1({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=fe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=we({enabled:!!(r.result&&r.watch),queryKey:[H,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>U2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=fe(()=>c?kr(c.messages,!1,null,!0,!0):null,[c]),u=_e(async p=>{let h=await o.current(Qd,{...i,call:p.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:In(p.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:m.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(p1,"useStoredChat");function j2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(j2,"clockAt");var q2=s(e=>Qt({name:e})[1],"words");function f1({target:e,store:t,batch:n,run:r}){let o=we({enabled:!!r.result,queryKey:[H,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(ah,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(f1,"useTimeline");function m1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:j2(t.at)}),a("span",{children:q2(t.tool)}),t.calls>1?a("small",{children:`×${Tt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Tt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Tt(e.more)} more`}):null]}):null}s(m1,"Timeline");var W2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],h1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Tt(n)]),"byUse"),ds=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function em({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(em,"List");function $2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(ds,{label:"Time",value:cs(t)}),a(ds,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ya(e.cost?.usd)}),a(ds,{label:"Model calls",value:Tt(e.calls)}),a(ds,{label:"Tool calls",value:Tt(e.tool_calls)}),a(ds,{bad:e.tool_errors>0,label:"Mistakes",value:Tt(e.tool_errors)}),a(ds,
{label:"Builds",value:Tt(e.builds)}),e.kind?a(ds,{label:"Made with",value:Ol[e.kind]}):null]})}s($2,"Facts");function g1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let h=ze(),m=on({call:e.call,store:t,reread:p}),g=f1({target:e,store:t,batch:n.id,run:r}),x=p1({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",E=y??r.live,w=Nn(b),k=s(
async()=>{await m.ask(Qm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[H,"games"]}),u())},"keep"),A=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=h1(E?.tools),
S=h1(g?.errors),N=a(m1,{data:g}),C=[r.game?.playable?a(Va,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:m.busy||r.kept,onClick:k,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>Hn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${rn(n)} · ${Tr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(yi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(vi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Ed,{run:r}),y?a(Cd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),E?a($2,{numbers:E,seconds:A}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(u1,{
fallback:N,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):N,f("aside",{className:"cs-bm-side",children:[E?a(em,{label:"Tokens",rows:W2.map(([K,M])=>[K,kd(E.tokens?.[M])])}):
null,v.length?a(em,{label:"Tools",rows:v}):null,S.length?a(em,{label:"Mistakes",rows:S}):null]})]})]})}s(g1,"RunView");var H2=600,Y2=new Set(["STORE_CHANGED","FLAG_OFF"]),Qa={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},b1=s(e=>Object.keys(Qa).find(t=>Qa[t].fields.includes(e)),"groupOf"),V2={prompt:null,text:"",models:[],
effort:"high"},tm=new Map;function Q2(e,t){let n=new Set,r=new Set,o={...V2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,h=!1,m=0,g=0,x=0,y=0,b=null,E=s(()=>{l=
{...o,problem:i,taken:g,alone:x},n.forEach(v=>v())},"show"),w=s(v=>{let S=JSON.stringify(o.models);for(let[N,{fields:C}]of Object.entries(Qa))r.has(N)||(o={...o,...Object.fromEntries(C.filter(K=>K in v).
map(K=>[K,v[K]]))});g+=JSON.stringify(o.models)===S?0:1},"refresh");async function k(){if(p){h=!0;return}if(u||!c||!r.size)return;let v=[...r],S=Object.fromEntries(v.flatMap(K=>Qa[K].fields.map(M=>[M,
o[M]]))),N=[];r.clear(),p=!0,h=!1;try{let K=await c(ih,{store:e,...S});if(K?.ok){i=null,N=v.filter(U=>!Qa[U].kept(K.setup,S));let M=g;w(Object.fromEntries(Object.entries(K.setup).filter(([U])=>!v.includes(
b1(U))))),x=g===M?x:Date.now()}else N=v,Y2.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";E()}catch{N=v}finally{p=!1,y=Date.now()}let C=r.size>0||h;N.forEach(K=>r.add(K)),C&&k()}
s(k,"send");let A=s(()=>{clearTimeout(b),b=setTimeout(()=>{k()},H2)},"later");return{get:s(()=>l,"get"),listen:s(v=>(n.add(v),()=>n.delete(v)),"listen"),change:s(v=>{m+="prompt"in v?1:0,Object.keys(v).
forEach(S=>r.add(b1(S))),o={...o,...v},E(),A()},"change"),choices:s(()=>m,"choices"),flush:s(()=>{clearTimeout(b),k()},"flush"),reach:s((v,S)=>{c=v,d=S},"reach"),answered:s((v,S)=>{u=!1,!p&&S>y&&(w(v),
E()),r.size&&A()},"answered")}}s(Q2,"makeDraft");function x1(e,t){let n=JSON.stringify([e,t.store]);return tm.has(n)||tm.set(n,Q2(t.store,t.setup)),tm.get(n)}s(x1,"draftFor");var J2=80;function nm({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(nm,"MenuChoice");function y1({effort:e,onChange:t}){let n=vp(),r=ir.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:wp,role:"menu",children:ir.map(([i,l])=>a(nm,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(y1,"EffortMenu");function Nd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:h}){let m=vp(),[g,x]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,E=i||c;_(()=>{m.open||(x(null),h())},[m.open]);let w=s(async N=>{let C=m.opening(),K=await N;C()?K&&m.close():h()},"answered"),k=s((N,C)=>{
w(u(N,C))},"save"),A=s(N=>{m.close(),d(N)},"choose"),v=s((N,C,K)=>f("button",{disabled:C,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),S=g===
null?[n?v("Save changes",E||!r||!o,()=>k(n.name,n.id)):null,v("Save as new",E||!r,()=>x("")),n?v("Delete",E,()=>{w(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:J2,onChange:s(N=>x(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!E&&k(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:E||!g.
trim(),onClick:s(()=>k(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(O,{name:"chevron-down",size:12})]}),m.open?f("div",
{className:"cs-bm-menu",onKeyDown:wp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(N=>a(nm,{disabled:E,on:N.id===n?.id,onClick:s(()=>A(N.id),"onClick"),children:N.name},N.
id)),a(nm,{disabled:E,on:!n,onClick:s(()=>A(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),S,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Nd,"SavedMenu");var v1=24,X2=6,k1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),w1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function Z2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=_i(e),d=I(null),{providers:u}=t,
p=fe(()=>Ur(u),[u]),h=fe(()=>new Set(n.map(g=>cr(g.provider,g.model))),[n]),m=Ii(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Di,{browse:m,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Cs(()=>{}):null,onStar:c,picked:s(g=>h.has(cr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(Z2,"ModelPanel");function eR({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=kt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(k1,{}):a(cn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(eR,"ModelChip");function A1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,h=on({call:l,store:n.store,reread:c}),[m,g]=R(!1),x=I(null),[y,b]=R(null),E=n.lineups!==null&&n.asked>=o.alone,w=E?u.find(M=>y?M.id===y.id:w1(M.models,
p))??null:null;_(()=>{b(null),n.asked<o.alone&&c()},[o.taken]);let k=fe(()=>Ur(i.providers),[i.providers]),A=s(M=>{let U=p.filter(T=>T.provider!==M.provider||T.model!==M.model);(U.length<p.length||p.length<
v1)&&(b({id:w?.id??null}),r.change({models:U.length<p.length?U:[...p,M]}))},"toggle"),v=s(async(M,U)=>{let T=await h.ask(Xm,{id:U,name:M,models:p});return T&&(d({lineups:T.lineups}),b({id:T.lineup})),
!!T},"save"),S=s(async()=>{let M=await h.ask(Jm,{id:w.id});return M&&(d({lineups:M.lineups}),b({id:null})),!!M},"remove"),N=s(M=>{let U=u.find(T=>T.id===M);b({id:U?.id??null}),U&&r.change({models:U.models})},
"choose"),C=s(M=>k.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),K=s(M=>`${M.provider}:${M.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,X2).map(M=>a("i",{children:a(cn,{className:"cs-bm-chip-mark",letters:C(M),slug:M.
provider})},K(M)))},"marks"):null,p.every(i.available)?null:a(k1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(bt,{open:m,onOpenChange:g,children:m?f(xt,{className:"cs-bm-sheet",onCloseAutoFocus:s(M=>{M.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Nd,{busy:h.busy,changed:w?!w1(w.models,p):!0,chosen:w,items:u,off:!E,onChoose:N,onClosed:h.forget,onDelete:S,onSave:v,
problem:h.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(eR,{mark:C(M),missing:!i.available(M),onRemove:s(()=>A(M),"onRemove"),pair:M,provider:i.providers.find(U=>U.slug===M.provider)},K(M)))}),a(
Z2,{catalog:i,ctx:e,full:p.length>=v1,models:p,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}s(A1,"ModelsBox");var tR=8e3;function S1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=on({call:r,store:e.store,reread:o}),d=l.find(m=>m.id===n.prompt)??null,u=s(async(m,g)=>{let x=t.choices(),y=await c.
ask(th,{id:g,name:m,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:m}=d,g=await c.ask(eh,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=s(m=>{let g=l.find(x=>x.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Nd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:tR,onChange:s(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(S1,"PromptBox");function nR({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(cl,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(nR,"RunBox");function E1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=x1(t.key,n),c=oe(l),d=Kd(t),u=on({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(S1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(A1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(y1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(nR,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(E1,"Setup");function C1(){let e=pe(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Fn;if(pe()!==e)throw new Error(
"The connection changed.");return yt(n,o,i)},"call")}}s(C1,"benchmarkTarget");var K1=2e3,Rd="plugin.hermretro.benchmark";function N1({target:e,store:t,open:n}){let r=we({queryKey:[H,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(sh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?K1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=we({enabled:!!n,queryKey:[H,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(rh,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?K1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof F.
onEvent=="function"?F.onEvent(Rd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(N1,"useWatch");var rR=s(()=>er().replaceAll("-","").slice(0,16),"requestId");function oR({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,h]=R(null),[m,g]=R(!1),[x,y]=R({}),b=I(
null),[E]=R(()=>Date.now()),w=Kd(t),k=fe(()=>Ur(w.providers),[w.providers]),{history:A,batch:v,refresh:S}=N1({target:t,store:n.store,open:l?.batch??null}),N=A.data?.ok?A.data.batches:null,C=N?.find(Y=>Y.
state==="running")??null,K=!!N&&A.dataUpdatedAt>=E;_(()=>{l===void 0&&K&&c(C?{batch:C.id}:null)},[l,K,C]);let M=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,U=M&&l.run?M.runs.find(Y=>Y.folder===
l.run):null,T={catalog:w,marks:k,store:n.store,target:t},B=s(Y=>(b.current?.asked!==Y&&(b.current={asked:Y,request:rR()}),b.current.request),"requestFor"),P=s(Y=>{b.current=null,S(),c({batch:Y.id})},"\
started"),z=s(Y=>{c(null),h(Y)},"compare"),G=s(Y=>{c(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),h(V=>V?.some(re=>Y.includes(re))?null:V)},"close"),D=s(Y=>{S(),G(Y)},"left");
_(()=>typeof F.onEvent=="function"?F.onEvent(Rd,Y=>Y?.payload?.deleted&&G(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&g(!1)},[N]);let q=fe(()=>Sd(M?.runs??[],w),[M,w]),$=m?"\
All batches":"Benchmark",W=d&&M?.id===d.batch?M.runs.find(Y=>Y.folder===d.run):null,le=s(Y=>{Ww(()=>u(null)),u({batch:M.id,run:Y})},"onPlay");if(W)return a($w,{...T,back:U?q.get(U.folder):rn(M),batch:M,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:W},`play ${W.folder}`);if(U)return a(g1,{...T,batch:M,label:q.get(U.folder),onBack:s(()=>c({batch:M.id}),"onBack"),onPlay:le,refresh:S,reread:r,run:U},"run");
if(M)return a(Zw,{...T,again:{off:!!C,requestFor:B,started:P},arranged:x.batch===M.id?x:{},back:$,batch:M,ctx:e.ctx,labels:q,onArrange:s(Y=>y(V=>({...V.batch===M.id?V:{},...Y,batch:M.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:D,onPlay:le,onRun:s(Y=>c({batch:M.id,run:Y}),"onRun"),refresh:S,reread:r},"batch");if(p&&!l)return a(r1,{...T,ids:p,onBack:s(()=>h(null),"onBack")},"compare");
if(l){let Y=v.data?.error||v.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${$}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&N?.length?a(qw,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:z,onDeleted:D,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Hr,{id:"platformer"},"level"),i,a(E1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!C,requestFor:B,started:P,refresh:S}},"setup"),N?.length?a(jw,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(oR,"Views");var rm=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function R1({shell:e}){let t=ze(),n=C1(),r=[H,"benchmark",n.key],o=we({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Wm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof F.onEvent=="function"?F.onEvent(Rd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return rm(a(oR,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?rm([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):rm([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(R1,"Benchmark");var B1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var M1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${$e};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var P1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var sR="96px",iR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",aR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",T1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${iR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${aR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${sR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var _1={id:"benchmark",label:"Benchmark",Page:R1,pad:"flush",css:[B1,T1,M1,P1],flag:"benchmark"};var om=[fw,hy,vw,Mw,_1];var I1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new \
game is written in C",setting:!0}}),D1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var O1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Bd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Bd,"rngOf");var Et=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Jt=32;function G1(e){let t=Math.ceil(e.W/Jt)+1,n=Math.ceil((e.H+64)/Jt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Jt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Jt)),u=Math.max(0,Math.floor((l.y+64)/Jt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Jt));for(let h=u;h<=p;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(G1,"indexColliders");function us(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Jt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Jt)),d=Math.max(0,Math.floor((n.y-8+64)/Jt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Jt));for(let p=d;p<=u;p++)for(let h=l;h<=
c;h++)for(let m of t[p*e.gw+h])m._st!==i&&(m._st=i,o.push(m));if(r)for(let p of r)o.push(p);return o}s(us,"near");function Xt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
us(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?us(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)Et(t,m)&&(t.vx>0&&u+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&u>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)Et(t,m)&&(t.vy>0&&p<=m.y+.01?(t.y=m.y-t.h,t.vy=0,o=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&p<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=m)}return{ground:o,bumped:i,wall:l}}s(Xt,"physStep");function L1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of us(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of us(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(L1,"solidAt");var ps=2,F1=1e3/60,lR=150,cR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function dR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ps),Math.ceil((i.right-n.left)/ps)])}return r}s(dR,"flatSpans");function z1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,E="",w="",
k="",A=null,v=null,S=null,N=0,C=null,K=null,M=s(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ps}px`);let U=s(()=>{A!==null&&l(A),A=null,S=null},"pause"),T=s($=>{if(A=null,g()||
M()){U();return}N+=Math.min(100,$-(S??$)),S=$;let W=0;for(;N>=F1&&W<4;)b.step(),N-=F1,W++;W&&b.render(),A=i(T)},"frame"),B=s(()=>{if(v=null,g())return;let $={width:e.offsetWidth,height:e.offsetHeight};
if($.width<40||$.height<40){U();return}let W=Math.ceil($.width/ps),le=Math.ceil($.height/ps),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=dR(e,t),re=JSON.stringify(V),ee=Fl(e,p),te=cR(ee.rgb);if(ee.
css!==k&&e.style.setProperty("--cs-at-bg",ee.css),k=ee.css,!b||b.W!==W||b.H!==le||E!==re){let ge=b;if(b=n(o),b.build(W,le,{flat:V}),E=re,t.style.width=`${W*ps}px`,t.style.height=`${le*ps}px`,b.attach(
t,te),M())for(let ue=0;ue<90;ue++)b.step();ge&&Object.assign(b,{score:ge.score,coinsGot:ge.coinsGot}),(Y||ge?.arriving)&&(b.arrive(),b.arriving=Y),b.render()}else w!==te&&(b.setPalette(te),b.render());
!!b.arriving!==Y&&(Y&&b.arrive(),b.arriving=Y,b.render()),w=te,!M()&&A===null&&(A=i(T))},"sync"),P=s(($,W=!b)=>{g()||v!==null||C||(W?C=u(()=>{C=null,B()}):v=c(B,$))},"schedule"),z=s(()=>{C?.(),C=null,
v!==null&&d(v),v=null},"cancelSync"),G=s(()=>{(g()||M())&&U(),!C&&(z(),P(0))},"motionChanged"),D=s(()=>{if(g())U(),e.style.removeProperty("--cs-at-bg"),k="",K?.(),K=null;else if(!K){let $=h("data-at-f\
lat",()=>P(lR)),W=y(()=>P(0));K=s(()=>{$(),W()},"unwatchPage")}z(),P(0,!0)},"visibilityChanged"),q=x(D);return m?.addEventListener("change",G),D(),()=>{U(),z(),K?.(),q(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),m?.removeEventListener("change",G)}}s(z1,"runAttract");function j1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of uR(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(j1,"buildSurfaces");function uR(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of us(e,e.sGrid,d))if(Et(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(uR,"standRuns");function pR(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of us(e,e.sGrid,c))if(Et(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(pR,"trimSpan");function ms(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(ms,"surfaceAt");function _r(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let h=i.x+10/2,m=Math.abs(o-h)>1.2?Math.sign(o-h):0;i.vx=m*1.4;let g=Xt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(p===0)continue;return{s:ms(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(_r,"simulate");function q1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Xt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(q1,"trail");function im(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Xt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:ms(e,r.x+10/2,r.y+28)}return null}s(im,"landsFrom");var U1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function W1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(p==="walk"?0:p==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:h})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of U1)r(_r(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of U1)r(_r(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(_r(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(_r(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(W1,"edgesFor");function Pd(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Pd,"withoutMovers");function $1(e){Pd(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,W1(e,t))})}s($1,"buildEdges");function H1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of hs(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,S)=>S.y-v.y);if(!u.length)break;let p=u[0],
h=o(p.y),m=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((v,S)=>{if(v>=e.gTop-1||S<0||S+2>=e.cols)return!1;for(let N=S;N<S+3;N++)if(!t(N,v)||e.at(N,v)!==0||e.at(N,v-1)!==0||e.at(N,v-2)!==0||e.
at(N,v+1)!==0||N>0&&e.at(N-1,v)!==0&&N===S||e.at(N+1,v)!==0&&N===S+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let S of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(y(h+v,S)){x={r:h+v,c:S};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:E}=x;for(let v=E;v<E+3;v++)e.grid[b*e.cols+v]=5;let w={x:E*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let k=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Jt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Jt));v++)for(let S=Math.max(0,Math.floor(w.x/Jt));S<=Math.min(k-1,Math.floor((w.x+w.w)/Jt));S++)e.oGrid[v*k+S].push(w);let A={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!pR(e,A)){i.add(p.id);continue}e.surfaces.push(A),Pd(e,()=>{for(let v of e.surfaces)(v===A||Math.abs(v.y-A.y)<160&&v.x1>A.x0-160&&v.x0<A.x1+160)&&e.edges.
set(v.id,W1(e,v))}),l++}return l}s(H1,"connect");function hs(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(hs,"shortest");function Y1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(Y1,"firstEdge");function V1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(Et({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Et({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),l=n*r>38e4?56:42,c=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<l),"crowded"),d=s((x,y)=>{let b=[];for(let E of x){
let w={x:E.x,y:E.y,w:12,h:16};if(i(w)||c(w))return null;b.push(E)}for(let E of b)y&&(E.arc=y),e.coinSpots.push(E);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Pd(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(E=>E.mode==="jump"&&Math.abs(E.lx-E.tx)>=40&&e.surfaces[E.to].y<=y.y+4).sort(()=>t()-.5);for(let E of b){
let w=q1(e,E.tx,y.y,E.lx);if(!w)continue;let k=[],A=null;for(let K of w)(!A||Math.hypot(K.x-A.x,K.y-A.y)>=30)&&(k.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),A=K);let v=k.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let S=Math.floor((v.length-Math.min(4,v.length))/2),N={from:x,to:E.to,tx:E.tx,lx:E.lx,coins:[]},C=d(v.slice(S,S+Math.min(4,v.length)),N);if(C){N.coins=
C,e.arcs.push(N);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&m[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of m)x.sort(()=>t()-
.5);let g=[];for(let x=0;m.some(y=>y.length);x++){let y=m[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(E=>E.from===x.id||E.to===x.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let E=0;E<y&&e.coinSpots.length<h;E++){let w=x.l+E*b,k=w+b,A=k-w>=90&&t()<.6?3:2,v=30,S=t()<.25?52:0,N=(A-1)*v,C=w+N/2+t()*Math.max(
0,k-w-N);d(Array.from({length:A},(K,M)=>({x:Math.round(C+(M-(A-1)/2)*v)-6,y:x.y-22-S})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let k of e.surfaces)
x.x+6>=k.l-1&&x.x+6<=k.r+1&&k.y>=x.y+16&&(!b||k.y<b.y)&&(b=k);if(!b)return!1;let E={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(Et(E,y))return!0;let w={...E,vy:-6.6};for(let k=0;k<90;k++){if(Xt(e,w,
!1),Et(w,y))return!0;if(w.vy===0&&k>2)break}return!1})}s(V1,"placeCoins");function Q1(e,t,n,{flat:r=[]}={}){let o=Bd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((T,B)=>T<0||T>=i||B<0||B>=l?0:d[B*i+T],"at"),p=s((T,B,P)=>{T>=0&&T<i&&
B>=0&&B<l&&(d[B*i+T]=P)},"set"),h=s(T=>c+T*24,"cellY"),m=s((T,B)=>B>=1,"free"),g=l-2;for(let T=0;T<i;T++)p(T,g,1),p(T,g+1,2);let x=new Uint8Array(i),y=s((T,B)=>{for(let P=Math.max(0,T);P<=Math.min(i-1,
B);P++)x[P]=1},"claim"),b=s((T,B)=>{for(let P=T;P<=B;P++)if(P<2||P>i-3||x[P])return!1;return!0},"open"),E=[],w=s((T,B,P)=>{for(let z=1;z<=P;z++)p(T,g-z,6),p(T+1,g-z,6);E.push({c:T,dir:B,h:P,x:T*24,y:h(
g-P),timer:60+Math.floor(o()*300)}),y(T-1,T+2)},"pipe");for(let[T,B]of r)y(Math.floor(T/24)-1,Math.ceil(B/24));if(i>=10&&l>=6){!x[1]&&!x[2]&&(w(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let B=0;B<T*3&&E.length<2+T;B++){let P=4+Math.floor(o()*(i-8));b(P-1,P+2)&&w(P,o()<.5?-1:1,2)}}let k=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let B=0;B<T*6&&k.length<
T;B++){let z=3+Math.floor(o()*(i-6-2));if(b(z-2,z+2+1)){for(let G=z;G<z+2;G++)p(G,g,0),p(G,g+1,0);k.push({c0:z,c1:z+2-1}),y(z-2,z+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let B=0,P=0;B<T*6&&P<T;B++){
let z=2+Math.floor(o()*2),G=3+Math.floor(o()*(i-6-2*z));if(b(G-1,G+2*z)){for(let D=0;D<z;D++)for(let q=0;q<=D;q++)p(G+D,g-1-q,8),p(G+2*z-1-D,g-1-q,8);y(G-1,G+2*z),P++}}}if(l>=18){let T=Math.floor(i/30);
for(let B=0,P=0;B<T*8&&P<T;B++){let z=4+Math.floor(o()*Math.min(6,l/4)),G=4+Math.floor(o()*(i-9)),D=b(G-1,G+2);for(let q=1;q<=z+2&&D;q++)for(let $=G-1;$<=G+2;$++)(!m($,g-q)||u($,g-q)!==0)&&(D=!1);if(D){
for(let q=1;q<=z;q++)p(G,g-q,8),p(G+1,g-q,8);p(G-1,g-z,5),p(G+2,g-z,5),y(G-1,G+2),P++}}}let A=[],v=s((T,B,P=3)=>{for(let z=0;z<=P;z++)if(u(T,B+z)!==0&&z>0)return!1;return u(T,B)===0},"clear");{let T=[];
for(let B=g-3;B>=1;B-=3)T.push(B);T[T.length-1]>1&&T.push(1),T.forEach((B,P)=>{let z=P===T.length-1,G=(P%2?0:3)+Math.floor(o()*2),D="";for(;G<i;){let q=z?3+Math.floor(o()*3):3+Math.floor(o()*2),$=[];for(let te=G;te<
Math.min(i,G+q);te++)$.push(te);let W=s(te=>u(te,B-1)===0&&(B<2||u(te,B-2)===0),"head"),le=$.filter(te=>m(te,B)&&u(te,B)===0&&W(te)&&v(te,B,2)),Y=$.filter(te=>m(te,B)&&u(te,B)===0&&W(te)&&v(te,B,2)),V=o();
(z||P===0)&&(V=0);let re=V<.52?"ledge":V<.84?"brick":"qline";re===D&&re!=="ledge"&&(re="ledge"),re==="island"&&(B>g-4||Y.length<3||Y.some(te=>!m(te,B+1)||u(te,B+1)!==0))&&(re="ledge"),(re==="brick"||re===
"qline")&&Y.length<3&&(re="ledge");let ee=!1;if(re==="ledge")for(let te of le)p(te,B,5),ee=!0;else if(re==="brick"){for(let ge of Y)p(ge,B,3);let te=Y[1+Math.floor(o()*(Y.length-2))];p(te,B,4),ee=!0}else if(re===
"island"){for(let te of Y)p(te,B,1),p(te,B+1,2);ee=!0}else{for(let te=0;te<Y.length;te+=2)p(Y[te],B,4);ee=!0}ee&&(D=re),G+=q+(ee?2+Math.floor(o()*2):1)}})}let S=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let B=Math.max(4,Math.floor(i/4)),P=[];for(let D=3;D<g-3;D++)for(let q=0;q<B;q++){let $=T>0?i-1-q:q;(u($,D)===5||u($,D)===3)&&u($,D-1)===0&&u($-T,D-1)===0&&m($,D-1)&&P.push([$,D])}if(!P.length)continue;
let[z,G]=P[Math.floor(o()*P.length)];p(z,G-1,7),S.push({c:z,r:G-1,x:z*24,y:h(G-1),timer:100+Math.floor(o()*200),dir:-T})}let N=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(u(T,g)===1&&u(T,g-1)===0&&u(T+
1,g-1)===0){N={x:T*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let T of k){let B=g-3,P=T.c0*24-40,z=(T.c1+1)*24-8+48;for(let G=Math.floor(P/24)-1;G<=Math.ceil(z/24);G++)for(let D of[B,B-1])u(G,D)===
5&&p(G,D,0);for(let G=Math.floor(P/24)-2;G<=Math.ceil(z/24)+1;G++)for(let D of[B-2,B-3])(u(G,D)===3||u(G,D)===4)&&p(G,D,5)}let C=[],K=[];for(let T=0;T<l;T++){let B=0;for(;B<i;){let P=u(B,T);if(P===1||
P===2||P===3||P===6||P===7||P===8){let z=B;for(;z+1<i&&[1,2,3,6,7,8].includes(u(z+1,T));)z++;C.push({x:B*24,y:h(T),w:(z-B+1)*24,h:24,kind:"tile"}),B=z+1}else if(P===4){let z={c:B,r:T,x:B*24,y:h(T),active:!0,
bump:0,reset:0};A.push(z),C.push({x:z.x,y:z.y,w:24,h:24,kind:"block",ref:z}),B++}else if(P===5){let z=B;for(;z+1<i&&u(z+1,T)===5;)z++;K.push({x:B*24,y:h(T),w:(z-B+1)*24,h:8,kind:"ledge"}),B=z+1}else B++}}
let M=[];for(let T of k){let B=h(g-3);if(B<48)continue;let P=T.c0*24-40,z=(T.c1+1)*24-8,G={x:P,y:B,w:48,h:8,x0:P,x1:z,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(G),K.push(G)}let U={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:C,oneways:K,surfaces:[],edges:new Map,blocks:A,pipes:E,pits:k,movers:M,cannons:S,flag:N,rng:o,groundY:h(g)};G1(U),j1(U),$1(U),U.steps=H1(U,m),V1(U,o),U.decos=[];for(let T=0;T<
i;T++){if(u(T,g)!==1||u(T,g-1)!==0)continue;let B=o();B<.22?U.decos.push({type:"bush",x:T*24,y:U.groundY}):B<.36?U.decos.push({type:"flower",x:T*24+4,y:U.groundY,ph:Math.floor(o()*60)}):B<.42&&U.decos.
push({type:"tree",x:T*24,y:U.groundY})}return U}s(Q1,"buildLevel");var J1={pickGoal(e){let t=this.L,n=this.girl,r=hs(t,e.id),o=[],i=s((h,m,g)=>{let x=null;for(let y of t.surfaces)h>=y.x0-2&&h<=y.x1+2&&y.y>=m&&y.y-m<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&o.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(x=>x.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&o.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&o.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&o.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let x=Math.abs(h.y-t.groundY)<1,y=(t.groundY-h.y)/t.groundY;o.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(x?1.5:1+.35*y),cost:r.dist.get(h.id),
far:!0})}let u=null,p=-1;for(let h of o){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>p&&(p=m,u=h)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Xt(i,l,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&Et(l,u)){if(!(r.stompable&&l.vy>0&&m<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,y=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Et(l,y))&&!!ms(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(im(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(im(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:ms(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?ms(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=_r(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=hs(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:ms(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of p)if(d.box?this.safeJump(r,o,h,d.box):(()=>{let m=_r(
t,r,o,"jump",h);return m&&m.s&&m.rise>=d.need})()){u=h;break}if(u===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let h=p.
x-r;Math.abs(h)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=hs(t,c.id),e.pathsFrom=c.id);let h=Y1(
e.paths,c.id,p.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,h=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let x of m){let y=_r(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
h*40,-h*40,h*70,-h*70]){let y=_r(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Xt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Et(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Et(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var fR=[-1,1],mR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],hR={bug:[20,15],spiny:[20,14],blob:[18,13]},X1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Xt(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Xt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=hR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Xt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;L1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Et(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!Et(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};Et(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,Et(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of fR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of mR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Z1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Td={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Z1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Z1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var gR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],am=gR.map(e=>[...e].reverse().join("")),bR=22,_d=12,Id=15,lm=s(([e,t])=>[bR-1-e,t],"ngM"),cm={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(lm),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(lm),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(lm)},ek=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],xR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function rk(){return Array.from({length:40},()=>Array(30).fill("."))}s(rk,"ngGrid");function Ir(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Ir,"ngPut");function Xa(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Ir(e,n+l,r+i,o[l])})}s(Xa,"ngStamp");function dm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Ir(e,t,n,i),!(t===r&&n===o);){let h=2*p;h>=c&&(p+=c,t+=d),h<=l&&(p+=l,n+=u)}}s(dm,"ngLine");function Za(e,t,n,r,o,i){
dm(e,t,n,r,o,i),dm(e,t+1,n,r+1,o,i)}s(Za,"ngThick");var Dd=s(e=>e*Math.PI/180,"ngRad");function tk(e,t,n,r,o,i){let l=e+Math.sin(Dd(n))*o,c=t+Math.cos(Dd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Dd(
d))*i,ey:c+Math.cos(Dd(d))*i}}s(tk,"ngLimb");function ok(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(ok,"ngOutline");function Od(e,t,n=()=>!0){let r=rk();t(r),ok(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Od,"n\
gLayer");var gs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function nk(e){let t=rk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[K,M]=e.legs[C];return{k:C,...tk(n+(C==="f"?1:-2),i,K,-M,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-ek.length,h=p+1,m=n-_d+d,g=p-am.length+1+(e.lag||0),x=s(C=>{let K=n+d+(C==="\
f"?gs.dx:-gs.dx),[M,U]=e.arms[C];return{sx:K,...tk(K,h+1,M,U,gs.upper,gs.fore)}},"arm"),y=s((C,K)=>{let M=gs.thick?Za:dm,U=gs.ink||"W";M(C,K.sx,h+1,K.kx,K.ky,U),M(C,K.kx,K.ky,K.ex,K.ey,U),gs.hand&&Ir(
C,K.ex,K.ey+1,"W")},"drawArm"),b=s((C,K,M)=>{let U=Math.round(K.ex),T=Math.round(K.ey)+1;for(let B=-1;B<=(M?2:1);B++)Ir(C,U+B,T,"K");Ir(C,U,T-1,"K"),Ir(C,U+1,T-1,"K")},"shoe"),E=am.slice(Id),w=E.map(C=>C.
slice(0,_d-1)),k=E.map(C=>".".repeat(_d-1)+C.slice(_d-1));Xa(t,w,m,g+Id);let A=x("b");Od(t,C=>y(C,A));let v=l[0];Od(t,C=>{Za(C,n-2,i,v.kx,v.ky,"W"),Za(C,v.kx,v.ky,v.ex,v.ey,"W")}),b(t,v,!1),Xa(t,xR[e.
skirt||"still"],n-6,u),Xa(t,ek,n-5+d,p);let S=l[1];if(Od(t,C=>{Za(C,n+1,i+1,S.kx,S.ky,"W"),Za(C,S.kx,S.ky,S.ex,S.ey,"W")},(C,K,M)=>!(M==="K"&&K<i+1)),b(t,S,!0),Xa(t,am.slice(0,Id),m,g),Xa(t,k,m,g+Id),
e.blink)for(let[C,K]of cm.open)Ir(t,m+C,g+K,"W");if(e.eyes==="x"){for(let[C,K]of cm.hurtW)Ir(t,m+C,g+K,"W");for(let[C,K]of cm.hurtK)Ir(t,m+C,g+K,"K")}let N=x("f");return Od(t,C=>y(C,N)),ok(t),t.map(C=>C.
join(""))}s(nk,"ngDraw");var yR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function sk(){let e={};for(let[t,n]of Object.entries(yR))e[t]=Array.isArray(n)?n.
map(nk):nk(n);return e}s(sk,"ngFrames");var ik=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],ak=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],lk=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],um=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],ck=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],dk=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],pm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],uk=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var pk=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],fk=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],mk=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],hk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],gk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],bk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Gr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Gr,"canvas");function Or(e,t){let n=Gr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Or,"sprite");function vR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(vR,"outlined");function Dr(e,t){let n=Or(e,t);return[n,xk(n)]}s(Dr,"pair");function xk(e){let t=Gr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(xk,"flipped");var wR=sk();function yk(e){let t=Td[e],n=s((i,l)=>{let c=i[0].length+2,d=Or([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
vR(d,t.girlLine),[d,xk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(wR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:pk.map(i=>Dr(i,t.bug)),bugFlat:Dr(fk,t.bug),spiny:mk.map(i=>Dr(i,t.spiny)),blob:hk.map(i=>Dr(i,t.blob)),blobFlat:Dr(gk,t.blob),bat:bk.map(i=>Dr(i,t.bat)),bullet:Dr(ak,t.bullet),cannon:Dr(
ck,t.cannon),coin:ik.map(i=>Or(i,t.coin)),coinHud:Or(dk,t.coin),wing:Dr(lk,t.wing),heart:Or(pm,{K:t.hud[0],R:t.hud[2]}),heartOff:Or(pm,{K:t.hud[0],R:t.hud[4]}),spark:uk.map(i=>Or(i,{W:t.spark})),q:Or(
um,{K:t.block[3]}),qHi:Or(um,{K:t.block[2]})}}s(yk,"makeSprites");var kR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},AR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},el=new Map;function vk(e,t){return el.has(e)||(el.size>300&&el.clear(),el.set(e,t())),
el.get(e)}s(vk,"remember");function Gd(e,t){return vk(`t|${e}|${t}`,()=>{let n=Gr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(kR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Gd,"pixelText");function wk(e,t){return vk(`s|${e}|${t}`,()=>{let n=Gr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=AR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(wk,"smal\
lText");function kk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Gd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Gd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Gd("DEMO PLAY",n.hud[3]),p=Gd("WORLD 1-1",n.hud[1]),h=r-6-u.width;e.frame%70<48&&t.drawImage(u,h,o+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,o+2),r>420&&
l+14+p.width<m-12&&t.drawImage(p,l+14,o+2)}s(kk,"drawHud");var SR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),ER=[[3,3],[20,3],[3,20],[20,20]],CR=[[4,4],[19,4],[4,19],[19,19]],KR=[0,0,1,2,3],NR=[-6,-2,2,6],RR=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Ak={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Td[e],this.spr=yk(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Gr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Gr(n,r),i=o.getContext("2d");{let m=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(SR);for(let y=0;y<r;y++){let b=y/r*m,E=Math.min(
m-1,Math.floor(b)),w=b-E;for(let k=0;k<n;k++){let A=E;E<m-1&&w>.78&&(A=(k+y)%2===0?E+1:E),E<m-1&&w>.9&&(A=E+1-((k+y*3)%4===0?1:0));let v=(y*n+k)*4,S=x[A];g.data[v]=S[0],g.data[v+1]=S[1],g.data[v+2]=S[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let E=-9;E<=9;E++)for(let w=-9;w<=9;w++)w*w+E*E<=81&&(w+4)**2+(E-2)**2>40&&i.fillRect(y+w,b+E,1,1)}}this.stars=[];let l=[];if(t.stars){let m=Math.round(n*r/1500);for(let g=0;g<
m;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((m,g,x,y,b,E)=>{i.fillStyle=E;for(let w=0;w<n;w++){let k=Math.round(g+m*(.5+.5*Math.sin(w*x+b))+m*.35*Math.sin(w*y+b*2));i.fillRect(w,c-k,1,k)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let m=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:m,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Gr(n,r),p=u.getContext("2d"),h=s(m=>m===1||m===2||m===3||m===4||m===6||m===7||m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(p,m.x,m.y);for(let m=0;m<
e.rows;m++)for(let g=0;g<e.cols;g++){let x=e.at(g,m),y=g*24,b=e.oy+m*24;x===1?this.drawGround(p,y,b,!h(e.at(g,m-1)),e.at(g-1,m)===0,e.at(g+1,m)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,m)===0,e.at(g+1,
m)===0,m<e.gTop&&e.at(g,m+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,m)!==5,e.at(g+1,m)!==5):x===8&&this.drawStone(p,y,b)}for(let m of e.pipes)this.drawPipe(p,m.x,m.y,m.h);
for(let m of e.cannons)this.drawCannon(p,m.x,m.y,m.dir);e.flag&&this.drawPole(p,e.flag);for(let m of e.decos)m.type==="bush"&&this.drawBush(p,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,h]of ER)
this.px(e,n.block[3],c.x+p,d+h,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of CR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let h=0;h<u;h++)(h+(o>>3))%6<2&&this.px(e,n.water[1],d+h,p,1,1);for(let h=0;h<
u;h+=1)(h*3+(o>>4))%11===0&&this.px(e,n.water[1],d+h,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=KR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let h=u[p>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(wk(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of NR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||kk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of RR)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var tl=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Bd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Q1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=hs(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Xt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(tl.prototype,J1,X1,Ak);var Sk={id:"platformer",css:[O1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=z1({host:e,canvasEl:r,
makeWorld:s(i=>new tl(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Ld=[Sk];var Ek=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Ck=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Kk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Q};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:30px
40px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${$e};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(-\
-ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${$e};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${$e};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${Q};letter-spacing:.\
12em;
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${$e};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${Q};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${$e};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${Q};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${$e};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${Q};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
ui-stroke-secondary);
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Nk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
cursor:pointer;font:700 18px/.9 ${$e};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function Rk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[rc,Nk,hp,Kk,Ck,...Ld.flatMap(n=>n.css??[]),...e.flatMap(t),Ek].join("")}s(Rk,"composeStyles");var BR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),MR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Bk=/^[a-z][a-z0-9-]*$/,PR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,wi=s(e=>typeof e=="function","isFunction");function TR(e,t=I1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Bk.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!wi(l.Page)&&u.length>
0&&u.every(m=>m?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Mk(l,d,
BR,n,t,p).map(m=>({...m,owner:l.id}))),!wi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of u){let g=`${d} (tab ${m?.id})`;(!Bk.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),wi(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(...Mk(m??{},g,MR,n,t,p||m?.flag!=null).
map(x=>({...x,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!PR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!wi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(wi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(TR,"pageProblems");function Mk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!wi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(Mk,"describe");function _R(e,{events:t,slots:n}){let r=TR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(_R,"wirePages");var fm=_R(om,{events:Ki,slots:Wu});kw(Rk(om));var Pk=fm.pages,mm=s(e=>Pk.find(t=>t.id===e)??null,"pageById");function Tk(e,t=Pk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(Tk,"visiblePages");var IR=xn();function _k(e){let t=IR(e);for(let n of fm.
registers)n(e);for(let{name:n,fn:r}of fm.listeners)t.add(Ki.on(n,o=>{t.active()&&r(o,e)}))}s(_k,"startPages");var Fd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var bs=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],DR=["games","benchmark"],zd=Object.fromEntries(bs.map(e=>[e.id,DR.includes(e.id)?"keep":"delete"])),xm=s(
e=>bs.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function rl(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(rl,"connectionOf");function ym(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(ym,"appProfile");var nl="resetDone",gm=["history","logs","games","benchmark","chats","settings","toolchain"],OR=6e5,bm=s(e=>bs.find(t=>t.id===e)?.label??
e,"label");function Ik(e,t={},n=bs){let r={...e},o={};for(let{id:c}of bs)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(Ik,"settleChoices");function vm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...gm.filter(t).map(n=>({id:n,label:bm(n)})),...t("profile")?[{id:"profile",label:bm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(vm,"resetSteps");
async function GR(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??ke),Eh(
t,e.route)}s(GR,"deleteStudioProfile");async function hm(e,t,n={}){let r=await Ht(e,vh,{part:t,...n},OR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${bm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(hm,"backendPart");function Dk(e){let t=Ge(e,nl);return t&&typeof t=="object"?t:null}s(Dk,"pendingReset");function wm(e){Me(
e,nl,null)}s(wm,"forgetReset");function LR(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===rl(t)}s(LR,"sameInstall");async function km(e){try{return $s(await Ht(e,Cn,{action:"status"},15e3))}catch{
return $s(null)}}s(km,"installIdle");async function Ok({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:l,root:c,version:d,parts:u,owner:p,onStep:h=s(()=>{},"onStep")}){let m=p,g=vm(t),x=new Set,
y=s(()=>xm(u).filter(w=>!x.has(w.id)).map(w=>w.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:l},E=t.profile==="delete";for(let[w,k]of g.entries()){h(w);try{
if(k.id!=="update"&&!x.has("profile")){let A=await Yt(i);if(A.length)throw new Error(jn(A,"reset hermretro"))}if(k.id==="stop")await hm(o,"stop",{parts:g.map(A=>A.id).filter(A=>gm.includes(A))});else if(gm.
includes(k.id))b.deleted+=await hm(o,k.id);else if(k.id==="profile"){let A=pe();await GR(i,p);let v=pe();A===p&&p.profile===ke&&v.profile==="default"&&v.connectionId===p.connectionId&&v.id===p.id+1&&(m=
v),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===ke&&(b.ambient="default"),l&&await hm(l,"links")}else if(l){let A={profile:l.profile,connectionId:n},v=js(e,A),S=Ge(
e,v),N=Ge(e,qo);if(N&&!LR(N,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let C=s(K=>Me(e,v,{at:Date.now(),...K,connectionId:rl(l),profile:l.profile}),
"mark");Me(e,nl,b),b.update=await oa({install:l,pending:S,version:d,root:c,owner:m,studio:!E&&i?{...i,owner:m}:null,busy:s(()=>Yt(E?null:i),"busy"),confirmInstallIdle:s(()=>km(E?l:i??l),"confirmInstal\
lIdle"),mark:C,refused:s(()=>Me(e,v,null),"refused"),remember:s(K=>{kn(e,A,{...K,root:c,from:d})&&Me(e,v,null),Me(e,nl,{...b,update:{kind:"updated",restart:K.restart}})},"remember")}),b.update.kind===
"partial"&&C({...Ge(e,v),error:b.update.error??null})}}catch(A){b.failed={step:k.label,error:String(A?.message??A)},b.deleted+=A?.removed??0,A?.partly&&(x.add(k.id),b.kept=y());break}k.id!=="stop"&&k.
id!=="update"&&(x.add(k.id),b.kept=y())}return b.update&&Me(e,nl,b),b}s(Ok,"runReset");var Am=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Lk="reset",Ud=s(e=>e.typed.trim().toLowerCase()===Lk,"typedReset");function FR(e,t){let n=t[e]??{},r=n.bytes>0?Ct(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(FR,"detail");function zR({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[FR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(_m,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Am,sizing:"equal",value:e.choices[n]})})]},n))})}s(zR,"Choose");function Gk({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:bs.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Ct(r[i].bytes):
"")})]},i))})]})}s(Gk,"Column");function UR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(Gk,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Gk,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:Lk})]}),a(al,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(UR,"Confirm");function jR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(jR,"Steps");function qR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(qR,"versionLine");function WR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Ct(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",qR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(WR,"Done");function $R(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(zR,{reset:e});case"confirm":return a(UR,{reset:e});case"running":return a(jR,{
reset:e});default:return a(WR,{reset:e})}}s($R,"body");function HR(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Ud(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(HR,"footer");var YR={running:"Resetting hermretro",done:"hermretro is reset"};function jd({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(bt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(xt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":YR[e.phase]??"Factory reset hermretro"})}),$R(e),a(It,{className:"cs-rst-foot",children:HR(e)})]})})}s(jd,"ResetDialog");var VR="No studio profile",QR="Not made by hermretro";async function qd(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>lt(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(qd,"profileOn");async function Fk(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(lt),
i=[...new Set([ke,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await qd(l,e);if(c)try{let d=await Ht(c,wt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(Fk,"\
statusOn");async function zk(e){let t;try{t=await Ht(e,eu,{},12e4)}catch(n){throw Ee(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(zk,"readPlan");async function JR(){let e=pe(),t=rl({route:null}),n=ym(),r=await Fk(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,l=o.profile?.studio??{},c=!!(o.profile?.is_studio||l.exists&&l.ours&&l.installed),d=c?i.profile===ke?i:await qd(ke,t):null;if(c&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await zk(u),h=!c&&!!l.exists;if(d&&!p.parts.profile?.ours){let w=await Fk(t,n,[ke]);if(!w)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,h=!0,{status:o,answered:i}=w,u=i,p=await zk(u)}let m=o.plugin?.installed_in??null,g=m?.linked?null:m?.profile??null,x=g?await qd(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await Ht(x,eu,{},12e4).then(w=>!!w?.ok,()=>!1):!1,b=d?null:h?QR:VR,E=!!m?.linked||m?.profile===
ke;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(E?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof F.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(JR,"readContext");function Wd(e){let t=ze(),[n,r]=R(()=>{let E=Dk(e);return E?{phase:"done",summary:E}:{phase:"closed"}}),[o,i]=R(zd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,h=xm(p?.parts),m=Ik(o,
p?.locked,h);_(()=>{if(n.phase!=="loading")return;let E=!0;return JR().then(w=>E&&r({phase:"choose",context:w}),w=>E&&r({phase:"failed",error:String(w?.message??w)})),()=>{E=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let E=n.summary?.install;E&&Ht(E,wt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(k=>({...k,version:w.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let E=vm(m.choices);r(k=>({...k,phase:"running",steps:E,step:0})),Pn(!0);let w;try{w=await Ok({ctx:e,choices:m.choices,...p,onStep:s(k=>r(A=>({...A,step:k})),"onStep")})}finally{
Pn(!1),m.choices.toolchain==="delete"&&(bl(),t.resetQueries({queryKey:Po}))}r(k=>({...k,phase:"done",summary:w}))},"run"),y=s(()=>{n.phase!=="running"&&(wm(e),i(zd),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{c(!0);try{let E=n.summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(E&&rl({route:null})!==E||w&&ym()!==w)throw new Error("Hermes is on another connection now.");
let k=pe(),A=await qd(w,E);if(!A)throw new Error("The gateway is unavailable.");let v=await Yt(A);if(v.length)throw new Error(jn(v,"restart"));let S=await km(A);if(S)throw new Error(S);if(k!==pe())throw new Error(
"The active Hermes profile changed.");await F.restartGateway()===!0&&wm(e)}catch(E){F.notify({kind:"error",message:`The gateway did not restart: ${String(E?.message??E)}`})}finally{c(!1)}},"restart");
return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:u,choose:s((E,w)=>{u(""),i(k=>({...k,[E]:w}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(zd).
map(E=>[E,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(E=>({...E,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(E=>({...E,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof F.restartGateway=="function",restarting:l,restart:s(()=>{b()},"restart")}}s(Wd,"useReset");function Uk({ctx:e}){let t=Wd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Fd}),a(Cp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Bm,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(jd,{reset:t})]})}s(Uk,"SettingsPage");var jk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var qk={hermes:jk};var $k="background",$d=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Wk=ye(null);function XR(e){let t=Ge(e,$k);return $d.some(n=>n.id===t)?t:$d[0].id}s(XR,"storedLook");function Hd(e){
let t=oe(Wk)??XR(e),n=_e(r=>{e.storage.set($k,r),Wk.set(r)},[]);return[t,n]}s(Hd,"useLook");var Yd=new Map(Ld.map(e=>[e.id,e]));function ZR(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(m=>m.nodeType===1&&(m.matches?.(l)||m.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}s(ZR,"browserEnv");function Hk({background:e,shown:t}){let n=I(null);return de(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:ZR(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(Hk,"BackgroundSlot");var eB=1230;function Yk({id:e}){let t=I(null),[n,r]=R(0);return de(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/eB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Hk,{background:Yd.get(e),shown:!0})})})}s(Yk,"BackgroundPreview");function Vk({ctx:e}){let[t]=Hd(e),[n,r]=R(qu),o=t==="blank"?null:n,[i,l]=R([]);de(
()=>{let d=s(()=>r(qu()),"update");return d(),Fg(d)},[]),o&&!Yd.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Yd.has(o)&&!i.includes(o)?[...i,
o]:i;return de(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Hk,{background:Yd.get(d),shown:d===o},d))}s(Vk,"BackgroundLayer");var tB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ol({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(ol,"row");function gn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ol({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(gn,"choiceR\
ow");function sl({on:e,set:t,...n}){return gn({...n,choices:tB,current:e,choose:t})}s(sl,"toggleRow");function _t({run:e,...t}){return{...ol(t),open:e??null}}s(_t,"actionRow");function ko({screen:e,...t}){
return{...ol(t),screen:e}}s(ko,"screenRow");function En(e){return ol(e)}s(En,"infoRow");function Qk({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?gn(
{...c,choices:o,current:i,choose:l}):{};return{...ol(c),title:n,picked:e,pick:t,verb:r,change:d}}s(Qk,"itemRow");function xs({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=ze(),d=i?.[t],u=s(async p=>{let h=await ve(dl,{key:t,value:p}).catch(m=>({ok:!1,error:tt(m,"change this sett\
ing")}));if(!h?.ok){F.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:ln})},"set");return r?
sl({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?En({id:t,label:n,gap:o}):sl({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(xs,"useHermesSetting");var nB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function rB(e){let t=ar(e)?[]:lr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:_o("")},...t]}s(rB,"efforts");function oB({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=Rl(e),l=r.flatMap(c=>c.models.map(d=>Qk({id:`${c.slug}:${d}`,label:Es(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(oB,"useModelRows");var sB={title:"Model",useRows:oB};function iB({ctx:e,studio:t}){let[n,r]=Au(),o=Rl(e),i=xs({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[gn({id:"start",label:"Start with",choices:nB,current:n,choose:r}),ko({id:"model",label:"Model",value:o.pick.model?Es(o.pick.
model):"",screen:sB}),o.effortOpen?gn({id:"effort",label:"Effort",choices:rB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):En({id:"effort",label:"Effort"}),o.fastOffered&&sl({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(iB,"useGameRows");var Jk={id:"game",label:"Game",useRows:iB};var Em="HermRetro Recorder",aB="https://github.com/HermRetro/hermretro-recorder",Xk={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},Sm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Zk(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=I(null),
c=I(!1);async function d(u,p){let h=l.current;if(!(c.current||!h)){c.current=!0,r(!0);try{let m=await at(h,xh,{action:u,reviewed:p},18e4);if(h!==l.current)return;t(m.plan),u==="prepare"?i(m.plan):u===
"verify"&&["installed","update"].includes(m.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(m){h===l.current&&nt(h)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:m.message}))}finally{c.current=!1,h===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:pe(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Zk,"useRecorder");function lB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Zk(),[l,c]=R(!1),d=t?.release&&Sm[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{c(x),o("prepare")},"ask"),h=l?"Uninstall":r&&Sm[r.state],m=l?r?.installed:r?.release,g=h&&m&&a(
Ho,{title:`${h} ${Em} ${m.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":h,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&En({id:"\
version",label:"Version",value:u}),En({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),En({id:"status",label:"Status",value:Xk[t?.state]??"…"}),d&&_t({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&_t({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&_t({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),_t({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(aB)},"run")})],dialog:g}}s(lB,"useRecorderRows");var cB={title:Em,useRows:lB};function dB(){let{plan:e}=Zk(),t=e?.release&&Sm[e.state]||
Xk[e?.state]||"…";return{rows:[ko({id:"recorder",label:Em,value:t,screen:cB})]}}s(dB,"useRows");var eA={id:"external",label:"External",useRows:dB};var uB=["loading","choose","confirm"];function Cm(e){_(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(Cm,"useNotifyError");function pB(){let e=Vo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=ma(n?t:null);Cm(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>En({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let h=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(En({id:"providers",label:"Connected providers",value:h}))}return{start:u.length,
rows:[...u,_t({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),_t({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(pB,"useProvidersRows");var fB={title:"Provider\
s",useRows:pB};function mB(){let e=Vo({checks:!1});return Cm(e.error),{rows:[],below:a(da,{binding:e.binding.current})}}s(mB,"useImageRows");var hB={title:"Image generation",useRows:mB};function gB({reset:e}){
let t=s(()=>Ud(e)&&e.run(),"go");return a(Ho,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Ud(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(gB,"TypeReset");function bB({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);
return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>uB.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>gn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Am,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),_t({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),_t({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(gB,{reset:n})}}s(bB,"useResetRows");var xB={title:"Re\
set",useRows:bB};function yB({removal:e}){return a(Ho,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:tc})})}s(yB,"RemoveDialog");function vB({studio:e}){let t=Vo({checks:!1}),n=I(null),r=nc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return Cm(t.error),{rows:[En({id:"version",label:"Version",value:e.
status?.plugin?.version??""}),i&&ko({id:"providers",label:"Model providers",gap:!0,screen:fB}),i&&ko({id:"images",label:"Image generation",screen:hB}),_t({id:"tools",label:"Game tools",value:l?"Repair":
o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),gr(o)&&_t({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),
i&&_t({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),ko({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:xB})],dialog:r.state===
"confirm"&&a(yB,{removal:r})}}s(vB,"useStudioRows");var tA={id:"studio",label:"Studio",useRows:vB};var wB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],kB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],AB=Wr.map(e=>({id:e,label:_l(e)}));async function SB(e){let t=await Gt(wh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await un(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(SB,"openSkinsFolder");function EB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(EB,"SkinArt");function CB({ctx:e,studio:t}){let[n,r]=Hi(e),o=we({queryKey:[H,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(Ln,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=dn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[gn({id:"view",label:"View",choices:wB,current:n.view,choose:s(d=>r({view:d}),"choose")}),gn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),gn({id:"scale",label:"Scale",choices:AB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),gn({id:"panel",label:"Playtest panel",choices:kB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),_t({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{SB(e)},"run")})],beside:a(EB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(CB,"usePlayerRows");var KB={id:"player",label:"Player",useRows:CB};function NB({ctx:e}){let[t,n]=Hd(e);return{rows:[gn({id:"background",label:"Background",choices:$d,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(Yk,{id:t},t)})}}s(NB,"useLookRows");var RB={id:"look",label:"Look",useRows:NB};function BB({ctx:e,studio:t}){
let n=t.deviceSetup,r=ca(t.status?.deps?.device_cli);return{rows:[xs({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),_t({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),_t({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(wn.quickstart)},"run")})],dialog:n.dialog}}s(BB,"useChromaticRows");var MB={id:"chromat\
ic",label:"Chromatic",useRows:BB};function PB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[xs({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),xs({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),xs({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(PB,"useLabsR\
ows");var TB={id:"labs",label:"Labs",useRows:PB},nA=[Jk,KB,RB,MB,eA,tA,TB];var _B=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function oA(e,t=!1,n=!1){return _B.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(oA,"footHints");function IB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(IB,"Value");var rA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function sA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return de(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:rA(["Enter"," "]),onKeyUp:c===
t?void 0:rA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(IB,{row:l})]},l.id)])})}s(sA,"OptionRows");var Vd=-1;function DB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(DB,"nextTab");function OB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:h,onRun:m,onHover:g,onLeave:x}){let{rows:y,beside:b,below:E,dialog:w,start:k=0}=e.useRows({ctx:t,studio:n,back:p}),A=y.filter(Boolean).map((M,U)=>{let T=M.screen?()=>h(M.screen):M.open,B=M.change&&
(P=>{N(U),M.change(P)});return{...M,change:B,open:T&&(()=>{N(U),T(),m()})}}),v=u?o:o==null?k:Math.max(0,A.findIndex(M=>M.id===o)),S=A[v],N=s(M=>{i(u?M:A[M]?.id),c(!0)},"point"),C=s(M=>Math.max(u?Vd:0,
Math.min(A.length-1,v+M)),"next"),K=s(M=>C(M)!==v&&N(C(M)),"move");return d.current=(M,U)=>{if(M==="Escape")p();else if(l)if(M==="ArrowUp")K(-1);else if(M==="ArrowDown")K(1);else if(M==="ArrowLeft"||M===
"ArrowRight"){let T=M==="ArrowLeft"?-1:1;v===Vd?u(T):S?.change?.(T)}else if(M==="Enter"&&U)(S?.pick??S?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(sA,{at:l?v:null,onHover:s((M,U)=>{N(M),g(U)},"onHover"),onLeave:s(
M=>{c(!1),x(M)},"onLeave"),onPoint:N,rows:A}),b&&a("div",{className:"cs-opt-aside",children:b}),E]}),a("div",{className:"cs-opt-foot",children:oA(A,!!u,!l).map(([M,U])=>f("span",{children:[a("kbd",{children:M}),
U]},U))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(M=>M.stopPropagation(),"onKeyDown"),children:w},"dialog")]}s(OB,"OptionsBody");function GB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(GB,"Title");function iA({ctx:e,studio:t,
onClose:n,tabs:r=nA}){let[o,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),h=I(null),m=I(null),g=I(!1),x=I(!1),y=I(null),b=r.find(C=>C.id===o),E=d.at(-1);_(()=>{let C=h.current,
K=C.ownerDocument,M=K.activeElement,U=new K.defaultView.MutationObserver(()=>{let T=K.activeElement;(T===K.body||C.contains(T)&&T.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return U.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{U.disconnect(),M?.focus?.({preventScroll:!0})}},[]),_(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let w=s((C,K)=>{i(C),c(K),k(!1),h.current?.focus?.({preventScroll:!0})},"pick"),k=s(C=>p(K=>({...K,lit:C})),"setLit"),A=s(C=>p(K=>({...K,screens:C(K.screens)})),"setScreens"),v=s(C=>{let K=!g.
current;p(M=>{let U=C(M.screens);return U===M.screens?M:{screens:U,lit:K}})},"turn"),S=E?{at:E.at,onBack:s(()=>v(C=>C.at(-1)?.key===E.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>A(K=>[...K.slice(0,-1),{
...K.at(-1),at:C}]),"setAt"),view:E}:{at:l,onBack:n,onTab:s(C=>w(DB(r,o,C),Vd),"onTab"),setAt:c,view:b};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=x.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,x.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&m.current?.(C.key,C.target===C.currentTarget)&&(k(!0),C.preventDefault(),C.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||bp(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
a(GB,{screens:d}),a(OB,{...S,bar:E?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===Vd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===o,onClick:s(()=>w(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:m,lit:u,onHover:s(C=>{let K=h.current?.querySelector("button:focus");K&&!C.contains(
K)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:s(C=>{let K=C.ownerDocument.activeElement;K===y.current&&C.contains(K)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>v(K=>[...K,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:k,studio:t},E?d.map(C=>C.title).join("/"):o)]})})}s(iA,"OptionsMenu");function aA({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(aA,"SettingsButton");function Km({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=u.current?.getBoundingClientRect();p&&p.left<h.left?u.current.scrollLeft-=h.left-p.left:p&&p.right>h.right&&(u.current.scrollLeft+=p.right-h.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Dt,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:h,Badge:m})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[h,m?a(m,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&c?a(dp,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(aA,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Km,"StudioNav");function lA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Rn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ee(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ee(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Rn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(Eo),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(pg,{command:Lm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(lA,"NotRunning");function LB(e,t){let n=Ge(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(LB,"storedTab");function FB({page:e,shell:t}){let[n,r]=R(()=>LB(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Me(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(FB,"TabbedPage");function Nm({page:e,shell:t}){return Array.isArray(e.tabs)?a(FB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(Nm,"PageView");var zB=["failed","running","done"];function cA({reset:e}){return zB.includes(e.phase)&&[a("style",{children:Fd},"style"),a(jd,{reset:e},"dialog")]}s(cA,"ResetRun");var dA=s(e=>[ln[1],Po[1]].includes(e.queryKey[1]),"backendQuery");async function uA(e,t,n){if(!n())return;let r=pe(),o=Sh({rescan:!0}),i=s(()=>ut()===o,"current");if(await e.invalidateQueries({queryKey:[
H],predicate:dA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&an(r,c.route,
d)&&yl(r,c),"routeCurrent");e.prefetchQuery(su(l.data)),Gu(e,c,u)}e.invalidateQueries({queryKey:[H],predicate:s(c=>!dA(c)&&c.queryKey[1]!=="player","predicate")})}}s(uA,"refreshStudio");function Rm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Cu():null}}s(Rm,"pageVisit");function pA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=Kp(e),o=r.workspace,i=bu(o,r.awaiting),l=fe(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Oh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ls.Provider,{value:c.backend==="ok",children:a(wl.Provider,{value:c.canOpenPlayer,children:a(UB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(pA,"StudioPage");function UB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=ze(),[l,c]=R(()=>{let Be=Ge(e,"page","build");return Rm(mm(Be)?Be:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:h,gateway:m,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||h.isFetching,E=u==="ok",w=Bp({backend:u,doctor:h,status:x}),k=ut(),A=E?x.data.via_profile??null:null,v=E?!A&&
!!x.data.profile?.is_studio:null;de(()=>{v!==null&&Ch(k,v)},[k,v]);let S=I(null);(S.current===null||x.data&&!x.isFetching)&&(S.current=D1(x.data));let N=Tk(S.current),C=N.find(Be=>Be.id===d)??N[0],K=C.
id,M=fe(()=>K===d&&l.workspace===t.workspace?l:Rm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);de(()=>{E&&M!==l&&c(Be=>Be===l?M:Be)},[E,M,l]);let{buildSelection:U,buildPending:T,buildPlayer:B,visit:P}=M,
z=_e(Be=>{c(ot=>ot.page==="build"&&ot.visit===P?Be(ot):ot)},[P]),G=_e(Be=>{z(ot=>ot.buildSelection===Be?ot:{...ot,buildSelection:Be})},[z]),D=s(Be=>{z(ot=>({...ot,buildPending:Be(ot.buildPending)}))},
"changeBuildPending"),q=!!x.data?.hardware_enabled,$=E&&(!!(h.data||h.verified)||h.isError),[W,le]=R(null),Y=I(null),V=!!W&&W.session===o.data?.session&&W.installation===o.data.installation&&W.owner===
o.binding?.owner&&W.revision===o.binding.revision,re=Qo(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{W&&(!V||!re)&&le(null)},[W,V,re]);
let ee=re||o.state!=="ready"&&!o.buildReady&&!o.reconciling,te=V?"emulator":"build",ge=w.find(Be=>Be.id==="toolchain"),ue=E&&ge?.state==="todo",L=o.state==="ready"&&E,Z=Sp({ctx:e,enabled:L,polling:L&&
ue}),se=gp({ctx:e,installing:Z.starting||Z.busy,installError:Z.updateBlock,confirmInstallIdle:Z.confirmIdle,running:L,status:x}),Re=Io(E?Gt:null);Pp({doctor:h,install:Z,setPolling:r,studioActive:L,toolchainStep:ge});
let Se=s((Be,ot=null)=>{if(!N.some(Lr=>Lr.id===Be))return;let Ao=s(()=>{c(Lr=>Be===Lr.page&&ot===null?Lr:Rm(Be,Lr.visit+1,t.workspace,ot)),Me(e,"page",Be)},"visitPage");B&&(Be!==d||ot!==null)?B.leave(
Ao):Ao()},"go"),Ze=I(Se);Ze.current=Se,_(()=>Gh((Be,ot)=>Ze.current(Be,ot)),[]);let ne=I(null);de(()=>{if(!o.arrived)return;let Be="buildHandoff:"+o.data.installation,ot=o.data.session;ne.current===Be+
ot||Ge(e,Be)===ot||(ne.current=Be+ot,Me(e,Yr(t,"buildSelected"),"new"),Me(e,Be,ot),Ze.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let he=s(()=>uA(i,x,g),"refresh"),ae=Su(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:K,buildPlayer:B}),{pageLive:ce,frameRef:be,readMetadata:We,retainingBuild:Je,actionsReady:Ie,canUseBackend:X,canHandoff:xe,canMovePlayer:Ue}=ae,[De,
Oe]=R(!1),rt=String(oe(yn).id),At=!ee&&De,me=Wd(e),vt=no(e,{options:!0,softwareOnly:!0,visible:At}),Ce=Uu({...ae,returning:o.returning,canOpenPlayer:p,ctx:e,gated:ee,go:Se,isCurrentGateway:g,optionsOpen:De,
page:K,running:E}),ie=Je||!E&&Ce.playerVisible,Ve={ambientStudio:!!v,draftFocus:Y,preparing:re?o.data:null,setupModel:o.setupModel,ctx:re||K==="build"?t:e,page:K,go:Se,refresh:he,refreshing:b,backend:u,
doctor:h,gateway:m,status:x,viaProfile:A,install:Z,pluginUpdate:se,hardwareOn:q,buildSelection:U,buildPending:T,buildPlayer:B,retainingBuild:Je,changeBuildPending:D,selectBuild:G,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[H,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(Be=>({id:Ce.game.id,reload:Be.reload+1})),"reload"),refresh:s(()=>{he(),Ce.setEmu(Be=>({id:Be.id,reload:Be.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
Be=>!Be),"toggleCaptures")}},Xe=!ee&&(E||ie),Ne=fe(()=>({key:ae.playerTarget,actionsReady:Ie,canUseBackend:X}),[ae.playerTarget,Ie,X]),Qe=E?null:a(lA,{backend:u,gateway:m,onRefresh:he,refreshing:b,status:x},
"off"),Fe=Xe?a(mr.Provider,{value:Ne,children:a(Nm,{page:C,shell:Ve},K==="build"?K+t.workspace:K)},"page"):re?V?a(xp,{flow:o,ctx:e},o.data.session):a(Nm,{page:mm("build"),shell:Ve},"draft"):ee?a(Ep,{flow:o,
ctx:e},"first-run"):Qe,Te=re?V?"flush":"build":ee?"cs-fr-pad":Xe?C.pad??null:null,bn=L&&$&&!ee?w.find(Be=>!Be.complete):null,ki=Xe&&C.OverPlayer?a(C.OverPlayer,{shell:Ve},"over"):null,Ai=Ce.showPlayerStage||
Ce.frameKey?ce?a(Mn,{ctx:e,frameKey:Ce.frameKey,frameRef:be,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:ki},"player"):Ce.onEmulator?a(fr,{onBring:s(()=>Lt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${At?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":re?te:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${qk.hermes}")`,"--cs-cart":Re?`url("${Re.cart}")`:void 0},children:[a(bd,{},"style"),!ee&&a(mp,{update:se},"update-dialog"),a(cA,{reset:me},"reset-run"),re?a(Km,{pages:N.filter(Be=>["build",
"games","emulator"].includes(Be.id)),nav:{page:te},progress:a(Jl,{flow:o,onBuild:V?()=>le(null):null},o.data.operation),onGo:s(Be=>le(Be==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(Km,{nav:{page:K,playing:!!(Ai&&Ce.game&&Ce.player.data?.url)},onGo:s(Be=>{Oe(!1),Se(Be)},"onGo"),onRefresh:he,progress:o.
buildReady?a(Jl,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!De&&h.verified&&h.refetch(),Oe(Be=>!Be)},"toggle"),menu:De?a(iA,{ctx:t,onClose:s(()=>Oe(!1),"onClose"),studio:{games:Ce.gameList,
read:We,ready:Ie,scope:ae.metadataScope,status:x.data,statusKey:y,reset:me,deviceSetup:vt}},rt):null},pages:N,update:se,viaProfile:A},"nav"),f("div",{className:Te?`cs-pad ${Te}`:"cs-pad",inert:At||void 0,
children:[a(Vk,{ctx:e},"background"),bn?a(Mp,{step:bn},"repair"):null,a(Xp.Provider,{value:S.current,children:Fe}),ee?null:Ai,!ee&&Te&&xe&&Ce.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:Ve,canMovePlayer:Ue},
"side"):null,!ee&&ie?Qe:null,Te?null:a(fg,{ctx:e},"foot")]},"pad")]})})}s(UB,"StudioContents");var Yie={id:H,name:"hermretro",register(e){Dh(e),_k(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(Uk,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Pm,data:{
path:ys},render:s(()=>a(pA,{ctx:e}),"render")},{id:"nav",area:Im,order:60,data:{codicon:"game",label:"HermRetro",path:ys}},{id:"open",area:Mm,data:{id:`${H}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(ys),"run")}}])}};export{Yie as default};
