/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 5f3f3c748be88aa7183b71c97659fce4c0691e070d6f25c46398e6e586fdb4da
 * body: sha256 519f607600a98176010848b2cd4c98f0402fbe7452dceed6c32855357759c521
 */
var cS=Object.defineProperty;var s=(e,t)=>cS(e,"name",{value:t,configurable:!0});import{atom as be,Button as j,Codicon as D,CopyButton as wl,Dialog as xt,DialogContent as yt,DialogFooter as zt,DialogHeader as mt,DialogTitle as ht,host as L,Input as kl,ListRow as ah,MessageTextContent as qi,
PALETTE_AREA as lh,randomUuid as pr,ROUTES_AREA as ch,SandboxedFrame as dh,ScrollArea as HP,SegmentedControl as uh,SIDEBAR_NAV_AREA as ph,Tip as Ut,ToolsetConfigPanel as fh,useQuery as we,useQueryClient as je,
useTheme as mh,useValue as le}from"@hermes/plugin-sdk";import{createContext as _t,createElement as YP,memo as ro,useCallback as Le,useContext as Qe,useEffect as _,useId as Al,useLayoutEffect as ue,useMemo as ge,
useRef as O,useState as K,useSyncExternalStore as hh}from"react";import{Fragment as Ie,jsx as a,jsxs as f}from"react/jsx-runtime";var $="hermretro",Is="/hermretro",It="demo",qo={id:It,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",gh=`hermes plugins enable ${$}`,bh=`/settings?tab=plugins&agent=${$}&profi\
le=${ke}`,jo=`/capabilities?tab=plugins&plugin=${$}`,_e="HermRetro";function oo(e="accounts",t=ke,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(oo,"providerSettings");function dS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(c){console.error(`[hermretro] a listener of "${r}" failed:`,c)}}}}s(dS,"createEv\
ents");var ji=dS(),Ds=s((e,t)=>ji.on(e,t),"on"),fr=s((e,t)=>ji.emit(e,t),"emit");function An(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let c=s(()=>e===i,"active");return n.onDispose?.(()=>{c()&&(e=null,t(i),r?.())}),{active:c,add(l){typeof l=="function"&&i.push(l)}}}}s(An,"createRegistration");var Ae=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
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
ugin.${$}.status`,studio_profile:`plugin.${$}.studio_profile`}),xh=Ae.asset,yh=Ae.asset_info,Sl=Ae.asset_restore,vh=Ae.assets,wh=Ae.benchmark,kh=Ae.benchmark_batch_delete,Ah=Ae.benchmark_compare,Sh=Ae.
benchmark_cover,Eh=Ae.benchmark_export,Ch=Ae.benchmark_keep,Nh=Ae.benchmark_lineup_delete,Kh=Ae.benchmark_lineup_save,Rh=Ae.benchmark_play,Bh=Ae.benchmark_prompt_delete,Ph=Ae.benchmark_prompt_save,Mh=Ae.
benchmark_rate,Th=Ae.benchmark_run,El=Ae.benchmark_run_start,_h=Ae.benchmark_run_stop,Ih=Ae.benchmark_runs,Dh=Ae.benchmark_setup_save,Oh=Ae.benchmark_timeline,ku=Ae.benchmark_transcript,Au=Ae.build,Gh=Ae.
build_restore,Lh=Ae.builds,Fh=Ae.capture_image,zh=Ae.captures,Os=Ae.device_install,Su=Ae.device_software,Wi=Ae.doctor,Vn=Ae.first_run,Uh=Ae.game_build_status,qh=Ae.game_check_updates,Wo=Ae.game_contributions,
Hi=Ae.game_delete,Gs=Ae.game_go_back,jh=Ae.game_image,mr=Ae.game_inspect,qt=Ae.game_install,Eu=Ae.game_jobs,Ho=Ae.game_share,Qn=Ae.game_share_setup,Wh=Ae.game_thumb,$i=Ae.game_update,tM=Ae.game_updates,
Hh=Ae.games,_n=Ae.install,$h=Ae.page_art,Jn=Ae.player,Cl=Ae.plugin_setting,Nl=Ae.presentations,Yh=Ae.recorder,Vh=Ae.releases,Yi=Ae.remove_tools,Qh=Ae.reset,Cu=Ae.reset_plan,Jh=Ae.skins_folder,Nt=Ae.status,
Kl=Ae.studio_profile;var uS=An(),$o,pS=0,Rl,ct=be(0),Yo=be(0),Ls=new Map,hr=new Map;function Zh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Zh,"newDiscovery");function Fs(){try{
return L.state.profile?.get?.()??null}catch{return null}}s(Fs,"activeProfile");var mn=s(()=>L.activeConnectionId?.()??L.state.connectionId?.get()??null,"ambientConnection");function pe(){let e=mn(),t=Fs();
if($o?.connectionId!==e||$o?.profile!==t){let n=$o,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?Ls.set(n.key,o):Ls.delete(n.key)}$o=
{connectionId:e,profile:t,key:r,id:++pS,stamp:Symbol(),discovery:Zh(Ls.get(r))},n&&Rl?.(n)}return $o}s(pe,"routingVisit");var Sn={get:pe,listen(e){let t=L.state.connectionId?.listen?.(e),n=L.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Xh(e,t){Rl=t;let n=uS(e,()=>{let r=$o;$o=void 0,Rl=void 0,Ls.clear();for(let{pending:o}of hr.values())for(let i of o)i();hr.clear(),r&&t(r)});n.add(L.state.
connectionId?.listen?.(pe)),n.add(L.state.profile?.listen?.(pe))}s(Xh,"watchRouting");var ft=s(()=>pe().discovery,"currentRouting");function eg({owner:e=pe(),rescan:t=!1}={}){if(e!==pe())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Zh(null,t?0:r,n),Rl?.(e),e.discovery}s(eg,"forgetRoute");var Nu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Bl=s((e,t)=>Nu(t?.connectionId??
e.connectionId,at(t)??e.profile),"targetRouteKey"),Pl=s((e,t)=>(hr.get(e)?.deletedAt??0)>t,"deletedAfter"),hn=s((e,t,n=0)=>!Pl(Bl(e,t),n),"routeStillPresent");async function Vi(e,t,n={},r,o=ct.get()){
let i=Bl(e,t),c=s(()=>!Pl(i,o),"stillPresent");if(!c())return{stillPresent:c,revision:o};let l=hr.get(i)??{deletedAt:0,pending:new Set};hr.set(i,l);let{promise:d,resolve:u}=Promise.withResolvers();l.pending.
add(u);let p;try{let m={...n,sync:!1},h=gt(t,Nt,m,r);p=await Promise.race([h,d])}catch(m){if(c())throw m}finally{l.pending.delete(u),!l.deletedAt&&!l.pending.size&&hr.get(i)===l&&hr.delete(i)}return{data:p,
stillPresent:c,revision:o}}s(Vi,"readRouteStatus");function gt(e,t,n,r,o){return e?o!==void 0?L.requestProfile(e,t,n,r,o):r===void 0?L.requestProfile(e,t,n):L.requestProfile(e,t,n,r):r===void 0?L.request(
t,n):L.request(t,n,r)}s(gt,"requestRoute");function tg(e,t){let n=pe(),r=Nu(t?.connectionId??e.connectionId,at(t)??ke),o=hr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=ct.get()+1,hr.set(r,o);let i=s(
(l,d)=>l?.route&&Nu(l.route.connectionId??d,l.profile)===r,"matches");for(let[l,d]of Ls)i(d)&&Ls.delete(l);let c=n.discovery;i(c.selection,n.connectionId)&&(c.selection=null),c.scannedAt=0;for(let l of o.
pending)l();ct.set(o.deletedAt)}s(tg,"forgetDeletedStudio");var Zn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function ng(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Yo.set(Yo.get()+1))}s(ng,"setAmbientStudio");function ut(){let{selection:e,ambientStudio:t}=ft();
return e?.profile===ke?e:t||Fs()===ke?{route:null,profile:null}:null}s(ut,"studioTarget");var Bt=s(()=>ut()?.route?.connectionId??mn(),"studioConnection"),rg=3e4;function at(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(at,"routeProfile");async function fS(e,t){if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="function")return[];let n=await L.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(at(o)===ke)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(fS,"profileRoutes");async function*og(e,t,n){
let r=ct.get(),o=new Set;for(;t();){let i=ct.get(),c=await fS(e,t),l=n?c.filter(d=>at(d)===ke):c.filter(d=>(d?.profile??at(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of l){if(!t())return;let u=Bl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Vi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:at(d),stillPresent:m,revision:r})}catch{}if(n&&!Pl(u,r))return}}if(!l.some(d=>Pl(Bl(e,d),i)))return}}s(og,"probeRoutes");async function Ku(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Ku(e),"resume")}}s(Ku,"nextCandidate");function sg(e,t){return Ku(og(e,t,!1))}s(sg,"findRoute");function ig(e,t){return Ku(og(e,t,!0))}s(ig,"readStudioRoute");var Ml=be(0),Tl=s(()=>Ml.set(Ml.get()+1),"toolsChanged"),Vo=15e4;function Qo(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||at(e.route)===ke))}s(Qo,"verifiedStudio");function ag(e){if(!Qo(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?ke:null,c=n?.connectionId??t.connectionId,
l=s(d=>t===pe()&&r===ct.get()&&d===ft(),"current");return{key:JSON.stringify([t.id,r,i,c,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([c,i??t.
profile]),current:l,request:s((d,u)=>gt(n,d,u),"request"),async status(d,u){if(!l(d))return null;let p=await Vi(t,n,{sync:!1},void 0,r);if(!u()||!l(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:c};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(ag,"returningStudio");var Ol=_t(()=>!0);function Ne(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ne,"describeRequestError");var lg=be(
null);function dg(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Fs(),connectionId:mn()}}s(dg,"backendTarget");async function Ru(e,t,n,r,o=null,i=null){let c=dg(
o,i);return t===Nt?{...await Vi(e,o,n,r),profile:i,target:c}:{data:await gt(o,t,n,r),profile:i,target:c}}s(Ru,"requestBackend");function ln(e,t={},n){let r=pe(),o=r.discovery;return ug(r,o,()=>ft()===
o,e,t,n)}s(ln,"callBackend");function cg(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(cg,"keepFallbackProbe");async function mS(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<rg)return;t.scannedAt=Date.now(),cg(t,sg(e,()=>ft()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){cg(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(mS,"discoverFallback");async function ug(e,t,n,r,o,i){let c=t.selection;if(c?.profile===ke)try{return await Ru(e,r,
o,i,c.route,c.profile)}catch(d){if(!Ne(d).notLoaded||!n()||t.selection!==c)throw d;t.selection=null}let l=t.selection;try{let d=await Ru(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===l&&
(t.selection=null),r===Nt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ne(d).notLoaded||!n()||!t.selection?.route&&(await mS(e,t,n,l),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await Ru(e,r,o,i,u.route,u.profile)}catch(p){throw Ne(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(ug,"callDiscoveredBackend");async function hS(e,t,n){let{data:r,profile:o,
target:i,stillPresent:c,revision:l}=await ug(e,t,n,Nt,{});if(!n())return null;if(c()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){let u=t.adoption??=
{first:ig(e,()=>ft()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:p.route,profile:ke}),t.selection.route===p.route))return{data:{...p.data,via_profile:ke,doctorTarget:dg(p.route,ke)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:c,revision:l}}s(hS,"fetchStatus");var gn=[$,"status"],Jo=[$,"doctor"],gS=An(),_l;
function Bu(e,t){return!t?.doctorTarget||hn(e,t.doctorTarget.route,t.routeRevision)}s(Bu,"statusTargetPresent");function Il(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(Il,"statusMatchesSelection");function pg(e){Xh(e,n=>{_l?.cancelQueries(
{queryKey:gn,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),gS(e,()=>{_l=void 0}).add(ct.listen(()=>{_l?.invalidateQueries({queryKey:gn,predicate:s(({queryKey:n,state:r})=>!Bu(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(pg,"startBackend");function Dl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(Dl,"\
cancelQuery");async function bS(e,t,n,r){let o=pe();if(o.profile!==t||o.connectionId!==n)return Dl(e),null;let i=o.discovery,c=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),l=c?.promise,
d=s(()=>ft()===i&&(!l||c.promise===l&&c.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await hS(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(bS,"fetchStatusForQuery");async function Zo(e,t,n){
if(!t())return Dl(e),null;try{let r=await n();return t()?r:null}finally{t()||Dl(e)}}s(Zo,"fetchWhileCurrent");async function xS(e,t){if(e?.route)return L.requestProfile(e.route,Wi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Zo(t,()=>e.profile===Fs()&&e.connectionId===mn(),()=>L.request(Wi,{},6e4))}s(xS,"fetchDoctor");function Pu(e,t=Fs()){let n=e?.doctorTarget;return{queryKey:[
...Jo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>xS(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(Pu,"doctorQueryOptions");function yS(e,t,n,r){let o=s(({state:c})=>Math.max(c.dataUpdatedAt,c.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:gn}).filter(({queryKey:c})=>c[3]===t&&c[4]===n&&c[5]===r?.key).sort((c,l)=>o(l)-o(c))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(yS,"lastStatus");function fg({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let c=je();_(()=>{_l=c},[c]);let l=le(L.state.gateway);le(L.state.connectionId??lg),le(L.state.
profile??lg),le(ct);let d=pe(),{connectionId:u,profile:p}=d,m=le(L.state.focusedSessionId),h=l==="open",g=s(()=>d===pe(),"isCurrentGateway"),x=[...gn,m??null,p,u];o&&x.push(o.key);let y=we({queryKey:x,
queryFn:s(P=>bS(P,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(P=>e?4e3:o&&P.state?.data?.ok&&!P.state.error?Vo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>yS(c,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,A=!!b?.ok,v=b?.doctorTarget,S=s(()=>g()&&n&&h&&A&&!y.isError&&Bu(d,b)&&(!v||Il(d,v)&&(b.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&Bu(d,b)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&A&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,N=Pu(y.data,p),R=c.getQueryState?.(N.queryKey),E=R?.status==="erro\
r"||R?.data&&(!R.data.ok||R.data.missing_required?.length!==0),M={...we({...N,enabled:n&&r&&(!w||t||!!E)&&h&&A&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
G="checking";return h?i?G="checking":y.isError?G=Ne(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?G="error":A&&(!o||k&&Il(d,v))&&(G="ok"):G="offline",{backend:G,canOpenPlayer:S,connected:h,
doctor:M,gateway:l,isCurrentGateway:g,status:y,statusKey:x}}s(fg,"useBackend");async function jt(e,t={},n){let r=ft().selection?.route;return gt(r,e,t,n)}s(jt,"callStudio");function Gl(e,t){let n=pe();
return r=>n!==pe()||!t()?(Dl(r),null):jt(Jn,{id:e},3e4)}s(Gl,"studioPlayerRequest");async function Mu(e=jt,{catalog:t=!1}={}){let n=await e(Hh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(Mu,"readGamesShelf");async function ye(e,t={},n,r){let o=ut();if(!o)throw new Zn;return gt(o.route,e,t,n,r)}s(
ye,"callStudioOnly");function et(e,t){let{message:n,notLoaded:r}=Ne(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(et,"studioEr\
ror");var Tu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Z="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",He="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var mg=`.cs-gd-review,.cs-gd-viewer{--p: var(--ui-accent);--fg: var(--ui-text-primary);--sub: var(--ui-text-secondary);--line: var(--ui-stroke-secondary);--dim: var(--ui-text-tertiary);--bg: var(--ui-\
bg-editor);
--tint: color-mix(in srgb,var(--p) 12%,transparent);--px: ${He};--mono: ${Z}}.cs-gd-review,.cs-gd-review *{box-sizing:border-box}.cs-gd-review{background:var(--bg);border:1px solid var(--line);
display:flex;flex-direction:column;gap:20px;padding:22px var(--gap) 0;width:100%;position:relative;color:var(--fg);--gap: 24px}.cs-gd-review{background:color-mix(in srgb,var(--ui-bg-secondary) 54%,var\
(--bg));
border-top:2px solid var(--p)}.cs-gd-review header{position:relative}.cs-gd-review h2{font:400 25px/1.2 var(--px);text-transform:uppercase;letter-spacing:.02em;margin:8px 0 0}.cs-gd-review button:wher\
e(:not(.cs-cart,
.cs-b-pm-shot,.cs-b-pm-tile,.cs-b-pm-rail button)){appearance:none;display:flex;align-items:center;gap:8px;border:0;background:transparent;color:var(--sub);padding:0;font:inherit;cursor:pointer}.cs-gd\
-meta,
.cs-gd-rule{color:var(--p);font:700 11px/14px var(--mono);text-transform:uppercase;letter-spacing:.12em}.cs-gd-review footer{border-bottom:0;flex-wrap:wrap;border-top:1px solid var(--line);display:fle\
x;
gap:22px;align-items:center;padding:14px var(--gap);margin:auto calc(-1 * var(--gap)) 0}.cs-gd-review footer button{font:400 17px/1 var(--px);text-transform:uppercase;letter-spacing:.02em}.cs-gd-revie\
w
button.go{background:var(--p);color:var(--bg);padding:10px 13px 10px 18px;gap:10px}.cs-gd-answers{display:grid;gap:7px}.cs-gd-review .cs-gd-answers button{font-size:15px;background:var(--ui-bg-seconda\
ry);
padding:11px 14px;gap:14px;border:1px solid transparent}.cs-gd-review kbd{font:600 12px/1 var(--mono);min-width:23px;text-align:center;box-shadow:inset 0 0 0 1px var(--line);padding:5px 6px;color:var(\
--sub);
border-radius:0;background:var(--bg)}.cs-gd-review .cs-gd-answers button.chosen{border-color:var(--p);background:var(--tint);color:var(--fg)}.cs-gd-review .chosen kbd{background:var(--p);color:var(--b\
g)}
.cs-gd-review .chosen .codicon{margin-left:auto;color:var(--p)}.cs-gd-review{container:guided / inline-size;overflow-wrap:anywhere}.cs-gd-review button:not(:disabled):hover{color:var(--fg)}.cs-ip-asid\
e
.cs-b-pm-rows button{background:transparent;color:var(--ui-accent);cursor:pointer;border:0;padding:0;font:inherit}.cs-gd-review button.go:hover{filter:brightness(1.12);color:var(--bg)}.cs-gd-review bu\
tton:disabled:not(.cs-cart){
cursor:default;opacity:.42}.cs-gd-review textarea{resize:vertical;min-height:88px;width:100%;padding:12px;font:inherit;color:var(--fg);background:var(--bg);border:1px solid var(--line)}.cs-gd-answers \
button
i{width:18px;height:18px}.cs-gd-answers i:first-of-type{margin-left:auto}.cs-gd-answers i+i{margin-left:-14px}.cs-gd-row,.cs-gd-tabs,.cs-gd-toggle,.cs-gd-row>span,.cs-gd-meter,.cs-gd-palette,.cs-gd-wa\
ve{
display:flex;align-items:center;gap:12px}.cs-gd-row{padding:12px 0;flex-wrap:wrap;border-bottom:1px solid var(--line)}.cs-gd-row:last-child{border:0}.cs-gd-row>span{font-size:13px;color:var(--sub)}.cs\
-gd-row
img{height:48px;image-rendering:pixelated}.cs-gd-tabs,.cs-gd-toggle{gap:0;flex-wrap:wrap}.cs-gd-tabs{margin-bottom:16px;border-bottom:1px solid var(--line)}.cs-gd-tabs button,.cs-gd-toggle button,.cs-\
gd-sound
button{padding:8px 12px;font:600 12px/1.2 var(--mono)}.cs-gd-toggle button{border:1px solid var(--line)}.cs-gd-review button[aria-pressed=true]:not(.cs-b-pm-shot){background:var(--tint);color:var(--p)\
;
box-shadow:inset 0 -2px var(--p)}.cs-gd-sound .cs-gd-row button+button{flex:1}.cs-gd-wave{flex:1;height:32px;gap:2px}.cs-gd-wave i{background:currentColor}.cs-gd-review .cs-b-pm-card{padding:0;backgro\
und:none;
box-shadow:none}.cs-gd-review .cs-b-pm-brief{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:22px}.cs-gd-review .cs-b-pm-brief>:is(p,dl){grid-column:1/-1}.cs-gd-rev\
iew
.cs-b-pm-brief dl{padding-top:16px;border-top:1px solid var(--line)}.cs-gd-review .cs-b-pm-shot{position:relative;gap:12px}.cs-gd-review .cs-b-pm-shot[aria-pressed]{cursor:pointer}.cs-gd-review .cs-b-\
pm-shot>
.cs-cart{width:100%}.cs-gd-review .cs-b-pm-shot>.codicon{position:absolute;right:0;top:0;padding:4px;background:var(--p);color:var(--bg)}.cs-gd-palette{gap:0;width:100%}.cs-gd-palette i{height:8px;fle\
x:1}
.cs-gd-viewer .cs-v{width:100%;height:clamp(390px,56vh,600px);box-shadow:inset 0 0 0 1px var(--line);border-top:2px solid var(--p)}.cs-gd-compare{display:flex;gap:14px;align-items:center;justify-conte\
nt:center;
width:100%}.cs-gd-compare button{display:grid;gap:10px;justify-items:center;background:transparent;color:var(--sub);border:1px solid var(--line);padding:12px;min-width:0;cursor:pointer}.cs-gd-compare \
img{
width:100%;max-width:240px;height:140px;object-fit:contain;image-rendering:pixelated}.cs-gd-compare button:hover{border-color:var(--p);color:var(--fg)}.cs-gd-meter{gap:4px}.cs-gd-meter i{height:8px;fl\
ex:1;
background:var(--line)}.cs-gd-meter i.done{background:var(--p)}.cs-gd-meter i.now{background:color-mix(in srgb,var(--p) 55%,transparent)}.cs-gd-meter img,.cs-gd-meter canvas{max-height:38px;max-width:\
50px;
image-rendering:pixelated}.cs-gd-review .cs-b-pm-ready{flex-direction:row;gap:24px;flex-wrap:wrap}.cs-gd-review .cs-b-pm-ready>img{image-rendering:pixelated;max-width:36%;object-fit:contain}.cs-gd-rev\
iew
.cs-b-pm-ready dl{align-self:center}.cs-b-pm-head .cs-gd-sheet-toggle{display:none}.cs-b-pm-head .cs-b-pm-track li{padding-inline:5px;gap:4px;letter-spacing:.055em}.cs-gd-review.cs-gd-playing{padding-\
top:0}
.cs-gd-playing footer{border-top:none}.cs-ip.cs-gd-player{border-radius:0;border-top:2px solid var(--ui-accent)}.cs-gd-player:not(.narrow) .cs-ip-aside{order:1;contain:size;border:none;border-left:1px\

solid var(--ui-stroke-tertiary)}.cs-gd-player:not(.narrow) .cs-ip-feedback{order:2}.cs-gd-player .cs-b-pm-card{order:-1}@container (min-width: 810px){.cs-b-pm-head .cs-b-pm-track li:not(.now){display:\
flex}
.cs-b-pm-head .cs-b-pm-track li{font-size:10px;padding-inline:5px}}@media(max-width:1100px){.cs-b-pm-head .cs-gd-sheet-toggle{display:block}.cs-b-plan{position:relative}.cs-b-pm-sheet.open{display:fle\
x;
position:absolute;inset:0 0 0 auto;max-width:100%;z-index:3;background:var(--ui-bg-editor)}}@container guided (max-width: 540px){.cs-gd-review footer{gap:12px}.cs-gd-review footer button{font-size:15p\
x}
.cs-gd-review .cs-b-pm-shots{grid-template-columns:repeat(auto-fit,minmax(min(145px,100%),1fr))}.cs-gd-review .cs-b-pm-rows{grid-template-columns:minmax(0,1fr) minmax(0,2fr)}}@container (max-width: 49\
0px){
.cs-b-pm-head .cs-b-pm-track{display:none}}`;function Fe(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Fe,"stored");function Pe(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Pe,"remember");var Qi=null;function hg(e){return Qi=e,()=>{Qi===e&&(Qi=null)}}s(hg,"lendGo");async function Iu(e,t){try{return await L.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(Iu,"insertText");
async function vS(e,t,n,r){let o=s(i=>new Promise(c=>e.setTimeout(c,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await Iu(t,n))return!0}return!1}s(vS,"insertWhenMount\
ed");var _u=s(()=>L.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function wS(e,t,{fresh:n=!1,target:r=ut(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let l=await e.os.writeClipboard(t).catch(()=>!1);L.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${l?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Iu(null,t)){_u();return}if(!o())return;let l=L.state.focusedSessionId.get();if(l&&await Iu(l,t)){_u();return}}if(!o())
return;if(typeof L.newChat=="function")try{if(await(i?L.newChat(r.chatRoute??i):L.newChat()),await vS(e,"new",t,o)){_u();return}}catch{}if(!o())return;let c=await e.os.writeClipboard(t).catch(()=>!1);
L.notify(c?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(wS,"\
sendPromptToChat");var Vt=s(e=>!!e&&e.id!==It&&e.source!==!0,"chatless");function cn(e,t,n=null,r=()=>!0){if(r()){if(t.id===It)return n?wS(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Vt(t)){if(n&&fr("g\
ames.chatPromptRequested",{game:t,prompt:n}),Qi){Qi("build",t.id);return}Pe(e,"page","build")&&Pe(e,"buildSelected",t.id),L.navigate(Is)}}}s(cn,"openGameChat");var gr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],br=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function xr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...gr,["ultra","Ultra","Maximum reasoning"]]:gr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(xr,"effort\
Levels");var Xo=s(e=>gr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function kt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,c)=>(n.push(`${c}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,c)=>(n.push(`${c}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let c=r[r.length-1];/^\d+$/.test(i)&&c&&/\d$/.test(c)?r[r.length-
1]=`${c}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(kt,"modelName");
var zs=s(e=>{let{name:t,tags:n}=kt(e);return[t,...n].join(" ")},"modelTitle"),Du=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function so(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(so,
"providerMarks");var kS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},AS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},SS=new Map(Object.entries(AS).flatMap(([e,t])=>t.map(n=>[n,e]))),gg=s(e=>kS[SS.get(String(e??"").toLowerCase())]??null,"providerBrand");var ES=[`${$}-session`,"page-art"];function es(e=null){let{data:t}=we({queryKey:ES,queryFn:s(()=>e($h,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(es,"usePageArt");function bg(e){let t=es()?.logos,n=gg(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(bg,"useProvider\
Logo");function bn({slug:e,letters:t,className:n,fallback:r}){let o=bg(e),i=mh().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(bn,"ProviderMark");var ts="*starred",yr=s((e,t)=>`${e}:${t}`,"starKey");function xg(e,t,n,r){return ge(()=>{let o=s((c,l)=>({model:l,provider:c.slug,providerName:c.name,caps:c.capabilities?.[l]??null}),"row");if(n)return e.
map(c=>({name:c.name,rows:c.models.filter(l=>l.toLowerCase().includes(n)||kt(l).name.toLowerCase().includes(n)).map(l=>o(c,l))})).filter(c=>c.rows.length);if(t===ts)return[{name:null,rows:e.flatMap(c=>c.
models.filter(l=>r.has(yr(c.slug,l))).map(l=>o(c,l)))}];let i=e.find(c=>c.slug===t);return i?[{name:null,rows:i.models.map(c=>o(i,c))}]:[]},[e,t,n,r])}s(xg,"useModelRows");function yg({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((c,l,d,u={})=>f("button",{"aria-label":l,"aria-pressed":n===c,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(c),"onClick"),title:l,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:l})]},c),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(ts,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(c=>i(c.slug,c.name,a(bn,{className:"cs-b-mp-pmark",letters:t.get(c.slug),slug:c.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}s(yg,"ProviderRail");function CS({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:c,onChoose:l,onStar:d}){let u=kt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>l(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(bn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),c?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}s(CS,"ModelRow");function vg({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:c,picked:l,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:x}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!l(y))&&(b.preventDefault(),m(y))},"onKeyDown"),placeholder:c,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(A=>a(CS,{closed:u&&!l(A),many:d,
mark:t.get(A.provider),on:l(A),onChoose:m,onStar:h,row:A,starred:p.has(yr(A.provider,A.model)),withProvider:x},yr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(vg,"ModelList");
var Us=s(e=>()=>{e(),L.navigate?.(oo("accounts",void 0,Bt()))},"connectProvider");function Ji(e){let[t,n]=K(()=>{let o=Fe(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Pe(e,"buildModelStars",[...i])},
"toggle")]}s(Ji,"useModelStars");function Zi(e,t,n=null){let[r,o]=K(null),[i,c]=K(""),l=r===ts||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=xg(e,l,d,t);return{activeTab:l,groups:u,
needle:d,openTab:s(m=>{o(m),c("")},"openTab"),query:i,setQuery:c}}s(Zi,"useModelBrowse");function NS({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===ts)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(NS,"listHead");function KS({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===ts?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(KS,"\
listEmpty");function Xi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:c,onChoose:l,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:A,needle:v,openTab:S,query:k,setQuery:w}=e,N=t.find(R=>R.slug===b)??null;return[a(yg,{marks:n,onConnect:d,onTab:S,providers:t,tab:v?null:b},"rail"),a(vg,{empty:KS(e,p,m,h),full:y,groups:A,
head:NS(e,N,g,u),many:x,marks:n,onChoose:l,onStar:s(R=>o(yr(R.provider,R.model)),"onStar"),picked:c,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&b===ts},"list")]}s(
Xi,"ModelBrowser");var wg=5e3,kg="modelCatalogs",RS=4,Ou=new Map,Gu=null,ea=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ll=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Lu=s((e,t)=>Ll(e).find(n=>n?.slug===
t.slug),"rowOf");function Fu(e){Gu=e??null,Ou.clear()}s(Fu,"keepCatalogs");function Ag(){let e=Fe(Gu,kg);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Ag,"saved");var Sg=s(e=>Ou.get(e)??{providers:Ag().
find(([t])=>t===e)?.[1]},"settledOn");function Eg(e,t){let n=ea(e),r=ea(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Eg,"keepListed");function BS(e,t){let n=Sg(e),r=Ll(t).map(o=>o.total_models>ea(o).length?Eg(Lu(n,
o),o):o).map(({slug:o,models:i,capabilities:c})=>({slug:o,models:i,capabilities:c}));Ou.set(e,{providers:r}),Pe(Gu,kg,[...Ag().filter(([o])=>o!==e).slice(1-RS),[e,r]])}s(BS,"settle");var PS=s((e,t)=>Ll(
t).length?{...t,providers:t.providers.map(n=>Eg(Lu(e,n),n))}:t,"keepModels"),MS=s((e,t)=>Ll(t).some(n=>ea(Lu(e,n)).some(r=>!ea(n).includes(r))),"leavesOut");function ta(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),c=i?.promise,l=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===l?u:{answer:Sg(l),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<wg;return h&&!g&&!MS(p.first,m)?(i?.promise===c&&o()&&BS(l,m),{answer:m,source:l,since:null}):{answer:PS(p.answer,m),latest:m,source:l,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?wg:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(ta,"catalogRead");var Fl=new Set(["openai-codex","openai-api"]),io=s((e,t)=>Fl.has(e)&&t?.fast===!0,"hasFastMode"),qs=s((e,t)=>({model:t.model,provider:t.provider,...e&&!io(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function zl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(zl,"confirmedProvider");function zu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=zl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(zu,"allowedDraft");function Uu(e,t){if(!ut()||!e?.latest()||e.owner!==pe()||e.source!==Bt()||e.revision!==ct.get()||e.studio!==Yo.get()||!zu(e,t))throw new Error("Choose \
an available studio model.")}s(Uu,"requireDraftRoute");function na(e,t){let n=O(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(na,"useModelReturn");var qu=0,Cg=be(0);function ju(e,t){let n=ge(()=>be(++qu),
[e,t]);return na(!0,()=>n.set(++qu)),ue(()=>()=>n.set(++qu),[n]),n}s(ju,"useDraftCatalogVisit");function ns(e,t=!0,n=Cg){let r=le(Sn),o=le(L.state.gateway),i=le(ct),c=le(Yo),l=ut(),d=Bt(),u=je(),p=le(
n),m=[$,"models",d,e??"profile",r.id,i,c,p],h=t&&o==="open"&&!!l,g=s(()=>n.get()===p&&Bt()===d&&pe()===r&&ct.get()===i&&Yo.get()===c,"current"),x=ta(u,m,()=>d,()=>ye("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(S=>Zo(S,g,x.queryFn),"queryFn"),b=we({...x,select:e?x.select:S=>S.latest??S.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});na(h&&
n===Cg,()=>b.refetch?.({cancelRefetch:!1}));let A=u.getQueryState?.(m)?.dataUpdateCount,v=ge(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!l)return null;let S=s((w,N)=>({...w,owner:r,revision:i,
studio:c,source:d,latest:s(()=>{if(!g())return!1;let R=u.getQueryState?.(m);return!u.getQueryState||R?.status==="success"&&R.fetchStatus==="idle"&&!R.isInvalidated&&R.dataUpdateCount===N},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(m);return!g()||!w?.
data?null:S(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...S(b.data,A),afterInstall:k}},[e,b.data,b.isError,b.isPending,l,r,i,c,d,A,n,p]);return{...b,data:v}}s(ns,"useModel\
Options");var Kg="buildModel",Wu=be({saves:0,unsaved:null});function Ul(e){let t=Fe(e,Kg);return t&&typeof t=="object"?t:{}}s(Ul,"savedDraftModel");function ql(e,t){Wu.set({saves:Wu.get().saves+1,unsaved:Pe(e,Kg,
t)?null:t})}s(ql,"saveDraftModel");var TS=s((e,t)=>!e||!br(e)&&xr(e).some(([n])=>n===t),"effortAllowed");function Ng({effort:e,...t},n){return e&&TS(n,e)?{...t,effort:e}:t}s(Ng,"withEffort");var rs=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),ra=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Hu=s((e,t,n)=>ra(e,t)?.capabilities?.[n]??null,"modelCaps"),oa=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function jl(e,t){let{unsaved:n}=le(Wu),r=ns(null,t,e.modelVisit),o=n??Ul(e),i=o.provider||o.model?o:r.data,c=zu(r.data,i)?i:null,l=rs(r.data),d=Hu(l,c?.provider,
c?.model),u=Ng({...c!==o?{}:o,model:c?.model,provider:c?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!oa(m,r)||ql(e,Ng(m,Hu(l,m.provider,m.model)))},"update"),r]}s(jl,"useDraftPick");
function Wl(e){let[t,n,r]=jl(e,!0),o=ge(()=>rs(r.data),[r.data]),i=ra(o,t.provider)?.slug??t.provider,c=Hu(o,t.provider,t.model);return{pick:t,providers:o,connected:r.data?.providers?.filter(l=>l?.authenticated).
length,pending:r.isPending,slug:i,caps:c,fastOffered:io(i,c),effortOpen:oa(t,r),change:s(l=>n({...t,...l}),"change"),chooseModel:s((l,d)=>n({...t,...qs(t.fast,{model:d,provider:l.slug,caps:l.capabilities?.[d]??
null})}),"chooseModel")}}s(Wl,"useNewChatModel");var Rg="buildStartWith",ao=be(!1),$u=null,Bg=null;function Yu(e){Bg=e}s(Yu,"setStartPlanListener");function Vu(e){$u=e??null;try{ao.set($u?.storage?.get(Rg,null)==="plan")}catch{}}s(Vu,"restoreStartPl\
an");function Qu(){let e=s(t=>{ao.set(t),Pe($u,Rg,t?"plan":"build"),Bg?.(t)},"choose");return[le(ao),e]}s(Qu,"useStartPlan");async function sa(e,t){let n=await e(Uh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(sa,"readGameBuildStatus");async function vr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await jt(Fh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:et(n,"save screenshots")}}}s(vr,"saveCapture");function _S(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(_S,"annotationText");async function ia(e,t,n,r=()=>!0){if(!t||Vt(t)||!r())return;let{path:o,failure:i}=await vr(t,typeof n.image=="string"?n.image:"");r()&&(await cn(e,t,_S(t,n,o),r),i&&L.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(ia,"annotateGame");async function aa(e,t,n,r=()=>!0){if(!t||Vt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:c}=await vr(
t,o);if(!r())return;let l=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await cn(e,t,l,r),c&&L.notify({kind:"warning",message:`The screenshot was not saved: ${c}`})}s(aa,"askAboutGame");var Qt=be(null),js=new Set,la=new Map;function Hl(e,t=()=>{}){let n=[...js].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Hl,"afterSaves");var Wt=s((e,t=()=>{})=>{if(Qt.get()!==e&&!la.has(e)){let n=s(o=>()=>{la.delete(e),o()},
"settled"),r=Hl(n(()=>Qt.set(e)),n(t));r&&la.set(e,r)}},"claimLive"),En=s(e=>{la.get(e)?.(),la.delete(e),Qt.get()===e&&Qt.set(null)},"releaseLive"),Ws=s((e,t)=>Qt.get()===e?Hl(t):t(),"leaveLive");var IS=be(null),Yl="emulatorGame";function Pg(e){let t=Fe(e,Yl);return typeof t=="string"&&t?t:null}s(Pg,"pickedGame");function Mg({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=O(null),c=i.
current,l=c&&c.frame===e?.current&&c.target===t&&c.selection===r;return ue(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!l)&&(i.current=null)}),
o??(l&&c.profile!==n?c.game:null)}s(Mg,"useMountedGame");function ca(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(ca,"playerBackend");var $l=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Ju({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let c=je(),l=O(null),d=O(!1),u=O(null),p=pe(),m=ft().selection,h=ca(p,m),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&hn(p,h.route,g),b=x||e==="checking",A=l.current,v=A&&hn(A.owner,A.route,A.revision),
S=v&&A.key===h.key,k=S||v&&A.owner===p&&A.connection===h.connection&&!!A.route!=!!h.route,w=v&&(b&&A.owner===p||(m?.route?S:p.connectionId===A.owner.connectionId&&(A.route||p.profile===A.owner.profile))),
N=y?{...h,owner:p,revision:g,frameKey:k?A.frameKey:JSON.stringify([h.key,g]),token:S?A.token:{}}:(b||e==="failed")&&w?A:null,R=y;ue(()=>(l.current=N,d.current=R,()=>{d.current=!1}),[N,R]);let E=le(Qt),
C=E==="page",M=O(null),G=le(i?.mountedGame??IS),P=!R&&!!(N&&C&&M.current),B=!R&&!!(N&&o==="build"&&i&&(G||u.current===i));ue(()=>{u.current=B?i:null},[B,i]);let T=s(()=>!!(N&&p===pe()&&l.current?.token===
N.token&&hn(N.owner,N.route,N.revision)),"stillCurrent"),z=s(()=>ca(p,ft().selection).key===N.key,"onServingBackend"),F=O(null);ue(()=>{F.current=()=>d.current&&T()&&t()&&z()});let I=N?.token,q=Le(()=>!!(I&&
p===pe()&&I===l.current?.token&&F.current?.()),[p,I]),W=s(()=>{if(!T()||!$l(N,l.current))return!1;let Y=L.state.focusedSessionId.get()??null,Q=c.getQueryData([...gn,Y,p.profile,p.connectionId,...r.slice(
5)]);return Q?.routeVisit!==p.stamp||$l(N,ca(p,Q.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:C,frameRef:M,buildFrame:G,retainingEmulator:P,retainingBuild:B,canUseBackend:q,actionsReady:R,
canMovePlayer:s(()=>W()&&$l(N,ca(p,ft().selection)),"canMovePlayer"),readMetadata:s((Y,Q)=>Zo(Y,W,()=>Q((X,oe)=>{let te=ca(p,ft().selection),ce=$l(N,te)?te.route:N.route;return gt(ce,X,oe)})),"readMet\
adata"),canHandoff:!!(N&&h.key===N.key),playerTarget:N?.frameKey??"null",gamesProfile:N?.viaProfile??null,metadataScope:N?.key??null}}s(Ju,"usePlayerContinuity");var wr=be({});function Zu({gameId:e,...t}){wr.set({...wr.get(),[e]:t})}s(Zu,"notePresented");function Tg(e=null,t=void 0){let n=be(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ye(
Nl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ne(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:wr.get(),since:n,
capture:o,startedChat:e}}s(Tg,"selectionState");async function Vl(e,t){let n=Tg(e,t);return await n.capture(),n}s(Vl,"playerSelection");function Xu(){let e=be(Tg()),t=be(null),n=null,r=s(i=>Ws(`build:${t.
get()}`,i),"leave"),o=s((i,c=()=>{})=>{n=null,r(()=>{e.set(i),c()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let c=i?Vl():null;if(n=c,c){let l=await c;n===c&&o(l,i)}}}}
s(Xu,"createBuildPlayerVisit");var St=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Jt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),b_=Object.freeze(["full","screen","device"]),x_=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),os=160,In=144,_g=850/1440,Ig=.621177;var lo=Object.freeze(["fit",2,3,4]),Ql=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),DS=s(e=>({width:os*e,height:In*e}),"screenAt"),OS=s(e=>{let t=os*e/Ig;return{width:t,height:t/_g}},"deviceAt");function GS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(GS,"largestStep");function Dg(e,t,n){let r=e==="device"?OS:DS,o=GS(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:lo.filter(c=>c==="fit"||c<=o)}}s(Dg,"playerSize");var Lg="inlinePlayer",Og={view:"screen",scale:"fit",finish:"",panel:!0},ep=be(null);function Fg(e){let t={...Og,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:lo.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Og.finish,panel:t.panel===!0}}s(Fg,"clean");var Gg=s(e=>ep.get()??Fg(e.storage.get(Lg,null)),"current");function da(e){
let t=le(ep)??Gg(e),n=Le(r=>{let o=Fg({...Gg(e),...r});e.storage.set(Lg,o),ep.set(o)},[]);return[t,n]}s(da,"usePlayerPrefs");var Jl=new Map,ua;function LS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return ua??=new IntersectionObserver(n=>{for(let r of n)Jl.get(r.target)?.(r.isIntersecting)}),Jl.set(e,t),ua.
observe(e),()=>{Jl.delete(e),ua.unobserve(e),Jl.size||(ua.disconnect(),ua=null)}}s(LS,"observe");function ss(e=!0){let t=O(null),[n,r]=K(!1);return _(()=>e&&t.current?LS(t.current,r):void 0,[e]),[t,n]}
s(ss,"useOnScreen");var FS={get:s(()=>null,"get")};function zg(e,t){let n=le(L.state.profile??FS),r=ft().selection?.profile??n,o=e?.imageVersion,i=e?.id,c=we({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let l=await jt(
jh,{id:i,version:o});if(l?.ok!==!0)throw Object.assign(new Error(l?.error||"Could not read the game image."),{code:l?.code});return l},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
l=>t&&l.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((l,d)=>l<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:c.data??null,pending:!c.data&&!c.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(zg,"useGameImageQuery");function xn(e,t){return zg(e,t).image}s(xn,"useGameImage");function kr(e){let[t,n]=ss(!!e?.imageVersion),{image:r,pending:o}=zg(
e,n);return[t,r,o]}s(kr,"useVisibleGameImage");function Ar({game:e,...t}){let[n,r,o]=kr(e);return a(Ht,{...t,image:r,imageRef:n,pending:o})}s(Ar,"Cartridge");function Ht({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:c=!1,play:l=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=O(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:c,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,l?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}s(Ht,"CartridgeButton");var tp=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Hs(e){return`Build ${tp(e)}, playtest its ROM and show me the game in the HermRetro emulator.`}s(Hs,"buildProm\
pt");function np({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:c,selectedId:l}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=ft(),p=s((R,E)=>t?
Zo(R,()=>t.current(u),()=>E(t.request)):c(R,E),"read"),m=JSON.stringify(d),[h,g]=K(null);h&&e&&(h.scope!==m||h.id!==l)&&g(null);let x=s(R=>({enabled:(e||!!t)&&R,refetchInterval:R?E=>t&&E.state?.data&&
!E.state.error?Vo:3e4:!1,refetchOnWindowFocus:R,staleTime:2e3,retry:!1}),"rules"),y=we({...x(n),queryKey:[...d,"catalog"],queryFn:s(R=>p(R,E=>Mu(E,{catalog:!0})),"queryFn")}),b=we({...x(r&&!n),queryKey:d,
queryFn:s(R=>p(R,Mu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),A=!y.data&&b.data?{...y,data:b.data}:y,v=Array.isArray(b.data?.games)?b.data.games:[],S=(b.data??y.data)?.demo,k={...qo,
...S&&typeof S=="object"?S:{},id:It},w=h?.scope===m&&h.id===l?y.data?.games.find(R=>R.id===l):null;return{games:b,demo:k,gameList:v,shelf:n?A:b,catalogPick:w,seedPlay:s(R=>g({id:R,scope:m}),"seedPlay")}}
s(np,"useGamesShelf");function Kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Kt,"formatBytes");function Ug(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(Ug,"ago");function rp(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=O(n);i.current=n,_(()=>{if(!e)return;let c=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,l=null,d=s(()=>{l!==null&&(clearInterval(l),l=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||c?.matches){d();return}r&&i.current(),l===null&&(l=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),c?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),c?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(rp,"useVisibleInterval");function Dn(e,t=1e3){let[n,r]=K(()=>Date.now());return rp(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Dn,"useNow");function $s(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s($s,"spanWords");function pa(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(pa,"clock");function Ys(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ys,"timeOfDay");function Vs({since:e}){let t=Dn(!!e);return e?pa(t-e):""}s(Vs,"Elapsed");function Zl(e,t,n){let r=O(n),o=O(!1);r.current=n,_(()=>{if(!e)return;let i=!1,c;function l(){clearTimeout(c),
!i&&document.visibilityState!=="hidden"&&(c=setTimeout(d,t))}s(l,"schedule");async function d(){if(clearTimeout(c),!(i||document.visibilityState==="hidden")){if(o.current){l();return}o.current=!0;try{
await r.current()}finally{o.current=!1,l()}}}return s(d,"check"),l(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(c),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Zl,"useVisibleRefresh");var Xl={gbstudio:"GB Studio",gbdk:"GBDK"},Qs={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function op(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Xl[e.kind]??e.kind??null:null,e.rom?.size?Kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Ug(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(op,"gameMeta");function sp(e){return`The last build of ${tp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(sp,"fixPrompt");function ip({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=je();_(()=>Ds("games.removed",c=>{let l={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...l,predicate:d}),i.invalidateQueries(l),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!c?.id||!o())&&(c.id===t?r?.():c.id===e&&n?.())}),[i,e,t,n,r,o])}
s(ip,"useRemovedGames");var Cn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function $t({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(D,{name:"link-external",size:12})]})}
s($t,"ExternalLink");function qg({command:e}){return f("div",{style:{...Tu.row,gap:4},children:[a("code",{className:"font-mono",style:Tu.code,children:e}),a(wl,{appearance:"icon",label:"Copy command",
text:e})]})}s(qg,"CommandLine");async function yn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);L.notify({kind:"info",message:o?n:t})}}s(yn,
"revealOrCopy");function jg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a($t,{ctx:e,href:Cn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(jg,"Footer");function Js({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Js,"PageHead");function Zs({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[c,l]=K(!1);return a(Ut,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||c,onClick:s(async()=>{l(!0);try{await e()}finally{l(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:c?"loading":n,size:14,spinning:c}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Zs,"AsyncButton");function On({children:e}){return a("p",{className:"cs-lede",children:e})}s(On,"Lede");function fa({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(fa,
"Small");var Wg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function rt({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Wg,pathLength:100}),a("path",{className:"run",d:Wg,pathLength:100})]}),a("span",{children:e})]})}
s(rt,"Working");function ec(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(ec,"playableSha");function tc(e){return e?.web?.buildId??ec(e)}s(tc,"playableIdentity");function is(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=tc(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(is,"playableUpdate");function $g(e,t){return t?.isError?Ne(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":et(t.error,"run the player"):e?.
id===It&&t?.data?.error?String(t.data.error):null}s($g,"playerFailure");function Gn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||$g(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Gn,"PlayerNotice");function Hg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(rt,{children:`Starting the player for ${e.title}…`})})}s(Hg,"Starting");
var zS=8e3;function US(e,t){let[n,r]=K(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),zS);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(US,"useFrameShown");function Ln({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:c,frameKey:l,onLoad:d,ctx:u,query:p="",over:m=null}){let h=US(l??null,o),g=null;if(e){let x=n?.data;$g(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(On,{children:x.error}),Vt(e)?null:a(Zs,{icon:"comme\
nt-discussion",run:s(()=>cn(u,e,Hs(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[h?null:a(Hg,{game:e},"starting"),a(dh,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},l)]:g=a(Hg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(rt,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:c,children:[g,m]})}s(Ln,"PlayerStage");function Sr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(On,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(Sr,"PlayerAway");var ei=be(new Map),Xs=null;function Yg(e){return le(ei).get(e)??{}}s(Yg,"useInstallation");function Vg(e,t){ue(()=>{if(t)return Xs=e,()=>{Xs===e&&(Xs=null)}},[e,t])}s(Vg,"usePlayingRequest");function ap(e,t){
ei.set(new Map(ei.get()).set(e,t))}s(ap,"update");function lp(e,t){return ei.get().get(e)?.pending?!1:(ap(e,{pending:t,held:null,saving:[]}),!0)}s(lp,"restoreSwap");async function cp(e,t){let n=ei.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Xs?.id===e?Xs:null,o=r?[...js].map(c=>c()).filter(Boolean):[];if(ap(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(c=>c.kept))).every(Boolean))return ma(e,t,!1),"Could not save the game. Try again."}s(cp,"holdForSwap");function ma(e,t,n){let r=ei.get().get(e);if(r?.pending===t){if(!n&&r.held===Xs)for(let o of r.
saving)o.resume();ap(e,{revision:n?t:r.revision})}}s(ma,"finishSwap");var Qg=0,ti=_t(!0),Er=_t({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Jg=be(null),Xg=be(null),eb=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function qS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:c}){if(r&&await r.catch(()=>{}),!c()||L.state.gateway.get()!=="open"||!t.isActive()||eb(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let l={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>gt(i.route,Jn,l,d),"queryFn")}).catch(()=>{})}s(qS,"recoverOpen");function dp(e,t,n){
let r=s(c=>c.getObserversCount()>0&&!c.state.data?.url&&(c.state.fetchStatus!=="idle"||c.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(c=>[c,{promise:c.promise,expectedCount:eb(c)+ +(c.state.fetchStatus!=="idle")}]));Xg.set({target:t,isCurrent:n,attempts:i})}s(dp,"recoverPlayerOpens");function Zg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Zg,"unavailable");function as({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:c=!1,target:l=null,canRequest:d=!0}){let u=Qe(ti),{revision:p,
pending:m,held:h}=Yg(t),g=u&&d&&!m,x=je(),y=le(Xg);le(L.state.connectionId??Jg),le(L.state.profile??Jg);let b=pe(),[A,v]=K(null),[S,k]=K(()=>({target:l,visit:b,id:t,reload:n,revision:p,enabled:r,empty:Zg(
o,null),key:++Qg})),[w,N]=K(null),R=A?.key===S.key?A:null,E=Zg(o,R),C=c&&g?is(o,R):null,M=S.visit!==b&&(!R||l===null&&S.visit.connectionId!==b.connectionId),G=S.id===t&&S.revision!==p,P=G||M||S.target!==
l||S.id!==t||S.reload!==n||S.enabled!==r||S.empty!==E||C&&C!==S.build,B=P&&!G&&r&&!!R&&w!==S.key,T=P&&!B?{target:l,visit:b,id:t,reload:n,revision:p,enabled:r,empty:E,build:C,key:++Qg}:S;T!==S&&k(T),_(
()=>{B&&Hl(()=>N(S.key))},[B,S.key,l,t,n,C]);let z=ge(()=>[$,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),F=we({queryKey:z,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),I=m&&T!==h?{isPending:!0}:F,{url:q,buildId:W,romSha256:U,builtAt:ie}=I.data??{};return Vg(T,r&&!!q),_(()=>{if(!r||!g||!y)return;let Y=x.getQueryCache().find({queryKey:z,exact:!0}),Q=y.attempts.
get(Y);Q&&(y.attempts.delete(Y),qS(x,Y,T.id,Q,y))},[r,g,y,x,z,T.id]),_(()=>{r&&q&&v({key:T.key,url:q,buildId:W,romSha256:U,builtAt:ie})},[T.key,r,q,W,U,ie]),{player:I,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(as,"usePlayerQuery");function tb(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,c=!1;for(let l=4;l<i.length&&!c;l+=4)c=i[l]!==i[0]||i[l+1]!==i[1]||i[l+2]!==i[2];t(c?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(tb,"shrinkFrame");function ha({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:c}){let[l,d]=K(null),u=O(null),p=O(new Set),m=je();return ue(()=>{if(!r||!o||!l||l.frame!==t.current||l.key!==n||p.current.
has(r))return;(u.current?.loaded!==l||u.current.gameId!==r)&&(u.current={gameId:r,loaded:l,attempts:0});let h=u.current,g=0,x,y=s(v=>v===g&&!document.hidden&&l.frame===t.current&&c(),"current"),b=s(async v=>{
if(!y(v))return;let S=await i(),k=y(v)?await tb(S):"";if(y(v)){if(!k){h.attempts+=1,A();return}p.current.add(r);try{await jt(Wh,{id:r,png:k}),m.invalidateQueries({queryKey:[$,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ne(w).message)}}},"capture"),A=s(()=>{let v=++g;x?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",A),A(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,l,o,m,i,c]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(ha,"useTitleScreen");function nc(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(c=>c*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(nc,"backgroundOf");var jS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,WS=/^#[0-9a-f]{6}$/i;var co=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ga=s(e=>typeof e=="string"&&e.length<=4e6&&jS.test(e)?e:"","cleanImage"),nb=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&WS.test(t)):null,"cleanColors");function rb(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[co(t,40),Number.isFinite(n)||typeof n=="boolean"?n:co(
n,600)]))}s(rb,"cleanMetadata");function HS(e,t){let n=nb(e?.colors),r=nb(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:co(e?.id,200),name:co(e?.name,120),role:co(e?.role,40),
metadata:rb(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ga(e?.image)}}s(HS,"cleanMark");var up=s(e=>Array.isArray(e)?e.slice(0,20).map(HS).filter(t=>t.id):[],"cleanMarks");function ob(e){
return{target:{name:co(e?.target?.name,120),role:co(e?.target?.role,40),metadata:rb(e?.target?.metadata)},note:co(e?.note,2e3),image:ga(e?.image)}}s(ob,"cleanNote");var sb={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},ib={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},ab=s(e=>Object.hasOwn(ib,e)?ib[e]:e.length===1?e.toUpperCase():e,"cap"),$S=new Set(["shift","control","alt","meta","tab","escape"]);function pp(e){
let t=new Map;for(let[r,o]of Object.entries(sb)){let i=e?.[r.toLowerCase()],c=Array.isArray(i)&&i.length?i:o;for(let l of c)typeof l=="string"&&l&&l.length<=24&&!$S.has(l.toLowerCase())&&t.set(l.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(sb).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(ab(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(c=>c!==i));return{buttons:n,owner:t}}s(pp,"bindingsFor");var lb=pp(),ba=lb.buttons;function cb(e,t=lb){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?ab(n):null}
s(cb,"gameKey");var VS="input, textarea, select, [contenteditable]",QS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",JS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",db=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),ZS=2500;function XS(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:nc(e.parentElement,getComputedStyle).css,ink:t.color}}s(XS,"appColours");function eE({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(eE,"themeCss");function fp(e,t){let n=e.target;return!cb(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(VS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(QS):!e.key.startsWith("Arrow")||!n?.closest?.(JS)}s(fp,"forwardsGameKey");function Xn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[c,l]=K(!1),[
d,u]=K(db),[p,m]=K([]),h=O(new Map),g=O(0),x=O({}),y=O(),b=O(!o),A=O(!1),v=O(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let S=Le(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=Le((T,z={})=>S({cs:"cmd",...z,type:T}),[]),w=Le(()=>k(x.current.visible?St.RELEASE:St.HOLD),[]),N=O(""),R=Le(T=>{let z=t.current?eE(XS(t.current)):"";z&&!(T&&z===N.current)&&(N.current=z,k(St.THEME,
{css:z}))},[]),E=Le(()=>{for(let{key:T,code:z}of v.current.values())k(St.KEY,{key:T,code:z,down:!1});v.current.clear()},[]),C=Le(()=>{y.current=void 0,u(db),m([]),v.current.clear(),A.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);_(C,[i,C]),_(()=>{if(!o)return;let T=s(z=>{b.current=!!(o.current&&z.target&&o.current.contains(z.target)),b.current||E()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let M=Le((T,z,F=ZS)=>new Promise(I=>{let q=++g.
current;h.current.set(q,(W=z)=>I(W)),k(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),I(z))},F)}),[]);_(()=>{let T=s((I,q)=>{let W=h.current.get(I);W&&(h.current.delete(I),W(q))},"\
answer"),z={[Jt.LISTENING]:I=>{C(),A.current=I.saves===!0,w(),R(!1)},[Jt.FOCUS]:I=>l(!!I.value),[Jt.SNAP]:I=>T(I.id,ga(I.url)),[Jt.STATE]:I=>{R(!1),y.current=pp(I.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!I.paused,muted:!!I.muted,annotating:!!I.annotating,recording:!!I.recording})},[Jt.MARKS]:I=>m(up(I.marks)),[Jt.TAKEN]:I=>T(I.id,{image:ga(I.image),marks:up(I.marks)}),
[Jt.FLUSHED]:I=>T(I.id,I.kept===!0),[Jt.NOTE]:I=>{x.current.onAnnotate?.(ob(I))},[Jt.LOG]:I=>I.level==="error"&&console.warn("[Chromatic player]",String(I.text??"").slice(0,500))},F=s(I=>{let q=t.current,
W=I.data;q&&I.source===q.contentWindow&&W&&typeof W=="object"&&z[W.cs]?.(W)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),_(()=>{if(!n)return;
let T=s(z=>{let F=z.type==="keydown",I=z.code||z.key,q=v.current.get(I);if(!F&&q){v.current.delete(I),k(St.KEY,{...q,down:!1});return}!t.current||!b.current||!fp(z,y.current)||(z.preventDefault(),z.repeat||
(F&&v.current.set(I,{key:z.key,code:z.code}),k(St.KEY,{key:z.key,code:z.code,down:F})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",E),E()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
R(!0);let T=new MutationObserver(()=>R(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
_(w,[n,i]),_(()=>{let T=s(()=>A.current?{kept:M(St.FLUSH,!1),resume:s(()=>k(St.RESUME),"resume")}:null,"save");return js.add(T),()=>js.delete(T)},[]);let G=Le(T=>k(St.PRESS,{action:T}),[]),P=Le(()=>M(
St.SNAP,""),[]),B=Le(()=>M(St.MARKS_TAKE,null,1e4),[]);return{focused:c,frame:{...d,ready:d.ready&&d.key===i,press:G},marks:p,snap:P,send:k,press:G,takeMarks:B}}s(Xn,"usePlayerBridge");function mp({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:c,gamesProfile:l,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:A,retainingBuild:v,retainingEmulator:S,running:k}){let w=g==="emulator",[N,R]=K(()=>({id:Pg(o),reload:0})),[E,C]=K(!1),[M,G]=K(null),[P,B]=K(!1),T=!!(N.id&&N.id!==It),z=e&&T,F=we(
{queryKey:[$,"gameBuildStatus",l,N.id,m],queryFn:s(Ee=>b(Ee,Ze=>sa(Ze,N.id)),"queryFn"),enabled:z,refetchInterval:z&&w&&x?5e3:!1,refetchOnWindowFocus:w&&x,retry:!1}),I=F.data?.game,{games:q,shelf:W,demo:U,
gameList:ie,catalogPick:Y,seedPlay:Q}=np({enabled:e,returning:A,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:l,metadataScope:m,readMetadata:b,selectedId:N.
id});ip({emulator:S?N.id:null,inline:v?t:null,refetchBuild:F.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let X=W.isError?et(W.error,"list your games"):null,oe=ie.find(Ee=>Ee.id===N.id),te=F.data?.
code==="NO_GAME"&&!F.isFetching&&!F.isError,ce=T&&(k||S)&&te,de=ce||N.id===It||!N.id?U:I?{...Y??oe,...I}:Y??oe??null,H=Mg({frameRef:x?i:null,target:y,profile:l,selection:N,game:de}),V=H?null:F.isError?
et(F.error,"read the game build"):X;_(()=>{ce&&(R(Ee=>({id:null,reload:Ee.reload})),Pe(o,Yl,null))},[ce,N.id]),_(()=>{w&&H&&C(!0)},[w,H?.id]),_(()=>{w&&k&&p===null&&Wt("page")},[w,k,p]),_(()=>()=>En("\
page"),[]);let{player:J,opened:Oe}=as({id:H?.id??null,reload:N.reload,game:I,queryFn:Gl(H?.id,()=>!!de&&n()),enabled:(k||S)&&E&&!!H&&x,canRequest:e&&!!de,target:y}),xe=O(null),he=is(F.isError?null:I,J.
data),me=!!(x&&he&&M!==he),Me=k&&!c&&(E||w),ne=(Me||S)&&x&&H&&J.data?.url&&!J.isError&&!J.data.error?`${Oe}:${J.data.url}`:null,ae=!!(Me||ne)&&x&&w,ve=Xn({ctx:o,frameKey:ne,frameRef:i,onAnnotate:s(Ee=>ia(
o,H,Ee,r),"onAnnotate"),visible:ae&&!h}),ze=s(()=>aa(o,H,ve.snap,r),"ask"),$e=F.isError?null:I,We=xn($e,e&&w&&x),Ge=e&&w&&x&&$e?.id===H?.id&&We&&!We.thumb?$e?.id:null,se=ae&&ve.frame.ready&&!ve.frame.
paused,Ke=ha({ctx:o,frameKey:ne,frameRef:i,gameId:Ge,playing:se,snap:ve.snap,canUseBackend:r});return{ask:ze,bridge:ve,capturesOpen:P,currentBuild:he,frameKey:ne,game:H,gameError:V,gameList:ie,games:q,
libraryError:X,onEmulator:w,onFrameLoad:Ke,play:s(Ee=>{Ws("page",()=>{Q(Ee),R(Ze=>({id:Ee,reload:Ze.reload+1})),Pe(o,Yl,Ee)}),d("emulator")},"play"),player:J,playerVisible:ae,rebuilt:me,selected:de,setCapturesOpen:B,
setDismissed:G,setEmu:R,shelf:W,showPlayerStage:Me,stageRef:xe}}s(mp,"useStudioEmulator");var ub="96px",pb=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${He};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Z};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${He};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${He};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${Z};font-style:normal;letter-spaci\
ng:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,fb=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,mb=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${ub}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${ub}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
font:700 18px ${Z};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:\
2px
solid var(--ui-accent);outline-offset:4px}`,hb=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-game
.dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{animation:no\
ne}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var ni=[],hp=new Set,gb=s(()=>{for(let e of hp)e()},"changed");function gp(){return ni.length?ni[ni.length-1].id:null}s(gp,"wantedBackground");function bb(e){return hp.add(e),()=>hp.delete(e)}s(bb,"on\
BackgroundChange");function uo({id:e}){return ue(()=>{let t={id:e};return ni.push(t),gb(),()=>{ni.splice(ni.indexOf(t),1),gb()}},[e]),null}s(uo,"Background");function tE(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(tE,"noProviderReady");function xb({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!tE(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${_e} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${ke}\
.`]}),f(j,{onClick:s(()=>L.navigate?.(oo("accounts",void 0,Bt())),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(xb,"ProviderNoti\
ce");function yb(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",ke,t.installation,t.session])}s(yb,"studioWorkspace");function po(e,t){
return e.workspace?t+":"+e.workspace:t}s(po,"workspaceKey");function vb(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Fe(e,t);if(n==null)continue;let r=po(e,t);Pe(e,r,n)&&Pe(e,
t,null)}}s(vb,"restoreWorkspace");var xa=new Map;function wb(e){xa.clear(),Vu(e),Yu(t=>{for(let n of xa.values())n.value.get().idea||n.edit({plan:t})})}s(wb,"registerDrafts");function kb(e){let t=po(e,"buildNewGame");if(!xa.has(t)){let n=Fe(
e,t),r=be({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:ao.get()}),o=s(c=>{let l={...r.get(),...c};r.set(l),Pe(e,t,l.idea||l.plan!==ao.get()?l:null)},"edit"),i=s(c=>{r.
get()===c&&o({idea:"",plan:ao.get()})},"clear");xa.set(t,{value:r,starting:be(!1),edit:o,clear:i})}return xa.get(t)}s(kb,"newGameDraft");var nE=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Guided",text:"Answer a few questions, then appro\
ve each part as it is made.",ends:"Ends with a game you can play"}];function rc({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:c=!1}){let{value:l,starting:d,edit:u,clear:p}=kb(
e),m=le(l),h=m.idea,g=m.plan?"plan":"build",x=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),b=le(d),A=O(null);ue(()=>{let k=A.current;k&&(k.style.height="auto",k.style.height=`${Math.
min(Math.max(k.scrollHeight,66),220)}px`)},[h]),ue(()=>{let k=A.current;if(!(!k||!t)){if(t.current){let{start:w,end:N,direction:R}=t.current;t.current=null,k.focus(),k.setSelectionRange(w,N,R)}return()=>{
!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||c)){d.set(!0);try{
await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),S=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g==="build"?"pl\
an":"build";y(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:[
"What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(k=>x(k.target.value),"\
onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one s\
tormy night…",ref:A,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start Guided mode":"Start building",className:"\
cs-b-send",disabled:!n||!r||b||c||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?c?"hermretro is updating. You can start in a moment.":g==="plan"?"Start Guided mode":"Start building":"Installing gam\
e tools",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(xb,{options:o},"providers"),a("div",{"aria-l\
abel":"How to start",className:"cs-b-opts",role:"radiogroup",children:nE.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(()=>y(k.id),"\
onClick"),onKeyDown:S,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",{children:k.
text}),a("em",{children:k.ends})]})]},k.id))})]})}s(rc,"BuildNewGame");function rE(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(rE,"createSlots");var bp=rE();
function Fn({name:e,props:t={},slots:n=bp}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Fn,"Slot");var Zt=_t(null),Ap=_t(!1),Cr=new Map,er=new Map,sc=new Set,fo=new Set,vp=be(0),Ab=200,xp=32*1024*1024,oE=15e3,ya={state:"loading"},Sb={state:"none"},oc=0,yp=0,wp=!1,Eb=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),kp=s(e=>Cr.get(e)??er.get(e),"findAsset"),Cb=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>oE,"expired");function Sp(e){let t=er.get(e);t&&(oc-=t.bytes,er.delete(e),sc.delete(e))}s(Sp,"dropCac\
hedAsset");function sE(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=er.size<Ab&&oc+r<=xp;if(!(r>xp||!e.listeners.size&&!o))for(e.bytes=r,er.set(e.
key,e),e.listeners.size||sc.add(e.key),oc+=r;er.size>Ab||oc>xp;)Sp(sc.values().next().value??er.keys().next().value)}s(sE,"keepCachedAsset");async function iE(e){let{path:t,version:n,root:r}=e,o=Sb;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,c=typeof n=="string"&&n.startsWith("kept:")?n.slice(5):null,l=await ye(xh,{path:t,root:r,...c?{version:c}:i?{at:i}:{}},2e4);o=
l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.code??null}}catch{}if(Cr.get(e.key)===e&&!(!e.listeners.size&&(Cr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state===
"ok"?0:Date.now(),sE(e);for(let i of e.listeners)i(o)}}s(iE,"loadAsset");function aE(){for(wp=!1;yp<4&&fo.size;){let e=fo.values().next().value;if(fo.delete(e),!e.listeners.size){Cr.delete(e.key);continue}
yp+=1,iE(e).finally(()=>{yp-=1,Nb()})}}s(aE,"pumpAssets");function Nb(){!wp&&fo.size&&(wp=!0,queueMicrotask(aE))}s(Nb,"scheduleAssetPump");function Ep(e,t,n,r){let o=Eb(e,t,n),i=kp(o),c=Cb(i);if(i?c?(Sp(
o),i.result=ya,i.failedAt=0,fo.add(i)):er.delete(o)&&(er.set(o,i),sc.delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:ya,failedAt:0},fo.add(i)),Cr.set(o,i),i.listeners.add(r),Nb(),
c)for(let l of i.listeners)l(i.result);else i.result!==ya&&r(i.result);return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Cr.get(o)!==i||(fo.delete(i)||i.result!==
ya)&&Cr.delete(o)})}}s(Ep,"subscribeAsset");function ri(...e){let t=new Set(e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of er)n(o)&&Sp(r);for(let[r,o]of Cr)
n(o)&&(Cr.delete(r),fo.delete(o));vp.set(vp.get()+1)}s(ri,"forgetAsset");function Cp(){return le(vp)}s(Cp,"usePutBack");function Dt(e,t){let n=Cp(),r=Qe(Zt),o=Qe(Ap),i=e?Eb(e,t,r):null,c=i&&!o?Cb(kp(i)):
!1,l=Le(d=>e&&!o?Ep(e,t,r,d):()=>{},[e,t,r,n,c,o]);return hh(l,()=>i?kp(i)?.result??ya:Sb)}s(Dt,"useAsset");function mo(e,t){let n=Qe(Zt),r=Dt(e,t),{state:o,asset:i}=r,c=O(null);ue(()=>{o!=="loading"&&
(c.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);let l=c.current;return o==="loading"&&l?.path===e&&l.version===t&&l.root===n?{state:"ok",asset:l.asset}:r}s(mo,"useAssetPrevie\
w");function ic(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(ic,"parts");function dn(e,t){let[n,r]=[ic(e),ic(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,c)=>i!==r[c]);return o!==-1&&n[o]>r[o]}s(dn,"isNewer");function Np(e,t,n){return ic(n)?(Array.isArray(e)?e:[]).filter(r=>dn(r.version,t)&&!dn(r.version,n)):[]}s(Np,"releasesBetween");function Xt(e){
return ic(e)?.join(".")??null}s(Xt,"stable");async function va(e){let n=(await gt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await gt(e.route,Nt,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(va,"readPlugin");function Kp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=Xt(n?e.catalog_version:r);return o&&t&&!dn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(Kp,"offerFor");function oi(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(oi,"sameOffer");var ac=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function Rp(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||(Xt(r)?null:r),expected:n??e?.latest}}s(Rp,"activationTarget");function Kb({revision:e,sha:t}){return e&&!Xt(e)&&t&&e!==t}s(Kb,"conflictingCommits");function Bp(e,t){
let n=Xt(t.version);return e.source&&ac(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||Kb(e)||e.expected&&n&&e.expected!==n&&n!==Xt(e.from)}s(Bp,"differentInstall");function Rb(e,t){return!e.
sha||e.source!==ac(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&Kb(e)}s(Rb,"sameReply");function Bb(e,t){let n=Xt(t.version);if(!t.installed_sha&&!dn(n,e.from))return null;let r=Rb(e,
t);return{external:!0,replaced:!0,source:ac(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(Bb,"replacementFor");async function Pb(e,t,n,r){let o=await va(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=Kp(o,t);if(r){
let c=Rp(r.offer,r.sha,r.expected),l=c.sha,d=dn(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(Bp({...c,from:r.from},o)&&!(r.confirmed&&Rb(c,o)))return{changed:o};if(r.confirmed||
l&&o.installed_sha===l||!l&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:ac(o),expected:Xt(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!oi(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!oi(n,i)?{changed:o}:{offer:i}}s(Pb,"checkOffer");var lc=s(e=>gt(e.route,Nt,{sync:!1,activation_only:!0},15e3),"identity");async function Pp(e,t,n){let r=await lc(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(Pp,"installedProcess");async function cc(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let c=await Pp(i,e,n);return[i.profile,c]}));return Object.fromEntries(o)}s(cc,"checkInstallation");var dc=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],ho="update",ls="updatePending",lE=3e5;function Nn(e,t,n,r){return gt(e.route,t,n,r)}s(
Nn,"requestOn");async function cs(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="function")
return null;let i=(await L.profileRoutes().catch(()=>[])??[]).find(c=>at(c)===n&&(c.connectionId??"local")===r);return i&&t===pe()?{route:i,profile:n}:null}s(cs,"installTarget");async function si(e=!1){
let t=pe(),n=ut();if(n?.route?.connectionId===(t.connectionId??"local")&&at(n.route)===ke)return{route:n.route,profile:ke,owner:t};if(typeof L.profileRoutes!="function"||typeof L.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await L.profileRoutes()??[]).find(i=>at(i)===ke&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==pe())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(si,"studioReloadTarget");var cE=new Set(["starting","working","waiting","streaming"]);async function en(e){if(!e)return[];let t=await Nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>cE.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(en,"busyChats");function tr(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(tr,"busySentence");function Mp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(Mp,"activationProblem");async function dE(e){if(e.owner&&e.owner!==pe())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof L.profileRoutes!=
"function")return!1;let i=at(t)??e.profile??o.profile;if(t=(await L.profileRoutes())?.find(l=>l.connectionId===(o.connectionId??"local")&&at(l)===i),!t||o!==pe())return!1}let n=s(o=>L.requestProfile(t,
"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!Mp(r)}s(dE,"reloadStudio");async function Mb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:c=2e3,checkTries:l=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(m){if(u+=1,u>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(m?.message??m)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(m=>globalThis.setTimeout(m,c))}if(i(null),e&&t.profile===ke&&e.profile!==ke){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==pe())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await Nn(e,Kl,{},24e4)}catch(m){p={ok:!1,error:String(m?.message??m)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let m=await r();if(m.length)return{ok:!1,error:tr(m,"reload")}}catch(m){return{ok:!1,error:String(m.message??m)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await Pp(t,e,n):void 0;return{ok:!0,reloaded:await dE(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(Mb,"loadIntoStudio");async function wa({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:c,owner:l,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:m=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:A=5}){let v,S={...d?.processes};try{if(d?.root&&d.root!==c)throw new Error("The HermRetro installation changed.");if(v=await Pb(
e,r,o,d),c&&!v.changed&&(v.offer||v.reload)){S=await cc(e,t,c);let P=d?.processes?.[e.profile];d?.restart&&P&&(S[e.profile]=P)}}catch(P){return{kind:d?"partial":"failed",error:String(P.message??P)}}if(v.
changed)return d&&x(),{kind:"changed",row:v.changed,error:"Check for updates again on the hermretro page."};if(!v.reload&&!v.offer)return{kind:"current"};let k;try{k=await u()}catch(P){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(P?.message??P)})`}}if(k.length)return{kind:"busy",chats:k};let w=await p();if(w)return{kind:"failed",error:w};if(l&&l!==pe())return{
kind:"failed",error:"The active Hermes profile changed."};m(0);let N;if(v.reload)N={ok:!0,restart_required:v.restart};else{if(g({root:c,processes:S,offer:v.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let P=s(B=>(d||x(),B),"refuse");try{N=await Nn(e,"plugins.manage",{action:"update",name:$,...n},lE)}catch(B){let T=String(B?.message??B??"The update di\
d not finish.");return typeof B?.code=="number"?P({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(N?.scan_blocked){let B=Array.
isArray(N.scan_findings)?N.scan_findings:[];return P(N.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${N.scan_verdict??"blocked"}).`})}if(N?.consent_required)return P(n.accept_capabilities?{kind:"failed",error:N.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(N.delta_lines)?N.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!N?.ok)return P({kind:"failed",error:N?.error??"The update did not finish."});if(N.unchanged)return P({kind:"current"});
if(g({root:c,processes:S,offer:v.offer,expected:i,from:r,confirmed:!0,restart:Mp(N),sha:N.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(l&&l!==pe())return{kind:"partial",
error:"The active Hermes profile changed."};let E=(v.reload?v.restart:Mp(N))?[e.profile]:[];if(m(1),t&&t.profile!==e.profile){let P=await Mb({install:e,studio:t,root:c,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:b,checkTries:A});if(!P.ok)return{kind:"partial",error:P.error};P.reloaded||(E.push(t.profile),S[t.profile]=P.process)}m(2);let C=v.offer??d?.offer,M=E.length>0,G=v.external??Rp(C,N.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:M,gateways:E,processes:S,at:Date.now(),...G}),{kind:"updated",restart:M}}s(wa,"runUpdate");async function ka({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:c,waitMs:l,checkTries:d}){let u;try{u=await r()}catch(m){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(m?.message??m)})`}}if(u.length)return{kind:"busy",chats:u};let p=await Mb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:c,waitMs:l,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??ke,process:p.process}:{kind:"failed",error:p.error}}s(ka,"runReload");var Tp="0.28.2:5f3f3c748be88aa7183b71c97659fce4c0691e070d6f25c46398e6e586fdb4da";async function Tb(e,t,n){let r=pe(),o=await cs(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
ke?await cs({profile:ke},r):null;if(n&&e.profile!==ke&&!i)throw new Error("Studio unavailable.");let c=t.source||t.sha||t.expected,[l,d,u]=await Promise.all([lc(o),i&&lc(i),c&&va(o)]);if(r!==pe())throw new Error(
"The Hermes profile changed.");let p=[[l,e.profile]];if(i&&p.push([d,ke]),c){if(!u)return{restartFor:"manager"};if(Bp(t,u)){let g=Bb(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let m=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,x]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==l.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let b=h[x]??t.process,A=b?!!(g.process&&g.process!==b):!t.gateways&&dn(y.
version,t.from);if(g.restart_needed||m.includes(x)&&!A)return h[x]??=b??g.process,{restartFor:"hermes",gateway:x,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==l.plugin.
version||g.desktop_build!==l.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==l.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==Xt(l.plugin.version)?{restartFor:"\
manager"}:l.desktop_build!==Tp?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:l.plugin.version}}s(Tb,"verifyActivation");function _p(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof L.restartGateway=="function")}s(_p,"canRestart");async function _b(e,t,n,r){if(e!==pe()||!_p(e,t))return!1;let o=await si(n),i=await cs({profile:t},e);if(!i||(await en(i)).length||o&&t!==
ke&&(await en(o)).length)throw new Error("Check that all chats are idle before restarting.");let c=await r();if(c)throw new Error(c);return e!==pe()?!1:await L.restartGateway()===!0}s(_b,"restartHere");function Ip(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(Ip,"belongs");var uc=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function ii(e,t){let n=Fe(
e,ls);return n&&Ip(n,t)?ls:ls+uc(t)}s(ii,"pendingKey");function Kn(e,t,n){return Pe(e,ho+uc(t),n?{...n,...t}:null)}s(Kn,"saveActivation");function uE(e,t){let n=Fe(e,ho+uc(t));if(n)return n;let r=Fe(e,
ho);return!r||!Ip(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(Kn(e,t,r)&&Pe(e,ho,null),r)}s(uE,"receipt");function Ib({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:c,
resolving:l,state:d,setState:u,offer:p,latest:m}){let h=uc(t),g=pe(),x=O(null),[y,b]=K(null),[A,v]=K(null),S=A?.key===h?A:Fe(e,"updateLater"+h)??Fe(e,"updateLater"),k=!!(p&&(S?.target===p.revision||m&&
S?.version===m)),w=JSON.stringify([h,p?.source,p?.revision]),N=d.phase==="idle"&&!d.queued,R=x.current?.key===h&&x.current.visit===g,E=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",C=N?!!(p&&(y===w||!l&&!k)):y===h,M=r?.desktop_build;_(()=>{if(!c)return;let P=Fe(e,"updateVersion"+h),B=!R;if(x.current={key:h,visit:g,connectionId:t.connectionId},!B&&!N)return;if(B){b(null);
let z=Fe(e,ii(e,t));if(z&&Ip(z,t)){u({phase:"partial",step:0,error:z.error??null});return}u({phase:"idle",step:0})}let T=uE(e,t);!T&&!i&&(dn(o,P)||M&&M!==Tp)&&(T={result:"updated",from:P,external:!0,at:Date.
now(),root:r.plugin.root},Kn(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&Xt(o)&&!Xt(P)&&Pe(e,"updateVersion"+h,o)},[h,g,o,M,i,c]),_(()=>{if(d.phase!=="verify"||!R)return;let P=pe(),B=d.marker,T=!0,
z=s(F=>{if(!T||P!==pe())return;let I=Fe(e,ho+h);if(I&&I.at!==B.at)return;if(F.replacement&&!d.followed&&Kn(e,t,F.replacement)){u({phase:"verify",step:2,marker:F.replacement,followed:!0});return}F.replacement&&
(F={restartFor:"manager"});let q={step:2,from:B.from,external:B.external};if(!F.version){let W={...B,restart:F.restartFor==="hermes"||B.restart};F.gateway&&Object.assign(W,{gateway:F.gateway,processes:F.
processes}),Kn(e,t,W),u({...q,...F,phase:"restart",marker:W});return}if(!Pe(e,"updateVersion"+h,F.version)||!Kn(e,t,null)){u({...q,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!dn(F.version,B.from)){u({phase:"idle",step:0}),b(null);return}u({...q,phase:"done",activated:F.version,revision:B.revision??B.sha}),!B.deferred&&!I?.deferred&&b(h)},"finish");return Tb(t,B,n).then(z,
()=>z({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,R]),_(()=>{d.phase==="done"&&!C&&p&&p.revision!==d.revision&&(!m||dn(m,d.activated))&&u({phase:"idle",step:0})},[d.phase,C,p?.revision,m]);
let G=s(()=>{if(p){let P={key:h,version:m,target:p.revision};v(P),Pe(e,"updateLater"+h,P)}b(null)},"later");return{open:(R||E)&&C,initializedHere:R,later:G,show:s(()=>b(h),"show"),hide:s(()=>b(null),"\
hide"),setOpen(P){if(P)b(N?w:h);else if(N)G();else{if(d.phase==="restart"&&R){let B={...d.marker,deferred:!0};Fe(e,ho+h)?.at===B.at&&(Kn(e,t,B),Pe(e,"updateLater"+h,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(Ib,"useNotices");var Db={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function Dp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=Db[n]??Db.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Dp,"UpdateChip");var ai=be(!1);function Et(){return!!ai.get()}s(Et,"isUpdating");function ds(){return!!le(ai)}s(ds,"useUpdating");function zn(e){ai.set(!!e)}s(zn,"setUpdating");var vn="hermretro is updating. You can s\
tart again in a moment.";var pE=[["new","New"],["fixed","Fixed"]];function fE({release:e,dated:t}){let n=pE.map(([o,i])=>[o,i,e.notes.filter(c=>c.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,c])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:c.map((l,d)=>a("li",{children:l.text},d))})]},o))]})}s(fE,
"Release");function Op({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(fE,{dated:t.length>1,release:n},n.version))}):null}s(
Op,"ReleaseNotes");function mE(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(mE,"ridge");var hE=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:mE(t)}));function Ob(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),hE.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(Ob,"Sunset");function Gp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(Op,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(D,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(D,{name:"chevron-down",size:16})]}),a(Op,{releases:t})]})]})}s(Gp,"Highlights");function go({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(Ob,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(D,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(D,{name:"close",size:16})}):null]})}s(go,"UpdateHead");var bo=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),us=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function pc({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(D,
{name:"clock",size:13}),e]}):null}s(pc,"WaitLine");function Gb({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(Gb,"UpdateButton");function gE({step:e,waiting:t}){let n=t?.length?dc.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):dc;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(D,{name:"check",size:13}):o===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(gE,"Steps");function bE({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(bE,"Findings");var Aa=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function xE(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(go,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/dc.length*100}%`}})},"bar"),a(gE,{step:e.step,waiting:e.waiting},"s"),a(bo,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(go,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Aa(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(bE,{review:e.review},"f"):null]},"b"),a(bo,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(us,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(go,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Aa(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
bo,{children:[r,a(us,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(go,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?Aa(e.error||"Hermes could not confirm the installation."):Aa(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(pc,{text:e.blocked},"w"),a(bo,{children:[r,a(us,{},"fill"),e.uncertain&&a(j,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",c=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",l=o&&e.commands?a(j,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(j,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(go,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:Aa(c)},"b"),a(pc,{text:e.restartError||i&&e.blocked},"w"),a(bo,{children:[a(j,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(us,{},"fill"),!o&&a(j,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),l]},"f")]}case"done":return[a(go,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(Gp,{releases:e.installedNotes},"n"),a(bo,{children:[f("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),
"Ready to use"]},"ok"),a(us,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(go,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
Gp,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(D,{name:"link-external",size:12})]},"new"),a(pc,{text:e.
blocked},"w"),a(bo,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(us,{},"fill"),a(Gb,{update:e},"go")]},"f")]}}s(xE,"content");var yE='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Lp({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",c=s(()=>r(!1),"close"),l=O(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...l.current?.querySelectorAll(yE)??[]],"inside");(p()[0]??l.current)?.
focus();let m=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let x=g.indexOf(document.activeElement),y=h.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),c())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,children:xE(e,i?c:null)})}):
null}s(Lp,"UpdateDialog");var Fp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
.cs-upd-head h2{font-size:30px;padding-right:24px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:center;color:var(--ui-text-secondary);display:flex;font:700 11px ${Z};gap:8px;
letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui-text-primary);padding:3px 7px}.cs-upd-x{appearance:none;background:non\
e;
border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-upd-notes,.cs-upd-body{border-top:1px solid var(--ui-stroke\
-secondary);
display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin\
:0}
.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top:1px dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10p\
x}
.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${Z};letter-spacing:.08em}.cs-upd-relh span{color:var(--ui-text-tertiary);font:11px ${Z}}.cs-upd-grp{display:flex;flex-direction:column;
gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${Z};letter-spacing:.14em;padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,va\
r(--ui-accent)
16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-mix(in srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:colu\
mn;
gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center\
;
border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px 24px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-it\
ems:center;
color:var(--ui-green);display:flex;font:700 11px ${Z};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{
background:var(--ui-accent);display:block;height:100%;transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:va\
r(--ui-text-primary);
display:flex;font-size:13px;gap:8px;line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px solid va\
r(--ui-stroke-secondary);
display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:flex;font-size:13.5px;gap:10px}.cs-\
upd-steps
li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text-secondary)}.cs-upd-steps li[data-state=\
done]>
:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:11.5px/1.5 ${Z};margin:0;max-height\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var fc=30*6e4,vE=5e3,wE=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function kE(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
kE,"queuedSentence");function zp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let c=je(),l=t.data?.plugin?.installed_in??null,d=l&&!l.linked?l.profile??null:null,
u=t.data?.plugin?.version??null,p=pe(),m={connectionId:p.connectionId??"local",profile:d},h=ii(e,m),g=[$,"plugin-update",d,m.connectionId],x=we({queryKey:g,queryFn:s(async()=>{let me=await cs(l,p);return me?
{target:me,row:await va(me)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:fc,staleTime:fc/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=K({phase:"idle",step:0}),A=!!t.data?.restart_needed,
v=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,S=x.data?.target??null,k=x.data?.row??null,w=n&&d&&S&&!A&&!x.isError?Kp(k,u):null,N=!!(w&&!w.latest),R=we({queryKey:[$,"releases",N],queryFn:s(
async()=>(await ln(Vh,{tags:N},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||y.phase==="done"),refetchInterval:fc,staleTime:fc/2,refetchOnWindowFocus:!1,retry:!1}),E=R.data?.ok?R.data.releases:[],C=w?.latest??
(N?Xt(E.find(me=>me.sha===w.revision)?.version):null),M=!!w&&(!C||dn(C,u)),G=Np(E,u,C),P=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:T,later:z,show:F,hide:I,initializedHere:q}=Ib(
{ctx:e,scope:m,version:u,stale:A,state:y,setState:b,settled:v,studioExists:P,status:t.data,resolving:N&&R.isFetching&&!R.data,offer:M?w:null,latest:C}),W=O(!1),U=O({tried:!1,after:-1}),ie=v&&q&&A,Y=M&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||ie,Q=we({queryKey:[$,"update-busy",m.connectionId],queryFn:s(async()=>en(await si(P)),"queryFn"),enabled:n&&Y,refetchInterval:vE,retry:!1}),X=y.
raced&&(Q.dataUpdatedAt??0)>y.racedAt,oe=!X&&y.raced||(Array.isArray(Q.data)?Q.data:[]);_(()=>{X&&b(me=>({...me,raced:void 0,racedAt:void 0}))},[X]);let te=s(me=>r?wE(me):o||(oe.length?tr(oe,me):null),
"blockedFor"),ce=te("update"),de=s(async(me={options:{},offer:w,latest:C,owner:p,profile:d})=>{if(W.current||!S)return;let Me=Fe(e,h),ne=!!Me,{options:ae}=me;if(me.owner!==pe()||me.profile!==d||!ne&&!oi(
me.offer,w)){b({phase:"idle",step:0}),I();return}if(F(),ce){o||b(We=>({...We,queued:me}));return}W.current=!0,zn(!0),b({phase:"updating",step:0});let ve,ze;try{let We=null;try{We=await si(P)}catch(Ge){
ve={kind:"failed",error:`Could not reach the hermretro profile (${String(Ge?.message??Ge)})`}}ve??=await wa({install:S,studio:We,options:ae,expected:me.offer,latest:me.latest,root:t.data?.plugin?.root,
owner:p,pending:Me,version:u,busy:s(()=>en(We),"busy"),confirmInstallIdle:i,onStep:s(Ge=>b(se=>({...se,step:Ge})),"onStep"),onWaiting:s(Ge=>b(se=>({...se,waiting:Ge})),"onWaiting"),mark:s(Ge=>Pe(e,h,{
...m,...Ge,at:Date.now()}),"mark"),refused:s(()=>Pe(e,h,null),"refused"),remember:s(Ge=>{ze={...Ge,from:Me?.from??u,root:t.data?.plugin?.root},Kn(e,m,ze)&&Pe(e,h,null)},"remember")})}finally{W.current=
!1,zn(!1)}if(p!==pe())return;if(ve.kind==="changed"){c.setQueryData(g,{target:S,row:ve.row}),b({phase:"idle",step:0}),I();return}c.invalidateQueries({queryKey:[$]}),ve.kind==="partial"||Fe(e,h)&&["fai\
led","blocked"].includes(ve.kind)?(Pe(e,h,{...Fe(e,h),at:Date.now(),error:ve.error??null}),b({phase:"partial",step:0,error:ve.error??null})):ve.kind==="updated"?b({phase:"verify",step:2,marker:ze}):ve.
kind==="current"?(b({phase:"idle",step:0}),z(),L.notify({kind:"success",message:"hermretro is already up to date."})):ve.kind==="busy"?b(We=>({phase:ne?"partial":"idle",step:0,error:ne?We.error??null:
null,queued:ne?!1:me,raced:ve.chats,racedAt:Q.dataUpdatedAt??0})):ve.kind==="review"?b({phase:"review",step:0,review:ve,attempt:me}):b({phase:"failed",step:0,error:ve.error,attempt:me})},"start"),H=s(
async()=>{if(W.current)return;W.current=!0,zn(!0),b({phase:"updating",step:1});let me;try{let Me=null;try{let ae=pe();Me=await si(P)??{...ae.discovery.selection,owner:ae}}catch(ae){me={kind:"failed",error:`\
Could not reach the hermretro profile (${String(ae?.message??ae)})`}}let ne=await cs(l,p);if(!me&&!ne&&d&&d!==ke&&(me={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is install\
ed`}),!me&&ne&&t.data?.plugin?.root)try{await cc(ne,Me,t.data.plugin.root)}catch(ae){me={kind:"failed",error:String(ae.message??ae)}}me??=await ka({root:t.data?.plugin?.root,install:ne,studio:Me,busy:s(
()=>en(Me),"busy"),confirmInstallIdle:i})}finally{W.current=!1,zn(!1)}if(p===pe()){if(me.kind==="busy")U.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(me.kind==="failed")b({phase:"\
partial",step:0,error:me.error,reloadOnly:!0});else{let Me=me.kind==="restart",ne={result:"updated",external:!0,restart:Me,gateways:Me?[me.gateway]:[],processes:Me?{[me.gateway]:me.process}:{},from:u,
at:Date.now(),root:t.data?.plugin?.root};Kn(e,m,ne),b({phase:"verify",step:2,marker:ne})}c.invalidateQueries({queryKey:[$]})}},"reload"),V=ie&&["idle","failed"].includes(y.phase)&&Array.isArray(Q.data)&&
(Q.dataUpdatedAt??0)>U.current.after&&!te("reload");_(()=>{v&&q&&!A&&(U.current={tried:!1,after:-1})},[v,q,A]),_(()=>{V&&!U.current.tried&&!W.current&&(U.current={...U.current,tried:!0},H())},[V]),_(()=>{
let me=y.queued||y.attempt;me&&(!oi(me.offer,w)||me.owner!==p||me.profile!==d)?(b({phase:"idle",step:0}),I()):y.queued&&y.phase==="idle"&&!ce&&!W.current&&de(y.queued)},[y.queued,y.attempt,y.phase,p,d,
ce,w?.revision,w?.source,w?.latest]);let J=s(async()=>{if(!(W.current||ce)){W.current=!0,zn(!0),b({...y,restarting:!0});try{let me=await _b(p,y.gateway,P,i);if(p!==pe())return;me?(c.invalidateQueries(
{queryKey:[$]}),b(Me=>({phase:"verify",step:2,marker:Me.marker}))):b(Me=>({...Me,restarting:!1}))}catch(me){p===pe()&&b(Me=>({...Me,restarting:!1,restartError:String(me.message??me)}))}finally{W.current=
!1,zn(!1)}}},"restart"),Oe=s(()=>{I(),e.runAction?.("nav.commandPalette")?.ok||L.navigate(jo)},"commands"),xe=y.phase==="verify"?"updating":y.phase,he=y.activated??u;return{visible:xe!=="idle"||q&&M,ready:M,
external:y.external,from:y.from,checked:!!k,linked:!!l?.linked,phase:xe,step:y.step,blocked:y.queued&&ce&&!o?kE(oe,r):ce,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(
()=>{W.current||p!==pe()||!q||!v||Fe(e,h)?.confirmed||Pe(e,h,null)&&(I(),b({phase:"idle",step:0}),c.invalidateQueries({queryKey:g}))},"discard"),uncertain:xe==="partial"&&!y.reloadOnly&&!Fe(e,h)?.confirmed,
review:y.review??null,version:he,latest:C,notes:G,installedNotes:y.from?Np(E,y.from,he):E.filter(me=>me.version===he),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,
restart:_p(p,y.gateway)?J:null,commands:typeof e.runAction=="function"?Oe:null,recheck:s(()=>b({phase:"verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:T,start:s(()=>{de()},"start"),canFinish:v&&
q&&(y.reloadOnly||!!S),finish:s(()=>{y.reloadOnly?H():de()},"finish"),agree:s(()=>{de({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||oi(y.attempt.offer,
w)?z():I()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(Cn.releases)},"whatsNew"),openPlugins:s(()=>{I(),L.navigate(jo)},"openPlugins")}}s(zp,"usePluginUpdate");function Up(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Up,"containTab");function ps({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=O(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let c=s(d=>{d.key==="Escape"&&t(),Up(d,i.current)},"keys"),l=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:c,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,l]}):o,n?null:l]})})}s(ps,"Opt\
ionsDialog");var xo="Restart Hermes to load the updated plugin.";function AE(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(AE,"requireAnswer");function tt({owner:e,route:t,revision:n}){return e===pe()&&hn(e,t,n)}s(tt,"bindingCurrent");function Nr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(Nr,"repairable");async function Lb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>tt(e),"current");if(!i())
throw new Error("The studio connection changed.");let c=await gt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return c}s(Lb,"readAt");async function it(e,t,n,r){return AE(await Lb(
e,t,n,r))}s(it,"requestAt");async function li(e){return!!(await it(e,Nt,{sync:!1,restart_only:!0})).restart_needed}s(li,"restartNeeded");function SE(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ft();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Qo(t)||i.selection?.route!==o)return null;let c={owner:n,revision:r,route:o};return it(c,Vn,{},5e3).then(l=>!tt(
c)||i!==ft()||i.selection?.route!==o||r!==ct.get()||!Qo({route:o,data:l})?null:{...c,data:l}).catch(()=>null)}s(SE,"returningProbe");function Fb(e,t,n){let{owner:r,route:o}=e,i=at(o)??n.profile?.name??
r.profile,c=t.find(l=>l.connectionId===(r.connectionId??"local")&&l.targetProfile===i&&l.profile===(o?.profile??r.profile));return{...e,activationRoute:c,data:{state:"legacy",status:n}}}s(Fb,"legacy");
async function Sa(e,t){let n=await EE(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await it(n,Nt,{sync:!1}),o=typeof L.profileRoutes=="function"?await L.profileRoutes():[];return Fb(
n,o??[],r)}s(Sa,"readFirstRun");async function EE(e,t){let n=ct.get(),r={owner:e,revision:n,route:null},o=SE(r,t),i;try{if(i=await it(r,Vn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ne(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&tt(u)&&ft().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let l=((typeof L.profileRoutes=="function"?await L.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(at(p)===ke)-+(at(u)===ke)),d=!1;for(let u of l){if(i&&at(u)!==ke)continue;let p={owner:e,revision:n,route:u},m;try{m=await it(p,Vn)}catch(h){if(Ne(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&at(u)===ke};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...l.filter(p=>at(p)===ke),null,...l.filter(p=>at(p)!==ke)]){let p={owner:e,revision:n,route:u};try{let m=await it(p,Nt,{sync:!1});if(m.plugin?.id==="hermretro")return Fb(p,l,m)}catch(m){if(!Ne(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(EE,"readBinding");async function zb(e,t=!1){let n=await Sa(pe());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await Lb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(zb,"studi\
oModels");function Ea(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(Ea,"deviceSoftware");function CE({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:c}){let[l,d]=K(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:c,disabled:o||n&&r&&!l}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Kt(n.bytes)]}),n&&a($t,{ctx:e,href:Cn.terms,children:"ModRetro’s terms"}),!t&&a($t,{ctx:e,href:Cn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:l,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(ps,{title:u,
onCancel:i,actions:m,children:h}):a(xt,{open:!0,onOpenChange:g=>{g||i()},children:f(yt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(zt,{children:m.map(({label:g,run:x,disabled:y},b)=>a(j,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(CE,"SetupDialog");function yo(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let c=je(),l=O(null),
[d,u]=K(null),[p,m]=K(!1),h=le(Sn);_(()=>(u(null),m(!1),()=>{l.current=null}),[h]);let g=s(w=>{l.current===w&&(l.current=null,u(null),m(!1))},"finish");_(()=>{let w=l.current;!i&&w&&!w.submitted&&g(w)},
[i]);let x=s(w=>{if(l.current!==w||!tt(w.target)||(n?n.current!==w.target:ut()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,N)=>{l.current===w&&(g(w),w.submitted&&
c.invalidateQueries({queryKey:gn}),L.notify({kind:"error",message:et(N,"set up your Chromatic")}))},"failed"),b=s(w=>{x(w),g(w),c.invalidateQueries({queryKey:gn}),r?.(),w.ready?.(w.target)},"done"),A=s(
async(w,N)=>{if(l.current)return;let R=n?n.current:{owner:pe(),revision:ct.get(),route:ut()?.route},E={target:R,ready:N};l.current=E,m(!0);try{if(!R||!n&&R.route===void 0)throw new Error("Check the st\
udio connection.");x(E);let C=w?await it(R,Os,{action:"prepare",game:w.id}):await it(R,Su,{action:"prepare"});x(E);let{download:M,hardware_enabled:G}=C;if(typeof G!="boolean"||M!==null&&M?.terms!==Cn.
terms)throw new Error("Could not verify the Chromatic setup.");let P=!o&&!G;if(!M&&!P)return b(E);m(!1),u({task:E,download:M,enable:P})}catch(C){y(E,C)}},"start"),k=d&&a(CE,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:N,enable:R}=d;if(!w.submitted){w.submitted=!0,m(!0);try{if(x(w),N){let E=await it(w.target,Su,{action:"install",reviewed:N,acceptVendorTerms:!0},24e4);if(x(w),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(R&&(await it(w.target,Cl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(w)}catch(E){y(w,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:A,pending:p,dialog:k}}s(yo,"u\
seDeviceSetup");function qp({ctx:e,flow:t}){let n=le(Qt),r=n==="setup",o=O(null);_(()=>{n===null&&Wt("setup")},[n]),_(()=>()=>En("setup"),[]);let i=we({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Jn,{id:It,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let c=r?i.data?.url??null:null,l=Xn({ctx:e,frameRef:o,frameKey:c,visible:r});return r?i.isError||i.data?.error?a(Gn,{game:qo,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Ln,{ctx:e,game:qo,visible:!0,frameKey:c,frameRef:o,player:i,ready:l.frame.ready}):a(Sr,{onBring:s(()=>Wt("setup"),"onBring"),where:"Playing beside the chat"})}s(qp,"SetupDemo");function Ca({binding:e}){let t=e?.route?.connectionId??mn(),n=ge(()=>({profile:ke,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!tt(e)?null:a(fh,{toolset:"image_gen",profile:n},
t)}s(Ca,"ImageSettings");var jp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function mc(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(c=>!c.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):jp[e.key]&&r.length?r[(o+jp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(mc,"moveFocus");function Na(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let c=jp[i.key];if(!c||o)return;i.preventDefault();let l=e[(n+c+e.length)%e.length];r(l),i.currentTarget.parentElement?.querySelector(`[data-key="${l}"]`)?.focus?.()},"on\
KeyDown")}}s(Na,"radioProps");var ci="[role^=menuitem]";function Kr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:c=!0,stopEscape:l=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=O({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let m=i??window,h=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(l&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),c&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),c&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,c,l,d])}s(Kr,"useDismiss");function Wp(){let[e,t]=K(!1),n=O(null),r=O(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return Kr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let c=n.current,l=s(d=>{d.relatedTarget&&!c.contains(d.relatedTarget)&&t(!1)},"left");return(c.querySelector("[aria-checked=true]")??c.querySelector(ci))?.focus(),c.addEventListener(
"focusout",l),()=>{r.current+=1,c.removeEventListener("focusout",l)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let c=r.current;return()=>r.current===c},"opening")}}s(Wp,
"usePop");var Hp=s(e=>e.target.matches(ci)?mc(e,e.currentTarget,ci):null,"menuKeys");var fs={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},NE={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Ub(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Ub,"componentState");var qb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function $p(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),c=i("bytes"),l=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>fs[u.id]).join(" + "),detail:Kt(c)+(l?" / "+Kt(l):"")+(d?" · "+Kt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:l?Math.min(100,100*c/l):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=qb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+fs[r.id]}}s($p,"instal\
lActivity");function KE(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(KE,"statusLabel");function hc({flow:e,onBuild:t}){
let[n,r]=K(!1),[o,i]=K(!1),[c,l]=K(""),d=O(null),{data:u,progress:p,retry:m}=e,h=Object.keys(fs).find(N=>Ub(p,N)==="failed"),g=$p(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=KE(e,h,x,g);Kr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let A=s(async N=>{i(!0),l("");try{await N(),e.reload()}catch(R){l(R.
message)}finally{i(!1)}},"act"),v=s((N,R,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{A(R)},"onClick"),children:N},N),"action"),S=p?.state==="cancelled",k=h&&p.run.components[h].error,
w=c||e.error||m&&(k||!S&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(N=>{N.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(D,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(fs).map(([N,R])=>{let E=Ub(p,N);return f(
"div",{children:[R,a("span",{"data-state":E,children:E==="running"&&qb[p.run?.components?.[N]?.activity?.stage]||NE[E]})]},N)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?v(h&&!S?"Retry "+fs[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),Nr(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(hc,"InstallStatus");var jb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Wb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var bc=[$,"install"],Ka="installStartPending",Hb="start_admitted",RE=6e4,BE=new Set(["idle","running","done","failed","cancelled","interrupted"]),nr="The install status could not be confirmed.",Yb="Th\
e game tools are being installed.";function Ra(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&BE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Ra,"confirmedInstall");function di(e){return Ra(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?Yb:null:nr}s(
di,"installBlock");function Un(e){return e.storage.get(Ka,null)}s(Un,"pendingStart");function Vb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Vb,"val\
idAdmission");function vo(e,t){return Vb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(vo,"sameAdmission");function Yp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Yp,"installBusy");async function $b(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await ln(_n,o,3e4);if(Ra(i))return i;n=i}catch(o){let{message:i,
notLoaded:c}=Ne(o);n={error:i,unsupported:c}}let r=e.getQueryData(bc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||nr}}s(
$b,"fetchInstall");function gc(e,t){return e&&t?.ok===!0&&vo(e.admission,t.expired_admission)}s(gc,"expired");function Vp({ctx:e,enabled:t,polling:n}){let r=je(),o=O(!1),[i,c]=K(null),l=Un(e),d=we({queryKey:bc,
queryFn:s(()=>$b(r,Un(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let S=v?.state?v.state.data:v;return Un(e)||S?.ok===!1||Yp(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Ra(d.data),p=Yp(
d.data),m=l&&!gc(l,d.data),h=i===!0||!!m&&vo(i,l.admission),g=d.isError?Ne(d.error).message:d.data?.error,x=m&&(l.error||nr)||!u&&(g||d.data&&nr)||null,y=!m&&!p&&u;return _(()=>{gc(l,d.data)&&vo(l.admission,
Un(e)?.admission)&&e.storage.set(Ka,null)},[e,l,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||Un(e)||Et())return null;o.current=!0,c(!0);let v=null;try{let{data:S}=await ln(
_n,{action:"prepare_start"},3e4);if(S?.ok!==!0||!Vb(S.admission))return{ok:!1,error:S?.error||nr};if(Un(e)||Et())return null;if(e.storage.set(Ka,{admission:S.admission}),!vo(S.admission,Un(e)?.admission))
return{ok:!1,error:nr};v=S.admission}catch(S){return{ok:!1,error:Ne(S).message||nr}}finally{o.current=!1,c(v)}try{let S;try{S=(await ln(_n,{action:Hb,admission:v},RE)).data}catch(N){S={error:Ne(N).message}}
let k=vo(v,S?.admission)&&Ra(S,!0),w=S?.ok===!1&&(vo(v,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAVAILABLE"||S.error===`Unknown action '${Hb}'.`);if(!vo(v,Un(e)?.admission))return null;
if(k){if(await r.cancelQueries({queryKey:bc}),!vo(v,Un(e)?.admission))return null;r.setQueryData(bc,S)}if(k||w)e.storage.set(Ka,null);else{let N=S?.error||nr;e.storage.set(Ka,{admission:v,error:N}),S=
{...S,ok:!1,code:"UNAVAILABLE",error:N}}return d.refetch?.(),S}finally{c(S=>S===v?null:S)}},"start"),starting:h,unavailable:x,confirmIdle:s(async()=>{let v=Un(e),S=await $b(r,v),k=Un(e);return o.current||
Yp(S)?Yb:v&&!gc(v,S)||k&&!gc(k,S)?k?.error||v?.error||nr:Ra(S)?null:S.error},"confirmIdle"),updateBlock:x||(u?null:nr)}}s(Vp,"useInstall");async function PE(e){let{status:t}=e.data,n=at(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(xo);let o={profile:n,route:r,owner:e.owner},i=await ka({install:null,studio:o,busy:s(()=>en(o),"busy"),loadedNow:s(()=>{if(!tt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let c=await it({...e,route:r},_n,{action:"status"});return di(c)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
tr(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(xo)}s(PE,"activate");function Qb({binding:e,reload:t}){let[n,r]=K(!1),[o,i]=K(""),c=s(async()=>{
r(!0);try{await PE(e),tt(e)&&t()}catch(l){tt(e)&&i(l.message)}finally{r(!1)}},"load");return f("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:c,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>L.navigate(jo),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Qb,"LegacyGateway");function Ba(e,{paused:t,beforeLoad:n}={}){let[r,o]=K(null),[i,c]=K(!1),[l,d]=K(""),u=je(),p=O(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??mn(),x=s(()=>u.invalidateQueries(
{queryKey:[$,"models",g]}),"invalidate"),y=s(()=>L.navigate(oo("accounts",void 0,g)),"manage"),b=s(async A=>{let v={again:!1};p.current=v;let S=s(()=>p.current===v,"current");c(!0),d("");try{if(n&&!await n(
S)){v.again=!1;return}if(!h&&!A)return;let k=await zb(m,A);if(!S()||!tt(e))return;v.again||o(k),A&&x()}catch(k){S()&&!v.again&&(o(null),d(k.message))}finally{S()&&(p.current=null,v.again&&tt(e)?b(!1):
c(!1))}},"load");return na(!t&&h,()=>{p.current?p.current.again=!0:b(!1)}),ue(()=>(o(null),e&&b(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:l,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(Ba,"useProviderCatalog");function Jb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:c,saving:l,saved:d}){let[u,p]=K(d?.provider?d:null),m=zl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],x=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],A=!y||br(b)?[]:xr(b),v=u?.effort??"",S=y&&(!v||A.some(([N])=>N===v)),k=s(
()=>{if(!S)return;let N={provider:g.slug,model:y,...v?{effort:v}:{}};p(N),n(N)},"submit"),w=s(N=>{let R=e.find(E=>E.slug===N);p({provider:N,model:R.models[0]})},"chooseProvider");return f("fieldset",{
disabled:l,children:[e.length?f(Ie,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:N=>w(N.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(N=>a("option",{value:N.slug,children:N.name||N.slug},N.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:N=>p(
{provider:g.slug,model:N.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(N=>a("option",{value:N,children:zs(N)},N))]})]}),!!y&&(!!A.length||!S)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...A].map(([N,R])=>a("button",{"ari\
a-pressed":N===v,onClick:()=>p({provider:g.slug,model:y,effort:N}),children:R},N))})]})]}):!c&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:c,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:c||!S,onClick:k,children:"Use for new games"})]})]})}s(Jb,"ProviderDefaults");function xc({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,c]=K(!1),[l,d]=K(!1),[u,p]=K(""),m=!n,h=s(async w=>n&&await li(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:A,refresh:v}=Ba(t,{paused:l,beforeLoad:h}),S=O(0);_(()=>()=>{S.current++},[t.data.session]);let k=s(async w=>{if(!tt(t))return;let N=++S.current,R=s(()=>N===S.current,"current");c(!0),p("");
try{if(r?.(w),w&&(ql(e,w),m&&A()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!R()||!tt(t))return;o()}catch(E){R()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{R()&&c(!1)}},"save");return l?a("p",{role:"alert",children:xo}):f("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(Jb,{saved:Ul(e),saving:i,options:rs(g),catalog:g,busy:x,
save:k,settings:m,refresh:()=>{p(""),v()},manage:b})]})}s(xc,"ProviderPicker");var Pa=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var ME=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Zb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function TE({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...ME.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Kt(e.bytes,
{approx:!0})} download · ${Kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(TE,"Welcome");function Qp({flow:e,
ctx:t}){let[n,r]=K(!1),[o,i]=K(""),c=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:l,data:d,progress:u}=e,p=$p(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=l==="installing";return l==="checking"?f("main",{className:"cs-fr","data-scen\
e":l,children:[a("style",{children:Pa}),a(rt,{quiet:!0,children:Zb.checking})]}):f("main",{className:"cs-fr","data-scene":l,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:Pa}),a(uo,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Wb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:jb,alt:"",className:"cs-fr-cart"}),l==="welcome"?a(TE,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>c(()=>e.request("begin")),"begin")}):l==="legacy"?a(Qb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(xc,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Zb[l]??(g?"Game tools":"Setup unavailable")}),(l==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),Nr(d)&&a("button",{disabled:n,onClick:s(()=>c(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),l==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>c(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
l)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&l!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(x=>fs[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>c(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>c(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Qp,
"FirstRunScreen");var yc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function vc({status:e,removeTools:t}){let n=je(),[r,o]=K("idle"),i=ds(),c=s(async()=>{if(Et()){
L.notify({kind:"error",message:vn}),o("idle");return}o("working");try{let l=t?await t():(await ln(Yi,{},12e4)).data;if(!l?.ok)throw new Error(l?.error||"The tools could not be removed.");L.notify({kind:"\
success",message:`Downloaded tools removed (${Kt(l.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(l){let{message:d,notLoaded:u}=Ne(l);L.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(l)}),o("idle")}finally{e.refetch?.(),Tl(),n.resetQueries({queryKey:Jo})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{c()},"remove")}}s(vc,"useRemoveTools");function Xb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:c}=vc(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:yc}),a(j,{disabled:r,onClick:c,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Xb,"RemoveTools");function ex(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:c}=e.data;return it(e,Vn,{session:o,snapshot:i,operation:c,...n,action:t},r)}}s(ex,"sender");function wo({checks:e=!0}={}){let[t,n]=K(
null),[r,o]=K(""),[i,c]=K(!1),l=le(L.state.connectionId),d=le(L.state.profile),u=O(null),p=O(0),m=Le(async()=>{let v=++p.current;try{let S=await Sa(pe()),k,w;e&&S.data.completed&&S.data.studio_route&&
(k=await it(S,Nt,{sync:!1}),w=await it(S,Wi)),v===p.current&&(u.current=S,n({first:S.data,data:k,report:w}),o(""))}catch(S){v===p.current&&o(S.message)}},[e]);_(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,l,d]);let h=Le((...v)=>ex(u.current)(...v),[]),g=s(async v=>{c(!0);try{await v(),await m()}catch(S){o(S.message)}finally{c(!1)}},"act"),x=Le(()=>li(u.current),[]),y=Le(()=>it(u.current,
Yi,{},12e4),[]),b=Le((v,S,k)=>it(u.current,v,S,k),[]);return{state:t,error:r,busy:i,binding:u,connection:l,profile:d,refresh:m,request:h,read:b,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:ex(
v),removeTools:s(()=>it(v,Yi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(wo,"useStudioSetup");var tx=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var wc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${tx}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Z};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${He};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${Z}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${Z};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${Z};letter-spacing:.1em;padding:10px;text-align:center;text-transform:upp\
ercase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Jp({ctx:e}){let[t,n]=K(!1),[r,o]=K(!1),{state:i,error:c,busy:l,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:x}=wo({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=yo(e,{softwareOnly:!0,binding:d,refresh:m}),A=i?.data?.deps?.device_cli,v=Ea(A),S={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(w=>w.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:wc+Pa}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),c&&a("p",{role:"alert",children:c}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:l,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:l,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),Nr(i?.first)&&a(j,{disabled:l,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(xc,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:l,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:l,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(Ca,{binding:y}),
a(Xb,{status:S,removeTools:x}),f("details",{children:[a("summary",{children:"Chromatic"}),A?.state==="unsupported"?a(fa,{tone:"warn",children:A.detail}):a(j,{disabled:l||!v.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a($t,{ctx:e,href:Cn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Jp,"Setu\
pSettings");var _E=new Set(["failed","cancelled","interrupted"]),nx="Restart Hermes to finish.",ui=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),IE={state:"checking"},Rr=null;function ms(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(ms,"canDraft");function kc(e,t){let n=!!(ms(
e)&&e.studio_route&&e.build_ready&&!ui(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(kc,"buildAccess");function Ac(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Ac,"sameOperation");function DE(e,t,n){if(ui(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(DE,"nextDelay");function Zp(e){let t=le(L.state.gateway),n=le(ct),r=le(Sn),o=le(Ml),i=O(null),[c,l]=K(null),d=O(null),[u,p]=K(null),[m,h]=K(0),g=Le(()=>h(P=>P+1),[]),x=Le(async(P,B={},T)=>{let z=i.
current;if(!z||z.owner!==r)throw new Error("Reconnect to the current studio.");let{session:F,operation:I,snapshot:q}=z.data;return it(z,Vn,{session:F,operation:I,snapshot:q,...B,action:P},T)},[r]),y=Le(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return li(i.current)},[r]),b=O(null),A=O(null),v=O(null),S=O({}),k=O(null),w=O(null);_(()=>{let P=s(()=>{k.current=
w.current},"online"),B=s(()=>{k.current=null},"offline");return window.addEventListener("online",P),window.addEventListener("offline",B),()=>{window.removeEventListener("online",P),window.removeEventListener(
"offline",B)}},[]),_(()=>{let P=!0,B,T,z=!1,F=!1,I="",q=s(oe=>{if(P){if(oe.state==="ready"){let te=JSON.stringify([r,n,oe.arrived??!1,oe.data]);if(te===I)return;I=te}else I="";p({owner:r,revision:n,tools:o,
...oe})}},"publish"),W=s(oe=>{P&&(clearTimeout(B),F=oe===3e4||oe===Vo,B=setTimeout(X,oe))},"later"),U=s(()=>{if(P){if(document.visibilityState==="hidden"){F&&(clearTimeout(B),z=!0);return}z&&(z=!1,W(0))}},
"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",U);function ie(oe){Rr={owner:r,revision:n,route:i.current.route,data:oe,workspace:d.current};let te=!!(oe.session&&b.current===
oe.session);q({data:oe,state:"ready",returning:te?null:ag(i.current),arrived:te}),typeof document<"u"&&document.visibilityState==="hidden"?z=!0:W(Qo(i.current)?Vo:3e4)}s(ie,"ready");async function Y(oe,te){
let de=await x(te?"verify_build":"verify");if(P){if(de?.studio_route&&tt(oe)&&Ac(oe.data,de)&&oe.data.snapshot===de.snapshot&&!ui(de)){if(!te&&de.completed&&de.state==="ready"){i.current={...oe,data:de},
ie(de);return}if(te?.state==="running"&&de.build_ready&&de.state==="installing"){i.current={...oe,data:de},q({data:de,state:de.state,progress:te,...kc(de)}),W(500);return}}W(0)}}s(Y,"verify");let Q=!u&&
!w.current?Rr:null;async function X(){F=!1;let oe=Q;Q=null;let te=!1,ce=!1;try{let de=T?{...T,data:await it(T,Vn)}:await Sa(r,oe);if(!P)return;i.current=de,d.current=yb(de),vb({storage:e.storage,workspace:d.
current});let H=de.data;if(w.current={installation:H.installation,session:H.session,operation:H.operation},Ac(k.current,H)||(k.current=null),T){let ae=T.data;if(de.data.installation===ae.installation&&
de.data.state===ae.state&&de.data.snapshot===ae.snapshot&&de.data.studio_route===ae.studio_route&&de.data.session===ae.session&&de.data.operation===ae.operation){q({state:"error",data:H,...kc(H),error:T.
problem||"Studio verification could not be confirmed."}),W(4e3);return}T=null}let V=H.state;if((V!=="ready"||!H.studio_route)&&(Rr=null),V==="ready"&&H.studio_route){ie(H);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(V)){q({data:H,state:V,shown:de}),W(4e3);return}if(!H.completed&&H.session&&H.provider_decision!=="legacy"&&(b.current=H.session),V==="recover"||V==="installing"&&
H.profile_state==="missing"){q({data:H,state:"profile"}),await x("profile"),W(0);return}if(V==="verify"||V==="connect"){if(de.stale){q({data:H,state:"error",error:nx}),W(1800);return}q({data:H,state:"\
connect"}),H.studio_route?(te=!0,await Y(de)):W(1800);return}if(!["installing","repair"].includes(V))throw new Error("Reconnect to the updated HermRetro plugin.");V==="installing"&&H.profile_state==="\
owned"&&!H.completed&&!H.build_ready&&(H.provider_decision==="pending"||ms(H))&&p(ae=>ae?.owner===r&&ae.revision===n&&ae.state===V&&Ac(ae.data,H)&&ae.data.snapshot===H.snapshot&&ae.data.studio_route===
H.studio_route&&ae.data.provider_decision===H.provider_decision&&ae.data.image_decision===H.image_decision&&!ae.buildReady?ae:{owner:r,revision:n,state:V,data:H});let J=(await it(de,_n,{action:"status",
progress_only:!0})).install;if(!P)return;if(!J||typeof J.state!="string")throw new Error("The installer could not be reached.");let Oe=J.state==="running"||J.elsewhere||J.worker_left,xe=J.state==="int\
errupted"&&J.resumable,he=J.state==="failed"&&J.code==="NETWORK"&&J.retry_network&&Ac(k.current,H)&&window.navigator.onLine!==!1,me=H.admitted&&J.run_id===H.operation&&(xe||he),Me=V==="repair"&&!["can\
celled","interrupted"].includes(J.state);if(!Oe&&(Me||me)&&!J.cancel_requested_at&&!H.repair_paused&&A.current!==H.operation){k.current=null,A.current=H.operation;let ae=await x("retry_install",{automatic:!0});
A.current=ae.operation??H.operation,W(0);return}if(!Oe&&V==="installing"&&(!H.admitted||J.run_id!==H.operation)&&(J=(await x("install")).install,!P))return;let ne=!Oe&&(_E.has(J.state)||V==="repair");
if(de.stale&&J.state==="done"&&!Oe&&!ne&&!ui(H)){q({data:H,state:"error",error:nx}),W(1500);return}if(q({data:H,state:"installing",progress:J,retry:ne,...kc(H)}),ms(H)&&H.image_decision==="pending"){ce=
!0,await x("skip_image"),W(0);return}if(ms(H)&&H.studio_route&&H.build_ready===!1&&!ui(H)&&J.state!=="done"&&J.run_id===H.operation&&!J.worker_left&&v.current!==H.operation&&["gbdk","cli"].every(ae=>J.
run?.components?.[ae]?.state==="done")){await Y(de,J),P&&(v.current=H.operation);return}if(ne){W(4e3);return}J.state==="done"&&H.studio_route&&!ui(H)&&!Oe?(te=!0,await Y(de)):W(DE(H,J,S.current))}catch(de){
if(de.code==="SETUP_CHANGED"||de.code==="INSTALL_IN_PROGRESS")W(1500);else if(P){Rr=null,I="";let H=i.current,V=H?.owner===r&&H.revision===n?H.data:null,J=kc(V,de.code),Oe=!te&&!ce&&V?.state==="instal\
ling"&&V.profile_state==="owned"&&V.provider_decision==="pending";q({state:Oe?"installing":"error",error:de.message,data:V,...J}),te&&(!de.answered||J.buildReady)&&(T={...H,problem:de.message}),(!te||
T)&&W(4e3)}}}return s(X,"tick"),t==="open"?X():(i.current=null,p(null)),()=>{P=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",U)}},[t,r,n,o,m,x]);let N=u?.owner===
r&&u.revision===n&&(!u.returning||u.tools===o),R=!u&&Rr?.owner===r&&Rr.revision===n,E=N?u:R?{data:Rr.data,state:"ready"}:IE,C=!N&&u?.state==="ready",M=N?i.current:null,G=R?Qo({data:Rr.data}):C&&!!u.returning;
return{...E,workspace:R?Rr.workspace:d.current,awaiting:G,reconciling:C,state:t==="open"||E.state==="ready"?E.state:"offline",request:x,reload:g,restartNeeded:y,binding:M,selectModel:s(P=>l({owner:r,session:E.
data.session,pick:P}),"selectModel"),setupModel:c?.owner===r&&c.session===E.data?.session?c.pick:null,read:M?(P,B,T)=>it(M,P,B,T):null,adopt:s(()=>it(E.shown,Vn,{action:"adopt",session:E.data.session,
snapshot:E.data.snapshot,adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{let P=i.current;if(!P||E.progress?.run_id!==P.data.operation)throw new Error("This install changed.");await it(P,_n,{action:"\
cancel",run_id:P.data.operation}),g()},"cancel")}}s(Zp,"useFirstRun");async function OE(e){if(Et())throw new Error(vn);let{data:t}=await ln(Kl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(OE,"createStudioProf\
ile");var Xp=null;function ef(e){return Xp??=OE(e).finally(()=>{Xp=null}),Xp}s(ef,"createStudioProfileOnce");function GE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(GE,"nodeState");var rx={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function LE(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(LE,"toolchainState");function tf({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?GE(r.node).ok?LE(r,n):"blocked":"waiting"};return Object.keys(
rx).map(i=>({id:i,title:rx[i],state:o[i],complete:o[i]==="done"}))}s(tf,"computeSteps");var ox={profile:"Studio profile",toolchain:"Game toolchain"};function nf({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${ox[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>L.navigate(bh),"onClick"),children:"Repair"})]})}s(nf,"RepairBanner");function rf({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,c=!!t.data?.install?.elsewhere,l=O(c),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=O(null),m=O(!1),h=O({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=l.current;l.current=c,r&&g&&!c&&e.refetch?.()},[c,r]),_(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=h.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let A=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!A&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&c};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,c])}s(rf,"useInstallVerification");var Ma=new WeakMap;async function sx(e){if(!e)return null;let{owner:t}=e;try{if(!await of()&&!Ma.has(t))return e;let r=Symbol();Ma.set(t,r);let o=await e.afterInstall();return o?.latest()&&Ma.get(t)===
r&&Ma.delete(t),o}catch(n){throw Ma.set(t,Symbol()),n}}s(sx,"prepareBuildChat");async function of(){let e=await ye(Au,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(xo):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(of,"waitForPlugins");async function rr(e){let t=await ye(Au,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(rr,"buildRpc");var or=s(e=>e.key??e.path,"attachmentKey");function sf(e,t){let n=new Set(e.map(or));return[...e,...t.filter(r=>!n.has(or(r)))]}s(sf,"mergeAttachments");var FE=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine"),Sc=s((e,t)=>t.length?`${t.map(FE).join(`
`)}
${e}`:e,"messageWithAttachments");var Ec=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],lf="async_delegation_complete",zE=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var lt=s(e=>typeof e=="string"?e:"","text"),qn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Br=s((e,t=220)=>{let n=lt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ta(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(Ta,"helperStatus");var ax=s(e=>e.status!=="working","settled");function UE(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(UE,"withTail");
function qE(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(qE,"activityOf");function lx(e={},t,n=Date.now()){let r=t.payload??{},o=lt(r.subagent_id);if(!o)
return e;let i=e[o],c=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!c&&t.type!=="subagent.complete"||i&&ax(i))return e;let l=t.type==="subagent.complete",d=l?Ta(lt(r.status),!0):
"working",u=t.type==="subagent.tool"&&lt(r.tool_name)?{name:r.tool_name,text:Br(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Br(r.text)?{text:Br(r.
text)}:null,m=qn(r.duration_seconds),h={id:o,parentId:lt(r.parent_id)||i?.parentId||null,depth:qn(r.depth)??i?.depth??1,goal:lt(r.goal)||i?.goal||"",model:lt(r.model)||i?.model||null,delegationId:lt(r.
delegation_id)||i?.delegationId||null,childSession:lt(r.child_session_id)||i?.childSession||null,taskIndex:qn(r.task_index)??i?.taskIndex??0,taskCount:qn(r.task_count)??i?.taskCount??1,status:d,activity:qE(
i?.activity??null,t.type,u,p),tail:u?UE(i?.tail??[],u):i?.tail??[],summary:l&&Br(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:l?n:null,duration:l?m:null},g={...e,[o]:h},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(lx,"reduceHelpers");function cx(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=lt(o?.subagent_id),c=r[i];
if(!i||c&&ax(c))continue;let l=Ta(lt(o.status)),d=qn(o.started_at),u=lt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:l==="working"?null:n,duration:null,...c,
id:i,parentId:lt(o.parent_id)||c?.parentId||null,depth:qn(o.depth)??c?.depth??1,goal:lt(o.goal)||c?.goal||"",model:lt(o.model)||c?.model||null,delegationId:lt(o.delegation_id)||c?.delegationId||null,childSession:lt(
o.child_session_id)||c?.childSession||null,taskIndex:c?.taskIndex??null,taskCount:c?.taskCount??null,status:l,startedAt:d?d*1e3:c?.startedAt??n}}}return r}s(cx,"rosterHelpers");function ix(e,t){return{
index:qn(e.task_index)??t,status:Ta(lt(e.status)||(e.error?"failed":"completed"),!0),summary:Br(e.summary||e.error,400)||null,duration:qn(e.duration_seconds),subagentId:lt(e.subagent_id)||null,model:lt(
e.model)||null}}s(ix,"outcomeOf");var af=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function dx(e){if(!e||typeof e!="object")return null;let t=af(e.results),n=lt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Br(d,400)):[],o=af(e.refused).map(ix),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>lt(d)||null):[],c=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),l=[];return i.forEach((d,u)=>{l[c[u]??u]=d}),{delegationId:n,goals:r,started:c,subagentIds:Array.from(l,d=>d??null),refused:o,units:af(e.units).
map(d=>({delegationId:lt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>qn(u)!=null):[]})),results:t.map(ix)}}s(dx,"delegationOf");var jE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},WE=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,HE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function $E(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s($E,"metadataOf");function YE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(HE)];return i.map((c,l)=>{let d=i[l+1]?.index??e.length,u=e.slice(c.index+c[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(c[0])?.[1];return{index:Number(c[1])-1,status:Ta(c[2],!0),summary:Br(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ta(t,!0),summary:Br(
r,400)||null,duration:o?Number(o):null}]:[]}s(YE,"noticeTasks");function Cc(e){return e?.display_kind?e.display_kind===lf:zE.test(lt(e?.text??e?.content))}s(Cc,"isHelperNotice");function Nc(e,t=lt(e?.
text)||lt(e?.content)){let n=$E(e),r=lt(e?.display_text)||lt(n.display_text),o=WE.exec(r.trim()),i=YE(t),c=qn(n.task_count)??(i.length||1),d=(qn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
c?"done":"failed",u=o?jE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:lt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Br(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:c===1?i[0]?.summary??null:null,count:c,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(Nc,"helperNotice");function Kc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(Kc,"noticesOf");function Rc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(c=>c?e.get(c)??[]:[]))o=i.tasks.find(c=>c.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(Rc,"noticedTask");var Bc=be(null),cf=s(()=>Bc.get(),"buildShowing"),ko=be({});function Ao(e,t){let n=ko.get();ko.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Ao,"injectBuildDraft");var Se=be({}),hs=s(e=>e?.outbox?.rows.
find(t=>!t.uncertain),"nextReply"),Pc=s(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!hs(e)&&!e.delivering&&!e.lost?.length),"buildChatIdle"),So=be(new Set),wn=new Map,_a=s(e=>wn.has(e),"\
isBuildSession"),pi=new Map,ux=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.st\
art","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...Ec],fi=be(null),df=s((e,{key:t,id:n,origin:r})=>fi.
set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),Mc=s(()=>fi.set(null),"closeHelperPanel"),Tc=s(()=>typeof pr=="function"?pr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(
16).slice(2)}`,"newId");async function uf(){let e=ut()?.route;if(!e||typeof L.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??mn(),at(e)??"default"]),n=pi.get(t);if(n){await n;return}
let r=Promise.resolve().then(()=>L.retainProfile(e,{spawnPriority:"foreground"})).catch(o=>{pi.get(t)===r&&pi.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ne(
o).message)});pi.set(t,r),await r}s(uf,"retainChatRoute");function _c(e){return{...e,activity:null,outbox:null,delivering:null,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,
waiting:!1,failure:null}}s(_c,"detachedChat");function px(){for(let n of pi.values())n.then(r=>r?.()).catch(()=>{});pi.clear(),wn.clear();let e=Se.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.
opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=_c(o);Se.set(n)}}s(px,"releaseBuildChats");async function pt(e,t={},n){let r=ut();if(!r)throw new Zn;return gt(r.route,e,t,n,{spawnPriority:"fo\
reground"})}s(pt,"chatRequest");function fx(e=[]){let t=new Set(e);for(let[n,r]of wn)t.has(r)&&wn.delete(n);for(let n of t)Se.get()[n]&&De(n,r=>({..._c(r),busy:!1,missing:!0,deleted:!0}))}s(fx,"forget\
DeletedChats");function De(e,t){let n=Se.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Se.set({...n,[e]:o})}s(De,"patchChat");function VE(e,t){return"buildQueue:"+JSON.stringify([Bt(),e.workspace,t])}s(VE,"keyFor");function pf(e,t){let n=VE(e,t);if(Se.get()[t]?.outbox?.key===n)return;let r=Fe(e,n),o=Array.isArray(r)?r.filter(
i=>i&&typeof i.submission=="string"&&typeof i.text=="string"&&Array.isArray(i.attachments)):[];De(t,i=>({...i,delivering:null,outbox:{key:n,storage:e.storage,connection:Bt(),rows:o}}))}s(pf,"restoreQu\
eue");function Eo(e,t,n=r=>r){let r=Se.get()[e].outbox;return Pe(r,r.key,t.length?t:null)?(De(e,o=>n({...o,outbox:{...r,rows:t}})),!0):(L.notify({kind:"error",message:"Could not save the message queue\
."}),!1)}s(Eo,"saveQueue");function mx(e,t,n,r,o){pf(e,t);let{rows:i}=Se.get()[t].outbox,c={submission:Tc(),text:n,attachments:r};return Eo(t,[...i,c])?(o(),!0):!1}s(mx,"queueReply");var hx=s(e=>(e?.outbox?.
rows??[]).filter(t=>t!==e.delivering||t.uncertain),"queuedReplies");function mi(e){let t=(e?.outbox?.rows??[]).filter(r=>!r.uncertain),n=t.findIndex(r=>r.retry);return n<0?t:t.slice(0,n)}s(mi,"automat\
icReplies");function gx(e){let t=Se.get()[e],n=hs(t);if(!n||n.retry)return;let r=t.outbox.rows.map(o=>o===n?{...n,retry:!0}:o);Eo(e,r)||De(e,o=>({...o,outbox:{...o.outbox,rows:r}}))}s(gx,"pauseQueue");
function bx(e,t){let n=Se.get()[e];!t.uncertain||n?.delivering||!n?.outbox?.rows.includes(t)||Eo(e,n.outbox.rows.filter(r=>r!==t))}s(bx,"dismissUnconfirmed");function xx(e,t,n,r){let o=Se.get()[e];o?.
delivering===t&&(L.notify({kind:"error",message:r}),!(o.openId!==n.openId||o.starts!==n.starts||o.reply||o.items.at(-1)?.submission!==t.submission)&&De(e,i=>({...i,items:i.items.slice(0,-1),busy:!1,activity:null,
turnStartedAt:null})))}s(xx,"failedDelivery");var Ia="chromatic_present_game",gs="chromatic_rom_build",yx=new Set([gs,"chromatic_web_preview"]),Ic="chromatic_build_report",Co="delegate_task";var QE=new Set(["added","changed","removed"]),JE=new Set(["passed","failed","not run","blocked","needs review"]),ZE=100,XE=9,eC=160,kn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),hi=s((e,t,n)=>Array.isArray(e)?e.map(r=>kn(r,n)).filter(Boolean).slice(0,t):[],"lines");function ff(e,t,n=null){let r=kn(e,eC);return r?{reason:r,notVerified:hi(t,8,300),notCurrent:kn(n,300)}:null}
s(ff,"normalizeUnfinished");function mf(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(mf,"mergeUnfinished");function hf(e){if(!e||typeof e!="object")return null;let t=kn(e.title,60),n=kn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:kn(o?.id,XE),text:kn(o?.text,100),result:JE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,ZE);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:QE.has(o?.kind)?o.kind:"changed",text:kn(o?.text,140),asset:kn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:kn(o?.
check,80),question:kn(o?.question,140),works:kn(o?.works,32),issues:hi(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:hi(e.tested,6,100),untested:hi(e.untested,6,100),
checks:r,difficulty:kn(e.difficulty,240),notes:hi(e.notes,3,200),suggestions:hi(e.suggestions,4,60),unfinished:ff(e.unfinished,e.notVerified)}}s(hf,"normalizeReport");var bs=s(e=>`${e.id} · ${e.text}`,
"checkLine");function vx(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(bs)],failed:t.filter(r=>r.result==="failed").map(
bs),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${bs(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(vx,"reportLines");var gi=s((e,t)=>String(e??"")===Ic?hf(t):null,"rep\
ortOf");function sr(e){if(e&&typeof e=="object")return e._multimodal?sr(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(sr,"toolResultObject");function kx(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(kx,"toolBuildRef");function Ax(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Ax,"jsonValue");function wx(e){let t=Ax(e);return t&&typeof t=="object"?t:null}s(wx,"callArgs");function jn(e,t,n){let r=wx(n);if(t==="to\
ol_call"){let o=Ax(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((c,l)=>({id:e==null||i.length===1?e:`${e}:${l}`,name:String(c?.name??"tool").
trim(),args:wx(c?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(jn,"unwrapCalls");function Dc(e){let t=sr(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(Dc,"toolFailed");function tC(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(tC,
"engineError");var nC=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
rC=16;function xs(e){if(!e||typeof e!="object")return null;let t={};for(let n of nC){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,rC).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(xs,"stepArgs");function Oc(e,t,n=!0){let r=sr(t),o=n&&e===gs?kx(t,r):null;if(!r&&!o)return null;let i=r??{},c=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},l=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Ic&&i.ok===!0?
hf(i.report):null,p=String(e??"")===Ia&&i.ok===!0,m=(Array.isArray(c.imported)?c.imported:[]).map(g=>l(g?.assetPath)).filter(Boolean),h=String(e??"")===Co?dx(i):null;return{error:(l(i.error)??tC(i,c))?.
slice(0,400)??null,projectRoot:l(c.projectRoot),assetPath:l(c.assetPath),...m.length?{assetPaths:m}:{},outputPath:l(c.outputPath)??(l(c.path)&&/\.(png|gif)$/i.test(c.path)?c.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?l(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
ff(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(Oc,"step\
Info");function Pr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(Pr,"withInfo");function Sx(e,t){return Uu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Fl.has(e?.provider)?{fast:e.fast}:
{}}}s(Sx,"newChatChoice");var Ex=new Map;async function Gc(e,t){let n=Se.get()[e];return n?.runtime?(De(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Mr(e)):{ok:!1}}s(Gc,"pic\
kBuildModel");async function Mr(e,{confirmed:t=!1}={}){let n=Se.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};De(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let c=await pt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(c?.confirm_required)return De(e,l=>({...l,applyingPick:!1,
pickConfirm:{message:String(c.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};De(e,l=>Pr(l,{model:r.model,provider:r.provider}))}r.effort&&(await pt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),De(e,c=>Pr(c,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await pt("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),De(e,c=>Pr(c,{fast:o}))),De(e,c=>{let{heldPick:l,applyingPick:d,pickConfirm:u,...p}=c,m=l&&l!==r?l:null;return m?{...p,heldPick:m}:p});let i=Se.get()[e];return i?.
heldPick&&!i.busy&&Mr(e),{ok:!0}}catch(o){let{message:i}=Ne(o);return Ex.set(e,Date.now()),gx(e),De(e,c=>{let{heldPick:l,applyingPick:d,pickConfirm:u,...p}=c;return p}),L.notify({kind:"error",message:`\
Could not switch: ${i}`}),{ok:!1}}}s(Mr,"applyBuildPick");async function Cx(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Se.get()[e];if((Ex.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await Mr(e)}return{ok:!0}}s(Cx,"settleBuildPick");function Nx(e){De(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Nx,"cancelBuildPick");var oC=200;function sC(e){let t=Kc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===Co&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!Rc(t,
o,i)))}))}s(sC,"helpersMayRun");async function Kx(e){let t=Se.get()[e];if(!(!t?.runtime||!sC(t.items??[])))try{let n=await pt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&De(e,
r=>({...r,helpers:cx(r.helpers,n.subagents)}))}catch{}}s(Kx,"refreshHelpers");async function Lc(e,t){let n=Se.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>pt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(c=>c?.found===!1?"It had already finished.":null,c=>Ne(c).message))),o=r.find(Boolean);o&&r.every(Boolean)&&L.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(Lc,"stopHelpers");async function Rx(e,t,n=null){let r=Se.get()[e]?.runtime;return r?pt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:oC,...n?{cursor:n}:{}}):
null}s(Rx,"readHelperTranscript");var iC=new Set(["signature","projection","data","type"]);function gf(e,t){if(Array.isArray(e))e.forEach(n=>gf(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))iC.has(n)||gf(r,t)}}s(gf,"nestedReasoning");function aC(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),gf(o,r);return n.join(`

`)}s(aC,"detailsText");function Bx(e){return typeof e?.display_reasoning=="string"?e.display_reasoning.trim():[e?.reasoning,e?.reasoning_content].find(n=>typeof n=="string"&&n.trim())?.trim()??aC(e?.reasoning_details)}
s(Bx,"storedThought");function bf(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(bf,"settledThoughts");function Px({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?
e.length-1:e.length;return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Px,"thoughtBeforeWords");function Mx(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(Mx,"messageText");function lC(e,t){let n=t.role==="assistant"&&typeof e.display_content=="string"?e.display_content:Mx(e);if(e===t||!n.includes("data:image/"))return n;let r=Mx(t),o=Array.isArray(
t.content)?t.content:[t.content];for(let i of o){let c=i?.image_url?.url??i?.image_url;if(typeof c!="string"||!c.startsWith("data:image/")||r.includes(c)&&n.split(c).length<=r.split(c).length)continue;
let l=n.lastIndexOf(`
`+c);l>=0?n=n.slice(0,l)+n.slice(l+1+c.length):n===c&&(n="")}return n}s(lC,"bubbleText");function cC(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let l=o[n];return!i.has(l)&&(l.
name===t.name||t.name==="tool")?l:null}let c=o.filter(l=>l.name===t.name&&!i.has(l));return c.length===1?c[0]:null}s(cC,"matchingStep");function Tr(e,t=!1,n=null,r=!1,o=!1){let i=[],c=Array.isArray(n)?
new Map(n.filter(b=>b?.row_id!=null).map(b=>[b.row_id,b])):null,l=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push(
{kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,l.clear()},"closeTurn"),y=s((b,A,v,S,k)=>{let w={id:`history-${p++}`,gatewayId:b.id,name:b.name,args:xs(b.args),report:gi(b.name,b.args),
state:b.name===gs?"unknown":"done",startedAt:A},N=i[i.length-1];return r&&Object.assign(w,{sent:b.args,call:`${S}:${v}`,member:k}),N?.kind==="tools"?N.tools.push(w):i.push({kind:"tools",tools:[w]}),w},
"addTool");for(let b of Array.isArray(e)?e:[]){if(!b)continue;let v=(b.role==="user"||b.role==="assistant")&&c&&b.row_id!=null?c.get(b.row_id):b;if((v??b).display_kind==="hidden"||!v&&!b.tool_calls?.length)
continue;let S=v?lC(v,b):"",k=Number.isFinite(b.timestamp)&&b.timestamp>0?b.timestamp:null,w=k===null?null:k*1e3;if(b.role==="user"){if(!S.trim())continue;if(Cc({...b,text:S})){let R=Nc(b,S);x(),i.push(
{kind:"user",text:R.title,at:w,notice:R});continue}let N=b.display_kind==="steer";N||x(),i.push({kind:"user",text:S,at:w,followup:N})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,
at:w,took:w&&h?(w-h)/1e3:null});let N=Bx(v);N&&i.push({kind:"thought",open:!1,held:!0,text:N,at:w}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:w});for(let R of Array.isArray(b.tool_calls)?b.
tool_calls:[]){let E=R?.id??null,C=R?.function?.name??R?.name,M=g?.get(E)??0,G=jn(E,C,R?.function?.arguments??R?.args).map((P,B)=>y(P,w,E,M,B));g?.set(E,M+1),E&&l.set(E,{name:C,steps:G,finished:new Set})}}else if(b.
role==="tool"){d=!0;let N=b.tool_call_id??null,R=b.name??b.tool_name,E=l.get(N),C=jn(N,R,b.args),M=S||b.content,G=sr(M),P=Dc({result:G})?Symbol():null,B=C.length===1&&(!E||E.steps.length===1),T=E?.name===
"tool_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),z;T&&(B||P)?z=E.steps.filter(F=>!E.finished.has(F)):z=C.map((F,I)=>{let q=cC(E,F,I,C.length)??y(F,w,N,(g?.get(N)??0)-1);return q.args=
q.args??xs(F.args),r&&(q.sent=q.sent??F.args),q});for(let F of z)F.finishedAt=w,w&&F.startedAt&&(F.duration=Math.max(0,(w-F.startedAt)/1e3)),B&&typeof N=="string"&&k!==null&&(F.resultCall={id:N,timestamp:k}),
M&&(r&&(F.returned=M),F.info=Oc(F.name,M,B)??F.info,P?(F.state="failed",F.failureId=P):F.state==="unknown"&&(F.info?.buildRef||G?.ok===!0||G?.structuredContent?.success===!0)&&(F.state="done")),E?.steps.
includes(F)&&E.finished.add(F);E&&(T||E.finished.size===E.steps.length)&&l.delete(N)}w&&(u=w),o&&(h=w)}if(t)for(let[b,{steps:A,finished:v}]of l)for(let S of A.filter(k=>!v.has(k)))Object.assign(S,{state:"\
running",callId:b,turn:null});else x();return i}s(Tr,"historyItems");async function Fc(e,t){let n=await ye(Lh,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(Fc,"requestBuildSnapshots");function zc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(l=>e.resultCall&&e.resultCall.id===l.id&&e.resultCall.
timestamp===l.timestamp).map(l=>l.ref)).filter(l=>o.includes(l)).map(l=>({id:String(r.id),buildRef:l}))});return n.length===1?n[0]:null}s(zc,"snapshotFor");var dC=400;async function Tx(e){let t=(await pt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Tx,"thoughtsShown");async function uC(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===gs&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await Fc(t,e).catch(()=>!1);return new Set(
r.filter(i=>zc(i,o)))}s(uC,"confirmedBuilds");function _x(e,t,n,r){return[r.some(o=>o.held)?Tx(n).then(o=>({shown:o,confirmed:new Set})):null,uC(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(_x,"historyAnswers");function Ix(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Se.listen(c=>c[e]?.busy&&r()),i=setTimeout(r,dC);Promise.all(t).then(r)})}s(Ix,"answersSo\
on");function Dx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:bf(r,t)}s(
Dx,"answered");async function Ox(e,t){if(!Se.get()[e]?.items.some(r=>r.held))return;let n=await Tx(t);n!==null&&De(e,r=>({...r,items:bf(r.items,n)}))}s(Ox,"settleThoughts");var xi=s(e=>e.items[e.items.length-1],"lastItem");function Uc(e){let t=xi(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(Uc,"closeThought");function bt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:Uc(e)}s(bt,"sealText");function pC(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...Uc(
e),reply:{text:t,at:n}}}s(pC,"holdWords");function fC(e,t,n){let r=xi(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=bt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(fC,"appendThought");function xf(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let c=[...e.items];return c[o]={...i,tools:i.tools.map(l=>r(l)?n(l):l)},
{...e,items:c}}}return e}s(xf,"updateTool");function _r(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(_r,"touched");function mC(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Co&&r.state==="running"))return!0}return!1}s(mC,"waitsOnHelpers");function bi(e,t){
return e.activity===t?e:{...e,activity:t}}s(bi,"withActivity");function yi(e,t,n=Date.now()){let r=bt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(yi,"endTurn");function qc(e){let t=Array.isArray(e)?e:[];return{lost:t.filter(r=>r?.status==="unknown"&&typeof r.admission_id=="string").map(r=>({id:r.
admission_id})),admissions:t.map(r=>r?.input_id).filter(Boolean)}}s(qc,"pendingState");function yf(e,t,n){if(!Array.isArray(t))return e;let{lost:r,admissions:o}=qc(t);if(!r.length&&!e.lost?.length&&!o.
length&&!e.admissions?.length)return e;let i={...e,lost:r,admissions:o};return i.lost.length&&i.busy&&n===!1?{...bt(i),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:i}s(yf,"withPending");function Gx(e,t){
return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Cc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}s(Gx,"queuedT\
urns");var vf=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Lx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,
seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||
!e.busy&&xi(e)?.kind==="end"&&!e.reply))return e;if(Ec.includes(t.type)){let l=lx(e.helpers,t,o);return l===e.helpers?e:mC(e)?_r({...e,helpers:l},o):{...e,helpers:l}}let i=t.type==="message.interim"||
t.type==="reasoning.available",c=t.type==="session.info"&&n.running===!1;switch(e.activity==="compacting"&&(i||c)&&(e=_r(bi(e,"thinking"),o)),t.type){case"message.start":{let l=!e.busy||xi(e)?.kind===
"end",[d,...u]=l?e.queued??[]:[];if(n.display_kind===lf){let p=Nc(n);e={...bt(e),items:[...bt(e).items,{kind:"user",text:p.title,at:o,notice:p}],queued:d?.helperNotice?u:e.queued}}else if(d){let p=d.helperNotice?
{kind:"user",text:d.text,at:o}:{...d,at:o};e={...bt(e),items:[...bt(e).items,p],queued:u}}return{...bt(e),busy:!0,starts:(e.starts??0)+1,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",
turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return bt(e);let l=String(n.text);if(typeof n.offset=="number"){let d=`${n.turn_id??""}:${n.
segment??0}`,u=e.segments?.[d]??0;if(n.offset+l.length<=u)return e;l=n.offset<u?l.slice(u-n.offset):l,e={...e,segments:{...e.segments,[d]:n.offset+n.text.length}}}return l?_r(bi({...pC(e,l,o),turnText:(e.
turnText??0)+l.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let l=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?_r(bi(l?fC(e,l,o):e,"thinking"),o):
e}case"reasoning.available":return e.busy&&n.text?_r({...e,items:Px(e,String(n.text),o)},o):e;case"status.update":{let{kind:l}=n;return e.busy?l==="compacting"||l==="compressing"?_r(bi(e,"compacting"),
o):e.activity==="compacting"&&(l==="compacted"||l==="ready")?_r(bi(e,"thinking"),o):e:e}case"message.interim":return n.already_streamed||!n.text?bt(e):{...bt(e),items:[...bt(e).items,{kind:"assistant",
open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?_r(bi(bt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&xf(e,n.tool_id,m=>m)!==e)return e;
let l=bt(e),d=jn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(m=>({id:m.id,callId:n.tool_id,turn:e.turn??null,name:m.name,args:xs(m.args),report:gi(m.name,m.args),preview:n.preview??n.context??null,
state:"running",startedAt:o})),u=xi(l),p=u?.kind==="tools"?[...l.items.slice(0,-1),{...u,tools:[...u.tools,...d]}]:[...l.items,{kind:"tools",tools:d}];return{...l,items:p,activity:"tool",lastEventAt:o}}case"\
tool.progress":{let l={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return _r(xf(e,n.tool_id,d=>({...d,progress:l})),o)}case"tool.complete":{let l=jn(n.tool_id||`t${o}`,String(
n.name??""),n.args),d=Dc(n)?Symbol():null,u=s(h=>({...h,args:h.args??xs(n.args),report:h.report??gi(h.name,l[0]?.args),state:d?"failed":"done",failureId:d,summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:h.startedAt?(o-h.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Oc(h.name,n.result,(h.gatewayId??h.id)===n.tool_id||!n.tool_id&&l.length===
1),progress:null}),"done"),p=xf(e,n.tool_id,u);return{...p!==e?p:{...bt(e),items:[...bt(e).items,{kind:"tools",tools:l.map(h=>u({id:h.id,name:h.name,args:xs(h.args),report:gi(h.name,h.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&xi(e)?.kind==="end"&&!e.reply)return e;let l=bt(e),d=typeof n.text=="string"?n.text:"";d&&!n.response_reused&&!(e.turnText>
0)&&(l={...l,items:[...l.items,{kind:"assistant",open:!1,text:d,at:o}]});let u=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return u&&(l={...l,items:[...l.items,{kind:"error",
text:String(u)}]}),yi(l,n.status==="interrupted"?"interrupted":u?"error":"complete",o)}case"approval.request":case"clarify.request":{let l=n.request_id??n.prompt_id??null;return l&&e.items.some(d=>d.requestId===
l)?e:{...bt(e),waiting:!0,lastEventAt:o,items:[...bt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:l}]}}case"approval.settled":case"clarify.settled":{let l=n.request_id??
n.prompt_id??null,d=e.items.map(u=>l&&u.requestId===l&&!u.answered?{...u,answered:"answered"}:u);return{...e,items:d,waiting:d.some(u=>u.requestId&&!u.answered)}}case"session.info":return yf(Pr(e,n),n.
pending,n.running);case"error":{let l={...bt(e),items:[...bt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?yi(l,"error",o):{...l,busy:!1,waiting:!1}}default:return e}}
s(Lx,"reduceChat");var Ir=null;function Fx(){Ir??=new Map}s(Fx,"startPromptChecks");function zx(){for(let e of Ir.values())clearTimeout(e);Ir=null}s(zx,"stopPromptChecks");function hC(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(hC,"toolRunning");function gC(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),o=t.filter(l=>!r.
has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??{}})),i=o.length?bt(e):e,c=i.items.map(l=>l.requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"\
answered elsewhere"}:l);return o.length||c.some((l,d)=>l!==e.items[d])?{...i,items:[...c,...o],waiting:o.length>0||c.some(l=>l.requestId&&!l.answered)}:e}s(gC,"mergeOpenRequests");async function bC(e,t){
if(Ir!==t)return;t.delete(e);let n=Se.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await pt("session.resume",{session_id:e,omit_messages:!0});if(Ir!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));De(e,i=>{if(!i.busy||i.openId!==n.openId||i.starts!==n.starts||i.turnStartedAt!==n.turnStartedAt)
return i;let c=r?.pending??r?.info?.pending_submissions,l=yf(i,c,r?.running),d=gC(l.unreachable?{...l,unreachable:0}:l,o);return r?.running===!1&&!o.length&&d.busy?yi(d,"complete"):d}),Ir===t&&!Se.get()[e]?.
busy&&Se.get()[e]?.heldPick&&Mr(e)}catch{if(Ir!==t)return;De(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Ir===t&&Se.get()[e]?.busy&&vi(e,hC(Se.get()[e])?2500:4e3)}}s(bC,"checkOpenRequests");function vi(e,t=1200){
let n=Ir;n&&!n.has(e)&&n.set(e,setTimeout(()=>{bC(e,n)},t))}s(vi,"schedulePromptCheck");var Da={once:"Allow once",session:"Allow for this chat",always:"Always allow",deny:"Deny"};async function jc(e,t){let n=Se.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=pe(),o=Bt(),i=s(()=>pe()===r&&Bt()===o,"sameRoute"),c=!1,l=Symbol(),d=s(()=>Se.get()[e]?.openId===l,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),De(e,p=>({...p,game:t,openId:l,opening:!0,failure:null}));try{if(await uf(),!u()||(await of(),
!u()))return;c=!0;let p=await pt("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let m=p?.session_id;m&&wn.set(m,e);let h=typeof p?.running=="boolean"?p.running:!!Se.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,x=Date.now(),y=Tr(p?.messages,h,p?.display_messages),b=!h&&!n?.items?.length;if(De(e,v=>({...Pr(v,p?.info),runtime:m,opening:b,unsettled:b,items:v.failedTurn?
[...y,...v.failedTurn]:y,reply:null,queued:Gx(g,x),...qc(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?v.activity??"thinking":null,turnStartedAt:h?v.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;m&&h&&vi(e),Kx(e);let A=_x(e,t,m,y);for(let v of A)v.then(S=>{d()&&De(e,k=>({...k,items:Dx(k.items,S)}))});if(b){if(await Ix(e,A),!d())return;De(e,v=>({...v,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:m}=Ne(p),h=c&&i()&&(p?.code===4007||/^session not found$/i.test(m.trim()));De(e,g=>({...g,opening:!1,unsettled:!1,failure:m,missing:h}))}}s(jc,"ope\
nBuildChat");async function Oa(e){if(!Se.get()[e]?.opening){for(let[t,n]of wn)n===e&&wn.delete(t);De(e,t=>({..._c(t),outbox:t.outbox,delivering:t.delivering})),await jc(e)}}s(Oa,"reopenBuildChat");async function wf(e,t,n){
await uf();let r=await sx(n);if(Et())throw new Error(vn);let o=Sx(t,r),i=await pt("session.create",{hidden:!0,source:"gui",...o},6e4),c=i?.stored_session_id??i?.session_id,l=i?.session_id,d=i?.info;if(!c||
!l)throw new Error("Hermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.
model!==o.model||d?.provider!==o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return wn.set(l,c),De(c,u=>({...Pr(
u,d),runtime:l,title:e,items:[]})),c}s(wf,"createBuildChat");async function Dr(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:c=!1,queuedReply:l=null,onAccepted:d}={}){if(Et())return L.notify(
{kind:"warning",message:vn}),!1;if(!Se.get()[e]?.runtime&&(await jc(e),Et()))return L.notify({kind:"warning",message:vn}),!1;let u=Se.get()[e],p=u?.runtime&&!u.busy&&u.heldPick?await Cx(e):{ok:!0},m=Se.
get()[e];if(i&&(m?.assetChange!==i||!Pc(m)))return!1;let h=Date.now(),g=!!m?.runtime,x=!!m?.lost?.length,y=!!m?.busy||x,b={kind:"user",text:n,at:h,submission:l?.submission??Tc(),followup:!!m?.busy,...i?
{assetChange:i}:{},...m?.info?.model?{model:m.info.model,effort:m.info.effort??""}:{},...r.length?{attachments:r}:{}};De(e,v=>({...v,busy:g&&!x,activity:g&&!x?"thinking":v.activity,turnStartedAt:g&&!x?
v.busy&&v.turnStartedAt?v.turnStartedAt:h:v.turnStartedAt,lastEventAt:h,failedTurn:null,items:[...Uc(v).items,b]})),d?.();function A(v){if(l)return xx(e,l,m,v);let S={kind:"error",text:v};c||(S.resend=
{text:t,shown:n,attachments:r}),De(e,k=>{let w=yi({...k,items:[...k.items,S]},"error");return{...w,failedTurn:[{...b,followup:!1},S,w.items.at(-1)]}})}if(s(A,"failed"),!m?.runtime)return A("This conve\
rsation could not be opened, so the message was not sent."),!o;if(!p.ok)return A("The model change did not go through, so the message was not sent."),!o;vi(e);try{let v=Sc(t,r),S=await pt("prompt.subm\
it",{session_id:m.runtime,submission_id:b.submission,text:v});y&&(S?.status==="queued"||S?.status==="streaming")&&De(e,k=>{let w=k.items.findIndex(M=>M.submission===b.submission);if(w===-1)return k;let N={
...k.items[w],followup:!1},R=k.items.filter(M=>M.submission!==b.submission);if(S.status==="queued")return{...k,items:R,queued:[...k.queued??[],N]};let E=R.findIndex((M,G)=>G>=w&&M.kind==="end"),C=E===
-1?w:E+1;return{...k,items:[...R.slice(0,C),N,...R.slice(C)]}})}catch(v){let{message:S}=Ne(v);return A(S),/not.?found|4007|unknown session/i.test(S)&&Oa(e),!o}return!0}s(Dr,"sendBuildChat");async function Wc(e){
let t=Se.get()[e];t?.runtime&&await pt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Wc,"stopBuildChat");async function Ux(e){let t=Se.get()[e];if(!(!t?.runtime||t.resuming)){if(Et()){L.
notify({kind:"warning",message:vn});return}De(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await pt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[],{lost:i,admissions:c}=qc(o);De(e,u=>({...u,admissions:c}));for(let u of i){if(Et()){De(e,p=>({...p,resuming:!1})),L.notify({kind:"warning",message:vn});return}await pt(
"prompt.resolve_unknown",{session_id:r,admission_id:u.id})}let l=Array.isArray(o)&&o.some(u=>u?.status==="queued"),d=mi(Se.get()[e]);De(e,u=>({...u,lost:[],resuming:!1})),!l&&!d.length&&await Dr(e,"Yo\
ur last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){De(e,r=>({...r,resuming:!1,lostFailure:Ne(n).message}))}}}s(Ux,"resumeBuildChat");async function kf(e,t,n){
let r=Se.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[c,l]of Object.entries(n??{}))await pt("clarify.lock",{request_id:t.requestId,question_id:c,
answer:l??""})}catch(c){if(!Ne(c).notLoaded)throw c;if((await pt("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=pt("approval.respond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let c=o.prompt_id??o.request_id,l=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=pt("clarify.respond",{session_id:r.runtime,answer:l,...c?{request_id:c}:{}})}try{await i;let c=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),l=typeof n=="string"?[Da[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));De(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:c,answers:l}:u)}))}catch(c){L.notify({kind:"error",message:`Could not answer Hermes: ${Ne(c).message}`})}}s(kf,"answerBuildPrompt");function ir(e){let t=ut();t&&typeof L.openSession=="functio\
n"&&L.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>L.notify({kind:"error",message:`Could not open the chat: ${Ne(n).message}`}))}s(ir,"openInFullChat");var Af=s(e=>Pc(e)&&!e.assetChange,"canSendAssetChange");async function qx(e,t,n,r){if(!Af(Se.get()[e]))return!1;let o={path:r[0].path,text:n};De(e,p=>({...p,assetChange:o}));let i=!1,c=!1,l=null,d=s(()=>{
let p=Se.get()[e];i||=p.items.at(-1)?.assetChange===o,c||=i&&!p.busy&&!p.opening,!(l===null||l&&!c)&&(u(),l&&ri(o.path),De(e,m=>({...m,assetChange:null,...l?{lastAssetChange:o}:{}})))},"finish"),u=Se.
listen(d);try{return l=await Dr(e,t,n,r,{assetChange:o,mustLand:!0}),l}finally{l??=!1,d()}}s(qx,"sendAssetChange");async function jx(e,t,n,r,o,i){let c=n[0].toUpperCase()+n.slice(1),l;try{l=await ye(Gh,{game:e,...t},6e4)}catch(d){return i(),L.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ne(d).
message}`}),!0}if(l?.code==="PARTIAL"||l?.problems?.length){i();let d=l.problems?.[0],u=l.backup?` (snapshot ${l.backup})`:"";return L.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!l||l.code==="ERROR")return i(),L.notify({kind:"error",message:`Could not confirm restore of ${n}: ${l?.error??"No restore result was returned."}`}),
!0;if(!l.ok)return L.notify({kind:"error",message:`Could not restore ${n}: ${l.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return L.notify(
{kind:"error",message:`${c} was restored, but the rebuild request failed: ${Ne(d).message}`}),!0}return L.notify({kind:"error",message:`${c} was restored. The rebuild request could not be confirmed.`}),
!0}s(jx,"restoreProjectBuild");function Wx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(l=>l.state==="built")??null,i="quiet",c;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Vs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",c=`Build #${r.n} didn’t finish`):r?.state==="unknown"?c=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",c=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",c=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",c="Built · up to date"):n.state==="failed"?
(i="bad",c="The last build failed"):c="No builds yet":c="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),c]}))}s(Wx,"BuildPill");var xC=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Hx({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[c,l]=K(!1),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),x=O(null);Kr(c,
x,()=>l(!1),{event:"mousedown",capture:!1}),_(()=>{if(!c){m(null);return}let k=!0;return u(null),Fc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[c,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(k=>({build:k,snapshot:zc(k,d),key:k.key})),A=b.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(b.map(k=>k.snapshot?.id)),S=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),N=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,R=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,C=new Date(E);(R||N&&!v.has(w))&&Number.isFinite(E)&&Number.isFinite(C.getTime())&&S.push({key:`snapshot:${w}`,snapshot:{id:w},at:E,savedAt:xC.format(C),backup:R})}return b.push(...S.sort((k,w)=>w.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:x,children:[f(j,{"aria-expanded":c,"aria-haspopup":"menu",onClick:s(()=>l(!c),"onClick"),size:"sm",variant:c?"secondary":"ghost",children:[a(D,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),c?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:k,snapshot:w,key:N,savedAt:R,backup:E})=>{let C=k===
y,M=k===A,G=!k||k.state!=="failed"&&!(M&&C&&n.state!=="changed"),P=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,B=k?.title??(E?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${B.toLowerCase()} from ${R}`,z=k?[k.endAt?Ys(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":M?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${R} · ${w.id}`:R;return f("div",{className:C?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":C?"":" old"}`,children:`#${k.n}`}):a(D,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:z})]}),p?.key===N?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!P||!G,onClick:s(async()=>{g(!0);try{await i(w,T,k?.title)&&l(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{l(!1),o(N)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,G?a(Ut,{label:t?`Wait until ${_e} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!w,onClick:s(()=>m({key:N,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},N)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Hx,"BuildsMenu");function Pt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Pt,"watchSize");function $x({game:e}){let[t,n]=kr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}s($x,"SwitcherThumb");function Yx(e,t,n,r){let o=s((i,c)=>i?.waiting?"Needs your answer":i?.busy?`${_e} is working…`:i?.unread?"New reply":c,"s\
ub");return[...t.map(i=>{let c=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(c,"Setting up…"),state:c,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let c=i.buildSession?n[i.buildSession]??null:null,l=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(c,(Qs[i.state]??Qs.
unbuilt)[1]):"New editing chat",state:c,game:i,stored:l?i.buildSession:null}})]}s(Yx,"switcherEntries");var Sf=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${_e} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),yC=s(e=>(Qs[e.state]??Qs.unbuilt)[1],"libraryWhen");function Vx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:c,onDiscard:l,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=K(!1),[h,g]=K("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[x,y]=K(""),[b,A]=K(null),v=O(null),S=O(null),k=e.filter(U=>U.key!==n),w=k.filter(U=>U.state?.waiting).length,N=k.filter(U=>U.state?.busy&&!U.
state?.waiting).length,R=k.some(U=>U.state?.unread),E=x.trim().toLowerCase(),C=E?t.filter(U=>U.title.toLowerCase().includes(E)):t,M=s(()=>{m(!1),g("menu"),y(""),A(null)},"close");_(()=>{if(!p)return;let U=s(
()=>[...v.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ie=s(Q=>{v.current&&!v.current.contains(Q.target)?M():b&&!Q.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Y=s(Q=>{if(Q.key==="Escape")Q.preventDefault(),b?A(null):h==="library"?(g("menu"),y("")):(M(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let X=U(),oe=X.indexOf(document.activeElement);Q.preventDefault(),X[(oe+(Q.key==="ArrowDown"?1:-1)+X.length)%X.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ie),window.
addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ie),window.removeEventListener("keydown",Y)}},[p,h,!!b]),_(()=>{if(p)if(b)v.current?.querySelector?.(".cs-b-ctx button:not(:\
disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let U=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(U.find(ie=>ie.getAttribute(
"aria-current")==="true")??U[0])?.focus?.()}},[p,h,b?.key]);let G=s(U=>{M(),o(U)},"pick"),P=s((U,ie,Y)=>{if(!U.stored)return;let Q=S.current?.getBoundingClientRect?.();A({key:U.key,x:Q?ie-Q.left:16,y:Q?
Y-Q.top:16})},"openMenuAt"),B=b?e.find(U=>U.key===b.key):null,T=B?f("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[f("button",
{onClick:s(()=>{M(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!B.state?.
busy,onClick:s(()=>{M(),B.pending?l(B.pending):c(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${_e} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),B.pending?
"Discard":"Stop editing"]})]}):null,F=e.filter(U=>U.game).map(U=>U.title),I=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:`${F.length}\
 games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>G("new"),"onClick"),role:"menuitem",type:"bu\
tton",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs-b-game cs-b\
-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),f("span",{className:"nm",children:[
a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?a("p",{className:"\
cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((U,ie)=>f("button",{"aria-current":n===U.key?"true":void 0,className:`cs-b-game${U.state?.waiting?"\
 wait":""}`,onClick:s(()=>G(U.key),"onClick"),onContextMenu:s(Y=>{U.stored&&(Y.preventDefault(),P(U,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(U.stored&&(Y.key==="ContextMenu"||Y.shiftKey&&
Y.key==="F10")){Y.preventDefault();let Q=Y.currentTarget.getBoundingClientRect();P(U,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a($x,{game:U.game}),f("span",{className:"\
nm",children:[a("b",{children:U.title}),a("small",{children:U.sub})]}),Sf(U.state),ie<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ie+1]}):null]},U.key))},"list"),e.length||t.length?null:a("p",
{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],W=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),type:"button",children:[
a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your games",onChange:s(U=>y(U.target.
value),"onChange"),onKeyDown:s(U=>{U.key==="Enter"&&C[0]&&(U.preventDefault(),G(C[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"cs-b-sw-list",children:C.
map(U=>f("button",{className:"cs-b-game",onClick:s(()=>G(U.id),"onClick"),role:"menuitem",type:"button",children:[a($x,{game:U}),f("span",{className:"nm",children:[a("b",{children:U.title}),a("small",
{children:yC(U)})]}),a("span",{className:"go",children:"Start editing"})]},U.id))},"shelf"),C.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":"Every game is al\
ready open above."},"none"),I?a("p",{className:"cs-b-sw-foot",children:I},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":p,"aria-haspopup":"menu","ar\
ia-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?M():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevron-down",size:14})]}),
w?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter(U=>U.state?.waiting).map(U=>U.title).join(", "),type:"button",children:`${w} needs you`}):N?f("span",{className:"cs-b\
-others",children:[a("i",{className:"cs-b-spin"}),`${N} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h==="library"?"Edit a \
game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:S,role:"menu",children:[...h==="library"?W:q,T]}):null]})}s(Vx,"BuildSwitcher");var Ef=126,Qx=560;function vC(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(vC,"shelfOrder");function wC(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(wC,"labelNote");function kC(e,t,n){let r=Math.max(1,Math.floor((e+26)/Ef));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(kC,"shelfFit");function Jx({entries:e,others:t,onSelect:n,onAll:r}){let o=O(
null),[i,c]=K({width:5*Ef,height:Qx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>c({width:Math.min(p.clientWidth-48,8*Ef),height:p.clientHeight}),
"measure");return m(),Pt(m,p)},[]);let l=vC(e);if(!l.length||i.height<Qx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=l.slice(0,kC(i.width,l.length,t.length>0)),u=l.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Ar,{game:p.game,label:`${p.title}, ${p.sub}`,note:wC(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Sf(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(l.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Jx,"CartShelf");var Cf=_t(new Set),Rn=s(e=>Qe(Cf).has(e),"useFlag");function Nf({game:e}){let t=xn(e,!0),n=es();return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?`url("${n.cart}")`:void 0},children:n?a(Ht,{disabled:!0,image:t,title:e.displayTitle||e.title}):a(
D,{name:"game",size:36})})}s(Nf,"ShareCartridge");function AC({github:e}){return f("div",{className:"cs-share-target",children:[f("svg",{viewBox:"0 0 50 36",shapeRendering:"crispEdges",children:[a("pa\
th",{fill:"var(--share-fill)",stroke:"currentColor",strokeWidth:"1.5",d:e?"M6 32V30H3V27H1V17H3V14H6V12H11V8H14V5H17V3H21V1H30V3H34V5H37V8H39V13H44V15H47V18H49V27H47V30H44V32Z":"M2 32V4H20V6H23V9H48V3\
2Z"}),a("path",{fill:"currentColor",opacity:".35",d:"M7 26H43V29H7Z"})]}),a(D,{name:e?"github":"desktop-download",size:36})]})}s(AC,"Destination");function SC({step:e}){return f("div",{className:"cs-s\
hare-route",children:[e==="creating"&&a("svg",{className:"cs-share-gear",viewBox:"0 0 16 16",fill:"currentColor",children:a("path",{fillRule:"evenodd",d:"M6 0H10V2H12V1H14V3H15V5H14V6H16V10H14V11H15V1\
3H14V15H12V14H10V16H6V14H4V15H2V13H1V11H2V10H0V6H2V5H1V3H2V1H4V2H6ZM6 5V6H5V10H6V11H10V5Z"})}),["publishing","saving"].includes(e)&&["accent","yellow","green"].map(t=>f("svg",{className:"cs-share-file",
viewBox:"0 0 14 16",shapeRendering:"crispEdges",children:[a("path",{d:"M1 1H9L13 5V15H1Z",fill:`var(--ui-${t})`}),a("path",{d:"M8 1V6H13V5H9V1ZM3 8H11V9H3ZM3 11H9V12H3Z",fill:"var(--ui-bg-editor)"})]},
t))]})}s(SC,"Route");var EC={checking:["Check files","Checking files…","Files checked"],creating:["Create repository","Creating repository…","Repository created"],publishing:["Publish game","Publi\
shing…","Published"],saving:["Save files","Saving…","Exported"],submitting:["Submit listing","Submitting…"]};function CC({github:e,progress:t,step:n}){let r=["checking"];(n==="creating"||t?.create)&&
r.push("creating"),r.push(e?"publishing":"saving"),(n==="submitting"||t?.submit&&n!=="done")&&r.push("submitting");let o=n==="done"?r.length:Math.max(0,r.indexOf(n));return a("ol",{className:"cs-share\
-stages","aria-live":"polite","aria-atomic":"true",children:r.map((i,c)=>{let l=c<o?"complete":c===o?"current":"next",[d,u,p]=EC[i],m=n==="starting"?"Starting…":n===i?u:"Connecting…";return f("li",
{"data-phase":l,"aria-current":c===o?"step":void 0,children:[a("span",{"aria-hidden":"true",children:c<o?a(D,{name:"check",size:16}):c>o?c+1:null}),c<o?p:c===o?m:d]},i)})})}s(CC,"Stages");function Zx({
game:e,github:t,job:n,progress:r,error:o,cancel:i,children:c}){let l=n?.result?"done":n?.step,d=n?.result?.format||r?.format,u=t?"GitHub":d==="zip"?"ZIP":d==="folder"?"Folder":"Export";return f("div",
{className:"cs-share-transfer","data-step":l,children:[f("div",{className:"cs-share-scene",children:[f("div",{className:"cs-share-flight","aria-hidden":"true",children:[a(Nf,{game:e}),a(SC,{step:l}),a(
AC,{github:t})]}),f("h3",{children:[e.displayTitle||e.title," ",a("span",{children:"→"})," ",u]})]}),a(CC,{github:t,progress:r,step:l}),l!=="done"&&o&&a("div",{role:"alert",children:o}),["starting",
"checking"].includes(l)&&a("div",{className:"cs-share-actions",children:a(j,{variant:"outline",onClick:()=>{i()},children:"Cancel"})}),c]})}s(Zx,"ShareTransfer");var Hc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Xx(e,t,n){try{let r=await ye(Ho,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:et(r,"reach Discover")}}}s(Xx,"discover");function NC(e,t,n,r){let[o,i]=K(null),[c,l]=K(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,c,r]);function d(){
i(null),l(u=>u+1)}return s(d,"retry"),ue(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(NC,"useGallery");function ey(e,t,n,r,o,i){let c=Rn("discover_hosting"),[l,d]=K(!1),u=t?.github?.login,
p=t?.published?.commit,m=o&&l&&!!u,h=t?.card||e.card,g=m&&t.hasGallery,{gallery:x,loading:y,retry:b}=NC(e.id,u,g?p:null,n.verify),A=x?.listing||(n.commit&&n.commit!==p?null:n.listing),[v,S]=K(!1),[k,w]=K(
{}),[N,R]=K(null),E=e.rom?.sha256,C=N?.build===E?N?.answer:null,[M,G]=K(0),P=O(null);ue(()=>{u&&(P.current?.account!==u||P.current.commit!==p)&&(w({}),S(!1),P.current={account:u,commit:p})},[u,p]),ue(
()=>{o||(l&&r(),d(!1),w({}),R(null),S(!1))},[o]),_(()=>{if(!m)return;let U=!0;return Xx("discoverCheck",e.id).then(ie=>{U&&R({build:E,answer:ie})}),()=>{U=!1}},[m,M,e.id,E]);function B(U){r(),w(ie=>({
...ie,...U}))}s(B,"edit"),ue(()=>{o&&!c&&(k.mirror||i?.mirror)&&B({mirror:!1})},[o,c,k.mirror,i?.mirror]);function T(U){d(U),R(null),B({rights:!1,mirror:!1})}s(T,"toggle");function z(){r(),R(null),G(U=>U+
1)}s(z,"recheck");let F=[...new Set([...x?.screenshots||[],...C?.screenshots||[]])],I=p?x?.screenshots||[]:F.slice(0,1),q={title:k.title??(A?.title||h?.title||e.displayTitle||e.title||C?.title||""),description:k.
description??(A?.description||h?.description||C?.description||h?.tagline||""),genre:k.genre??(A?.genre||h?.genres?.find(U=>Hc.includes(U))||"Other"),screenshots:k.screenshots??I,rights:k.rights||!1,...c&&
k.mirror===!0?{mirror:!0}:{}},W=!y&&!v&&C?.ok&&!C.checks.some(U=>U.status==="failed")&&q.title.trim()&&q.title.length<=64&&q.description.trim()&&q.description.length<=500&&Hc.includes(q.genre)&&q.screenshots.
length&&q.screenshots.length<=3&&q.rights;return{enabled:m,hosting:c,toggle:T,reading:v,setReading:S,edit:B,captured:F,local:C,recheck:z,listing:q,ready:W,loading:y,galleryError:!k.screenshots&&x?.error,
retry:b}}s(ey,"useListing");function $c(e,t,n,r){let[o,i]=K(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),c=!!r,l=O(0),d=O(null),u=O(null);ue(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,c]);let p=Le(async(x,y)=>{let b=u.current,A=++b.started,v=b.renamed,S=await Xx(x,e,y);return b!==u.current||(S.code==="REPO_RENAMED"&&A>b.
verified&&(b.renamed=A,d.current=null,i(k=>({error:S.error,busy:k.busy}))),(S.ok||S.code==="REPO_RENAMED")&&(b.verified=Math.max(b.verified,A)),A<b.renamed||!S.ok&&b.renamed!==v)?null:S},[e]);function m(){
if(d.current)return d.current;let x=h("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.current=x,x}s(m,"checkStatus");async function h(x,y,b=!1){let A=++l.current;b||i(S=>x===
"discoverSubmit"?{busy:x,listing:y.commit===n?S.listing:null}:{...S,busy:x,error:null,backoff:0});let v=await p(x,{account:t,...y});if(A===l.current){if(!v||v.code==="REPO_RENAMED"){b||i(S=>({...S,busy:null}));
return}if(b&&(v.error||v.status===o.status&&v.number===o.number)){i(S=>({...v.error?S:{...v,listing:v.listing||S.listing},backoff:Math.min(3,(S.backoff||0)+1)}));return}i(S=>v.error?{...S,busy:null,error:v.
error,failed:x}:{...v,listing:v.listing||S.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return _(()=>(c||(i({}),t&&n&&g()),()=>{l.current+=1,d.current=null}),[e,t,n,c]),{...o,refresh:g,
checkStatus:m,verify:p,submit:s(x=>h("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s($c,"useSubmission");var KC={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Kf({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Kf,"Rights");function Yc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:c}){let[l,d]=K(null),[u,p]=K(!1),{status:m,error:h,busy:g,number:x,feedback:y,url:b,listing:A,failed:v}=t,S=["checking","inReview","publishing","awaitingApproval"].includes(m),k=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),w=k&&l===x;Zl(S&&!g&&!w&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let R=v===
"discoverSubmit",E=!r&&m==="changesRequested",C=!r&&(A||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),M=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",G={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function P(B){p(!1),d(B)}return s(P,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!A)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",G[g]||KC[m]||(R?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?f($t,{ctx:e,href:b,children:["#",x]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{P(null),t.refresh()},children:[
a(D,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&w?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>P(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{P(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&C&&l==="submit"?f(Ie,{children:[f("strong",{children:[A?.title&&A.title+" · ","v",n]}),a(Kf,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>P(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{P(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(E||R||C||k)?f("div",{className:"c\
s-share-bar",children:[E?a("button",{type:"button",onClick:c,children:"Edit listing"}):R?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):C?f("button",{type:"button",onClick:()=>P(
"submit"),children:[M," v",n]}):null,k?a("button",{type:"button",onClick:()=>P(x),children:"Withdraw"}):null]}):null]})}s(Yc,"DiscoverStatus");function RC({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=$c(t,n.account,n.commit,n.submission);return Rn("discover")?a(Yc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(RC,"SubmissionResult");function ty({ctx:e,result:t,close:n,game:r,onEdit:o,transfer:i}){let c=t.settled||t;return f("div",{className:"cs-share-result",children:[!i&&a("h3",{children:c.result===
"dropped"?"Upload interrupted":c.url?"Published":"Exported"}),f("code",{children:[c.path||c.repo," · v",c.version]}),t.submission?a(RC,{ctx:e,game:r,result:t,record:c,onEdit:o}):null,f("div",{className:"\
cs-share-actions",children:[c.url?a($t,{ctx:e,href:c.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{yn(e,c.path,"Export path copied.")},children:"Show in folder"}),c.url?a(j,{variant:"\
outline",onClick:()=>{e.os.writeClipboard(c.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(ty,"ShareResult");var Bf="gameJobs",Ga=be(null),Qc=new Set,No=be({}),Vc=new Map,Rf=0,ys=be(0),BC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},Bo=s(e=>BC[e?.kind]??"Working…","jobLabel"),ot=s(e=>e?.state==="running","running");function ny(e){for(let[n,r]of Object.entries(e.storage.get(Bf,{})??{})){let o=No.get()[n];if(o&&!ot(o))continue;
let i=ry(r?.method,r?.params??{});i&&lp(i,n)&&oy(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Jc(e,n.
payload)}),t("plugin.hermretro.updates",()=>ys.set(ys.get()+1)))}s(ny,"watchJobs");function Jc(e,t){let n=No.get()[t.id];n&&!ot(n)||(No.set({...No.get(),[t.id]:t}),!ot(t)&&n?.state!==t.state&&(ys.set(
ys.get()+1),Mf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),PC(t),MC(e,t)))}s(Jc,"record");function PC(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";fr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&fr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(PC,"removed");function MC(e,t){Ko(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&L.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&L.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&Ro(e,t.id))}s(MC,"settle");function Ko(e){return Ga.get()===null&&Ga.set(e.storage.get(Bf,{})??{}),Ga.get()}s(Ko,"started");function Pf(e,t){e.storage.set(Bf,t),Ga.set(
t)}s(Pf,"keep");function Ro(e,t){let{[t]:n,...r}=Ko(e);Mf(t,!1),Pf(e,r)}s(Ro,"forget");function Bn(e){return Ko(e),le(Ga)}s(Bn,"useStarted");function ry(e,t){if(e===$i)return t.updateId;if(e===Gs)return t.
id;if(e===qt)return t.holder}s(ry,"swapTarget");function oy(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(Rf||r||Qc.has(n))){r=!0;try{let i=await ye(Eu,{ids:[n]});if(!Vc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let c=i.jobs.find(l=>l.id===n);c?Jc(e,c):sy(e,n)}catch{}finally{r=!1}}},2e3);Vc.set(n,{id:t,stop:o})}s(oy,"followSwap");function Mf(e,t){let n=Vc.get(e);n&&(Vc.delete(e),n.stop(),ma(n.id,
e,t))}s(Mf,"endSwap");function sy(e,t){Mf(t,!0),Ro(e,t)}s(sy,"lostSwap");async function tn(e,t,n,r){let o=pr(),i=ry(t,n);if(i){let l=pe(),d=await cp(i,o);if(d)return{error:d};if(l!==pe())return ma(i,o,
!1),{error:"The connection changed. Try again."};oy(e,i,o)}Pf(e,{...Ko(e),[o]:{method:t,params:n,...r&&{progress:r}}}),Qc.add(o);let c;try{c=await ye(t,{...n,requestId:o})}catch(l){return l instanceof
Zn||Ne(l).notLoaded?(Ro(e,o),{error:et(l,"install games")}):{requestId:o}}finally{TC(e,o)}return c?.ok===!0&&c.job?(Jc(e,c.job),{job:c.job}):(Ro(e,o),{error:c?.error||"The change could not start."})}s(
tn,"startJob");function TC(e,t){Qc.delete(t);let n=Ko(e)[t];n&&Pf(e,{...Ko(e),[t]:{...n,sentAt:Date.now()}})}s(TC,"sent");function _C(e,t,n){return!Qc.has(t)&&(Ko(e)[t]?.sentAt??0)<n}s(_C,"couldSee");
function Or(e,t,n){let r=je(),o=le(No),i=le(ys),c=Bn(e),d=Object.keys(c??{}).some(p=>!o[p])||Object.values(o).some(ot)||(n??[]).some(p=>ot(p.job));_(()=>(Rf++,()=>{Rf--}),[]);let u=we({queryKey:[$,"ga\
meJobs",t],queryFn:s(async()=>{let p=Date.now();return{...await ye(Eu,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.
data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.jobs.map(x=>x.id)),m=u.data.askedAt??0,h=s(x=>!p.has(x)&&_C(e,x,m),"gone");for(let x of u.data.jobs)Jc(e,x);for(let x of Object.keys(
Ko(e)))h(x)&&sy(e,x);let g=Object.values(No.get()).filter(x=>ot(x)&&h(x.id));g.length&&(No.set(Object.fromEntries(Object.entries(No.get()).filter(([x])=>!g.some(y=>y.id===x)))),ys.set(ys.get()+1))},[u.
data]),_(()=>{i&&(r.invalidateQueries({queryKey:[$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Or,"useJobs");function Po(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.
values(e).find(r=>r.game===t.id&&ot(r))??n}s(Po,"jobFor");var Zc=s(e=>"data:image/png;base64,"+e,"png");async function IC(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let c=0;c<t.length;c+=8192)
r+=String.fromCharCode(...t.subarray(c,c+8192));let o=btoa(r),i=document.createElement("img");return i.src=Zc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(IC,"readScr\
eenshot");function DC({editor:e}){let t=O(null),[n,r]=K(""),{captured:o,listing:{screenshots:i},edit:c,reading:l}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(IC));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");c({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),c({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:l,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:l||i.length===3,onClick:()=>t.
current.click(),children:[a(D,{name:"add",size:13}),l?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:l||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:Zc(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(DC,"Screenshots");function OC({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(c=>c.status==="failed").length,o=n.filter(c=>c.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:c,status:l,message:d},u)=>f("div",{"data-status":l,children:[a(D,{name:l==="passed"?"che\
ck":l==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:c}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(D,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(OC,"Checks");function iy({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:c}=e,l=O(null);return _(()=>{t&&(l.current?.scrollIntoView?.({block:"start"}),l.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:l,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Hc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(DC,{editor:e}),a(OC,{local:i,recheck:c}),a(Kf,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&f("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(iy,"DiscoverListing");function ay({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=O(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),f("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Zc(n)}),f("div",{children:[a("h3",{children:e.
title}),f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,c)=>a("img",{alt:"Screenshot "+(c+1),src:Zc(i)},c))})]})}s(ay,"DiscoverPreview");function La({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(Ie,{children:[a("cod\
e",{children:o}),a(wl,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(Ie,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f($t,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(Ie,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a($t,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(La,"GithubSetup");function Xc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=K(!1),c=O(null);if(!t||t.install||t.imported)return null;function l(u){c.current=u.currentTarget,i(!0)}s(l,"show");let d=f(Ie,{children:[a(D,{name:"\
link-external",size:r?14:13}),"Share"]});return f(Ie,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:l,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:l,
children:d}),o&&a(xt,{open:o,onOpenChange:i,children:a(FC,{opener:c,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Xc,"ShareButton");function ly(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(ly,"size");function Tf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,c])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[c?a(D,{name:c,size:14}):null,i]},o))})}s(Tf,"Choices");function Gr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Gr,"Row");function GC({game:e,report:t,github:n}){let r=t?.manifest,o=e.displayTitle||e.title,i=[t?.version&&"v"+t.version,r&&r.length+(r.length===1?" file":" files"),r&&
ly(r.reduce((c,l)=>c+l.size,0))];return f("div",{className:"cs-share-game",children:[a(Nf,{game:e}),f("div",{className:"cs-share-title",children:[a("h3",{children:o}),a("code",{children:i.filter(Boolean).
join(" · ")})]}),n?f("strong",{children:[a(D,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),"No GitHub access"]})]})}s(GC,"G\
ameSummary");function _f(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}s(_f,"setupProblem");function LC({files:e,changed:t,warnings:n}){let[r,o]=K(null),i=O(null),c=r==="files"&&t?new Set(
t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function l(d){o(u=>u===d?null:d)}return s(l,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-\
share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>l("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"\
button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>l("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?
e?.map(d=>a(Gr,{name:d.path,children:f("code",{children:[c?.has(d.path)?"Changed · ":"",ly(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},
u)):null]})}s(LC,"ReviewDetails");function FC({ctx:e,game:t,close:n,opener:r}){let o=Or(e,"share",[t]),i=Bn(e),[c,l]=K(()=>Object.keys(i||{}).find(ee=>i[ee].params.id===t.id&&[Ho,Qn].includes(i[ee].method))),
d=o[c],[u,p]=K(()=>i?.[c]?.progress),[m,h]=K(()=>i?.[c]?.params.kind||(i?.[c]?.method===Qn?"publish":"export")),g=m==="publish",[x,y]=K(()=>["ready","unchecked"].includes(t.state)),[b,A]=K(()=>({mode:t.
source===!1?"game":"source",format:x?"zip":"folder"})),[v,S]=K(null),[k,w]=K(!1),[N,R]=K(null),[E,C]=K(!1),[M,G]=K(""),[P,B]=K(null),T=P!==null,[z,F]=K(0),[I,q]=K(null),W=O(0),U=s(()=>F(ee=>ee+1),"ref\
resh"),ie=!!(c&&(!d||ot(d))),Y=i?.[c]?.method===Qn||["installCli","installGit"].includes(d?.kind),Q=d?.result&&!Y?d.result:v?.settled?v:null,X=g&&v?.github?.signedIn?v.github.login:null,oe=Rn("discove\
r"),te=$c(t.id,oe&&!Q?X:null,v?.published?.commit),ce=ey(t,v,te,V,oe,I),de=X&&ce.enabled?ce.listing:null;_(()=>{d?.state==="failed"?(q(null),G(d.error?.error||"Try again."),l(null),w(!1),S(ee=>I&&ee?{
...ee,review:null}:null)):Y&&d?.state==="succeeded"?(l(null),U()):c&&!d&&!i?.[c]&&(q(null),l(null),w(!1),S(null),G("Connection lost. Check the destination before retrying."))},[c,d,i,Y]);async function H(ee){
let Ue=++W.current;B("review"),G("");try{if(g&&!ee){let fe=await ye(Qn,{action:"status"});if(Ue!==W.current)return;if(!fe?.ok)throw new Error(fe?.error||"Could not check GitHub setup.");if(R(fe),!fe.git||
!fe.gh){S(null);return}}let Je=ee&&de?{...de,title:de.title.trim(),description:de.description.trim()}:null,Xe=await ye(Ho,{...b,id:t.id,kind:m,action:"review",...Je?{account:X,discover:Je}:{}},Je?12e4:
void 0);if(Ue!==W.current)return;if(!Xe||Xe.error){G(Xe?.error||"Could not review the game."),S(fe=>fe&&{...fe,review:null});return}let wt=Xe.warnings?.some(fe=>fe.code==="ROM_OMITTED"),Rt=Xe.blocking?.
some(fe=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(fe.code));if(Xe.rom?y(!0):(wt||Rt)&&y(!1),!g&&!z&&!ee&&b.mode==="source"){let fe=Xe.blocking?.some(st=>st.code==="NO_SOURCE");if(fe||
b.format==="zip"&&wt){A(fe?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),U();return}}g&&Xe.blocking?.some(_f)?C(!0):g&&Xe.github?.signedIn&&C(!1),S(Xe),q(ee&&Xe.review?Je:null),w(!!(ee&&
Xe.review&&(!ce.enabled||Je)))}catch(Je){Ue===W.current&&G(et(Je,"review the game"))}finally{Ue===W.current&&B(null)}}s(H,"review"),_(()=>(c||H(!1),()=>{W.current+=1}),[m,z]);function V(){W.current+=1,
q(null),B(ee=>ee==="review"?null:ee),G(""),w(!1),S(ee=>ee&&{...ee,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}s(V,"invalidate");function J(ee,Ue){ee==="account"?(ce.toggle(!1),S(null)):
V(),A(Je=>({...Je,[ee]:Ue,...ee==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(ee)&&U()}s(J,"change");function Oe(){C(!1),S(ee=>ee&&{...ee,blocking:ee.blocking?.
filter(Ue=>!_f(Ue))}),U()}s(Oe,"signedIn");function xe(ee){ee!==m&&(ce.enabled&&ce.toggle(!1),q(null),S(null),R(null),C(!1),w(!1),h(ee))}s(xe,"tab");async function he(ee){if(I&&!oe)return;B(ee),G("");
let Ue=ee!=="confirm",Je=Ue?null:g?{create:v.repo?.state==="missing",submit:!!I}:{format:v.format};p(Je);let Xe=await tn(e,Ue?Qn:Ho,Ue?{action:ee,id:t.id}:{action:ee,id:t.id,kind:m,review:v.review,...I?
{submit:!0}:{}},Je);B(null),Xe.error?(q(null),G(Xe.error),w(!1),S(wt=>I&&wt?{...wt,review:null}:null)):l(Xe.job?.id||Xe.requestId)}s(he,"begin");function me(){ce.toggle(!0),l(null),S(null),A({account:Q.
account,mode:Q.mode||b.mode,format:b.format,destination:b.destination,name:b.name}),U()}s(me,"editPublished");async function Me(){try{let ee=await ye(Ho,{action:"cancel",id:t.id,requestId:c});ee?.ok||
G(ee?.error)}catch(ee){G(et(ee,"cancel sharing"))}}s(Me,"cancel");async function ne(){let ee=await e.os.pickOpenPath({directories:!0,title:"Export destination"});ee&&J("destination",ee)}s(ne,"browse");
function ae(ee,Ue,Je,Xe){let wt=(k&&Ue!=="bump"?Je:b[Ue])??Je??"",Rt=Ue==="changes"&&Ye;return a(Gr,{name:Rt?ee+" *":ee,children:Ue==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":ee,value:wt,onChange:fe=>J(Ue,fe.target.value)}),f("button",{type:"button",onClick:()=>{ne()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):k?a("strong",{children:wt}):
Xe?a("select",{"aria-label":ee,value:wt,onChange:fe=>J(Ue,fe.target.value),children:Xe.map(fe=>a("option",{value:fe,children:fe},fe))}):a("input",{"aria-label":ee,value:wt,required:Rt,maxLength:Ue==="\
changes"?300:void 0,onChange:fe=>J(Ue,fe.target.value)})})}s(ae,"field");let ve=v?.manifest,ze=x?"Game + Source":"Source only",$e=[...new Set([v?.github?.login,...N?.accounts||[]].filter(Boolean))],We=v?.
blocking||[],Ge=g&&N&&(!N.gh||!N.git||E),se=Ge?We.filter(ee=>!_f(ee)):We,Ke=v?.warnings?.find(ee=>ee.code==="PUBLIC_HISTORY"),Re=(v?.warnings||[]).filter(ee=>ee.code!=="PUBLIC_HISTORY"),Ee=v?.repo?.state===
"missing"?"Create & publish":v?.published?"Publish update":"Publish",Ze=b.format==="zip"?"Export ZIP":"Export folder",nt=v?.review&&(!g||k)&&(!I||oe),Be=g&&X&&!k,Ye=!!Be&&(!de||!!v.published),Ce=T||Ye&&
!b.changes?.trim()||Be&&de&&!ce.ready||g&&oe&&["discoverSubmit","discoverWithdraw"].includes(te.busy),Yt=ie||P==="confirm",Lt=!Y&&(Yt||Q&&!Q.settled),At=Q&&a(ty,{transfer:Lt,onEdit:me,ctx:e,result:Q,close:n,
game:t.id});function vt(ee){r.current?.isConnected&&(ee.preventDefault(),r.current.focus({preventScroll:!0}))}return s(vt,"restoreFocus"),f(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-sh\
are-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:vt,children:[f(mt,{className:"cs-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!Q&&!Yt?
f(Ie,{children:[a(Tf,{label:"Destination",value:m,change:xe,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:g?"Publish your files to a public reposi\
tory using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),Lt?a(Zx,{game:t,github:g,job:d,progress:u,cancel:Me,error:M,children:At}):Q?At:Yt?a("div",{className:"\
cs-share-result",role:"status",children:d?d.step==="starting"?"Starting…":"Installing…":"Connecting…"}):f(Ie,{children:[f("div",{className:"cs-share-body",children:[a(GC,{game:t,report:v,github:g}),
a(Gr,{name:"Contents",children:k?a("strong",{children:b.mode==="source"?ze:"Game only"}):a(Tf,{label:"Contents",value:b.mode,change:ee=>J("mode",ee),choices:[["source",ze],["game","Game only"]]})}),ve?
a(Gr,{name:"ROM",children:a("code",{children:v.rom||"Not included"})}):null,g?Ge?f(Ie,{children:[N.git&&N.gh&&$e.length?a(Gr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:ee=>J(
"account",ee.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),$e.map(ee=>a("option",{value:ee,children:ee},ee))]})}):null,a(La,{ctx:e,setup:N,install:he,refresh:Oe})]}):
v?.github?.signedIn?f(Ie,{children:[$e.length>1&&!k?ae("Account","account",v.github.login,$e):f(Gr,{name:"Account",children:["@",v.github.login]}),v.published||k?a(Gr,{name:"Repository",children:a("co\
de",{children:v.repo.name})}):ae("Repository","repo",v.repo.name),ae("License","license",v.licence,v.licenses),ae("Copyright","copyright",v.copyright),v.published?ae("Version bump","bump","patch",["pa\
tch","minor","major"]):null,ae("Changelog","changes",v.changes||b.changes),oe&&!k&&v.published?a(Yc,{ctx:e,submission:te,version:v.published.version,commit:v.published.commit,editing:ce.enabled,onEdit:()=>ce.
toggle(!0)},X):null,oe&&(k?I&&a(ay,{listing:I,report:v}):a(iy,{editor:ce})),v.published?f("details",{children:[a("summary",{children:"Publish history"}),[v.published,...v.published.history||[]].map(ee=>a(
Gr,{name:"v"+ee.version,children:f("code",{children:[ee.commit.slice(0,8)," · ",ee.source?"Source":"Game only"]})},ee.commit))]}):null]}):null:f(Ie,{children:[a(Gr,{name:"Format",children:a(Tf,{label:"\
Format",value:b.format,change:ee=>J("format",ee),choices:[["folder","Folder"],["zip","ZIP"]]})}),ae("Destination","destination",v?.destination),ae("Name","name",v?.name)]}),M?a("div",{role:"alert",children:M}):
null,se.map((ee,Ue)=>a("div",{role:"alert",children:ee.message},Ue)),Ke?a("div",{className:"cs-share-warn",children:Ke.message}):null,v?.removed?.length?f("details",{open:!0,children:[f("summary",{children:[
"Removed from this version (",v.removed.length,")"]}),v.removed.map(ee=>a("div",{children:ee},ee))]}):null,ve||Re.length?a(LC,{files:ve,changed:g&&v.changed,warnings:Re}):null]},m+k),f("div",{className:"\
cs-share-actions",children:[a("button",{type:"button",onClick:k?()=>w(!1):n,children:k?"Back":"Cancel"}),Ge?a("button",{type:"button",disabled:T,onClick:U,children:"Check again"}):f("button",{type:"bu\
tton",className:"cs-share-primary",disabled:!!Ce,onClick:()=>nt?void he("confirm"):void H(!0),children:[a(D,{name:g?"cloud-upload":"desktop-download",size:15}),T?"Checking…":nt?I?"Publish & submit":
g?Ee:Ze:de?"Preview listing":g?"Review upload":"Review export"]})]})]})]})}s(FC,"SharePanel");var cy=`.cs-share-inner:has(.cs-share-transfer){--share-glow: color-mix(in srgb, var(--ui-accent) 70%, var(--ui-text-primary));--share-complete: color-mix(in srgb, var(--ui-green) 70%, var(--ui-text-p\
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
.cs-share-flight::after{color:var(--share-glow);content:"+";position:absolute;font:bold 15px/1 ${Z};left:-10%;top:55%;text-shadow:106px -62px,182px 36px}.cs-share-flight::after{left:auto;right:-9%;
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
position:relative;z-index:1;width:21px;height:21px;margin:0 auto 8px;font:bold 12px/1 ${Z};border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);box-shadow:0 0 0 7px var(--ui-b\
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
.cs-share-stages li{padding-inline:3px}}`;var dy=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${He};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
m,
.cs-share-preview,.cs-share-status{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:12px;padding:14px;background:var(--ui-bg-secondary);border-left:3px solid var(--ui-accent);margin-bl\
ock:0
14px}.cs-share-status{margin:8px 0;padding-block:10px;gap:7px}.cs-share-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.cs-share-form label:not(.cs-share-check),.cs-share-bar>st\
rong,
.cs-share-checks summary{font:700 12px/1.4 ${Z};color:var(--ui-text-secondary)}.cs-share-form :is(input:not([type]),select,textarea){display:block;width:100%;min-width:0;margin-top:5px;padding:7px
9px;box-sizing:border-box;font:400 13px/1.4 ${Z};color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-form textarea{resize:\
vertical;
min-height:56px}.cs-share-form textarea:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-bar{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap}.cs-share-bar>:fir\
st-child{
margin-right:auto}.cs-share-bar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;min-height:30px;cursor:pointer;font:700 11px/1.3 ${Z};background:var(--ui-b\
g-editor);
color:var(--ui-accent);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-bar button:enabled:hover,.cs-share-shots button:enabled:hover{border-color:var(--ui-accent)}.cs-share-bar b\
utton:disabled,
.cs-share-shots button:disabled{opacity:.5;cursor:default}.cs-share-shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.cs-share-form .cs-share-shots{margin-top:8px}.cs-share-sho\
ts
button{position:relative;padding:2px;background:var(--ui-bg-editor);border-radius:0;border:2px solid var(--ui-stroke-secondary);cursor:pointer}.cs-share-shots button[aria-pressed=true]{border-color:va\
r(--ui-accent)}
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${He};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var uy=dy+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
kground:color-mix(in
srgb,black 58%,transparent)}:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto 50%;transla\
te:-50%
-50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-\
bg-editor)
70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0}.cs-share .cs-share-head\
er{
align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share .cs-share-header .cs-share-heading,.cs-\
share
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${He};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${Z};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${He};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Z};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${Z};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${He};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
ontent:flex-end;
gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-s\
econdary);
border:1px solid var(--ui-stroke-secondary);border-radius:0;font:12px/1.4 ${Z};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);\

padding:12px 0}.cs-share-review{position:sticky;top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review butto\
n{
padding:8px 0;background:transparent;color:var(--ui-accent)}.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-de\
tails
.cs-share-row{min-height:32px;font:12px/1.4 ${Z}}.cs-share-actions{justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,\

.cs-share-path button{color:var(--ui-text-secondary);border:1px solid var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-s\
hare-actions
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${He};letter-spacing:.015em;padding:0 19px;\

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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var py=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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

.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;font:700 5cqw/1.3 ${Z};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:c\
enter;
text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart .hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opa\
city
.15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(--ui-accent);border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-item\
s:center;
width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-secondary)}.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard \
h3{
font:700 20px/1 ${He};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
t:1.4;
margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternary);font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:v\
ar(--ui-text-tertiary);
display:flex;flex-wrap:wrap;font:11px ${Z};gap:4px 12px;min-height:18px}.cs-gst{align-items:center;display:inline-flex;font:700 10px/1 ${Z};gap:6px;letter-spacing:.08em;text-transform:uppercase;
white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-g\
st.quiet{
color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,black 72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1\

${Z};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform:uppercase}.cs-split{display:flex;align-self:end;gap:7px;position:relative}.cs-gprimary{display:fle\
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
border-radius:999px;color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${Z};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip\
{
cursor:pointer}button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchi\
p.on
i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1f\
r)}
.cs-empty>.cs-col{gap:16px}.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflo\
w:hidden;
text-overflow:ellipsis;white-space:nowrap}`;var fy=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Z};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var za=new Map,zC=An();function Fa(e){clearTimeout(za.get(e)?.timer),za.delete(e)}s(Fa,"forget");function my(e){let t=zC(e,()=>za.forEach((r,o)=>Fa(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of za)
hn(o.owner,null,o.revision)?pe().key===o.owner.key&&(Fa(r),ar("cancel",{session:r},o)):Fa(r)},"resume");t.add(Sn.listen(n)),t.add(ct.listen(n))}s(my,"watchDeviceCleanup");async function ar(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ye(Os,o,r);if(!hn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!tt(n))return{ok:!1};if(n.route)return await L.requestProfile(n.route,Os,o,r);
if(e==="cancel"&&pe().key!==n.owner.key){let{session:i}=t;return Fa(i),za.set(i,{target:n,timer:setTimeout(()=>Fa(i),12e4)}),{ok:!1}}return await L.request(Os,o,r)}catch(o){return{ok:!1,error:et(o,"in\
stall on your Chromatic")}}}s(ar,"askDevice");var If=be(0),Df=be(0),Ua=new Map,UC=["scanning","dispatching","flashing"],qC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},jC=s(
()=>If.set(If.get()+1),"followFlashes"),hy=s(()=>Df.set(Df.get()+1),"forgetDeviceStatus");function gy(e){e?.requestId&&Ua.set(e.requestId,Wn(e)?"following":"told"),jC()}s(gy,"followFlash");var Wn=s(e=>!!e&&
e.phase!=="settled","writing");function ed(e){return Wn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":qC[e?.outcome]??null}s(ed,"flashLabel");function by(e){e.outcome===
"succeeded"?L.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&L.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(by,"tell");function WC(e){for(let t of e){let n=Ua.get(t.requestId);Wn(t)?n!=="told"&&Ua.set(t.requestId,"following"):n==="following"&&(Ua.set(t.requestId,"told"),by(t))}}s(WC,
"observe");function Of(e){let t=je(),n=le(If),r=le(Df),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=we({queryKey:[$,"deviceInstall",r],queryFn:s(()=>ar("status"),"queryFn"),enabled:n>
0||o.some(Wn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Wn)||UC.includes(p?.session?.state)||o.some(Wn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
c=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],l=Object.fromEntries([...o,...c].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{WC(c),c.some(u=>u.phase==="\
settled"&&Ua.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:l,check:s(async u=>{let p=await ar("check",{game:u.id});p.ok!==!0?L.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?L.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&by(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(Of,"useDeviceOps");function xy(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(xy,"Art");function yy({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{yn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(yy,"GamesFolder");var Lr=be(null);function vy(){let e=le(Lr),t=le(Sn),n=le(ct);return _(()=>{e&&e===Lr.get()&&!tt(e.target)&&ja()},[e,t,n]),e&&tt(e.target)?e:null}s(vy,"useFlash");var HC={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function nd(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?HC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(nd,"installBlocked");var td=s(e=>Lr.get()===e&&tt(e.target),"current");function wi(e,t){let n={...e,...t};return Lr.set(n),
n}s(wi,"show");async function qa(e,t,n){if(!tt(n))return;let r=wi({surface:t,game:e,target:n},{step:"finding"}),o=await ar("devices",{game:e.id},n,12e4);if(!td(r)){o.session&&ar("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?wi(r,{step:"none",diagnostics:o.diagnostics??[]}):(Lr.set(null),L.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let c=wi(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await Gf(c,i[0].choice)}s(qa,"startFlash");
async function Gf(e,t){if(!td(e))return;let n=wi(e,{step:"reading"}),r=await ar("confirm",{session:e.session,choice:t},e.target);if(td(n)){if(r.ok!==!0){ja(),L.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}wi(n,{step:"confirm",facts:r})}}s(Gf,"chooseDevice");async function wy(e){if(!td(e))return;let t=wi(e,{step:"sending"}),n=await ar("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Lr.get()===t&&Lr.set(null),tt(e.target)&&(gy(n.record),n.ok!==!0&&L.notify({kind:"error",message:n.error||"Install failed."}))}s(wy,"confirmFlash");function ja(){let e=Lr.get();
!e||e.step==="sending"||(Lr.set(null),e.session&&ar("cancel",{session:e.session},e.target))}s(ja,"closeFlash");var $C=36e5,rd=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),od=s(e=>!e?.local&&rd(e?.origin),"fromDiscover");function ky(e){let t=Rn("discover"),n=je();we({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ye(qh,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:$C,refetchOnWindowFocus:!1,retry:!1})}s(
ky,"useUpdateCheck");function Ay(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(Ay,"updateLabel");var Ey="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Sy={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function YC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Vt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>cn(e,t,sp(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>cn(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>cn(e,t,Hs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${_e}\
 shows it beside the chat when it is built.`,run:s(()=>cn(e,t,Hs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(YC,"prim\
aryAction");function VC(e,t,n,r,o){let i=t.install,c=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&c)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let l=i.
previous,d=l?.mode&&l.mode!==i.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,u=[l?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&c?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(VC,"changeRows");function QC({title:e,children:t}){let n=O(
null);return ue(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),c=i?.querySelector(".cs-top"),l=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,c?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");l();let d=typeof ResizeObserver=="function"?new ResizeObserver(l):null;return i&&d?.observe(i),c&&d?.observe(c),d?.observe(o),window.addEventListener("resize",l),window.addEventListener(
"scroll",l,!0),()=>{d?.disconnect(),window.removeEventListener("resize",l),window.removeEventListener("scroll",l,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(QC,"GameMenu");function JC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:c,hardwareOn:l,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,x]=K(!1),[y,b]=K(!1),A=O(null),v=O(
null),S=t.displayTitle||t.title,k=YC(e,t,m),w=!["failed","unbuilt","romChanged"].includes(t.state),N=t.card??null,R=n?.cover??t.cover,E=N?.complete&&(t.imageVersion?R:!0),C=!Vt(t),M=C&&t.section!=="do\
wnloaded",G=nd(t,{busy:r});_(()=>{if(!g)return;if(r){x(!1);return}let I=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(U=>{v.current&&!v.current.contains(
U.target)&&x(!1)},"onDown"),W=s(U=>{if(U.key==="Escape")x(!1),A.current?.focus();else if(U.key==="ArrowDown"||U.key==="ArrowUp"){let ie=I(),Y=ie.indexOf(document.activeElement);U.preventDefault(),ie[(Y+
(U.key==="ArrowDown"?1:ie.length-1))%ie.length]?.focus?.()}},"onKey");return I()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",W),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",W)}},[g,r]);let P=s(async I=>{x(!1),b(!0);try{await I()}finally{b(!1)}},"run"),B=s((I,q,W,{disabled:U=!1,why:ie,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:U,onClick:s(()=>{P(W)},"onClick"),role:"menuitem",title:ie,type:"button",children:[a(D,{name:I,size:13}),a("span",{children:q}),ie&&U?a("em",{children:ie}):null]},q),"item"),T=s(
()=>(A.current?.focus({preventScroll:!0}),yn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),z=[...VC(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>m(t.id)):null,w?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!G,why:G??void 0}):null,c?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,C&&
!M?B("comment-discussion","Open its chat",()=>cn(e,t)):null,C&&!E&&h?B("sparkle",R?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?B("folder-opened","Show in folder",T):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Fn,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:B}},"more")].filter(Boolean),F=k.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:v,onBlur:s(I=>{I.relatedTarget&&!I.currentTarget.contains(I.relatedTarget)&&x(!1)},"onBlur"),children:[a(Ut,{label:k.title,children:f("button",
{className:`main ${F}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{P(k.run)},"onClick"),type:"button",children:[!M||w?a(D,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:A,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${S}`,className:`caret ${F}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(D,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
QC,{title:S,children:z})]}),M&&!k.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>cn(e,t),"onClick"),type:"button",children:[a(D,{name:"edit",size:14}),"Edit"]}),a(Xc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(JC,"GameActions");function ZC({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(ZC,"LayoutTag");function XC({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(XC,"DuplicateTag");var eN={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function tN({game:e,job:t,deviceOp:n,canUpdate:r}){if(ot(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),Bo(t)]});let o=ed(n),i=s((c,l)=>f("span",{className:`cs-gst change ${c}`,children:[a("i",{}),l]}),"tag");return Wn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",Ay(e.install.update)):o?i(eN[n.outcome]??"bad",o):null}s(tN,"ChangeTag");function Cy({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:c,onCheck:l,onDelete:d,onPlay:u,onMakeCover:p}){let m=Rn("discover")||!od(t.install),[h,g,x]=kr(t),y=t.displayTitle||t.title,b=t.card??null,A=b?.tagline||b?.description,v=ot(n)||
Wn(o),S=!["unbuilt","failed","romChanged"].includes(t.state),k=S&&!v,[w,N]=Sy[t.state]??(t.state==="unchecked"?[]:Sy.unbuilt),R=N?op(t,{kind:!1}):[],E=R[R.length-1];return f("article",{className:"cs-g\
card",children:[a(Ht,{disabled:!k,image:g,imageRef:h,pending:x,label:k?`Play ${y}`:y,note:S?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):A?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:A}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:R.join(" · "),children:[N?f("span",{className:`cs-gst ${w}`,children:[a("i",{}),N]}):
null,a("span",{children:E}),a(tN,{deviceOp:o,game:t,job:n,canUpdate:m}),a(ZC,{layout:t.layout}),a(XC,{folders:t.duplicateId})]})]}),a(JC,{ctx:e,game:t,image:g,busy:v,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:l,onDelete:d,onInstall:c,onMakeCover:p,onPlay:u})]})}s(Cy,"GameCard");var Mo=be(null),nN={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Ky(e){let t={
game:e,plan:null};Mo.set(t);let n;try{n=await ye(Hi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:et(r,"delete games")}}if(Mo.get()===t){if(n?.ok!==!0){Mo.set(null),L.notify({kind:"error",message:n?.
error||"The game could not be read."});return}Mo.set({game:e,plan:n})}}s(Ky,"askDelete");var Ny=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function rN(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:nN[e.code]??"Not now"}s(rN,"why");function Ry({ctx:e}){let t=le(Mo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async c=>{Mo.
set(null);let l=await tn(e,Hi,{action:"delete",id:t.game.id,part:c,revision:n.revision});l.error&&L.notify({kind:"error",message:l.error})},"choose"),i=n?n.choices.map(c=>{let l=rN(c,n);return a(j,{disabled:!!l,
onClick:s(()=>{o(c.part)},"onClick"),size:"sm",title:l??void 0,variant:"destructive",children:l?f("span",{children:[Ny(c.part,n.choices.length===1),a("em",{className:"cs-why",children:l})]}):Ny(c.part,
n.choices.length===1)},c.part)}):[];return a(xt,{open:!!t,onOpenChange:s(c=>{c||Mo.set(null)},"onOpenChange"),children:t?f(yt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(rt,{quiet:!0,children:"Reading the game…"}),a(zt,{children:[...i,a(j,{onClick:s(()=>Mo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Ry,
"DeleteDialog");var By=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function oN(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(oN,"lastFlashedLine");function sd({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(sd,"Fact");function id({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(id,"Notes");function sN(e){if(e.step==="finding")return a(rt,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(id,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{Gf(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:By(t)},t.choice))}),a(id,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(sd,{label:"Version",value:t.version??"—"}),a(sd,{label:"Device",value:By(t.device)}),
a(sd,{label:"ROM size",value:Kt(t.sizeBytes,{unit:"KB"})}),a(sd,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:oN(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(id,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(rt,{children:"Re\
ading the game…"}),a(id,{diagnostics:e.diagnostics})]})}s(sN,"body");function iN(e){let t=a(j,{disabled:e.step==="sending",onClick:ja,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{qa(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{wy(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(iN,"actions");function Lf({surface:e}){let t=vy(),n=!!(t&&t.surface===e);return a(xt,{open:n,
onOpenChange:s(r=>{r||ja()},"onOpenChange"),children:n?f(yt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),sN(t),a(zt,{children:iN(
t)})]}):null})}s(Lf,"FlashDialog");var aN=64*1024*1024,Ff=192*1024;function Py(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(Py,"selected");function zf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>lN(t);let n=Py(e.files);return()=>n}s(zf,"gameDrop");async function lN(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let l=await new Promise((d,u)=>r.file(d,u));if(t.push({file:l,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let c=r.createReader();for(;;){let l=await new Promise(
(d,u)=>c.readEntries(d,u));if(!l.length)return;for(let d of l)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(lN,"folderFiles");async function cN(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(cN,"encode");async function My(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let c=o.reduce((h,{file:g})=>h+g.size,0);if(c>aN||o.length>5e3)throw new Error("Choose a smaller\
 game.");let l=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await ye(mr,{action:"chunk",requestId:t,sequence:l++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(c||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let x=0;x<h.size||x===0;x+=Ff){if(!n())return null;let y=h.slice(x,x+Ff);(u+y.size>Ff||
d.length>=64)&&await m(),d.push({path:g,offset:x,data:await cN(y)}),u+=y.size}return d.length&&await m(),n()?await ye(mr,{action:"files",directory:i,requestId:t,sequence:l},12e4):null}finally{(!n()||d.
length)&&ye(mr,{action:"discard",requestId:t}).catch(()=>{})}}s(My,"transferFiles");function Ty({select:e,compact:t=!1}){let n=O(null),r=O(null),o=s(i=>{i.target.files.length&&e(Py(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(zf(i.dataTransfer)())},children:[!t&&a(D,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(Ie,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(D,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(D,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Ty,"Import");function dN(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(dN,"blocker");var uN=60,_y=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function pN(e,t){return[...e].length>uN?"Too long":t.some(n=>_y(n)===_y(e))?"Taken":null}s(pN,"titleBlocker");var fN=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Uf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Uf,"List");function mN({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Uf,{items:[...e.deleted,...n?[fN(n,"chat")]:[]],title:"Deleted"}),a(Uf,{items:e.replaced,title:"Replaced"}),a(Uf,{items:e.added,title:"Added"})]})}
s(mN,"Changes");function Iy({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=K(null),{holder:c,rename:l}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=K(()=>new Set);_(()=>m(new Set),[e]),_(()=>Ds("game\
s.removed",S=>{S?.left&&m(k=>new Set(k).add(S.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(S=>{i(null),n(S)},"choose"),x=s(async()=>{let S={plan:null};i(S);let k;try{k=await ye(Hi,{action:"plan",
id:c.id})}catch(w){k={ok:!1,error:et(w,"overwrite games")}}if(k?.ok!==!0){h(),L.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===S?{plan:k}:w)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${c.title}`})},"head"),a(zt,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:l.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let S=u?dN(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${c.title}?`})},"head"),u?a(mN,{changes:d,plan:u},"changes"):a(rt,{quiet:!0,children:"Reading the game…"},"reading"),a(zt,{children:[a(j,{disabled:!u||
!!S,onClick:s(()=>g({choice:"overwrite",holder:c.id,revision:u.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=s(()=>{let S=o.title.trim(),k=pN(S,l.taken.filter(R=>!p.
has(R.id)).map(R=>R.title)),w=!!S&&!k,N=s(()=>{w&&g({choice:"rename",holder:c.id,title:S})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(kl,{"aria-label":"Title",autoFocus:!0,onChange:s(
R=>i({title:R.target.value}),"onChange"),onFocus:s(R=>R.target.select(),"onFocus"),onKeyDown:s(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),N())},"onKeyDown"),value:o.title},"\
title"),a(zt,{children:[a(j,{disabled:!w,onClick:N,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:s(S=>{S||h()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?A():b(),"shown")()}):null})}s(Iy,"ConflictDialog");var Fr="game+source",Dy=s(e=>e.version&&"v"+e.version,"version"),jf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Oy=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),qf=s(e=>e.filter(Boolean).join(" · "),"join"),ad=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Gy({game:e,library:t}){let n=es(),
r=xn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Ht,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Gy,"Cart");function vs({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(vs,"Row");function Ly({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Gy,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:qf([e.author,Dy(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:qf([Oy(e),jf(e),e.licence])})]})]})}s(Ly,"Hero");function hN({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ie,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:ad(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:ad(o.size)})]},o.path))}):
null]})}s(hN,"Files");function Fy({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:c,modes:l,rom:d,local:u}=e,p=l[t],m=[Fr,"game"].filter(y=>l[y]?.ok),h=[...e.warnings??[],...Object.values(
l).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&l[Fr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],x=c.url.startsWith("https://github.com/");return f(Ie,{children:[f("div",{className:"\
dl-origin",children:[a(D,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?c.ref:c.url.replace(/^https:\/\//,"")+(c.subdir?"/"+c.subdir:"")}),u?null:f("code",{children:[c.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(Ly,{game:e}),m.length?a(vs,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(vs,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",ad(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Fr&&e.project?a(vs,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(vs,{name:x?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(D,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Fr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(hN,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(Fy,"PackageDetails");function zy({answer:e,mode:t,
result:n}){let r=t===Fr;return f("div",{className:"dl-hero",children:[a(Gy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:qf([Dy(e),r?jf(e):Oy(e),ad(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(zy,"Ready");function Uy({game:e,approval:t}){return f(Ie,
{children:[a(Ly,{game:{...e,...t},library:e}),a(vs,{name:"Imported from",children:a("code",{children:t.origin})}),a(vs,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(vs,{name:"\
Build tools",children:a("div",{className:"dl-label",children:jf(t)})}),f("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Uy,"BuildDetails");function gN(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(gN,"origin");var qy=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),jy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Wa({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}s(Wa,"Primary");function Wy({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:c}){let[l,d]=K(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=l==="local",[p,m]=K(()=>gN(t.game)),[h,g]=K(null),[x,y]=K(null),[b,A]=K(null),[v,S]=K(
"game"),[k,w]=K(!1),[N,R]=K(null),[E,C]=K(null),[M,G]=K(!1),[P,B]=K(!1),[T,z]=K(null),[F,I]=K(t.build?t.game:null),[q,W]=K(null),U=O(0),ie=Bn(e),Y=r[T],Q=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,X=qy(b),oe=o.find(Be=>Be.id===(X?.id??b?.conflict?.holder.id)),te=Object.values(r).find(Be=>Be.kind==="install"&&Be.game===b?.id&&ot(Be)),ce=P||ot(Y)||!!(T&&!Y&&ie[T]),de=ce||!!te||oe&&ot(Po(r,oe)),
H=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),V=X&&X.commit===b.commit&&(b.local||X.ref===b.source.ref)&&X.mode===v,J=V&&(X.repair??oe?.install?.repair),Oe=V&&!J,xe=u?"Import":"Downloa\
d",he=v==="game"?"game":b?.rom?"game + source":"source",me=J?"Restore ROM":Oe?"Installed":X?.mode===v?"Update":xe+" "+he,Me=Q&&!F,ne=Q?.playable===!0,ae=F?"Allow build?":Me?(ne?"Game":"Source")+(u?" i\
mported":" downloaded"):t.game?"Download game":"Add game";function ve(){U.current++,w(!1),R(null),A(null),g(null),y(null),C(null),z(null),c(null)}s(ve,"reset");async function ze({selection:Be,access:Ye=null,
build:Ce,chooseAccount:Yt=!1}={}){ve();let Lt=U.current,At=s(()=>Lt===U.current,"active");w(!0),g(Ye);try{if(Yt){let Ue=await ye(mr,{action:"accounts"});if(!At())return;Ue?.accounts?.length?y(Ue.accounts):
C({message:Ue?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let vt=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...Ye?{account:Ye}:{}},ee=Be?await My(Be,pr(),
At,R):await ye(mr,vt,66e4);if(!At())return;if(ee?.ok)if(Ce)W(ee.approval);else{let Ue=qy(ee),Xe=t.source&&Ue&&Ue.id===t.game.id&&!ee.local?Fr:Ue?.mode??Fr;S(ee.modes[Xe]?.ok?Xe:ee.modes.game?.ok?"game":
Fr),A(ee),c(ee.id)}else{let Ue=vt.previewLink&&vt.previewLink.length<=2048&&ee?.code==="BAD_PARAMS";C({message:Ue?"Reload HermRetro to preview this game.":jy(ee),code:ee?.code})}}catch(vt){At()&&C({message:Be?
vt.message:et(vt,"read game links")})}finally{At()&&w(!1)}}s(ze,"preview"),_(()=>(t.build?ze({build:t.game}):t.drop?ze({selection:t.drop()}):p&&ze(),()=>{U.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!Q||F))&&n()},[Y?.state]);async function $e(Be){if(ce)return;if(!F&&b.conflict&&!Be){G(!0);return}G(!1),B(!0),C(null);let Ye=F?{action:"build",id:F.id,approval:q}:{reviewedSource:b.
source,commit:b.commit,mode:v,title:b.title,identity:b.id,...X?{holder:X.id,reviewedMode:!0}:{},...Be?{conflict:Be}:{}},Ce=await tn(e,qt,Ye);B(!1),Ce.error?C({message:Ce.error}):z(Ce.job?.id??Ce.requestId)}
s($e,"start");async function We(){if(!ce||F)return n();if(ot(Y))try{let Be=await ye(qt,{action:"cancel",requestId:Y.id,game:Y.game});Be?.ok?n():C({message:jy(Be)})}catch(Be){C({message:et(Be,"cancel d\
ownload")})}}s(We,"cancel");function Ge(Be){ve(),d(Be)}s(Ge,"tab");function se(Be){ve(),m(Be)}s(se,"change");function Ke(){n(),ne?i(Q.id):cn(e,{id:Q.id,source:!0})}s(Ke,"finish");function Re(){let Be=o.
find(Ye=>Ye.id===Q.id)??{...b,id:Q.id};I(Be),ze({build:Be})}s(Re,"build");let Ee=E?.message||Y?.error?.error,Ze=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),nt=k&&N!==null&&N<100?"Importing "+N+"%":"Reading…";
return a(xt,{open:!0,onOpenChange:Be=>{Be||n()},children:f(yt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Be=>{
t.opener?.isConnected&&(Be.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:ae})}),f("div",{className:"cs-share-body",
children:[!Me&&!F&&f("div",{className:"dl-sources",children:[f("button",{disabled:ce,"aria-pressed":u,onClick:()=>Ge("local"),children:[a(D,{name:"folder-opened",size:16}),"Import from computer"]}),f(
"button",{disabled:ce,"aria-pressed":l==="github",onClick:()=>Ge("github"),children:[a(D,{name:"github",size:16}),"Download from GitHub"]})]}),F?q?a(Uy,{game:F,approval:q}):null:Me?a(zy,{answer:b,mode:v,
result:Q}):b?a(Fy,{answer:b,mode:v,setMode:S,edit:ve,account:h,busy:ce}):l!=="github"?k?null:a(Ty,{compact:!l,select:Be=>{d("local"),ze({selection:Be})}}):f("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(D,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:Be=>se(Be.target.value),onKeyDown:Be=>{Be.key==="Enter"&&p.trim()&&!k&&ze()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>se(""),children:a(D,{name:"close",size:15})}):null]}),f("div",
{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),Ze?"SSH":h?"@"+h:"No GitHub account access"]}),x?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:x.map(Be=>f("button",{className:"dl-browse",onClick:()=>ze({access:Be}),children:["@",Be]},Be))})]}):null]}),k&&(u||F)?a("p",{role:"status",children:nt}):null,
te&&!ce?a("p",{role:"status",children:Bo(te)}):null,Ee?a("p",{role:"alert",children:Ee}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:ce&&!ot(Y),onClick:We,children:Me?
"Done":F?ce?"Close":"Not now":"Cancel"}),ce&&!F?a("button",{onClick:n,children:"Hide"}):null,F?a(Wa,{icon:"tools",disabled:!q||ce,onClick:()=>$e(),children:ce?"Building…":"Allow build"}):Me?f("div",
{className:"dl-buttons",children:[ne?null:f("button",{onClick:Re,children:[a(D,{name:"tools",size:15}),"Build ROM"]}),a(Wa,{icon:ne?"play":"folder-opened",onClick:Ke,children:ne?"Play":"Open project"})]}):
H?a(Wa,{icon:"refresh",onClick:()=>u?ve():ze(),children:u?"Choose again":"Preview again"}):b?a(Wa,{icon:"cloud-download",disabled:de||Oe||!b.modes[v]?.ok,onClick:()=>$e(),children:ce?Bo(Y):me}):l==="g\
ithub"?f("div",{className:"dl-buttons",children:[E?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>ze({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Wa,{icon:"arrow-right",disabled:k||!p.trim(),
onClick:()=>ze(),children:k?nt:"Preview"})]}):null]}),b?.conflict?a(Iy,{conflict:b.conflict,mode:M?v:null,onChoose:$e,onClose:()=>G(!1)}):null]})})}s(Wy,"DownloadDialog");var bN=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function xN(e,t,n){let r=t.expect?.baseline??{},o=e?Po(n,e):null;return!e||ot(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(xN,"changedSince");var yN={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function vN(e){if(!e?.saveWarning)return bN;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(vN,"choices");function wN(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${yN[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(wN,"choiceTitle");function Ha({ctx:e,jobs:t,games:n}){let r=Bn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,c=Rn("discover"),l=o&&r[o.id],d=!c&&l&&l.method!==Gs&&(od(i?.install)||rd(o.expect?.source?.url)||rd(l.params?.reviewedSource?.url)),u=o?d||xN(i,o,t):!1;_(()=>{o&&u&&Ro(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(Ro(e,o.id),m==="keep_mine"||!l))return;let h=await tn(e,l.method,{...l.params,choice:m,expect:o.expect});h.error&&L.notify({kind:"error",message:h.error})},"choose");return a(xt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&Ro(e,o.id)},"onOpenChange"),children:f(yt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:wN(o?.expect,i)})}),a(zt,{children:vN(o?.expect).map(([m,h])=>a(
j,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ha,"ChoiceDialog");async function ld(e,t,n){let r=await tn(e,t,n);r.error&&L.notify({kind:"error",message:r.error})}s(ld,"changeGame");var Hy=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>ld(e,qt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return ld(e,$i,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>ld(e,Gs,{id:n.id}),"goBack"),reinstall:s(n=>ld(e,$i,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function kN({job:e}){return f("article",{className:"cs-gcard",children:[
a(Ar,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),Bo(e)]})})]})]})}s(kN,"Installing");function AN({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>Po(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(ot).map(o=>`${n[o.game]??o.title}: ${Bo(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(AN,"Announcer");function $y({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(c=>c.kind==="install"&&ot(c)&&c.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(c=>a(kN,{job:c},c.id))]}):null,a(Ha,{ctx:e,games:n,jobs:r}),
a(AN,{games:n,jobs:r})]})}s($y,"Downloaded");function SN({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(SN,"DeviceStrip");function Yy({ctx:e,game:t,label:n="Install"}){let r=yo(e),{ops:o}=Of([t]),i=nd(t,{busy:ot(t.job)||Wn(o[t.id]??t.deviceOp)});return[a(Zs,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,c=>qa(t,"bar",c)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Lf,{surface:"bar"},"dialog"),r.dialog]}s(Yy,"InstallButton");function EN({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(EN,"DeviceChip");function CN({games:e,ops:t}){let n=e.map(r=>[r,ed(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(CN,"FlashAnnouncer");function NN({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(NN,"NewGameCard");function KN({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:c,onNewGame:l,onMakeCover:d}){let u=yo(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(yy,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=K(null),[y,b]=K(null),A=Hy(e,x),v=f(j,{onClick:s(C=>x({opener:C.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(D,{name:"cloud-download",size:14}),"Add game"]},"add"),S=f(j,{onClick:l,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),k=[g?a(Wy,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:c,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(Lf,{surface:"shelf"},"flash"),u.dialog,a(Ry,{ctx:e},"delete"),a(CN,{games:m??[],ops:r.ops},"\
announce")],w=s(C=>a(Cy,{ctx:e,game:C,job:Po(n,C),changes:A,deviceOp:r.ops[C.id]??C.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Ky,onInstall:s(M=>u.start(M,G=>qa(M,"shelf",G)),"onInstall"),onMakeCover:d,
onPlay:c},C.id),"card"),N=a($y,{ctx:e,reviewing:y,cards:(m??[]).filter(C=>C.section==="downloaded").map(w),games:m??[],jobs:n},"downloaded"),R=o?a(On,{children:o}):null;if(o&&!m?.length)return[a(Js,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:R}),a("div",{children:S})]},"err")];if(!m)return[a(Js,{title:"Your games"},"hea\
d"),a(rt,{quiet:!0,children:"Reading your games…"},"wait")];let E=s(C=>a("div",{className:"cs-library",onDragOver:s(M=>{M.dataTransfer.types.includes("Files")&&M.preventDefault()},"onDragOver"),onDrop:s(
M=>{M.dataTransfer.types.includes("Files")&&(M.preventDefault(),!g&&M.currentTarget.contains(M.target)&&x({drop:zf(M.dataTransfer),opener:M.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:C}),
"library");return m.length?E([a(Js,{title:"Your games",children:[a(EN,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:S},"new")]},"head"),R?a("div",{role:"alert",children:R},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(C=>C.section!==
"downloaded").map(w),a(NN,{onNewGame:l},"new")]})]},"mine"),N,h,...k]):E([a(SN,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(On,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(j,{onClick:l,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(xy,{})]},"empty"),N,...k])}s(KN,"GamesPage");function Vy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Or(
e.ctx,e.viaProfile,e.games.data?.games),o=Of(e.games.data?.games);return ky(e.viaProfile),a(KN,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{fr("games.coverRequested",{game:i,prompt:Ey}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Vy,"Games");var Qy=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Z};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
condary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${Z};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${Z};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${Z};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width:\
0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${Z}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgrou\
nd:none;
border:0;padding:0;font:600 12px/1 ${Z}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-re\
view
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${Z};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${Z};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:1\
6px}
.cs-download .dl-sources{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.cs-download .dl-sources button{display:flex;align-items:center;justify-content:center;flex:1 1 185px;gap:7px;min-height:4\
2px;
border-radius:6px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;cursor:pointer}.cs-download .dl-sources button[aria-pressed=tru\
e],
.cs-download .dl-sources button:hover{border-color:var(--ui-accent)}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-ac\
cent)
5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-\
download
.dl-browse{font:600 12px/1.2 ${Z};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-i\
tems:center;
justify-content:center;gap:8px;font:600 12px/1.4 ${Z};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);\

margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;\

display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .\
dl-label{
font:12px/1.5 ${Z}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}
.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin\

input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-do\
wnload
.dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-w\
rap:anywhere}
.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-gam\
e{
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Jy={id:"games",label:"Games",Page:Vy,css:[py,Qy,fy,uy,cy],register(e){ny(e),my(e)},listens:{"games.removed":hy},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a gam\
e: { game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player'\
s Ask Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds t\
he conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part (\
'everything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Buil\
d lets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{
"games.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a \
Codicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Xc],"emulator.barActions":[Yy]}};var RN=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),Xy=s(e=>new Date(e).toLocaleString(),"date"),Wf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),BN={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function ev({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?Wf(t,"commit")+" · ":"",Wf(e.length,"file"),e.some(r=>r.added||r.removed)?f(Ie,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(ev,"Files");function PN({ctx:e,game:t,pull:n}){let r=xn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(D,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a($t,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:Xy(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(ev,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(Ie,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(PN,"PullCard");function MN({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(Ie,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((c,l)=>c.startsWith("## ")?a("h4",{children:c.slice(3)},l):c?a("div",{children:c},l):null)}):null,a(ev,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",Wf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((c,l)=>a("strong",{children:c.message},l)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:BN[r.kind]})]})]})}s(MN,"Review");function TN({ctx:e,act:t}){let n=we(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>ye(Qn,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(La,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(TN,"Connect");function _N({game:e,local:t}){let[n,r]=K([]),[o,i]=K(null),[c,l]=K(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
l(!0);try{if(m)i(await ye(Wo,{id:e.id,local:!0,account:m}));else{let h=await ye(mr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:et(h,"compare game files")})}finally{l(!1)}}return s(p,"compare"),u?f(Ie,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:c,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:c,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(_N,"Comparison");function Zy({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:c=!1,local:l}){let d=Or(e,"contributions",[t]),u=Bn(e),[p,m]=K(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[Wo,Qn].includes(u[E].method))),[h,g]=K(""),
[x,y]=K(!1),b=d[p],A=x||!!(p&&(!b||ot(b)));_(()=>{!p||ot(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),m(null),r())},[p,
b,u]);async function v(E){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let C=E==="installCli",M=await tn(e,C?Qn:Wo,C?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
M.error?g(M.error):m(M.job?.id||M.requestId)}else{let C=await ye(Wo,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});C?.ok||g(C?.error||"Try again."),r()}}catch(C){g(et(C,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let S=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,C)=>String(C.mergedAt).localeCompare(String(E.mergedAt))),w=n.pulls.filter(
E=>E.state==="closed"),N=s(E=>a(PN,{ctx:e,game:t,pull:E},E.number),"card"),R=f(Ie,{children:[A?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!c){let E=o.filter(B=>S.some(T=>T.number===B.number)&&(B.kind!=="offline"||n.error)),C=E.filter(B=>["opened","updated"].includes(B.kind)).at(-1),M=E.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),G=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),P=C&&S.find(B=>B.number===C.number);return!A&&!h&&!n.draft&&!n.setup&&!n.pending&&!P&&!M.length&&
!G.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[R,P?N(P):null,M.slice(-4).map(B=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",B.number]})," ",B.text]},
B.id)),G.map(B=>B.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{yn(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(E.length||
G.length)?a(j,{size:"inline",variant:"link",disabled:A,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!A&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!A?a(TN,{ctx:e,act:v}):null,n.draft?a(MN,{draft:n.draft,act:v,waiting:A||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!l.data?.files?.length?a("h3",{children:"No pull requests"}):null,R,!S.length&&w.length?a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,S.length?f(Ie,{children:[f("div",{className:"cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+Xy(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:A,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:A,onClick:()=>{v("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",S.length,")"]}),S.map(N)]}):null,a(_N,{game:t,local:l},l.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
yn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(N)]},"merged"):null,w.length?f(
"details",{children:[f("summary",{children:["Closed (",w.length,")"]}),w.map(N)]},"closed"):null]})}s(Zy,"Contributions");function tv(e,t,n,r){let o=je(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),c=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[l,d]=K(null),u=c&&l===t.id,p=we({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>ye(Wo,{id:t.id}),"queryFn"),enabled:c,refetchOnMount:"always",refetchInterval:c?5e3:!1}),m=we({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>ye(Wo,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{c&&!r&&i()},[t?.id,n,r,c]);let h=p.data;if(!c||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),x=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=x.some(v=>v.kind==="comment"&&g.some(S=>S.number===v.number)),b={game:t,ctx:e,data:h,unread:x,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},A=t.id+":"+n;return{header:t.install?f(Ie,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(RN)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(xt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?f(yt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(Zy,{...b,modal:!0,local:m},A)]}):null})]}):null,inline:a(Zy,{...b},A)}}s(tv,"useContributions");var nv="buildDrafts",ki=new Map;function Hf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Hf,"key");function rv(e){let t=Fe(e,nv);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(rv,"history");function ov(e,t,n){if(!e.workspace||!t.persistent)return;let r=rv(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Pe(e,nv,r.slice(0,20))}s(ov,"save");function sv(e,t,n,r){let o=Hf(e,t,n),i=ki.get(o);i&&(ki.delete(o),i.key=Hf(e,r),i.persistent=!0,ki.set(
i.key,i),ov(e,i,o))}s(sv,"bindDraft");function IN(e,t,n){let r=Hf(e,t,n);if(!ki.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&rv(e).find(c=>c.key===r);ki.set(r,{key:r,persistent:o,value:be({text:i?.
text??"",attachments:[]})})}return ki.get(r)}s(IN,"messageDraft");function DN(e,t,n){let r=s(i=>{let c=t.value.get();t.value.set({...c,...i}),i.text!==void 0&&ov(e,t)},"change"),o=s(i=>c=>r({[i]:typeof c==
"function"?c(t.value.get()[i]):c}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let c=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:c})}finally{t.pending===n&&(t.pending=null)}}}}s(DN,"editMessage");
function iv(e,t,n){let r=IN(e,t,n);return DN(e,r,le(r.value))}s(iv,"useMessageDraft");var Mt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Ai=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Si=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Ei({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Mt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}s(Ei,"AttachmentCh\
ip");var Ci=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var av=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),lv=new WeakMap;function To(e,t){let n=t?t.join(","):"plain",r=lv.get(e);if(r||(r=new Map,lv.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let c=i.getImageData(0,0,o.width,o.height),l=c.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<l.length;u+=4){let p=l[u]<<16|l[u+1]<<8|l[u+2];if(p===6684416||l[u]<130&&l[u+1]>215&&l[u+2]<80)l[u+3]=0;else if(d&&av.has(p)){let m=d[av.get(p)];l[u]=m>>16&
255,l[u+1]=m>>8&255,l[u+2]=m&255}}i.putImageData(c,0,0)}catch{}return r.set(n,o),o}s(To,"paintSheet");function $f(e){return e<16?0:e/2-8}s($f,"spriteOriginX");function zr(e,t,n,{width:r,height:o,left:i,
top:c,scale:l,flip:d=!1}){let u=$f(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(x+(g?8:0))*l,c+(y+(p.flipY?16:0))*l),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*l,16*l),e.restore()}}s(zr,"drawSpriteFrame");function cd(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,c=>c==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(cd,"spriteAnimations");function Ni(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(Ni,"spriteFrameMs");function $a({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=mo(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(c=>{c.stopPropagation(),t?.(e,c.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(_o,{animate:n==="lg",loaded:i})})}s($a,"AssetThumb");function Vf(e,t){let[n,r]=K(0);return rp(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Vf,"useSpriteTick");function ON({loaded:e,
animate:t=!1}){let n=O(null),r=ws(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,c=t&&i?i.frames:null,l=Vf(!!c,Ni(o.animSpeed)),d=c?c[l%c.length]:o.standing?.tiles,u=c?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return ue(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=m*x;h.width!==y&&(h.width=y),
h.height!==b&&(h.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let A=To(r,o.palette??null);d?.length?zr(g,A,d,{flip:u,height:m,left:0,scale:x,top:0,width:p}):g.drawImage(A,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*x,m*x)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(ON,"SpriteImage");function _o({
loaded:e,animate:t=!1}){return e.sprite?a(ON,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(_o,"SheetFrame");function Io({asset:e}){let{state:t,asset:n}=Dt(e.path,e.version);return t===
"ok"?a(_o,{loaded:n}):null}s(Io,"AssetImage");function cv({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a($a,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
cv,"AssetStrip");var Yf=new WeakMap;function ws(e,t=null){let[n,r]=K(()=>(t&&Yf.get(t))??null);return _(()=>{let o=(t&&Yf.get(t))??null;if(r(o),!e||o)return;let i=!0,c=document.createElement("img");return c.
onload=()=>{i&&(t&&Yf.set(t,c),r(c))},c.src=e,()=>{i=!1}},[e]),n}s(ws,"useImage");function dv({image:e,frame:t,scale:n}){let r=O(null);return ue(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let c=t.w*n,l=t.h*n;o.width!==c&&(o.width=c),o.height!==l&&(o.height=l),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(dv,"FrameCanvas");var dd={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var uv=/(^|\s)@([^\s@]{0,40})$/;function pv({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,c)=>f("b\
utton",{"aria-selected":c===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(l=>l.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(c),"onMouseEnter"),role:"option",type:"\
button",children:[a(GN,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:dd[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${_e} draws them.`}):null]})}s(pv,"MentionPicker");function Do(e,t){let[n,r]=K(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return ye(vh,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(Do,"useProjectAssets");function GN({asset:e}){let{state:t,
asset:n}=Dt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(_o,{loaded:n}):null})}s(GN,"AssetTile");function ud(e,t,n=""){let r=ko.get(),o=r[e];ko.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(ud,"attachToBuild");function fv({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:c,stored:l=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:A,setAttachments:v,submit:S}=iv(g,x,p),[k,w]=K(
null),[N,R]=K(0),E=le(ko)[l??""]??null,C=O(null),M=Do(k&&p?p.id:null,k?"open":"closed"),G=(k?.query??"").toLowerCase(),P=Array.isArray(M)?M.filter(I=>!G||String(I.name).toLowerCase().includes(G)||String(
I.file??"").toLowerCase().includes(G)).slice(0,8):M===!1?[]:null;_(()=>{E&&!E.used&&(ko.set({...ko.get(),[l??""]:{...E,used:!0}}),E.attach?.length&&v(I=>sf(I,E.attach)),E.text&&b(I=>I.trim()?`${I.trimEnd()}\

${E.text}`:E.text),Ci(()=>C.current?.focus?.()))},[E?.seq,l]),ue(()=>{let I=C.current;I&&(I.style.height="auto",I.style.height=`${Math.min(I.scrollHeight,200)}px`)},[y]),ue(()=>{n&&w(null)},[n]);let B=s(
(I,q)=>{let W=p?uv.exec(I.slice(0,q??I.length)):null;W?(w({start:(q??I.length)-W[2].length-1,query:W[2]}),R(0)):w(null)},"track"),T=s(I=>{if(!I||!k||t)return;let q=C.current,W=q?.selectionStart??y.length,
U=`${y.slice(0,k.start)}${y.slice(W)}`.replace(/^\s+$/,"");b(U),v(ie=>sf(ie,[{path:I.path,name:I.name}])),w(null),Ci(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),z=s(()=>{let I=C.
current,q=I?.selectionStart??y.length,W=y.slice(0,q),U=W&&!/\s$/.test(W)?" @":"@",ie=`${W}${U}${y.slice(q)}`;b(ie),w({start:q+U.length-1,query:""}),R(0),Ci(()=>{I?.focus?.(),I?.setSelectionRange?.(q+U.
length,q+U.length)})},"openPicker"),F=s(async()=>{!y.trim()&&!A.length||t||r||(w(null),await S(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ut,{label:`Stop ${_e}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:c,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(pv,{index:N,items:P,onHover:R,onPick:T,query:k.query}):null,A.length?a("div",{className:"cs-b-ch\
ips",children:A.map(I=>a(Ei,{item:I,disabled:t,onRemove:s(q=>v(W=>W.filter(U=>or(U)!==or(q))),"onRemove")},or(I)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(I=>{b(I.target.value),t||B(I.target.value,I.target.selectionStart)},"onChange"),onKeyDown:s(I=>{if(!t&&k&&p){let q=P?.length??0;if(I.key==="Escape"){I.preventDefault(),w(null);return}
if(q&&(I.key==="ArrowDown"||I.key==="ArrowUp")){I.preventDefault(),R(W=>(W+(I.key==="ArrowDown"?1:q-1))%q);return}if(q&&(I.key==="Enter"||I.key==="Tab")&&!I.shiftKey){I.preventDefault(),T(P[Math.min(N,
q-1)]);return}}I.key==="Enter"&&!I.shiftKey&&!I.nativeEvent?.isComposing&&(I.preventDefault(),F())},"onKeyDown"),placeholder:o,ref:C,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Ut,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:z,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Ut,{label:`Stop ${_e}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:c,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!A.length,onClick:F,type:"button",children:[
a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(fv,"BuildComposer");var LN="Quicker replies. Uses more of your plan";function mv({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=br(e),c=xr(e),l=c.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:kt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:c.map(([d,u,p],m)=>f("button",{...Na(c.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:l?[a("b",{children:l[1]},"b"),l[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(mv,"EffortColumn");function hv({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:c}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],LN]].map(([l,d,u,p],m)=>a("button",{...Na(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},l))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${_e} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:c,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}s(hv,"SpeedBar");var FN=560,zN=500,UN=440;function qN(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(qN,"panelArea");function gv({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:c,onEffort:l,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:x=!1}){let[y,b]=K(!1),[A,v]=Ji(e),S=O(null),k=O(null),w=i?.data,N=ge(()=>rs(w),[w]),R=x?null:w,
E={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},C=ge(()=>so(N),[N]),M=ra(N,E.provider),G=M?.
slug??E.provider,P=!!(w&&E.provider&&!M&&Array.isArray(w.providers)),B=x&&!i?.isError&&!i?.isPending&&!E.model&&N.length>0,T=M?.capabilities?.[E.model]??null,z=Zi(N,A,M?.slug),F=!z.needle&&z.activeTab===
G&&io(G,T),I=E.model?kt(E.model).name:"Default model",[q,W]=K(null),U=!!(q&&q.width<zN),ie=!!(q&&q.width<UN);ue(()=>{if(!y||!S.current?.getBoundingClientRect){W(null);return}let X=s(()=>{if(!S.current)
return null;let ce=S.current.getBoundingClientRect().left,{start:de,end:H,clip:V}=qN(S.current),J=Math.min(FN,H-de-24),Oe=Math.max(de+12-ce,Math.min(0,H-12-ce-J));return W(xe=>xe&&xe.left===Oe&&xe.width===
J?xe:{left:Oe,width:J}),V},"measure"),oe=X(),te=oe?Pt(X,oe):null;return window.addEventListener("resize",X),()=>{te?.(),window.removeEventListener("resize",X)}},[y]),Kr(y,S,()=>b(!1),{event:"mousedown",
capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(z.openTab(null),Ci(()=>k.current?.focus?.()))},[y]),_(()=>{o&&b(!0)},[o?.message]);let Y=s(X=>{b(!1),!m&&(x||X.model!==E.model||X.provider!==G)&&
c(qs(E.fast,X),X)},"choose"),Q=s(()=>b(!1),"close");return f("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:S,children:[B&&f("span",{className:"cs-b-model-warning",children:[a(D,{name:"warning",size:14}),
"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&!i.isFetching&&
i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:E.model?`${E.model} · ${M?.name??E.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[P?a(D,{name:"warning",size:12}):
a(bn,{className:"cs-b-mp-mark",letters:C.get(M?.slug)??Du(G),slug:G}),a("span",{className:"cs-b-mp-name",children:P?`${E.provider} is signed out`:I}),P?null:a("span",{className:"cs-b-mp-dot",children:"\
·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Xo(E.effort)}),!P&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(D,{name:"za\
p",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${_e} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",size:11})]}),y?f("div",{"aria-label":"Mo\
del and effort",className:`cs-b-mp-pop${g?" up":""}${U?" narrow":""}${ie?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confirm",children:[
a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[
a(Xi,{browse:z,failed:i?.isError,known:!!w,marks:C,narrow:U,onChoose:Y,onConnect:Us(Q),onStar:v,picked:s(X=>X.model===E.model&&X.provider===G,"picked"),providers:N,search:k,stars:A,starredEmpty:"Star \
a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(mv,{caps:T,disabled:m||h,narrow:U,onEffort:l,shown:E})]}),a(hv,{disabled:m||!!o,fast:E.fast,held:r,narrow:U,onFast:s(X=>d(X,
{model:E.model,provider:E.provider}),"onFast"),onManage:Us(Q),speed:F})]}):null]})}s(gv,"ModelPicker");function bv({ctx:e,stored:t,chat:n,disabled:r}){let o=ns(n?.runtime??null,!!n?.runtime);return a(
gv,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Nx(t),"onCancelConfirm"),onConfirm:s(()=>{Mr(t,{confirmed:!0})},
"onConfirm"),onEffort:s(i=>{Gc(t,{effort:i})},"onEffort"),onFast:s(i=>{Gc(t,{fast:i})},"onFast"),onPick:s((i,c)=>{Gc(t,{...i,fastOk:io(c.provider,c.caps)})},"onPick"),options:o,value:n?.info??null})}s(
bv,"ChatModelPicker");function Qf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(gv,{ctx:e,draft:!0,disabled:i,effortLocked:!oa(t,r),up:o,onEffort:s(c=>n({...t,effort:c}),"onEffort"),
onFast:s(c=>n({...t,fast:c}),"onFast"),onPick:s(c=>n({...t,...c}),"onPick"),options:r,value:t})}s(Qf,"DraftModelPicker");var Jf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var xv=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Zf=s((e,t,n="a file")=>r=>{let o=Mt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
jN={music:"music",sound:"sound","music sound":"music and sound"},WN=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?jN[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),HN={...Jf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:WN,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${xv(e)} guide`,`Read the ${xv(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Zf("Writing","Wro\
te"),patch:Zf("Editing","Edited"),read_file:Zf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Mt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},yv=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Jf))t===null&&yv.add(e);var Xf=new Set(["rom_build","web_build","web_preview","present_game"]),em=/\.(png|gif|jpe?g|webp)$/i,
Ot=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function pd(e=!1){let t=new Set;return n=>{let r=Ot(n.name);return yv.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(pd,"stepFilter");function nn(e){let t=Ot(e.name),n=HN[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(nn,"stepWords");function vv(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(Ot(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(vv,"stepDetail");function wv(e,t){return typeof e!="string"||!em.test(e)?null:Ai(e)?e.replace(/^file:\/\//,""):Si(t,e)}s(wv,"image\
Path");function kv(e,t){return e.state!=="done"||!Ot(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>wv(n,t)).filter(n=>n&&Ur(n)==="Playtest frame")}s(kv,"capturedFrames");function Av(e,t){
let n=[],r=s(o=>{let i=wv(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Av,"stepImages");function Ur(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Ur,"assetKind");var $N=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Sv(e,t){let n=[],r=0;for(let o of String(e??"").matchAll($N)){let i=o[2].trim().replace(/^file:\/\//,""),c=Ai(i)?
i:Si(t,i);c&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:c,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Sv,"replySegments");function Ya(e,t){return e.flatMap(n=>Sv(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Ur(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ya,"replyAssets");function YN({asset:e,line:t,onOpen:n,featured:r}){let o=Al(),{state:i,code:c,asset:l}=mo(e.path,e.version);if(i==="none")return qi?a(qi,c==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=l.kind==="sprite"?"Sprite":l.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${l.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${l.name} · ${l.width}×${l.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(_o,{loaded:l})}),f("span",{className:"cs-col",children:[a(
"b",{children:l.sprite?.name||l.name}),a("span",{children:`${d} · ${l.width}×${l.height}`})]})]})}s(YN,"ReplyImage");var Pn=ro(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Sv(e.text,t),i=Ya(
[e],t),c=[];return o.forEach((l,d)=>{if(l.type==="image"){let u=i.find(h=>h.path===l.path),p=a(YN,{asset:u,featured:r.includes(u.path),line:l.line,onOpen:n},`m${d}`),m=c[c.length-1];m?.images?m.images.
push(p):c.push({images:[p],key:`r${d}`})}else c.push(qi?a(qi,{text:l.text},`t${d}`):a("span",{children:l.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:c.map(l=>l?.images?a("div",{className:"\
cs-b-rimgs",children:l.images},l.key):l)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var fd=_t(!1),Ki=_t({aside:null,tail:null}),tm=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Mn={...Object.fromEntries(tm),presentation:"Presentation"},Ri=["style","title","cover"],md="Approved: ",VN=new RegExp(`^${md}(presentation|${tm.slice(1,-1).map(([,e])=>e.toLowerCase()).
join("|")})( \\(.*\\))?\\.( Skip the rest of the reviews and build the game\\.)?$`),Ev=s(e=>VN.test(e),"isApproval");function QN(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(
n)&&!e.delegated?.includes(n));return t==="brief"&&e.shown!=="brief"?"questions":t}s(QN,"planStep");var Va=s((e,t)=>e.picked?.presentation?.[t]!=null?e.cards.presentation?.[t]?.[e.picked.presentation[t]]:
e.cards[t]?.options?.[e.picked?.[t]]??null,"selectedOption");function Cv({plan:e,work:t,onWork:n,decisions:r,onDecisions:o,onSheet:i}){let c=e.guided?["questions",...e.all,"build"].filter(d=>!e.delegated.
includes(d)&&!(d==="levels"&&e.approved.includes(d)&&!e.cards.levels?.options.length)).map(d=>[d,d==="level"?"Playtest":Mn[d]]):tm,l=c.findIndex(([d])=>d===QN(e));return f("div",{className:"cs-b-pm-he\
ad",children:[a("span",{className:"cs-b-pm-tag",children:"Guided"}),a("ol",{"aria-label":"Guided steps",className:"cs-b-pm-track",children:c.map(([d,u],p)=>f("li",{"aria-current":p===l?"step":void 0,className:p<
l?"done":p===l?"now":"",children:[p<l?a(D,{name:"check",size:10}):a("i",{}),u]},d))}),o?a("button",{className:"cs-b-pm-quiet",onClick:o,"aria-pressed":r,children:"Decisions"}):null,a("button",{className:"\
cs-b-pm-quiet cs-gd-sheet-toggle",onClick:i,children:"The plan"}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}s(Cv,"PlanTrack");
function JN(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(JN,"sections");function Nv({plan:e,open:t}){let n=Ri.map(r=>[r,Va(e,r)]).filter(([,r])=>r?.image);
return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet"+(t?" open":""),children:[a("h3",{children:"The plan"}),...JN(e.sheet).map(([r,o])=>f("div",{className:"cs-b-pm-sec",children:[a("spa\
n",{className:"cs-b-pm-eyebrow",children:r}),...o.map((i,c)=>a("p",{className:i.by,children:i.text},c))]},r)),...n.map(([r,o])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-\
eyebrow",children:Mn[r]}),a("img",{alt:o.name,src:o.image}),a("p",{className:"user",children:o.name})]},r)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${_e}`})]})]})}s(Nv,"PlanSheet");function qr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(qr,"deriveTurns");function Qa(e,t){let n=[],r=[],o=[],i=null,
c=null,l=null,d=null,u=0,p=[],m=pd(e.items.some(C=>C.kind==="clarify"));for(let C of e.items)if((C.kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thou\
ght":"text",item:C});else if(C.kind==="tools")for(let M of C.tools){let G=Ot(M.name);G==="build_report"&&(d??=n.length);let P=G==="build_report"&&M.state!=="failed"?M.info?.report??M.report:null;P&&(u=
n.length,c=P,l=M.info?.reportedAt??M.finishedAt??M.startedAt??null),Xf.has(G)&&p.push(M),m(M)&&n.push({type:"step",tool:M})}else C.kind==="clarify"||C.kind==="approval"?C.answered?n.push({type:"asked",
item:C}):r.push(C):C.kind==="error"?o.push(C):C.kind==="end"&&(i=C);let h=n.length;for(;i&&h>0&&n[h-1].type==="thought";)h--;let g=n.findIndex(C=>C.type!=="text"),x=c&&n.slice(u,h).some(C=>C.type==="t\
ext"),y=Math.min(g===-1?h:g,x?d:h),b=Math.max(x?u:y,n.slice(0,h).findLastIndex(C=>C.type!=="text")+1),A=n.slice(0,y),v=n.slice(b,h),S=[...n.slice(y,b),...n.slice(h)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),k=S.filter(C=>C.type==="step").map(C=>C.tool),w=[],N=[];for(let C of k){let M=kv(C,t),G=new Map;for(let P of Av(C,t)){let B=w.findIndex(F=>F.path===P),T=XN.test(Ot(C.name))&&(B===-1||w[B].
looked);B!==-1&&w.splice(B,1);let z={path:P,version:C.id,kind:Ur(P),step:nn(C)[1],at:C.startedAt??null,looked:T};w.push(z),G.set(P,z),!M.length&&!T&&z.kind==="Playtest frame"&&N.push(z)}for(let P of M)
N.push(G.get(P))}let R=p[p.length-1]??null,E=[...k].reverse().find(C=>Ot(C.name)==="present_game"&&C.state==="done")??null;return{intro:A.map(C=>C.item),outro:v.map(C=>C.item),replies:n.filter(C=>C.type===
"text").map(C=>C.item),entries:S,steps:k,prompts:r,errors:o,end:i,assets:w,frames:N,built:p.some(C=>C.state==="done"),buildFailed:R?.state==="failed"?R.info?.error??"The build failed.":null,buildState:rm(
nm(e)),report:c,reportAt:l,note:E?.info?.note??null,delivery:E?.args?.unfinished?null:E?.info?.delivery??null,unfinished:mf(c?.unfinished,E?.info?.unfinished),running:k.find(C=>C.state==="running")??null}}
s(Qa,"turnParts");var ZN=new Set(["rom_build","web_build"]);function nm(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)ZN.has(Ot(r.name))&&["done","failed","unknown"].includes(
r.state)&&(t=r);return t}s(nm,"lastCompile");function rm(e){return e?e.state==="done"?"built":e.state:null}s(rm,"compileState");function Kv(e){return Ot(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.
sourcePath}s(Kv,"isGameBuild");function hd(e){let t=[];return e.forEach((n,r)=>{let o=nm(n),i=rm(o);if(!i)return;let c=null,l=null,d=null,u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.
kind==="tools")for(let g of h.tools){Ot(g.name)==="build_report"&&g.state!=="failed"?c=g.info?.report??g.report??c:Ot(g.name)==="present_game"&&g.state==="done"&&(l=g.info?.unfinished??null);for(let x of g.
state==="failed"?[]:g.info?.images??[])Ur(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),m=Ev(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:c?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!mf(c?.unfinished,l),buildRef:Kv(o)?o.info?.buildRef??
null:null,resultCall:Kv(o)?o.resultCall??null:null,thumb:u})}),t}s(hd,"buildHistory");function Rv(e){let t=rm(nm(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Xf.has(Ot(r.name))))}s(Rv,"turnBuilt");var XN=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function gd(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ya(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(gd,"madeAssets");var eK={failed:"error",stopped:"debug-stop",unknown:"question"},tK=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),ks=ro(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[c,l]=nn(t),d=t.state==="running",u=vv(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:eK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?c:t.state==="failed"?`${c} failed`:l}),i?a("code",{className:"cs-b-tool-id",children:Ot(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(cv,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:$s(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),tK);var nK=[];function Bv(e,t){let n=[],r=pd(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(c=>a(ks,{assets:nK,tool:c},c.id))},`s${n.length}`)),o=[])},"endRun");for(let c of e)
c.kind==="assistant"?(i(),n.push(a(Pn,{featuredPaths:[],item:c,onOpenAsset:null,root:t},`a${n.length}`))):c.kind==="tools"&&o.push(...c.tools.filter(r));return i(),n}s(Bv,"workBlocks");var rK=s(e=>e.name===Co&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Mv=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(rK):[]),"spawnSteps"),bd=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Pv=s((e,t)=>!!bd(e)&&bd(e).slice(0,400)===bd(t).slice(0,400),"sameGoal");function Tv(e,t,n,{found:r=null,task:o=null,result:i=null,id:c=null,origin:l=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:l,id:r?.id??c,title:bd(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Tv,"helperOf");function oK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,c=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),l=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(l.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let x=i?.refused.find(N=>N.index===g)??null,y=i?.results.find(N=>N.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,A=l[g]??"",v=s(N=>b?N.id===b:!r.has(N.id)&&(c.size?c.has(N.delegationId)&&(N.taskIndex==null?Pv(N.goal,A):N.taskIndex===g):(N.taskIndex==null||N.taskIndex===g)&&Pv(N.goal,A)),"matc\
hes"),S=x?null:t.find(N=>!n.has(N.id)&&v(N))??null;S&&n.add(S.id);let k=i?Rc(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:A};m.push(Tv(`${e.id}:${g}`,g,A,{found:S,task:k,result:y,id:b,origin:w,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:c,delegation:i,helpers:m}:null}s(oK,"spawnHelpers");function sK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(sK,"noticedHelper");function iK(e){let t=e.flatMap(Mv).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(iK,"namedIds");function xd(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:iK(e),notices:Kc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=Mv(d).reverse().map(p=>oK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),c=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Tv(`stray:${d.id}`,u,d.goal,{found:d})),l=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?c:[]],m=d.user?.notice?{...d.user.notice,helper:sK(i,d.user.notice)}:null;(p.length||m)&&l.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return l}s(
xd,"helperGroups");var aK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function yd(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&aK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(yd,"findHelper");function _v(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(_v,
"withoutHelperSteps");var lK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function cK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(c=>c?.authenticated!==!1&&Array.isArray(
c?.models)&&c.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return lK.find(([c])=>c.test(i))?.[1]??null}s(cK,"helperProvider");var dK=s(()=>null,"NO\
NE"),Ja=_t(dK);function vd(e){let n=ns(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return ge(()=>{let i={model:r,provider:o};return c=>cK(c,i,Array.
isArray(n)?n:[])},[r,o,n])}s(vd,"useHelperProviders");var Iv=s(e=>Qe(Ja)(e),"useHelperProvider");var wd={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Dv({name:e,text:t},n){let r=nn({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Mt(t))?`${r} · ${t}`:r}s(Dv,"toolLine");function Ov(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Dv(t,!t.done):t?.text??""}s(Ov,"helperLine");function Gv(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Dv(n,t&&r===e.tail.length-1))}s(Gv,"helperTail");function Oo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(Oo,"helperElapsed");function Lv(e,t){let n=e.map(c=>c.startedAt).filter(Boolean),r=e.map(c=>Oo(c,t)).filter(
c=>c!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(c=>c.startedAt&&Oo(c,t)!=null?c.startedAt+Oo(c,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(Lv,"groupElapsed");var Bi=s(e=>e==null?"":$s(e),"elapsedWords");function Za({status:e,model:t=null}){let n=Iv(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(bn,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Za,"HelperAvatar");function uK({helper:e,now:t}){let n=Oo(e,t),r=Gv(e),o=[e.model?["Model",kt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",Bi(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,c])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:c},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(uK,"HelperCard");function Fv({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:c=Ov(e),time:l=null}){let[d,u]=K(!1),p=wd[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Za,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),c?a("s\
pan",{className:"cs-b-hp-line",children:c}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:l??Bi(Oo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(D,{name:"chevron-right",size:12})})]}),d&&o?a(uK,{helper:e,now:t}):null]})}s(Fv,"HelperRow");function pK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(pK,"Summary");function zv({helpers:e,stored:t,picked:n=null}){let[r,o]=K(!1),i=e.some(d=>d.status==="working"),c=Dn(i),l=e.
map(d=>a(Fv,{helper:d,now:c,onOpen:s(()=>df(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?l:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Za,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(pK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:Bi(Lv(e,c))}),a("span",{className:"\
cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?l:[]]})}s(zv,"HelperGroup");function Uv({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Fv,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>df(n,e.helper):null,time:Ys(t),title:o})})}s(Uv,"HelperNotice");function qv({helpers:e,stored:t}){let[n,r]=K(!1),o=e.map(c=>c.id).filter(Boolean),i=s(async()=>{r(!0);try{
await Lc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(qv,"HelperWaiting");var jv="buildHelperWidth",kd=320,Yv=420,Wv=16,Hv=s(e=>Number.isInteger(e)&&e>=kd?e:null,"saved"),$v=s((e,t)=>Math.round(Math.max(kd,Math.min(e,t-Yv))),"fitWidth");function Vv(e){let[t,n]=K(()=>Hv(Fe(e,
jv))),r=Le((o,i=!0)=>{let c=Hv(o);n(c),i&&Pe(e,jv,c)},[]);return[t,r]}s(Vv,"useHelperWidth");var Qv=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function fK(e){let[t,n]=K({now:null,max:null});return ue(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let c=s(()=>{let l=Math.round(o.getBoundingClientRect().width),d=Math.max(kd,i.clientWidth-Yv);n(u=>u.now===l&&u.max===d?
u:{now:l,max:d})},"read");return c(),Pt(c,o,i)},[]),t}s(fK,"useBounds");function Jv({width:e,onWidth:t}){let n=O(null),r=O(null),[o,i]=K(!1),c=fK(n),l=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":c.max??void 0,"aria-valuemin":kd,"aria-valuenow":c.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?Wv:u.key==="ArrowRight"?-Wv:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=$v(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=$v(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:l,onPointerCancel:l})}s(Jv,"PanelEdge");var mK=2500,hK=10;function gK(e,t,n,r){let[o,i]=K([]);return _(()=>{if(!n)return;let c=!1,l=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<hK;h++){let g=await Rx(e,n,d);if(c)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Ne(h).notLoaded}!c&&r&&m&&(l=setTimeout(p,
mK))},"pull");return p(),()=>{c=!0,clearTimeout(l)}},[e,t,n,r]),o}s(gK,"useHelperTranscript");function Zv({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Qe(Zt),c=e?.items,l=e?.helpers,d=ge(()=>qr(
c??[]),[c]),u=ge(()=>yd(xd(d,l),n),[d,l,n]),p=u?.status==="working",m=Dn(p),h=vd(e),g=gK(t,e?.runtime??null,u?.id??null,p),x=ge(()=>Tr(g,p).filter(S=>S.kind!=="user"),[g,p]),y=O(null),b=O(!0);if(ue(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),_(()=>{u||Mc()},[u]),!u)return null;let A=wd[u.status],v=Bi(Oo(u,m));return a(Ja.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(Jv,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Za,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${kt(u.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:Mc,type:"button",children:a(D,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
S=>{let k=S.currentTarget;b.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Bv(x,i),!p&&u.summary&&!x.some(S=>S.kind==="assistant")?a(Pn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Za,{model:u.model,status:u.status}),a("span",{children:[A,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{Lc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:Mc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(Zv,"HelperPanel");function Xv({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(Xv,"Screen");function rn(e,t=!1){return!!(e?.webExport&&ec(e)||t&&e?.rom)}s(rn,"canPlayInBuild");function bK({game:e}){let[t,n]=kr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(Xv,{className:"cs-b-p\
c-img",game:e,image:n})})}s(bK,"PlayScreen");function As({game:e,state:t,onPlay:n,compact:r=!1}){let o=t==="ready",i=o?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"p\
lay",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"});return r?a("div",{className:`cs-b-pc compact ${t}`,children:i}):f("div",{className:`cs-b-pc ${t}`,
children:[a("button",{"aria-label":o?`Play ${e?.title??"the game"}`:void 0,className:"cs-b-pc-screen",disabled:!o,onClick:n,tabIndex:-1,type:"button",children:a(bK,{game:e})}),i]})}s(As,"PlayCard");var om=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],xK=["Right","Left","Up","Down"],yK=/^(.*?)\s*\b(right|left|up|down)$/i,Pi=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function e0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),c=(n||[]).filter(d=>om.some(([u])=>u===d.kind)).map(d=>i(Pi(d)));return[["This turn",[...o.keys()].filter(d=>!c.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...om.
map(([d,u])=>[u,c.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(e0,"pieceSections");function Ad(e){let t=[];for(let n of e){let r=n.name.match(yK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",c=t.find(l=>l.name===o);c||(c={name:o,byDirection:{}},t.push(c)),c.byDirection[i]=n}return t}s(Ad,"spriteStates");var Sd=s(e=>xK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Mi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function t0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(t0,"livelyState");var n0=s(e=>om.find(([t])=>t===e)?.[1]??null,"sectionName");function r0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(r0,"isCurrent");function Ed(e,t){let n=Qe(Zt),[r,o]=K(null);return _(()=>{if(!e){o(null);return}let i=!0;return ye(yh,{path:e,root:n},2e4).then(c=>i&&o(c?.ok?{path:e,root:n,refresh:t,answer:c}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Ed,"useAssetInfo");function o0(e,t){let n=Qe(Zt),r=Cp(),[o,i]=K({}),c=e.join(`
`);return _(()=>{let l=!0;i({});let d=e.map(u=>Ep(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>l&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{l=!1;for(let u of d)
u()}},[c,t,n,r]),o}s(o0,"useImages");var jr=_t(()=>{}),s0=[1,2,3,4,6,8,12,16],Cd=s(e=>s0.find(t=>t>e)??16,"zoomIn"),Nd=s(e=>[...s0].reverse().find(t=>t<e)??1,"zoomOut");function i0(e){let[t,n]=K({width:0,height:0});return ue(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Pt(o,r)},[]),t}s(i0,"useBoxSize");function a0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(a0,"fitScale");function l0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(dv,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(l0,"ImageStage");function Ti({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:c=null}){let l=O(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ue(()=>{let p=l.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let x=To(e,i);c&&(m.globalAlpha=.28,zr(m,x,c,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),zr(m,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,c,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:l})}s(Ti,"SpriteFrameCanvas");function vK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(Nd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(Cd(e)),"onClick"),type:"button",children:"+"})]})}s(vK,
"ZoomControl");function c0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:c,working:l,zoomable:d}){let u=O(null);return _(()=>{let p=c.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?Cd(o):Nd(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=c.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=c.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:c,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(vK,{scale:o,setZoom:i}):null,l?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${_e} is working on it`})]}):null]})}s(c0,"StageViewport");function Ss(e=t=>t.parentElement){let t=O(null),[n,r]=K(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([c])=>r(c.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(Ss,"useInList");function wK({piece:e}){let{asset:t}=Dt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Mt(e.path)})}s(wK,"PieceName");function sm({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Io,{asset:e}):null})}s(sm,"PieceThumb");function kK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,c]=Ss();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(sm,{near:c||
t,piece:e}),c||t?a(wK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Mt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(kK,"P\
ieceRow");function AK({sprite:e,state:t,position:n}){let r=Mi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,c=n===e.stateIndex;return f("button",{"aria-pressed":c,className:`cs-v-row sub${c?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Ti,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(AK,"StateRow");function d0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,c])=>[a("small",{children:i},`h:${i}`),...c.flatMap(l=>{let d=l===t,u=d&&r?.states.length>1;return[a(
kK,{noted:!!n?.[l.path],on:d&&!u,onPick:o,piece:l,sprite:d?r:null},l.key),...u?r.states.map((p,m)=>a(AK,{position:m,sprite:r,state:p},`${l.key}:${m}`)):[]]})])})}s(d0,"PieceList");var im=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],SK=["all","new","noted"],EK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],Kd=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),u0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function CK(e,t,n){let r=(e||[]).filter(o=>im.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(im.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(CK,"artFilters");function p0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(p0,"artMarks");function NK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:EK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,c]=r,l=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!l,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[c,a("i",
{children:l})]},i)})})}s(NK,"ArtRail");function f0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=Ss(),c=Qe(jr),l=Pi(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>c({assets:[l],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(Io,{asset:l}):null,...p0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(f0,"ArtTile");function KK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let c=Mi(e,Sd(e)[0]),l=c?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&l.length?a(Ti,{colors:r,
flip:c.flip,image:n,scale:d,sprite:t,tiles:l[o%l.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(KK,"StateTile");function RK({asset:e,awake:t}){let n=Qe(jr),r=Pi(e),
[o,i]=K(t);t&&!o&&i(!0);let c=Ed(o?e.path:null,e.modifiedAt),{asset:l}=Dt(t?r.path:null,r.version),d=ws(l?.dataUrl,l),u=c?.sprite??null,p=ge(()=>Ad(cd(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),h=Vf(m,Ni(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(KK,{colors:c?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},x)):a(f0,{asset:e,awake:t})})}s(RK,"SpriteSet");function BK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=Ss();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...p0({fresh:n,noted:r})]},"name"),i?a(RK,{asset:e,awake:t},"states"):null]})}s(BK,"SpriteRow");function Rd({game:e,notes:t,
since:n}){let r=Do(e?.id,e?.sourceDigest),[o,i]=K("all"),[c,l]=Ss(()=>null),d=O(null),u=CK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:l,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:c,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(NK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:im.
flatMap(([h,g])=>{let x=u[o].filter(y=>y.kind===h);return x.length?[SK.includes(o)?a("small",{children:g},`h:${h}`):null,...x.map(y=>a(h==="sprite"?BK:f0,m(y),y.path))]:[]})})]}):null]})}s(Rd,"ArtCard");var PK={...ba,"D-pad":["←","↑","↓","→"]},MK="ABCDEFGHIJKL",m0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),h0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function TK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:m0(PK[t.button]??[])}),a("td",{children:m0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(TK,"Controls");function am({brief:e,inline:t}){
return f("div",{className:"cs-b-pm-card cs-b-pm-brief",children:[t?null:a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),t?null:a("h3",{children:e.title}),a("p",{children:e.summary}),h0("How i\
t plays",a("ul",{children:e.plays.map((n,r)=>a("li",{children:n},r))})),e.controls.length?h0("Controls",a(TK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.
flatMap((n,r)=>[a("dt",{children:n.name},`n${r}`),a("dd",{children:n.text},`t${r}`)])}):null]})}s(am,"BriefCard");function _K({image:e}){let[t,n]=K([]);return _(()=>{if(!e)return;let r=document.createElement(
"img");return r.onload=()=>{let o=document.createElement("canvas");o.width=160,o.height=144;let i=o.getContext("2d");if(!i)return;i.imageSmoothingEnabled=!1,i.drawImage(r,0,0,160,144);let c=i.getImageData(
0,0,160,144).data,l=new Map;for(let d=0;d<c.length;d+=4){let u="rgb("+c[d]+","+c[d+1]+","+c[d+2]+")";l.set(u,(l.get(u)??0)+1)}n([...l].sort((d,u)=>u[1]-d[1]).slice(0,8).map(([d])=>d))},r.src=e,()=>{r.
onload=null}},[e]),a("span",{className:"cs-gd-palette",children:t.map(r=>a("i",{style:{background:r}},r))})}s(_K,"Palette");function IK({stage:e,option:t}){return t.image?e==="cover"?a(Ht,{disabled:!0,
image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image,style:e==="levels"?void 0:{aspectRatio:"160 / 144",objectFit:"contain"}}):a("span",{children:"Preview un\
available"})}s(IK,"Picture");function lm({stage:e,options:t,pick:n,onPick:r,inline:o}){let i=!!r;return f("div",{className:"cs-b-pm-card",children:[o?null:a("span",{className:"cs-b-pm-eyebrow",children:Mn[e]}),
a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((c,l)=>f(i&&e!=="cover"?"button":"div",{role:i&&e==="cover"?"button":void 0,tabIndex:i&&e==="cover"?0:void 0,onKeyDown:i&&e===
"cover"?d=>{["Enter"," "].includes(d.key)&&(d.preventDefault(),r(l))}:void 0,"aria-pressed":i?n===l:void 0,className:`cs-b-pm-shot${i&&n===l?" pick":""}`,onClick:i?()=>r(l):void 0,type:i?"button":void 0,
children:[a(IK,{option:c,stage:e}),f("b",{children:[i?a("span",{className:"cs-b-pm-letter",children:MK[l]}):null,c.name]}),o&&e==="style"?a(_K,{image:c.image}):null,o&&n===l?a(D,{name:"check",size:15}):
null,c.note?a("span",{children:c.note}):null]},l))})]})}s(lm,"OptionsCard");function DK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria\
-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Mn[e].toLowerCase()} and skip the re\
st?`}),a("ul",{children:t.map(o=>f("li",{children:[a("i",{}),Mn[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,
type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(DK,"SkipDialog");function g0({plan:e,ready:t,notes:n,
onApprove:r,onNotes:o}){let[i,c]=K(!1),l=e.shown,d=e.all.slice(e.all.indexOf(l)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Mn[l]}),a("span",{className:"cs-grow"}),d.length?
a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>c(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===
1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(DK,{onCancel:s(()=>c(!1),"onCancel"),onSkip:s(
()=>{c(!1),r(!0)},"onSkip"),rest:d,stage:l}):null]})}s(g0,"ReviewBar");function Xa({tuning:e,onEdit:t}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"\
Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((n,r)=>[a("dt",{children:n.name},`n${r}`),a("dd",{children:t?a("button",{type:"button",onClick:s(()=>t(n),"onClick"),children:n.value}):n.
value},`v${r}`)])})]})}s(Xa,"LevelCard");function b0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let c=e.shown,l=e.cards[c]??{};return c==="brief"?l.title?a(am,{brief:l}):null:c==="art"?a(Rd,{game:t,
notes:o,since:i}):c==="level"?l.tuning?.length?a(Xa,{tuning:l.tuning}):null:l.options?.length?a(lm,{onPick:Ri.includes(c)?r:null,options:l.options,pick:n,stage:c}):null}s(b0,"StageCard");function x0({
children:e,follow:t}){let n=O(null);return _(()=>{let r=n.current,o=r?.closest(".cs-b-tx");if(!t||!o||typeof ResizeObserver!="function"){r?.scrollIntoView?.({block:"end"});return}let i=r.offsetHeight;
o.scrollTop=o.scrollHeight;let c=new ResizeObserver(()=>{let l=r.getBoundingClientRect().top+i;i=r.offsetHeight,l<=o.getBoundingClientRect().bottom+2&&(o.scrollTop=o.scrollHeight)});return c.observe(r),
()=>c.disconnect()},[t]),a("div",{className:"cs-b-pm-tail",ref:n,children:e})}s(x0,"PlanTail");var OK={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function GK(e){return e.notes.split(" ").map(t=>{let[n,r]=t.split(":"),o=12*(1+Number(n.at(-1)))+OK[n[0]]+Number(n.includes("#"));return{hz:n==="-"?0:440*2**((o-69)/
12),duration:Number(r)*e.ticksPerRow/60}})}s(GK,"sequence");function y0({kind:e,options:t,pick:n,choose:r}){let o=O(null),[i,c]=K(null);function l(){let u=o.current;u&&(o.current=null,clearTimeout(u.timer),
u.context.close())}s(l,"stop"),_(()=>l,[]);function d(u,p){if(l(),c(null),u!==i)try{let m=new AudioContext;o.current={context:m};let h=m.currentTime,g=h;for(let{hz:x,duration:y}of p){if(x){let b=m.createOscillator(),
A=m.createGain();b.type="square",b.frequency.value=x,A.gain.setValueAtTime(0,g),A.gain.linearRampToValueAtTime(.06,g+.003),A.gain.linearRampToValueAtTime(0,g+y),b.connect(A).connect(m.destination),b.start(
g),b.stop(g+y)}g+=y}c(u),o.current.timer=setTimeout(()=>{l(),c(null)},(g-h)*1e3)}catch{l(),L.notify({kind:"error",message:"Audio preview unavailable."})}}return s(d,"play"),f("div",{className:"cs-gd-s\
ound",children:[t.map((u,p)=>{let m=GK(u),h=i===p,g=m.reduce((x,y)=>x+y.duration,0);return f("div",{className:"cs-gd-row",children:[a("button",{"aria-label":(h?"Stop ":"Play ")+u.name,onClick:()=>d(p,
m),children:a(D,{name:h?"debug-stop":"play"})}),f("button",{"aria-pressed":n===p,onClick:()=>r(p),children:[u.name,a("span",{className:"cs-gd-wave",children:m.map(({hz:x,duration:y},b)=>a("i",{style:{
flex:y,height:x?Math.min(32,Math.sqrt(x)):2}},b))}),g.toFixed(1),"s ",n===p&&a(D,{name:"check"})]})]},p)}),a("button",{"aria-pressed":n==="off",onClick:()=>{l(),c(null),r("off")},children:e==="music"?
"No music":"No sound effects"})]})}s(y0,"Sound");function v0({path:e,previous:t,current:n,onClose:r}){let o=Qe(Zt),{asset:i,state:c}=Dt(e,"kept:"+t.id),[l,d]=K(!1);async function u(){d(!0);try{let p=await ye(Sl,{path:e,root:o,version:t.id},2e4);if(!p?.
ok)throw new Error(p?.error??"Could not restore this image.");ri(e,p.path),r()}catch(p){L.notify({kind:"error",message:p.message}),d(!1)}}return s(u,"restore"),f("div",{className:"cs-gd-compare cs-gro\
w",children:[f("button",{type:"button",disabled:!i||l,onClick:u,children:[i?a("img",{alt:"Original",src:i.dataUrl}):c==="none"?"Original unavailable":"Loading…","Keep original"]}),f("button",{type:"\
button",disabled:l,onClick:r,children:[a("img",{alt:"Revision",src:n.dataUrl}),"Keep revision"]})]})}s(v0,"CompareVersions");function w0({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=o0(o,`scene:${r}`),c=O(null),l=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ue(()=>{let u=c.current,p=u?.getContext?.("2d");if(!p)return;u.width=l*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let x=(Number(h.x)||0)*8-$f(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;zr(p,To(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:x*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,l,d]),a("canvas",{className:"cs-v-px",ref:c})}s(w0,"SceneCanvas");function k0({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(k0,"CoverInGame");var LK=[["½×",.5],["1×",1],["2×",2]];function A0({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(A0,"HintBar");function cm({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[c,l]=K(n),d=s(async()=>{!t&&await i(c.trim())&&l("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>l(u.target.value),"onChange"),placeholder:o,ref:r,value:c}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(cm,"NoteBar");function FK({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),c=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(c*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(FK,"Scrubber");function S0({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:c,onStep:l}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>l(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>l(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(FK,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:LK.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>c(u),"onClick"),type:"button",children:d},d))})]})}s(S0,"PlaybackBar");var Hn={width:160,height:144};function E0({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:c}){let l=O(null),{asset:d}=Dt(e.path,e.version),u=ws(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return ue(()=>{let h=l.current,g=h?.getContext?.("2d");if(g&&(h.width=Hn.width*c,h.height=Hn.height*c,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Hn.width,Hn.height,
0,0,Hn.width*c,Hn.height*c),n&&i)){let x=Math.floor((Hn.width-p)/2),y=Math.floor((Hn.height-m)/2);zr(g,To(n,r),i,{flip:o?.flip,height:m,left:x*c,scale:c,top:y*c,width:p})}},[u,n,i,o,c,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:l})})}s(E0,"OnBackground");function zK({background:e,on:t,onPick:n}){let[r,o]=Ss();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(sm,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(zK,"BackgroundChoice");function C0({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(zK,{background:r,on:r===t,onPick:n},r.key))]})}s(C0,"BackgroundStrip");var UK={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function N0(e,t,n){let r=O(e);r.current=e,_(()=>{let o=s(i=>{let c=i.target;if(n&&!n.current?.contains(c)||i.ctrlKey||i.metaKey||i.altKey)return;if(i.key==="Escape"){i.preventDefault(),c===t.
current?c.blur():r.current.close();return}let[l,d]=UK[i.key]??[],u=l?r.current[l]:null;!u||/^(TEXTAREA|INPUT|SELECT)$/.test(c?.tagName??"")||i.key===" "&&c?.closest?.("button")||(i.preventDefault(),u(
d))},"onKey");return window.addEventListener("keydown",o),()=>window.removeEventListener("keydown",o)},[n])}s(N0,"usePopupKeys");var lr="On a background";function Bd({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Bd,"Segment");function Pd({inline:e=!1,assets:t,index:n,state:r=null,opener:o,chat:i,game:c,notes:l,onNotes:d,onSend:u,onClose:p}){
let m=Do(c?.id,c?.sourceDigest),h=i?.lastAssetChange,[g,x]=K(()=>({last:h,paths:new Set}));h&&g.last!==h&&x({last:h,paths:new Set(g.paths).add(h.path)});let y=ge(()=>e0(t,t[n],m,g.paths),[t,n,m,g.paths]),
b=y.flatMap(([,Te])=>Te),[A,v]=K(()=>({key:`turn:${t[n].path}`,path:t[n].path,version:t[n].version,state:r})),S=b.find(Te=>Te.key===A.key)??b.find(Te=>Te.path===A.path)??null,k=A.path,{state:w,asset:N}=Dt(
k,g.paths.has(k)?null:A.version),R=ws(N?.dataUrl,N),E=i?.lastCompleteAt??0,C=Ed(k,E),M=C?.kind??(N?.sprite?"sprite":N?.kind)??"image",G=M==="sprite"?C?.sprite??null:null,P=ge(()=>Ad(cd(G)),[G]),B=C?.scenes??
[],T=b.filter(Te=>Te.kind==="background"),z=M==="sprite"?["Alone",...G&&T.length?[lr]:[],...B.length?["In game"]:[]]:M==="cover"?["Image","In game"]:M==="background"?["Image",...B.length?["In game"]:[]]:
[],[F,I]=K(null),q=z.includes(F)?F:z[0]??"Image",[W,U]=K(null),[ie,Y]=K(null),[Q,X]=K(0),[oe,te]=K(!0),[ce,de]=K(1),[H,V]=K("fit"),[J,Oe]=K(null),[xe,he]=K(0),me=O(null),Me=O(null),ne=O(null),ae=i0(ne),
ve=P[W]??P.find(Te=>Te.name===A.state)??P[t0(P)]??null,ze=Sd(ve),$e=ze.includes(ie)?ie:ze[0]??"",We=Mi(ve,$e),Ge=We?.frames??[],se=Ge.length?Q%Ge.length:0,Ke=(q==="Alone"||q===lr)&&Ge.length>1,Re=q===
"Alone"&&Ge.length>1,Ee=C?.palette?.colors??null,Ze=T.find(Te=>Te.key===J)??T[0]??null,nt=B[xe]??B[0]??null,Be=i?.assetChange?.path===k,Ye=!!d,Ce=r0(N,C),[Yt,Lt]=K(null),At=e&&Ce?C.versions[C.versions.
findIndex(Te=>Te.current)-1]:null,vt=At&&Yt===k,ee=Ce&&(Ye||!!(u&&Af(i))),Ue=S?.name??N?.name??Mt(k),Je=G?.name||Ue,Xe=M==="sprite"?[Je,P.length>1?ve?.name:""].filter(Boolean).join(" "):Ue;_(()=>{I(null),
V("fit"),X(0),U(null),he(0),te(!0)},[k,A.version]),_(()=>X(0),[W,$e]),_(()=>{if(!Ke||!oe)return;let Te=setInterval(()=>X(zi=>(zi+1)%Ge.length),Ni(G?.animSpeed)/ce);return()=>clearInterval(Te)},[Ke,oe,
Ge.length,G?.animSpeed,ce]),ue(()=>{let Te=o??document.activeElement,zi=me.current;return zi?.focus({preventScroll:!0}),()=>{let Ui=document.activeElement;Te?.isConnected&&(zi?.contains(Ui)||Ui===document.
body)&&Te.focus({preventScroll:!0})}},[o]);let wt=[R?.naturalWidth??0,R?.naturalHeight??0,48];q===lr?wt=[Hn.width,Hn.height,48]:q==="In game"&&nt?wt=[(Number(nt.width)||20)*8,(Number(nt.height)||18)*8,
48]:We&&(wt=[G.canvasWidth,G.canvasHeight,140]);let Rt=H==="fit"?a0(ae,...wt):H,fe=q!=="In game"||M!=="cover",st=s(Te=>{I(Te),V("fit")},"showView"),to=s(Te=>v({key:Te.key,path:Te.path,version:Te.version}),
"pick"),Tn=s(Te=>to(b[(b.indexOf(S)+Te+b.length)%b.length]),"stepPiece"),dt=s(Te=>{te(!1),X((se+Te+Ge.length)%Ge.length)},"stepFrame"),Ft=b.length>1&&S;N0({background:z.includes(lr)?()=>st(q===lr?"Alo\
ne":lr):null,close:p,note:ee?()=>Me.current?.focus():null,piece:Ft?Tn:null,play:Ke?()=>te(Te=>!Te):null,side:Re?dt:Ft?Tn:null,zoom:fe?Te=>V(Te>0?Cd(Rt):Nd(Rt)):null},Me,e?me:null);let no;w==="loading"||
!R&&w!=="none"?no=a("span",{className:"cs-b-th lg loading"}):R?q===lr?no=a(E0,{animation:We,background:Ze,colors:Ee,image:R,scale:Rt,sprite:G,tiles:Ge[se]}):q==="In game"&&M==="cover"?no=a(k0,{game:c,
image:R}):q==="In game"&&nt?no=a(w0,{highlight:G?.id??null,refresh:E,scale:Rt,scene:nt}):We?no=a(Ti,{colors:Ee,flip:We.flip,image:R,scale:Rt,sprite:G,tiles:Ge[se]}):no=a(l0,{image:R,scale:Rt}):no=a("p",
{className:"cs-small",children:"This picture could not be loaded."});let vl=null;q==="In game"&&M!=="cover"&&B.length>1?vl=a(Bd,{labels:B.map(Te=>Te.name),onPick:he,value:B.indexOf(nt)}):q!=="In game"&&
ze.length>1&&(vl=a(Bd,{labels:ze,onPick:s(Te=>Y(ze[Te]),"onPick"),value:ze.indexOf($e)}));let ih=q!=="In game"&&P.length>1?a(Bd,{className:"cs-v-states",labels:P.map(Te=>Te.name||Je),onPick:U,value:P.
indexOf(ve)}):null,lS=s(Te=>{let{[k]:zi,...Ui}=l;return d(Te?{...Ui,[k]:{name:Ue,text:Te}}:Ui),e&&p(),!1},"saveNote");return a("div",{className:e?"cs-gd-viewer":"cs-b-dim",onClick:e?void 0:p,children:f(
"div",{"aria-label":Xe,"aria-modal":e?void 0:"true",className:"cs-v",onClick:s(Te=>Te.stopPropagation(),"onClick"),ref:me,role:e?"region":"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[
a("span",{className:"cs-v-crumb",children:M==="sprite"?`Sprites / ${Je}`:n0(M)??dd[M]??"Image"}),a("h2",{className:"cs-v-name",title:k,children:Xe}),a("span",{className:"cs-grow"}),At?a("button",{type:"\
button",className:"cs-v-b",onClick:s(()=>Lt(vt?null:k),"onClick"),children:vt?"Back":"Compare"}):null,a("button",{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(D,{name:"cl\
ose",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(d0,{notes:l,onPick:to,sections:y,selected:S,sprite:G&&P.length?{colors:Ee,direction:$e,image:R,info:G,onState:U,stateIndex:P.indexOf(ve),
states:P}:null}),f("div",{className:"cs-v-main",children:[z.length>1||vl||ih?f("div",{className:"cs-v-views",children:[z.length>1?a(Bd,{labels:z,onPick:s(Te=>st(z[Te]),"onPick"),value:z.indexOf(q)}):null,
ih,a("span",{className:"cs-grow"}),vl]}):null,vt?a(v0,{path:k,previous:At,current:N,onClose:p},`compare:${k}`):a(c0,{dark:q===lr,frameTag:Re?`Frame ${se+1} / ${Ge.length}`:null,onStep:Ft?Tn:null,scale:Rt,
setZoom:V,stageRef:ne,working:Be,zoomable:fe,children:no}),q===lr?a(C0,{backgrounds:T,onPick:s(Te=>Oe(Te.key),"onPick"),picked:Ze}):null,Re?a(S0,{frame:se,frames:Ge.length,onFrame:s(Te=>{te(!1),X(Te)},
"onFrame"),onPlaying:te,onSpeed:de,onStep:dt,playing:oe,speed:ce}):null,Ye?a(cm,{action:"Save note",disabled:!ee,initial:l[k]?.text??"",inputRef:Me,onSubmit:lS,placeholder:"Note on this piece"},k):a(cm,
{action:"Send",disabled:!ee,inputRef:Me,onSubmit:s(Te=>!!Te&&u(Te,Te,[{path:k,name:N?.name??Mt(k)}]),"onSubmit"),placeholder:"Ask for a change"},k),a(A0,{hints:[Ft?["↑ ↓","Pieces"]:null,Re?["← →",
"Frames"]:Ft?["← →","Pieces"]:null,Ke?["Space","Play"]:null,fe?["+ −","Zoom"]:null,z.includes(lr)?["B","Background"]:null,ee?["N",Ye?"Note":"Change"]:null,["Esc","Close"]].filter(Boolean)})]})]})]})})}
s(Pd,"AssetPopup");function cr({label:e,title:t,children:n,actions:r,compact:o=!1}){return f("section",{"aria-label":o?t:void 0,className:"cs-gd-review"+(o?" cs-gd-playing":""),children:[!o&&f("header",{children:[a("div",
{className:"cs-gd-meta",children:e}),a("h2",{children:t})]}),n,r&&a("footer",{className:"cs-b-pm-review",children:r})]})}s(cr,"Card");function $n({disabled:e,onClick:t,children:n}){return f("button",{
type:"button",className:"go",disabled:e,onClick:t,children:[n,a(D,{name:"triangle-right",size:15})]})}s($n,"Primary");function K0({items:e,current:t,onPick:n}){return a("div",{className:"cs-gd-tabs",children:Object.
entries(e).map(([r,o])=>a("button",{type:"button","aria-pressed":r===t,onClick:()=>n(r),children:o},r))})}s(K0,"Tabs");var Go=s(e=>e==="level"?"Playtest":Mn[e],"name"),Md={music:"Music",effects:"Sound\
 effects"};function qK({plan:e,change:t,back:n,onRevisit:r}){let[o,i]=K(null),c=e.all.slice(e.all.indexOf(o)+1).filter(d=>e.cards[d]||e.delegated.includes(d)),l=e.approved.filter(d=>d!=="levels"||e.cards.
levels?.options?.length);return a(cr,{label:"Guided",title:o?"Revisit "+Go(o)+"?":"Your decisions",actions:f(Ie,{children:[a("button",{onClick:o?()=>i(null):n,children:o?"Cancel":"Back"}),a("span",{className:"\
cs-grow"}),o&&a($n,{onClick:()=>r(o),children:"Reopen review"})]}),children:o?f("div",{children:[a("div",{className:"cs-gd-meta",children:"Review again"}),[o,...c].map(d=>a("div",{className:"cs-gd-row",
children:Go(d)},d))]}):a("div",{children:l.map(d=>{let u=e.cards[d],p=d==="presentation"?["title","cover"]:[d];return f("div",{className:"cs-gd-row",children:[Go(d),a("span",{className:"cs-grow"}),p.map(
m=>{let h=Va(e,m);return h?f("span",{children:[h.image&&a("img",{alt:"",src:h.image}),h.name]},m):null}),d==="brief"&&u.title,d==="art"&&Object.entries(e.audio).map(([m,h])=>a("span",{children:h==="of\
f"?"No "+Md[m].toLowerCase():u.sounds[m][h].name},m)),d==="level"&&u.tuning?.map(m=>m.value).join(" · "),t&&a("button",{onClick:()=>i(d),children:"Revisit"})]},d)})})})}s(qK,"Decisions");function jK({
later:e,skip:t,save:n,back:r}){let[o,i]=K(t);return a(cr,{label:"Game brief",title:"Choose your reviews",actions:f(Ie,{children:[a("button",{onClick:()=>i([]),children:"Review all"}),a("span",{className:"\
cs-grow"}),a("button",{onClick:r,children:"Cancel"}),a($n,{onClick:()=>n(o),children:"Save choices"})]}),children:a("div",{children:e.map(c=>f("div",{className:"cs-gd-row",children:[Go(c),a("span",{className:"\
cs-grow"}),a("div",{className:"cs-gd-toggle",children:["Review","HermRetro"].map((l,d)=>a("button",{"aria-pressed":o.includes(c)===!!d,onClick:()=>i([...o.filter(u=>u!==c),...d?[c]:[]]),children:l},l))})]},
c))})})}s(jK,"Preferences");function R0({plan:e,game:t,chat:n,since:r,notes:o,setNotes:i,onApprove:c,onRevisit:l,decisions:d,closeDecisions:u,send:p,playing:m,onPlay:h}){let g=e.shown,[x,y]=K(""),[b,A]=K(
{}),[v,S]=K(e.delegated),[k,w]=K(null),[N,R]=K({}),[E,C]=K(g==="presentation"?"title":"art"),[M,G]=K(""),P=s(()=>y(""),"back"),B=e.all.slice(e.all.indexOf(g)+1),T=B.filter(he=>!v.includes(he)),z=g==="\
brief",F=g==="presentation",I=g==="art",q=g==="level",W=e.cards[g],U=Object.keys(Md).filter(he=>W.sounds?.[he]?.length),ie=F?["title","cover"]:g==="style"?["style"]:[],Y=F?b:b.style??null,Q=ie.every(he=>b[he]!=
null)&&U.every(he=>N[he]!=null),X=Object.keys(o).length,oe=s((he=!1,me=!1)=>c({pick:Y,rest:he,delegate:me,audio:N,...z?{skip:v}:{}}),"approve");if(d)return a(qK,{plan:e,change:!X,back:u,onRevisit:l});
if(x==="preferences")return a(jK,{later:B,skip:v,back:P,save:he=>{S(he),P()}});if(x==="finish")return a(cr,{label:Go(g),title:"Approve and finish the game?",actions:f(Ie,{children:[a("button",{onClick:P,
children:"Cancel"}),a("span",{className:"cs-grow"}),a($n,{onClick:()=>oe(!0),children:"Approve and build"})]}),children:f("div",{children:[a("div",{className:"cs-gd-meta",children:"Approve now"}),f("d\
iv",{className:"cs-gd-row",children:[Go(g)," ",a(D,{name:"check"})]}),a("div",{className:"cs-gd-meta",children:"HermRetro decides"}),B.map(he=>a("div",{className:"cs-gd-row",children:Go(he)},he))]})});
if(x==="change")return a(cr,{label:Go(g),title:"Request changes",actions:f(Ie,{children:[a("button",{onClick:P,children:"Cancel"}),a("span",{className:"cs-grow"}),a($n,{disabled:!M.trim(),onClick:()=>p(
M.trim()),children:"Send"})]}),children:a("textarea",{"aria-label":"Requested changes",autoFocus:!0,value:M,onChange:he=>G(he.target.value)})});if(k)return a(Pd,{...k,chat:n,game:t,notes:o,onNotes:i,inline:!0,
onClose:()=>w(null)});let te=s(()=>y("change"),"change"),ce=F?ie.find(he=>he!==E&&b[he]==null):I?U.find(he=>he!==E&&N[he]==null):null,de=F?b[E]!=null:E==="art"||N[E]!=null,H=E==="art"?g:E,V=z?a(am,{brief:W,
inline:!0}):I?f(jr.Provider,{value:w,children:[U.length>0&&a(K0,{items:{art:"Game art",...Object.fromEntries(U.map(he=>[he,Md[he]]))},current:E,onPick:C}),E==="art"?a(Rd,{game:t,notes:o,since:r}):a(y0,
{kind:E,options:W.sounds[E],pick:N[E],choose:he=>R({...N,[E]:he})},E)]}):q?!m&&f("div",{children:[rn(t)&&a("button",{onClick:h,children:"Play"}),a(Xa,{tuning:W.tuning,onEdit:he=>{G("Change "+he.name+"\
 from "+he.value+" to "),te()}})]}):f("div",{children:[F&&a(K0,{items:{title:"Title screen",cover:"Cartridge"},current:E,onPick:C}),a(lm,{stage:H,options:F?W[E]:W.options,pick:b[H],inline:!0,onPick:ie.
length?he=>A({...b,[H]:he}):null})]}),J=z?"Game brief":F?"Presentation":q?"Playtest":t?.title??e.cards.brief?.title,Oe=z?W.title:F?t?.title??e.cards.brief?.title:q?"First level":{art:"Game art",style:"\
Art style",levels:"Level layouts"}[g],xe=ce?"Choose "+(Md[ce]?.toLowerCase()??ce):F?"Approve both":z?"Approve brief":g==="style"&&Y!=null?"Use "+W.options[Y].name:"Approve";return a(cr,{label:J,compact:q&&
m,title:Oe,actions:X?f(Ie,{children:[a("button",{onClick:()=>{let[he,me]=Object.entries(o)[0];w({assets:[{path:he,name:me.name}],index:0})},children:"View note"}),a("span",{className:"cs-grow"}),f($n,
{onClick:()=>p(Kd(o)),children:["Send ",X," ",X===1?"note":"notes"]})]}):f(Ie,{children:[ie.length||I&&E!=="art"?a("button",{onClick:()=>p("Show new "+(F||I?E:g)+" options for this review."),children:"\
New options"}):a("button",{onClick:te,children:z?"Edit brief":"Request changes"}),a("span",{className:"cs-grow"}),z&&a("button",{onClick:()=>y("preferences"),children:"Reviews"}),!z&&a("button",{onClick:()=>oe(
!1,!0),children:"Decide for me"}),T.length>0&&a("button",{disabled:!Q,onClick:()=>y("finish"),children:"Finish for me"}),a($n,{disabled:ce?!de:!Q,onClick:()=>ce?C(ce):oe(),children:xe})]}),children:V})}
s(R0,"GuidedReview");var WK={done:"Done",now:"Building",next:"Next"};function dm(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?nn(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(dm,"doing");function HK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Ar,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[rn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Fn,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(HK,"Ready");function B0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:c}){let l=e.tasks,
d=l.filter(u=>u.state==="done").length;return!n&&o&&l.length&&d===l.length?a(HK,{ctx:r,game:o,hardwareOn:i,onPlay:c}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),l.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${l.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${l.length?Math.max(6,Math.round(100*(d+.5)/l.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:l.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:dm(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:WK[u.state]})]},p))})]})}s(B0,"BuildProgress");function $K({ctx:e,game:t,hardwareOn:n,onPlay:r,onShowGames:o,plan:i}){let c=Va(i,"title"),l=Object.entries(t.card?.controls??{}).filter(([,d])=>typeof d=="string"&&d.trim());return a(cr,{label:"Ready\
 to play",title:t.title,actions:f(Ie,{children:[a("button",{onClick:o,children:"Show in Games"}),a(Fn,{name:"build.gameActions",props:{ctx:e,game:t,busy:!1}}),a("span",{className:"cs-grow"}),a(Fn,{name:"\
emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}}),rn(t)&&a($n,{onClick:r,children:"Play"})]}),children:f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Ar,{disabled:!0,game:t,label:t.
title,title:t.title}),c?.image&&a("img",{alt:c.name,src:c.image}),a("dl",{className:"cs-b-pm-rows",children:l.flatMap(([d,u])=>[a("dt",{children:a("kbd",{children:d})},d),a("dd",{children:u},d+"-actio\
n")])})]})})}s($K,"Ready");function YK({game:e,tasks:t}){let n=Do(e?.id,e?.sourceDigest),r=n&&n.find(o=>o.kind==="sprite");return f("div",{className:"cs-gd-meter",children:[r&&a(Io,{asset:Pi(r)}),t.length?
t.map((o,i)=>a("i",{className:o.state},i)):a("i",{className:"now"})]})}s(YK,"Meter");function P0(e){let{game:t,plan:n,chat:r,busy:o,builds:i,work:c,onWork:l,onPlay:d,send:u,stop:p}=e,{tasks:m}=n,h=m.filter(
y=>y.state==="done").length,g=t?.state==="failed"||i.at(-1)?.state==="failed"||m.some(y=>y.state==="failed");if(!o&&n.delivered&&t?.state==="ready")return a($K,{...e});let x=o?"Building "+(t?.title??n.
cards.brief?.title??"the game"):g?"Build failed":"Build paused";return f(cr,{label:m.length?"Build · "+h+" of "+m.length:"Build",title:x,actions:f(Ie,{children:[a("button",{onClick:l,children:c?"Hide\
 details":g?"Show log":"Show details"}),a("span",{className:"cs-grow"}),!o&&rn(t)&&a("button",{onClick:d,children:"Play last build"}),o?a("button",{onClick:p,children:"Stop"}):a($n,{onClick:()=>u(g?"F\
ix the failed build and retry.":"Continue building my game."),children:g?"Fix and retry":"Continue"})]}),children:[a(YK,{game:t,tasks:m}),a("ul",{className:"cs-b-pm-jobs",children:m.map((y,b)=>f("li",
{className:y.state,children:[a("div",{children:y.name}),y.state==="done"&&a(D,{name:"check",size:14}),a("em",{children:y.state==="now"?o?dm(r):g?"Failed":"Paused":y.state})]},b))})]})}s(P0,"GuidedBuil\
d");var um=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function M0({questions:e,onSend:t}){let[n,r]=K(0),[o,i]=K(()=>e.map(()=>"")),c=O(null),l=n===e.length-1;_(()=>{c.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),l?t(um(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:c,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:l?"Send":"Next"})]})]})}s(M0,"QuestionForm");function T0({plan:e,send:t}){let[n,r]=K(0),[o,i]=K([]),[c,l]=K([]),d=O(null),u=e.choices?.[n]??[],p=u.length,m=c[n],h=n===e.questions.length-1,g=o[n]??"";function x(b,A){let v=o.slice();v[n]=A,i(v);let S=c.
slice();S[n]=b,l(S)}s(x,"choose");function y(b){let A=o.slice();A[n]=b,i(A),h?t(um(e.questions,A)):r(n+1)}return s(y,"next"),_(()=>{d.current?.querySelector("textarea, button")?.focus({preventScroll:!0})},
[n]),a(cr,{label:"Question "+(n+1)+" of "+e.questions.length,title:e.questions[n],actions:f(Ie,{children:[n>0&&a("button",{onClick:()=>r(n-1),children:"Back"}),a("span",{className:"cs-grow"}),a("butto\
n",{onClick:()=>{x(null,""),y("")},children:"Decide for me"}),a($n,{disabled:!g.trim(),onClick:()=>y(g),children:h?"Send":"Next"})]}),children:f("div",{className:"cs-gd-answers",ref:d,onKeyDown:b=>{if(b.
target.tagName==="TEXTAREA"||b.altKey||b.ctrlKey||b.metaKey)return;let A=Number(b.key)-1;A>=0&&A<=p&&p&&(b.preventDefault(),x(A,u[A]?.name??""))},children:[p>0&&[...u,{name:"Something else"}].map((b,A)=>f(
"button",{"aria-pressed":m===A,className:m===A?"chosen":"",onClick:()=>x(A,A<p?b.name:m===A?g:""),children:[a("kbd",{children:A+1}),b.name,b.palette?.map((v,S)=>a("i",{style:{background:v}},S)),m===A&&
a(D,{name:"check"})]},A)),(!p||m===p)&&a("textarea",{autoFocus:!0,"aria-label":"Your answer",value:g,placeholder:"Your answer…",onChange:b=>x(p,b.target.value),onKeyDown:b=>{b.key==="Enter"&&!b.shiftKey&&
!b.nativeEvent.isComposing&&(b.preventDefault(),g.trim()&&y(g))}})]})})}s(T0,"GuidedQuestions");function VK(e,t,n){let r=Ri.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${Mn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${md}${o}. Skip the rest of the reviews and build the\
 game.`:`${md}${o}.`}s(VK,"approvalMessage");var QK=150;function JK(e,t,n){let[r,o]=K(null),i=e?JSON.stringify(e):null,c=ge(()=>({key:i,seq:0}),[i]),l=O(null);ue(()=>(l.current=c,()=>{l.current=null}),
[c]);let d=O(""),u=O({key:null,busy:!1}),p=s(()=>{if(l.current!==c)return Promise.resolve();let m=++c.seq;return i?rr({action:"plan",...JSON.parse(i)}).then(h=>{if(l.current!==c||m!==c.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},QK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(JK,"usePlan");function _0({builds:e=[],onShowGames:t,
stop:n,ctx:r,game:o,pending:i,chat:c,send:l,onPlay:d,playing:u,onLibraryChanged:p,hardwareOn:m}){let h=o?o.stages?{game:o.id,...o.stages.guided?{stored:o.session?.storedId}:{}}:null:i?.stages?{stored:i.
storedId}:null,g=!!c?.busy,[x,y]=JK(h,g,h&&g?c?.items?.length??0:0),[b,A]=K(!1),[v,S]=K(null),[k,w]=K({}),[N,R]=K(!1),[E,C]=K(!1),M=O(new Set),G=x?.shown??null,P=JSON.stringify([x?.key,x?.review,G]);ue(
()=>{S(null),w({}),R(!1),C(!1)},[P]),_(()=>{h&&!g&&p()},[g]);let B=x;if(!B)return null;let{guided:T}=B,z=!!G&&!g&&(G==="brief"||!!o),F=z&&G==="art",I=o?.session?.storedId??i?.storedId,q=s(async(te,ce)=>{
if(!M.current.has(P)){M.current.add(P);try{let de=await rr({action:te,...h,...T?{stored:I}:{},stage:G,review:B.review,...ce});if(!de?.ok)throw new Error(de?.error??"Review unavailable.");if(te==="appr\
ove"){let H=VK(B,ce.pick,ce.rest);if(ce.delegate&&(H="Decide the "+Mn[G].toLowerCase()+" for me and continue."),G==="presentation"&&!ce.delegate){let V=B.cards.presentation;H="Approved: presentation ("+
V.title[ce.pick.title].name+", "+V.cover[ce.pick.cover].name+")."}await l(H)===!1&&L.notify({kind:"error",message:"Decision saved. Send a message to continue."})}}catch(de){L.notify({kind:"error",message:de.
message})}finally{await y(),M.current.delete(P)}}},"mutate"),W=Ri.includes(G)?B.cards[G]?.options??[]:[],U=z&&G==="level"?B.cards.level?.tuning:null,ie=U?.length?a(Xa,{tuning:U,onEdit:T?te=>Ao(I,"Chan\
ge "+te.name+" from "+te.value+" to "):null}):null,Y=z?u0(c?.items):null,Q=!g&&B.questions.length>0,X=null;B.building?X=a(T?P0:B0,{builds:e,stop:n,onShowGames:t,busy:g,chat:c,ctx:r,game:o,hardwareOn:m,
onPlay:d,plan:B,send:l,stored:I,work:b,onWork:s(()=>A(!b),"onWork")}):T&&Q?X=a(T0,{plan:B,send:l}):T&&z?X=a(R0,{plan:B,game:o,chat:c,notes:k,setNotes:w,since:Y,playing:u,onPlay:d,send:l,decisions:N,closeDecisions:s(
()=>R(!1),"closeDecisions"),onApprove:s(te=>{q("approve",te)},"onApprove"),onRevisit:s(te=>{q("revisit",{stage:te})},"onRevisit")}):z&&!(u&&ie)&&(X=a(b0,{game:o,notes:k,onPick:S,pick:v,plan:B,since:Y}));
let oe=Object.keys(k).length;return{ask:!T&&Q?a(M0,{onSend:l,questions:B.questions},P):null,notes:F?k:null,onNotes:F?w:null,placeholder:z?"Or say what to change…":null,review:!T&&z?a(g0,{notes:oe,onApprove:s(
te=>{q("approve",{pick:v,rest:te})},"onApprove"),onNotes:s(()=>{l(Kd(k))},"onNotes"),plan:B,ready:!W.length||v!=null}):null,sheet:a(Nv,{plan:B,open:E}),track:a(Cv,{onWork:s(()=>A(!b),"onWork"),work:b,
plan:B,decisions:N,onSheet:s(()=>C(!E),"onSheet"),onDecisions:T&&z&&B.approved.length?()=>R(!N):null}),quiet:!b,view:{aside:ie,guided:T&&z&&G==="level",tail:X?a(x0,{children:X,follow:T},B.delivered?P+
":ready":P):null}}}s(_0,"usePlanSession");var ZK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function pm(e){return String(e??"").replace(/^game-/,"")||"frame"}s(pm,"targetKind");function Td(e,t){let n=pm(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":ZK[n]??"Part of the screen"}s(Td,"targetLabel");function I0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(I0,"targetRect");function D0(e){let[t,n]=K({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Le((o,i)=>n(c=>({...c,[o]:i})),[]),start:s(()=>e.send(St.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(St.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,c)=>e.send(St.MARK_COLOR,{id:o,index:i,value:c}),"setColor"),remove:s(o=>e.send(St.MARK_REMOVE,{id:o}),"remove")}}s(D0,"useA\
nnotate");function O0(e){let t=I0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(O0,"markPosition");function XK(e,t,n){let r=(e.colors??[]).some((i,c)=>i!==e.original?.[c]);return[`Marked ${e.
n}: ${e.name} (${pm(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(XK,"markDetail");async function G0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:c,defer:l}){if(!i())return;let d=await e.takeMarks();if(!c())return;if(!d){L.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(c()&&(i()&&(u??=await vr(t,d.image)),!!c())){if(!i()){l(p);return}e2({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(G0,"sendMarks");function e2({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:c}=o,l=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${l}:${p.n}`,path:i??"",name:`${p.n} · ${Td(p.
name,p.role)}`,image:p.image,detail:XK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);ud(e,d,u),c&&L.notify({kind:"warning",message:`The frame was not saved: ${c}`})}s(e2,"attachMarks");function fm({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[c,l]=K(!1),d=O(null),u=O(null),p=s((m=!0)=>{l(!1),m&&u.current?.focus()},"close");return Kr(c,d,()=>l(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{c&&d.current?.querySelector(ci)?.focus()},[c]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":c,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>l(!c),"onClick"),ref:u,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),c?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):mc(m,m.currentTarget,ci),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(D,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(D,{name:"check",size:12}):null]},m.id))}):null]})}s(fm,"BarMenu");function Wr({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:c=!1,local:l=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":l||void 0,className:`cs-ip-bt\
n${c?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Wr,"BarButton");function L0({onShowKeys:e,prefs:t,
setPrefs:n,skins:r,finish:o,fits:i,frame:c,ready:l,onAsk:d,onAnnotate:u,onShot:p,onMore:m,onFull:h,onClose:g}){let x=r.find(y=>y.id===o);return f("div",{className:"cs-ip-bar",children:[e?a(Wr,{icon:"r\
ecord-keys",label:"Show controls",onClick:e}):null,t.view==="device"&&x?a(fm,{icon:"symbol-color",items:r.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",
onPick:s(y=>n({finish:y}),"onPick"),text:x.name}):null,a(Wr,{disabled:!l,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press("sound"),"onClick")}),a(Wr,
{disabled:!l,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),c.recording?a(Wr,{icon:"debug-stop",label:"Stop recording",onClick:s(
()=>m("record"),"onClick")}):null,a(fm,{disabled:!l,icon:"ellipsis",items:[{id:"view",icon:"device-mobile",label:t.view==="screen"?"Show the Chromatic around the game":"Screen only"},...t.view==="devi\
ce"?[]:lo.map(y=>({id:y,checked:t.scale===y,disabled:!i.includes(y),label:Ql(y)})),{id:"annotate",icon:"inspect",label:"Annotate"},{id:"shot",icon:"device-camera",label:"Screenshot"},{id:"ask",icon:"c\
omment-discussion",label:`Ask ${_e}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record a vide\
o"}],label:"More",onPick:s(y=>{lo.includes(y)?n({scale:y}):y==="view"?n({view:t.view==="device"?"screen":"device"}):y==="annotate"?u():y==="shot"?p():y==="ask"?d():m(y)},"onPick")}),a(Wr,{disabled:!l,
icon:"screen-full",label:"Full screen",local:!0,onClick:h}),a(Wr,{icon:"close",label:"Close the game",local:!0,onClick:g})]})}s(L0,"ControlBar");function F0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Wr,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Wr,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(F0,"AnnotateBar");function t2({mark:e,onColor:t}){let n=O(null),r=s((i,c)=>{let l=n.current===null;n.current={index:i,value:c},l&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,c)=>i!==e.original?.[c]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,c)=>f("label",{className:i!==
e.original?.[c]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${c+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${c+1}`,onChange:s(l=>r(c,l.target.value),
"onChange"),type:"color",value:i})]},c)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,c)=>i!==e.original[c]&&t(e.id,c,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(t2,"Colors");function n2({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Td(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:O0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(t2,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(c=>n(e.id,c.target.value),"onChange"),onKeyDown:s(c=>{c.stopPropagation(),
c.key==="Escape"&&!c.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(n2,"MarkCard");function z0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(n2,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${_e}. Change its colours here to try them on the frozen frame.`})]})}s(
z0,"AnnotatePanel");var r2=12,U0=s(e=>String(e).trim().toLowerCase(),"keyOf"),o2={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},q0={failed:0,untested:1,review:1,todo:2};function s2(e){
let t=s((o,i)=>(o??[]).map(c=>({key:U0(c),text:c,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${U0(o.id)}`,text:bs(o),state:o2[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>q0[o.state]-q0[i.state])}s(s2,"reportChecks");var mm=s(()=>({ticks:{},reported:{}}),"emptyBuild");function j0(e,t,n={}){
let r=n[t]??mm(),o=[],i=new Set;for(let[c,l]of Object.entries(n))if(!(Number(c)>=t))for(let[d,u]of Object.entries(l.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(c)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(c)}));for(let c of s2(e)){if(i.has(c.key))continue;i.add(c.key);let l=r.ticks[c.
key]?"done":r.reported[c.key]?"reported":c.state;o.push({key:c.key,text:c.text,state:l})}return o}s(j0,"checklist");function W0(e,t,n,r){let o=e[t]??mm(),i={...o.ticks};return r?i[n]=!0:delete i[n],$0(
{...e,[t]:{...o,ticks:i}})}s(W0,"withTick");function H0(e,t,n,r){let o=e[t]??mm(),i={...o.ticks};return delete i[n],$0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(H0,"withReport");function $0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,r2).map(n=>[n,e[n]]))}s($0,"trim");function Y0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(Y0,"promptFor");function V0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:c,pin:l},d)=>{let u=l?" (pin at x="+l.x+", y="+l.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+c.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(V0,"messageFor");var Q0="playtest",i2=40,J0=s(e=>{let t=e.storage.get(Q0,null);return t&&typeof t=="object"?t:{}},"readAll"),Hr=new Map,hm=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function Z0(e,t,n){for(let[
r,o]of[...Hr]){let[i,c,l,d,u]=JSON.parse(r);i!==e||c!==t||l!==null||(Hr.delete(r),Hr.set(hm(e,t,n,d,u),o))}}s(Z0,"bindPlaytest");function a2(e){let t=Hr.get(e)??be({entries:[],sending:!1});return Hr.delete(
e),Hr.set(e,t),Hr.size>6&&Hr.delete(Hr.keys().next().value),t}s(a2,"sessionFor");function l2(e,t,n,r){let o=J0(e),i=o[t]??{};for(let{item:l,outcome:d}of r)!l||!d||(i=d==="works"?W0(i,n,l.key,!0):H0(i,
n,l.key,l.text));let c=Object.entries(o).filter(([l])=>l!==t);e.storage.set(Q0,Object.fromEntries([...c.slice(-(i2-1)),[t,i]]))}s(l2,"remember");function X0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:c,frameRef:l}){let[d]=K(()=>a2(o)),{entries:u,sending:p}=le(d),m=O(!1);_(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=J0(e)[t.id],
x=ge(()=>j0(r,n,n?g:{}),[r,n,g]),y=x.filter(v=>["fixed","failed","untested","review"].includes(v.state)),b=s((v,S)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);S?w.set(v,S):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),A=s(async()=>{if(!c()||d.get().sending||!h.length)return!1;let v=l.current,S=s(()=>m.current&&v&&l.current===v&&c(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[R,E]of h.entries()){if(!E.image)continue;if(!S())return!1;let{path:C,failure:M}=await vr(t,E.image);if(!C)return L.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let G="F\
rame "+(R+1);k.push({path:C,name:G,image:E.image,detail:G+" for item "+(R+1)+": "+C})}if(!S())return!1;let w=V0(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&l2(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:A}}s(X0,"usePlaytest");var el=s((e,t)=>({x:Math.max(0,Math.min(os-1,Math.floor(e))),y:Math.max(0,Math.min(In-1,Math.floor(t)))}),"position");function gm({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
os*100+"%",top:(e.y+.5)/In*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(gm,"Pin");function ew({capture:e,cancel:t}){let[n,r]=K(e.pin),o=O(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(l=>{if(l.key==="Escape"&&t(),!l.key.startsWith("Arrow"))return;l.preventDefault();let{x:d,y:u}=n??el(80,72);r(el(d+(l.key==="ArrowRight")-(l.key==="Ar\
rowLeft"),u+(l.key==="ArrowDown")-(l.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(l=>{let d=l.currentTarget.getBoundingClientRect();
r(l.detail===0?n??el(80,72):el(os*(l.clientX-d.left)/d.width,In*(l.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(gm,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:el(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(ew,"PinEditor");var dr={key:null,text:"Report issue"},tw={text:"",image:"",pin:null},c2=s(e=>e.state!=="done"&&e.state!=="reported","available");function nw({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(gm,{point:e.pin})]}):null}s(nw,"Thumbnail");function d2({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(Ie,{children:[a("div",{className:"\
cs-pt-list",children:e.map(c=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(nw,{answer:c}),f("div",{className:"cs-grow",children:[a("b",{children:c.question}),a("div",{children:c.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+c.question,onClick:()=>t(c.item??dr),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+c.question,onClick:()=>n(c),children:a(D,{name:"trash",size:14})})]},c.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}s(d2,"Review");function u2({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(c2(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(u2,"CheckList");function rw(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:c,open:l,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:x,update:y,send:b,sending:A}=X0(e),[v,S]=K("question"),[k,w]=K(null),[N,R]=K(!1),E=O(null),[C,M]=K(!1),G=O(null),P=O(null),B=x.filter(ne=>!h.get(ne.key)?.text.trim()),T=k??B[0]??
x[0]??dr,z=T===dr,F=h.get(T.key)??tw,I=z?{text:dr.text,replies:[]}:Y0(T,o),q=v==="review"&&m.length>0,W=v==="list"||!q&&!k&&!x.length&&g.length>0,U=x.findIndex(ne=>ne.key===T.key),ie=!N&&!z&&x.slice(U+
1).find(ne=>!h.get(ne.key)?.text.trim()),Y=m.length,Q=A||C,X=l&&z&&!W&&!q;ue(()=>{X&&(E.current=h.get(null))},[X]);let oe=s((ne,ae=!1)=>{w(ne),R(ae),S("question"),d(!0)},"select"),te=s(()=>{S("review"),
d(!0)},"showReview"),ce=s(ne=>{w(T);let ae={item:z?null:T,question:I.text,...F,...ne},ve=ae.choice==="Other"?"":ae.choice;ae.text=[ve,ae.note?.trim()].filter(Boolean).join(" · "),y(T.key,ae)},"change"),
de=s(()=>{ie?oe(ie):Y?te():(w(null),d(!1))},"next"),H=s(async(ne,ae=T)=>{let ve=u.current,ze=h.get(ae.key);M(!0);try{let $e=ne&&ze?.image||await t.snap();if(!ve||u.current!==ve)return;if(!$e){L.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let We=s(Ge=>y(ae.key,{...tw,item:ae===dr?null:ae,question:ae===dr?dr.text:I.text,...ze,image:$e,pin:Ge}),"apply");w(ae),ne?c({
image:$e,pin:ze?.pin,apply:We}):We(null)}finally{M(!1)}},"capture"),V=s(()=>{oe(dr),n&&(e.guided||!h.get(null)?.image)&&H(!!e.guided,dr)},"reportIssue"),J=s(()=>{y(null,E.current),w(null),N?te():d(!1)},
"cancelIssue"),Oe=s(async()=>{await b()&&(w(null),S("question"),d(!1))},"submit");_(()=>{if(!l||!P.current)return;let ne=P.current,ae=ne.closest(".cs-ip"),ve=ne.closest(".cs-b-tx"),ze=ae.offsetHeight;
return Pt($e=>{let We=ae.offsetHeight-ze;if(ze=ae.offsetHeight,!$e.some(Ge=>Ge.target===ne)){if(We<=0)return;let Ge=ne.getBoundingClientRect(),se=ve.getBoundingClientRect();if(Ge.top-We>=se.bottom||Ge.
bottom-We<=se.top)return}ne.scrollIntoView?.({block:"nearest"})},ne,ae)},[l]);let xe=z||F.choice==="Other"||F.addNote||F.image||N;_(()=>{l&&xe&&!Q&&!q&&!W&&G.current?.focus()},[l,xe,Q,q,W,T.key]);let he=Y?
f("button",{type:"button",className:"cs-b-link",onClick:te,children:[a(D,{name:"note",size:14})," Review (",Y,")"]}):null;if(!l)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"but\
ton",className:"cs-b-pm-btn","aria-label":"Playtest",onClick:()=>oe(null),children:[a(D,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?
a("span",{className:"cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),he,e.guided&&a("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>t.press("restart"),children:"\
Restart"}),f("button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:V,children:[a(D,{name:"flag",size:14}),e.guided?"Pin feedback":"Report issue"]})]});let me=s(()=>{B.length?oe(B[0]):g.length?
S("list"):d(!1)},"back"),Me=s(ne=>{y(ne.item?.key??null,null),Y===1&&oe(ne.item??dr)},"remove");return f("fieldset",{ref:P,className:"cs-pt-panel",disabled:Q,"aria-label":"Playtest",children:[f("div",
{className:"cs-pc-heading",children:[a(D,{name:"checklist",size:15}),a("b",{children:q?"Review feedback":W?"All checks":z?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:["Buil\
d #",r]}):null,!W&&!q&&U>=0?f("span",{className:"cs-pt-progress",children:[U+1," / ",x.length]}):null,a("span",{className:"cs-grow"}),a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back\
 to free play",onClick:()=>d(!1),children:a(D,{name:"chevron-right",size:14})})]}),q?a(d2,{answers:m,edit:ne=>oe(ne,!0),remove:Me,send:Oe,enabled:p,back:me}):W?a(u2,{items:g,choose:ne=>oe(ne)}):f(Ie,{
children:[z?null:f(Ie,{children:[a("div",{className:"cs-pt-question",children:I.text}),a("div",{className:"cs-pt-options",children:[...I.replies,"Other"].map((ne,ae)=>a("button",{type:"button",className:"\
cs-b-sugg-chip","aria-pressed":F.choice===ne,onClick:()=>ce({choice:ne,outcome:ne==="Other"?null:ae===0?"works":"issue"}),children:ne},ne))})]}),xe?f("div",{className:"cs-pt-entry",children:[a(nw,{answer:F}),
a("textarea",{ref:G,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What happened?",rows:2,value:F.note??"",onChange:ne=>ce({note:ne.target.value,addNote:!0})}),F.image?a("button",{type:"b\
utton",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>ce({image:"",pin:null}),children:a(D,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[z?a("button",{
type:"button",className:"cs-ip-btn",onClick:J,children:"Cancel"}):F.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Clear"}):a("button",{type:"button",className:"\
cs-ip-btn",onClick:de,children:"Skip"}),a("span",{className:"cs-grow"}),!z||F.text.trim()?a("button",{type:"button",className:"cs-b-pm-btn go",disabled:!F.text.trim(),onClick:de,children:ie||!F.text.trim()?
"Next":"Review"}):null]}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{H(!0)},children:[a(D,{name:"location",size:14}),F.pin?"Edit \
pin":"Pinpoint"]}),F.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{H(!1)},children:a(D,{name:"device-camera",size:14})}),!xe&&F.choice?
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>ce({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null]})]}),!q&&!z&&!W?f("div",{className:"cs-pt-row",children:[f("button",
{type:"button",className:"cs-b-link",onClick:()=>S("list"),children:["All checks (",g.length,")"]}),he]}):null,W&&he,!q&&(!z||W)?f("button",{type:"button",className:"cs-ip-btn cs-pt-issue",onClick:V,children:[
a(D,{name:"flag",size:14}),"Report issue"]}):null]})}s(rw,"PlaytestPanel");var p2=["Left","Up","Down","Right"],f2=["A","B","Start","Select"];function m2(e,t){let n=new Map(Object.entries(e??{}).filter(([,c])=>typeof c=="string"&&c.trim()).map(([c,l])=>[c.toLowerCase().trim(),
l.trim().charAt(0).toUpperCase()+l.trim().slice(1)])),r=s(c=>n.get(c.toLowerCase()),"action"),o=new Map;for(let c of p2){if(!t[c].length)continue;let l=r(c)||r("D-pad");o.has(l)||o.set(l,[]),o.get(l).
push(c)}return[...[...o].flatMap(([c,l])=>l.every(u=>t[u].join()===ba[u].join())?{label:c,button:l.length===4?"D-pad":l.join(" / "),keys:[0,1].map(u=>l.map(p=>t[p][u])),pad:l.length===4}:l.map(u=>({label:c,
button:u,keys:[t[u]]}))),...f2.filter(c=>t[c].length).map(c=>({button:c.length===1?c+" button":c,label:r(c),keys:[t[c]]}))]}s(m2,"rows");function ow({controls:e,bindings:t=ba,frameRef:n,active:r,onHide:o}){
let[i,c]=K(!1),[l,d]=K([]);_(()=>{if(!r){d([]);return}let h=s(g=>{if(!n.current||g.source!==n.current.contentWindow)return;let x=g.data;x?.cs===Jt.KEYS&&Array.isArray(x.keys)&&d(x.keys.slice(0,12)),x?.
cs===Jt.LISTENING&&d([])},"listen");return window.addEventListener("message",h),()=>window.removeEventListener("message",h)},[r,n]);let u=m2(e,t),p=u.filter(h=>h.label),m=p.length>0&&!i;return f("asid\
e",{className:"cs-pc","aria-label":"PC controls",children:[f("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"Controls",a("span",{className:"cs-grow"}),a("button",{type:"b\
utton",className:"cs-ip-btn","aria-label":"Hide controls",onClick:o,children:a(D,{name:"chevron-left",size:14})})]}),(m?p:u).map(({label:h,button:g,keys:x,pad:y})=>f("div",{className:"cs-pc-row",children:[
f("div",{className:"cs-pc-name",title:g,children:[h||g,!m&&h&&h!==g?a("span",{children:g}):null]}),a("div",{className:"cs-pc-caps",children:x.map(b=>a("div",{className:y?"cs-pc-pad":"",children:b.map(
A=>a("kbd",{className:r&&l.includes(A)?"held":"",children:A},A))},b[0]))})]},g)),p.length?f("button",{type:"button",className:"cs-b-link","aria-expanded":i,onClick:()=>c(!i),children:[i?"Game controls":
"All keys",a(D,{name:i?"chevron-up":"chevron-right",size:12})]}):null]})}s(ow,"PcControls");async function h2({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:c}=await vr(e,n);o()&&(i?ud(t,[{key:i,path:i,name:"this frame"}],r):(Ao(t,r),L.notify({kind:"w\
arning",message:`The screenshot was not saved: ${c}`})))}s(h2,"attachFrame");async function sw({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await h2({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(sw,"askAboutMoment");var g2=300,b2=220,x2=168,y2=216,_d=16,iw=40,aw=40,v2=.74;function w2(e,t,n){let[r,o]=K({width:0,height:In,viewport:0});return ue(()=>{let i=e.current,c=i?.parentElement,l=i?.closest(".cs-b-tx"),d=i?.querySelector(
".cs-ip-game");if(!c||!l||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:v2));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,c.getBoundingClientRect().bottom-i.
getBoundingClientRect().bottom),x=l.clientHeight-g-h-2*_d-aw-iw,y=Math.min(m,2*In);m=Math.max(y,Math.min(x,4*In))}o({width:i.clientWidth,height:m,viewport:l.clientHeight})},"measure"),p=Pt(u,i,d,c,l);
return window.addEventListener("resize",u),u(),()=>{p?.(),window.removeEventListener("resize",u)}},[t,n]),r}s(w2,"useRoom");function k2(e){let[t,n]=K(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.
fullscreenElement===e.current),"change");return document.addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(k2,"useFullScreen");function _i({ctx:e,game:t,
stored:n,note:r,report:o,build:i,delivery:c,onSend:l,onClose:d,onFrame:u}){let p=`build:${t.id}`,m=le(Qt),h=m===p,g=Qe(Ol);_(()=>{(m===null||m==="page")&&Wt(p)},[m,p]),_(()=>()=>En(p),[p]);let[x,y]=K(
0),[b,A]=da(e),v=g(),S=Qe(ti)&&v,{key:k,actionsReady:w,canUseBackend:N}=Qe(Er),{player:R,opened:E}=as({scope:"build",id:t.id,reload:x,game:t,queryFn:Gl(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:k}),
C=O(null),M=O(null),G=Le(dt=>{M.current=dt,u(dt)},[u]),P=O(null),B=`${E}:${R.data?.buildId??R.data?.romSha256}`,T=h&&R.data?.url?`${B}:${R.data.url}`:null,z=O([]);_(()=>{let dt=z.current.filter(Ft=>Ft.
frame===M.current);if(z.current=S?[]:dt,S)for(let Ft of dt)Ft.submit()},[T,S]);let[F,I]=K(null),q=F&&F.frame===T&&h?F:null,W=Xn({ctx:e,frameKey:T,frameRef:M,scopeRef:C,visible:h&&!q}),U=D0(W),{aside:ie,
guided:Y}=Qe(Ki),Q=!!(o?.checks?.length||o?.untested?.length||o?.tested?.length),[X,oe]=K(()=>!ie&&b.panel&&Q),[te,ce]=K(!0),[de,H]=K(!1),V=!!(R.data?.url&&h&&X&&!q&&!U.active),J=w2(C,V,b.view),Oe=k2(
P),xe=!!ie&&!U.active&&!X,he=Math.max(x2,Math.min(y2,Math.floor(J.width*.2))),me=U.active?0:xe?b2:te?he:0,Me=U.active?g2:V?he:0,ne=J.width<me+Me+320+2*_d,ae=hm(k,t.id,n,i?.n,R.data?.buildId??R.data?.romSha256),
ve=O(b.panel);_(()=>{ve.current!==b.panel&&(ve.current=b.panel,oe(b.panel))},[b.panel]),_(()=>I(null),[T,ae]),_(()=>{if(!U.active)return;let dt=s(Ft=>{Ft.key==="Escape"&&!Ft.target?.closest?.("textare\
a, input")&&U.cancel()},"escape");return window.addEventListener("keydown",dt),()=>window.removeEventListener("keydown",dt)},[U.active]);let ze=R.data?.skins??[],$e=O(null),We=s(dt=>ze.some(Ft=>Ft.id===
dt),"has"),Ge=$e.current?.frame===T?$e.current.id:null,se=We(b.finish)?b.finish:Ge??R.data?.skin??"";We(se)&&($e.current={frame:T,id:se});let Ke=ge(()=>`view=${b.view}&color=${se}`,[T]),Re=!!R.data?.url&&
W.frame.ready,Ee=t.state==="ready"&&t.rom?.sha256&&t.rom.sha256===R.data?.romSha256&&tc(t)===(R.data.buildId??R.data.romSha256),Ze=h&&Re&&w&&S&&!W.frame.paused&&!q&&!U.active,nt=le(wr)[t.id],Ye=c?.gameId===
t.id&&c.at===t.presentedAt&&(!nt||nt.t===c.at)&&Ee&&t.imageVersion!==void 0?t:null,Ce=xn(Ye,Ze),Yt=ha({ctx:e,frameKey:T,frameRef:M,snap:W.snap,canUseBackend:N,gameId:Ce&&!Ce.thumb?Ye.id:null,playing:Ze}),
Lt=s(()=>{W.send(St.VIEW,{view:b.view}),W.send(St.FINISH,{id:se})},"sync");_(()=>{Re&&Lt()},[Re,b.view,se]);let At=ne?0:me+Me,vt=J.viewport-iw-2*_d-aw,ee=Y&&!V?Math.min(J.height,vt-136):J.height,Ue=Oe?
{width:screen.width,height:screen.height}:{width:Math.max(160,J.width-At-2*_d),height:Math.max(In,ee)},Je=Dg(b.view,b.scale,Ue);_(()=>{if(Y&&!V&&Re){let dt=C.current?.closest(".cs-b-tx");dt&&(dt.scrollTop=
dt.scrollHeight)}else xe&&!Y&&C.current?.scrollIntoView?.({block:"end"})},[xe,Y,Re,V,Je.height]);let Xe={onAsk:s(()=>{sw({bridge:W,game:t,stored:n,canUseBackend:N})},"onAsk"),onAnnotate:U.start,onShot:s(
()=>W.press("screenshot"),"onShot")},wt=s(async()=>{let dt=M.current;if(dt){H(!0);try{await G0({bridge:W,build:i?.n??null,game:t,notes:U.notes,stored:n,canUseBackend:N,sameFrame:s(()=>M.current===dt,"\
sameFrame"),defer:s(Ft=>z.current.push({frame:dt,submit:Ft}),"defer")})}finally{H(!1)}}},"done"),Rt=te&&!U.active?a(ow,{controls:t.card?.controls,bindings:W.frame.buttons,frameRef:M,active:Re&&!q&&!W.
frame.paused,onHide:s(()=>ce(!1),"onHide")},B):null,fe=xe?f("div",{className:"cs-ip-aside",children:[Rt,ie]}):Rt,st=R.data?.url&&a(rw,{bridge:W,guided:Y,build:i?.n,canUseBackend:N,ctx:e,enabled:S&&Re,
frameRef:M,game:t,note:r,onSend:l,open:X,ready:Re,report:o,sessionKey:ae,setOpen:oe,onPin:s(dt=>I({...dt,frame:T}),"onPin")},ae),to=U.active?a(F0,{busy:de,count:U.marks.length,onCancel:U.cancel,onDone:s(
()=>{wt()},"onDone"),title:t.title}):a(L0,{...Xe,fits:Je.fits,finish:se,frame:W.frame,onShowKeys:te?null:()=>ce(!0),onClose:d,onFull:s(()=>{P.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),
onMore:s(dt=>dt==="restart"?W.press("restart"):W.press("record-video"),"onMore"),prefs:b,ready:Re,setPrefs:A,skins:ze}),Tn=h?f("div",{className:q?"cs-ip-stage marking":"cs-ip-stage",children:[a(Gn,{game:t,
onRefresh:s(()=>y(dt=>dt+1),"onRefresh"),player:R,refreshing:R.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:q?!0:void 0,ref:P,children:a("div",{className:"cs-ip-fit",style:{
width:`${Je.width}px`,height:`${Je.height}px`},children:a(Ln,{ctx:e,frameKey:B,frameRef:G,game:t,onLoad:Yt,player:R,query:Ke,ready:Re,visible:!0})})}),q?a(ew,{capture:q,cancel:s(()=>I(null),"cancel")}):
null]}):a(Sr,{onBring:s(()=>Wt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Y?" cs-gd-player":""}${ne?" narrow":""}${V?" testing":""}`,
ref:C,children:[U.active?to:null,f("div",{className:"cs-ip-body",style:{"--cs-ip-rail":`${he}px`,"--cs-ip-height":`${Je.height}px`,"--cs-ip-below":`${Math.max(180,vt-Je.height)}px`},children:[fe,f("di\
v",{className:"cs-ip-game",children:[Tn,q||U.active?null:to]}),U.active?a(z0,{annotate:U,layout:ne?"tabs":"side"}):null,a("div",{className:"cs-ip-feedback",hidden:!!(q||U.active||!h||!st),children:st})]})]})}
s(_i,"InlinePlayer");var A2=new Set(["project_create","project_create_blank","project_select"]);function lw(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(A2.has(Ot(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(lw,"rootOf");var Id=/\s*\((recommended|suggested)\)\s*$/i;function S2({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=K({}),[c,l]=K({}),[d,u]=K(!1),p=r.every(x=>o[x.qid]),m=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),h=O(null);_(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let A=Number(y.key),v=r.find(k=>!o[k.qid])??r[r.length-1],S=Array.isArray(v?.choices)?v.choices:[];A>=1&&A<=S.length&&(y.preventDefault(),m(v.qid,S[A-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await kf(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((x,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,A)=>{let v=Id.test(b),S=b.replace(Id,"");return f("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>m(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:S}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let A=b.target.value;l(v=>({...v,[x.qid]:A})),m(x.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:c[x.qid]??""})]},x.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${_e} is waiting for you`}),a(j,{onClick:s(()=>ir(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(S2,"BuildQuestions");function cw({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Da[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${_e} needs your OK`:`${_e} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{kf(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Da[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>ir(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(S2,{item:t,stored:e})]})}s(cw,"BuildPromptCard");function dw({chat:e,onStop:t}){let n=Dn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,c=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),l=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return c?(d="wait",u=`${_e} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${_e} is ${nn(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${_e} is writing`:e.activity==="preparing"?`${_e} is getting the next step ready`:`${_e} is thinking`,
r>=(l?6e5:18e4)?(d="stuck",u=`${_e} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop it."):r>=45e3?p=l?`Nothing new for ${Math.round(r/1e3)}s. That i\
s normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s ago`),!d&&(e.activity==="compacting"||r<45e3&&e.items.length)?null:
f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-pulse off":"cs-b-pulse"}),a("b",{children:u}),
p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:pa(n-e.turnStartedAt)}):null,d==="stuck"&&e.stored?a(j,{onClick:s(
()=>ir(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):null]})}s(dw,"BuildStatus");function uw(e,t,n){return _(()=>{t&&n&&pf(e,t)},[t,n,e.workspace]),(r,o,i,c)=>{let l=Se.get()[t];return Et()?!1:c?.onAccepted&&l?.runtime&&(hs(l)||l.busy&&!l.lost?.length)?mx(e,t,r,i,c.onAccepted):t?Dr(
t,r,o,i,c):!1}}s(uw,"useReplyQueue");function pw(e){return e?.runtime&&ut()&&!e.opening&&!e.lost?.length&&!e.resuming&&!e.delivering&&e.outbox?.connection===Bt()&&!Et()}s(pw,"ready");function bm(e,t){
return!e?.outbox?.rows.includes(t)||e.lost?.length?!1:e.busy?!t.retry:e.heldPick||e.queued?.length?!1:t.uncertain||t.retry&&hs(e)===t}s(bm,"canSendNow");async function fw(e,t){let n=Se.get()[e];if(!pw(
n)||!bm(n,t))return;if(!n.busy)return mw(e,t);let r={...t,uncertain:!0},o=n.outbox.rows.map(u=>u===t?r:u),i=n.items.length;if(!Eo(e,o,u=>({...u,delivering:r})))return;let c;try{c=await pt("session.ste\
er",{session_id:n.runtime,text:Sc(t.text,t.attachments)})}catch(u){["session_idle","stale_generation","execution_not_ready","unsupported_control"].includes(u?.data?.reason)&&(c={delivered:!1})}let l=Se.
get()[e];if(l?.delivering!==r)return;let d=l.outbox.rows;if(c?.status==="queued"){if(l.openId!==n.openId)return Dd(e,r,l.items);let u={...t,kind:"user",followup:!0,at:Date.now()},p=l.items.findIndex((h,g)=>g>=
i&&h.kind==="end"),m=[...l.items];m.splice(p<0?m.length:p,0,u),Dd(e,r,m);return}else c?.delivered===!1?(Eo(e,d.map(u=>u===r?{...t,uncertain:!1}:u)),L.notify({kind:"warning",message:"Could not send now\
. Message still queued."})):L.notify({kind:"warning",message:"Delivery unconfirmed. Check the conversation before retrying."});De(e,u=>({...u,delivering:null}))}s(fw,"sendQueued");function Dd(e,t,n){let{
outbox:r}=Se.get()[e],o=r.rows.filter(c=>c!==t),i=s(c=>({...c,items:n,delivering:c.delivering===t?null:c.delivering}),"finish");Eo(e,o,i)||De(e,c=>i({...c,outbox:{...r,rows:o}}))}s(Dd,"finishDelivery");
async function mw(e,t){let n=Se.get()[e];if(n.heldPick||n.queued?.length)return;let r={...t,retry:!0,uncertain:!1},o=n.outbox.rows.map(l=>l===t?r:l);if(!Eo(e,o,l=>({...l,delivering:r})))return;let i=await Dr(
e,t.text,t.text,t.attachments,{mustLand:!0,queuedReply:r}),c=Se.get()[e];c?.delivering===r&&(i?Dd(e,r,c.items):De(e,l=>({...l,delivering:null})))}s(mw,"deliver");function hw(){let e=s(()=>{for(let r of Object.
keys(Se.get())){let o=Se.get()[r];if(!o.outbox?.rows.length||o.outbox.connection!==Bt())continue;let i=hs(o);if(i?.retry&&o.admissions?.includes(i.submission)){Dd(r,i,o.items);continue}if(!pw(o)||o.busy||
o.queued?.length||o.heldPick)continue;let[c]=mi(o);c&&mw(r,c)}},"drain"),t=Se.listen(e),n=ai.listen(e);return()=>{t(),n()}}s(hw,"watchQueue");function E2(e,t){return t.uncertain&&e.delivering!==t?"Delivery unconfirmed":t.retry?"Waiting for retry":e.lost?.length?"Waiting · sent when you continue":`Queued · ${_e} reads this when it finishes`}
s(E2,"label");function gw({chat:e,stored:t,item:n}){let r=ds(),o=e.delivering===n,i=!!(r||e.delivering||!e.runtime||e.opening);return f("div",{className:"cs-b-user queued",children:[f("div",{className:"\
cs-b-qlabel",children:[a("span",{children:E2(e,n)}),bm(e,n)&&a("button",{type:"button",disabled:i,onClick:()=>{fw(t,n)},children:o?"Sending…":n.uncertain||n.retry?"Try again":"Send now"}),n.uncertain&&
!o&&a("button",{type:"button",disabled:i,onClick:()=>bx(t,n),children:"Dismiss"})]}),n.attachments?.length>0&&a("div",{className:"cs-b-chips",children:n.attachments.map(c=>a(Ei,{item:c},or(c)))}),a("s\
pan",{children:n.text})]})}s(gw,"QueuedReply");var C2=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function bw(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(bw,"firstVisibleTurn");function xw(e,t,n,r){if(!t)return null;
let o=null,i=0,c=null,l=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(C2)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(c=u,l=p.top)}return o?{node:o,offset:i-n}:c?{node:c,offset:l-n}:{node:t.node,offset:t.box.top-n}}s(xw,"placeFromTurns");function yw(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return xw(r,bw(r,t),t,n)}s(yw,"readingPlace");var tl=new Map;function vw(e,t,n){if(n)return tl.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),c=bw(i,r);return e&&c?tl.set(e,{turn:c.node.dataset.turn,into:r-c.box.top}):tl.delete(e),xw(i,c,r,o)}s(vw,"trackScrollPlace");function xm(e,t,n){let r=t.findIndex(o=>o.key===tl.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(xm,"placeLimit");function ww(e,t){let n=tl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(ww,"returnToPlace");function kw(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(kw,"firstSend");function Aw(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(Aw,"settleEntries");var N2={added:"+",changed:"~",removed:"−"};function Sw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(Ai(r)?r:Si(t,r));return o?{path:o,version:n,kind:Ur(o),step:e.text}:null}s(Sw,"changeImage");
function Ew(e,t){let n=gd(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Sw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&em.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,c=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),l=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Mt(p),unlisted:!0,image:Sw({asset:p,text:Mt(p)},t,l)}))],edited:c,primary:i}}s(Ew,"buildCardArt");function K2({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:c}){let l=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=mo(t?e:null,l),p=mo(e,d),m=Qe(Zt),[h,g]=K(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=o&&!x&&/cover\.png$/i.test(e),A=s(async()=>{g("busy");try{let k=await ye(Sl,{path:e,root:m,version:u.asset.versionId},2e4);if(!k?.ok)throw new Error(k?.error??"It could not be put back.");ri(e,k.path),
g("undone")}catch(k){g(null),L.notify({kind:"error",message:`Could not undo ${y}: ${Ne(k).message}`})}},"undo"),v=s((k,w,N)=>a("button",{"aria-label":x?`Look closer at ${w.toLowerCase()} version of ${y}`:
`Look closer at ${y}`,className:b?"cs-b-ba-side now cover":N?"cs-b-ba-side now":"cs-b-ba-side",onClick:s(R=>i?.({path:e,version:N?d:l,kind:Ur(e),step:w},R.currentTarget),"onClick"),type:"button",children:a(
_o,{loaded:k})}),"side"),S=x&&r&&h!=="kept";return f("div",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[x?v(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"\
cs-b-ba-arrow",children:"→"}):null,v(p.asset,x?"After":y,!0),x||b?null:a("span",{className:"cs-b-ba-cap",children:y}),S&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"\
sm",variant:"outline",children:"Keep"}):null,S&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>{A()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),S&&h===
"undone"?f("div",{className:"cs-row",children:[a("span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>c?.(`I put back the earl\
ier version of ${Mt(e)}. Please build the game again.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(K2,"BeforeAfter");function Cw({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[
a("span",{"aria-hidden":!0,className:"cs-b-bc-mark",children:N2[e.kind]??"~"}),e.image?a($a,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(Cw,"ChangeRow");function R2({change:e,
onOpen:t}){let{state:n}=mo(e.image.path,e.image.version);return n==="none"?null:a(Cw,{change:e,onOpen:t})}s(R2,"UnlistedRow");function B2({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-change\
s",children:e.map((n,r)=>a(n.unlisted?R2:Cw,{change:n,onOpen:t},r))})}s(B2,"ChangeList");function Nw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,
size:13})})}s(Nw,"Mark");function Od({icon:e,tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(Nw,{icon:e,tone:t}),a("s\
pan",{children:o})]},i))})}s(Od,"Lines");function Ii({heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(
Ii,"Section");function Kw({art:e,primary:t,replay:n,play:r,nextSteps:o,build:i,parts:c,report:l,at:d,isLast:u,line:p=!1,chatBusy:m,onOpenAsset:h,onSend:g,playLabel:x}){let[y,b]=K(!1),A=i?.state==="fai\
led",{changes:v,edited:S}=e,{tested:k,failed:w,untested:N}=vx(l),R=l?.notes??[],E=l?.difficulty,C=c.unfinished,M=A?`Build #${i.n} didn’t finish`:l?.title??i?.title??(t?Mt(t):"Done"),G=l?.summary,P=[
...new Set([t,...S])].filter(Boolean),B=[[k.length,"check","ok","play-tested"],[w.length,"close","bad","failed"],[N.length,"circle-large",null,"not tested"],[R.length,"warning","warn",R.length===1?"no\
te":"notes"]].filter(([U])=>U),T=i?.state==="unknown",z=i||l||v.length||C||n,F=[i?`Build #${i.n}`:null,d?Ys(d):null].filter(Boolean).join(" · "),I=(l?.checks??[]).filter(U=>["failed","blocked"].includes(
U.result)).map(U=>`${bs(U)} (${U.result})`),q=P.map(U=>a(K2,{actions:u&&!m,alone:!i&&U===t,from:c.startedAt,onOpen:h,onSend:g,path:U,to:c.endedAt},U)),W=p&&!A;return f("div",{className:A?"cs-b-bc bad":
W?"cs-b-bc line":"cs-b-bc","data-build":i?.n??void 0,children:[A?null:r,...W?q:[],f("div",{className:"cs-b-bc-info",children:[A?a("b",{className:"cs-b-bc-title",children:M}):null,A&&c.buildFailed?a("p\
re",{className:"cs-b-cmd",children:c.buildFailed}):null,!A&&!c.outro.length&&G?a("p",{className:"cs-b-bc-note",children:G}):null,T||C||x?f("div",{className:"cs-b-bc-meta",children:[T?a("span",{children:`\
Build #${i.n} · Outcome unknown`}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,x]}):null,I.length?a(Od,{icon:"close",tone:"bad",one:!0,lines:I}):null,...W?[]:q,A&&u&&
!m?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>g?.("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${_e} to fix it`})}):null,z?f("b\
utton",{"aria-expanded":y,className:"cs-b-link cs-b-bc-more",onClick:s(()=>b(!y),"onClick"),type:"button",children:["Details",a(D,{name:y?"chevron-down":"chevron-right",size:11})]}):null]}),y?f("div",
{className:"cs-b-bc-details",children:[!A&&(l?.title||i?.title)?a("b",{className:"cs-b-bc-title cs-b-bc-wide",children:M}):null,F?a("div",{className:"cs-b-bc-meta cs-b-bc-wide",children:F}):null,c.note?
a("p",{className:"cs-b-bc-note cs-b-bc-wide",children:c.note}):null,B.length?a("ul",{className:"cs-b-bc-counts cs-b-bc-wide",children:B.map(([U,ie,Y,Q])=>f("li",{children:[a(Nw,{icon:ie,tone:Y}),a("b",
{children:U}),a("span",{children:Q})]},Q))}):null,G&&(A||c.outro.length)?a("p",{className:"cs-b-bc-sum cs-b-bc-wide",children:G}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[
a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].filter(Boolean).map((U,ie)=>a("p",{children:U},ie))]}):null,v.length?a(Ii,{heading:v.every(U=>U.kind===
"added")?"Made":"Changed",wide:!0,children:a(B2,{changes:v,onOpen:h})}):null,n?a("div",{className:"cs-b-bc-wide",children:n}):null,k.length?a(Ii,{heading:"Play-tested",wide:!0,children:a(Od,{icon:"che\
ck",lines:k,tone:"ok"})}):null,w.length?a(Ii,{heading:"Failed",wide:!0,children:a(Od,{icon:"close",lines:w,tone:"bad"})}):null,N.length?a(Ii,{heading:"Not tested",children:a(Od,{icon:"circle-large",lines:N,
one:!0})}):null,R.length?a(Ii,{heading:"You might notice",children:R.map((U,ie)=>a("p",{children:U},ie))}):null,E?a(Ii,{heading:"Difficulty",children:a("p",{children:E})}):null,o]}):null]})}s(Kw,"Buil\
dCard");function Rw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-steps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Ao(e,n),"onClick"),type:"\
button",children:n},n))})}s(Rw,"NextSteps");function Bw({frames:e,onOpen:t}){let[n,r]=K(0),[o,i]=K(!1),c=Math.min(n,e.length-1),l=e[c],{state:d}=Dt(l.path,l.version),u=c===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{c+1<e.length?r(c+1):i(!1)},350);return()=>clearTimeout(p)},[o,c,e.length,d]),f("div",{className:"cs-b-replay",children:[a($a,{asset:l,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${c+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:c+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(D,{name:o?"debug-pause":"play",size:12}),o?"Pause":c>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Bw,"FrameReplay");var P2="800px 0px",Pw=new WeakMap;function M2(e,t){let n=e.closest(".cs-b-tx"),r=Pw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let c of i)c.isIntersecting&&o.get(
c.target)?.()},{root:n,rootMargin:P2})},Pw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(M2,"whenNear");function Mw(){let e=O(null),[t,n]=K(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:M2(e.current,()=>n(!0)),[t]),[e,t]}s(Mw,"useNearView");var ym=new Map;function Tw(e,t){let[n,r]=K(()=>e!=null&&ym.has(e)?ym.get(e):t);return[n,s(i=>r(c=>{let l=typeof i=="function"?i(c):i;return e!=null&&ym.set(e,l),l}),"set")]}s(Tw,"useKeptState");var T2=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function _w(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
T2()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(_w,"useFoldBody");var Gd="cs-b-fold";function _2({text:e}){let t=O(null),[n,r]=K(!1),[o,i]=K(!1),c=O(""),l=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ue(()=>{
(!o||!e.startsWith(c.current))&&l(),c.current=e},[e]),ue(()=>Pt(l,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(Gd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(_2,"Thought");function Ld({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(_2,{text:e.text.trim()}):
a(Pn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(Ld,"Said");function I2({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Id,"")},r))}):null]})}s(I2,"Answered");function Es({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?pa(e-t):""}),n]})}s(Es,
"TraceRow");function D2({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Io,{asset:n})},`${n.path}\
#${n.version}`))})}s(D2,"AssetStack");function nl({parts:e,live:t,compacting:n=!1,startedAt:r,endedAt:o,status:i,root:c,onOpenAsset:l,foldKey:d=null,folded:u=!1}){let p=Al(),[m,h]=Tw(d&&`fold:${d}`,null),
g=m?.live===t?m.shown:t&&!u,x=_w(g&&e.entries.length>0),y=O(null),b=O(!1);ue(()=>{let P=y.current?.parentElement.nextElementSibling;!g&&b.current&&(b.current=!1,y.current.focus()),P&&(P.inert=!g)},[g]);
let A=!t&&e.report&&i==="complete",v=A&&!g,S=e.steps.length,k=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(D,{name:i==="interrupted"?"debug-stop":i==="error"?"error":"check",size:12}),N=r&&
o?$s(o-r):null,R=t?n?"Compacting context…":e.running?nn(e.running)[0]:"Working…":i==="interrupted"?"Stopped":null,E=S?`${S} ${S===1?"step":"steps"}`:t?null:e.entries.every(P=>P.type==="thought")?"\
Thought":"Activity",C=new Map;for(let P of e.assets){let B=C.get(P.version)??[];B.push(P),C.set(P.version,B)}let M=gd(e,c),G=x.drawn?e.entries.map((P,B)=>P.type==="step"?a(Es,{at:P.tool.startedAt,since:r,
children:a(ks,{assets:C.get(P.tool.id)??[],freshFrom:k,named:!0,onOpenAsset:l,tool:P.tool})},P.tool.id??`step${B}`):a(Es,{at:P.item.at,since:r,children:P.type==="asked"?a(I2,{item:P.item}):a(Ld,{item:P.
item,onOpenAsset:l,root:c,thought:P.type==="thought"})},`${P.type}${B}`)):null;return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":g?"true":"false",children:[f("div",{className:"cs-b-wk-row",
children:[f("button",{"aria-expanded":g,title:g?"Hide steps":"Show steps",className:"cs-b-wk-head",ref:y,onClick:s(()=>h({live:t,shown:!g}),"onClick"),type:"button",children:[a("span",{className:`cs-b\
-ico ${i??""}`,children:w}),R?a("b",{children:R}):null,v?a("span",{children:"Activity"}):E?a("span",{children:E}):null,t?a("span",{className:"cs-b-dur",children:a(Vs,{since:r})}):N&&!v?a("span",{className:"\
cs-b-dur",children:N}):null,a(D,{name:g?"chevron-down":"chevron-right",size:12})]}),M.length&&(A?g:!g)?f("button",{"aria-label":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"\
cs-b-wk-assets",id:p,onClick:s(P=>l?.(M[0],P.currentTarget),"onClick"),type:"button",children:[a(D2,{assets:M}),a("span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),x.drawn?a(
"div",{className:x.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":g?"true":"false",onBlur:s(()=>b.current=!1,"onBlur"),onFocus:s(()=>b.current=!0,"onFocus"),onTransitionEnd:x.onTransitionEnd,children:a(
"div",{children:a("div",{className:"cs-b-wk-body",children:G})})}):null]})}s(nl,"Worked");function Iw({user:e,notice:t=null,stored:n}){return e.notice?a(Uv,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Ei,{item:r},or(r)))}):null,a("span",{children:e.text})]})}s(Iw,"UserMessage");function O2({turn:e,live:t,compacting:n,turnStartedAt:r=null,previousModel:o=null,chatBusy:i,
latestBuild:c,build:l=null,game:d,root:u,ctx:p,stored:m,playerOpen:h,onPlay:g,onClosePlayer:x,onFrame:y,onOpenAsset:b,onSend:A,isLast:v,helpers:S=null,pickedHelper:k=null}){let w=S?.helpers??[],N=_v(Qa(
e,u),S?.stepIds??[]),R=w.filter(ne=>ne.status==="working"&&(ne.waited||!t)),E=e.user,C=N.end,M=C?.at??null,G=t||e.items.length>0,P=E?.at??C?.startedAt??null,B=Qe(fd),T=t||!B&&N.entries.length>0,z=C?.status===
"complete"&&l?.state==="failed"?"error":C?.status??null,F=N.report,I=!t&&(l||F),q=t?null:Ew(N,u),W=l?.state==="failed"?null:q?.primary,U=N.frames,ie=U.at(-1)??null,Y=[...N.assets];for(let ne of[...U,...Ya(
N.replies,u),...q?.changes.map(ae=>ae.image)??[]])ne&&!Y.some(ae=>ae.path===ne.path&&ae.version===ne.version)&&Y.push(ne);let Q=O(null);Q.current=Y;let X=Le((ne,ae)=>{let ve=Q.current,ze=ve.findIndex(
$e=>$e.path===ne.path&&$e.version===ne.version);ze===-1?b([...ve,ne],ve.length,ae):b(ve,ze,ae)},[b]),oe=h&&!i,[te,ce]=Mw(),de=!t&&l?.state!=="failed"&&!W&&ie?a(Bw,{frames:U,onOpen:X}):null,H=W?l?[]:[W]:
de?U.map(ne=>ne.path):[],V=null,J=null;c&&d&&(i?J=I?a("span",{children:`Playable again when ${_e} finishes`}):null:oe?V=a(_i,{onSend:A,build:l,ctx:p,game:d,note:N.note,onClose:x,onFrame:y,report:F,stored:m,
delivery:N.unfinished?null:N.delivery},`player:${d.id}`):rn(d)?V=a(As,{compact:!0,game:d,onPlay:g,state:"ready"}):V=a(As,{compact:!0,game:d,state:"unplayable"}));let Oe=v&&!i&&!t?a(Rw,{stored:m,suggestions:F?.
suggestions}):null,xe=oe||I||W?null:V,he=I||W?a(Kw,{art:q,primary:W,replay:de,play:oe?null:V,nextSteps:oe?Oe:null,at:M,build:l,chatBusy:i,isLast:v,line:!!l&&!c,onOpenAsset:X,onSend:A,parts:{...N,startedAt:P??
null,endedAt:C?.at??null},playLabel:J,report:F}):de,me=N.outro.map((ne,ae)=>a(Pn,{item:ne,featuredPaths:H,onOpenAsset:X,root:u},`o${ae}`)),Me=f("section",{className:"cs-b-turn","data-live":t||void 0,"\
data-turn":e.key,ref:te,children:[E?a(Iw,{notice:S?.notice,stored:m,user:E}):null,...e.items.filter(ne=>ne.kind==="user"&&ne.followup).map((ne,ae)=>a(Iw,{user:ne},ne.submission??`followup${ae}`)),G?f(
"div",{className:"cs-b-her",children:[E?.model&&o&&(E.model!==o.model||(E.effort??"")!==(o.effort??""))?a("div",{className:"cs-b-who",children:`${kt(E.model).name}${E.effort?` · ${Xo(E.effort)}`:""}`}):
null,...N.intro.map((ne,ae)=>a(Pn,{item:ne,featuredPaths:H,onOpenAsset:X,root:u},`i${ae}`)),T?a(nl,{compacting:n,endedAt:C?.at??null,folded:B,foldKey:m&&`${m}:${e.key}`,live:t,onOpenAsset:X,parts:N,root:u,
startedAt:P??r??(t?Date.now():null),status:z},"worked"):null,w.length?a(zv,{helpers:w,picked:k,stored:m},"helpers"):null,R.length?a(qv,{helpers:R,stored:m},"waiting"):null,...me,he,oe?V:null,xe&&N.note?
f("div",{className:"cs-b-bc",children:[xe,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:N.note})})]}):xe,...N.errors.map((ne,ae)=>f("div",{className:"cs-b-card ba\
d",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:ne.text}),v&&!i&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.
test(ne.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>L.navigate(oo(/api key/i.test(ne.text)?"keys":"accounts",void 0,mn())),"onClick"),children:"Reconnect provider"}),v&&!i&&ne.resend?a("div",
{className:"cs-row",children:a(j,{onClick:s(()=>A(ne.resend.text,ne.resend.shown,ne.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${ae}`)),N.buildFailed&&
!t&&!I?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:N.buildFailed}),
v&&!i?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>A("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${_e} to fix it`})}):null]}):null,
C?.status==="interrupted"&&v&&!i?f("div",{className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>A("Please c\
arry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):null,oe?null:Oe]}):null]});return a(Ap.Provider,{value:!ce,children:Me})}s(O2,"TurnView");var G2=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Dw=ro(O2,(e,t)=>G2(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.compacting===t.compacting&&e.turnStartedAt===t.turnStartedAt&&
e.previousModel?.model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===
t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Di=40,Ow=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Gw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:c,onClosePlayer:l,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=Qe(Ki),x=t?.items??[],y=!!t?.busy,b=ge(()=>qr(x,y),[x,y]),A=O(new Map),v=ge(()=>{let H=new Map;for(let V of hd(b)){let J=JSON.stringify(V),Oe=A.current.get(V.key),xe=Oe&&Oe.sig===
J?Oe.build:V;A.current.set(V.key,{sig:J,build:xe}),H.set(V.index,xe)}return H},[b]),S=O(new Map),k=ge(()=>{let H=new Map;for(let[V,J]of xd(b,t?.helpers)){let Oe=JSON.stringify(J),xe=S.current.get(V);S.
current.set(V,xe&&xe.sig===Oe?xe:{sig:Oe,bundle:J}),H.set(V,S.current.get(V).bundle)}return H},[b,t?.helpers]),w=le(fi),N=ge(()=>w?.stored===r?yd(k,w):null,[k,w,r]),R=Qe(Zt),E=O(null),C=O(!0),[M,G]=K(
!1),[P,B]=K(()=>xm(r,b,Di)??Di),T=O(!1);ue(()=>{let H=xm(r,b,Di);T.current=H!==null,C.current=H===null,B(H??Di),G(H!==null)},[r]),ue(()=>{kw(x)||Aw(E.current)},[r,P]);let z=O(null);ue(()=>{let H=E.current;
H&&(T.current?(T.current=!1,ww(r,H),I()):z.current!=null?(H.scrollTop=H.scrollHeight-z.current,z.current=null):C.current?H.scrollTop=H.scrollHeight:G(!0))},[x,t?.queued,t?.outbox,P]);let F=O(null),I=s(
()=>{F.current=yw(E.current)},"noteReading");_(()=>{let H=E.current,V=H?.firstElementChild;if(!V||typeof ResizeObserver!="function")return;let J=new ResizeObserver(()=>{let xe=F.current;z.current==null&&
(C.current?H.scrollTop=H.scrollHeight:xe?.node.isConnected&&(H.scrollTop+=xe.node.getBoundingClientRect().top-H.getBoundingClientRect().top-xe.offset,C.current=!!xe.closing&&Ow(H),G(he=>he&&!C.current)))}),
Oe=s(xe=>{C.current=!1,F.current={...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-H.getBoundingClientRect().top}},"hold");return J.observe(V),H.addEventListener(Gd,Oe),()=>{J.
disconnect(),H.removeEventListener(Gd,Oe)}},[r]);let q=s(()=>{let H=E.current;H&&(C.current=Ow(H),F.current=vw(r,H,C.current),C.current&&M&&G(!1))},"onScroll"),W=s(()=>{let H=E.current;C.current=!0,G(
!1),H?.scrollTo?.({behavior:"smooth",top:H.scrollHeight})},"jump"),[U,ie]=K(null);_(()=>{if(!m)return;let H=b.findIndex(J=>J.key===m.key);if(H===-1)return;if(H<b.length-P){B(b.length-H);return}let V=E.
current?.querySelector?.(`[data-turn="${m.key}"]`);V&&(h(null),C.current=!1,V.scrollIntoView?.({block:"start"}),I(),ie({node:V}))},[m,P,b,h]),_(()=>{if(!U)return;let{node:H}=U;H.setAttribute("data-fla\
sh","true");let V=setTimeout(()=>H.removeAttribute("data-flash"),1600);return()=>{clearTimeout(V),H.removeAttribute("data-flash")}},[U]);let Y=Qe(jr),Q=Le((H,V,J)=>Y({assets:H,index:V,opener:J}),[Y]),
X=ge(()=>{for(let H=b.length-1;H>=0;H-=1)if(Rv(b[H]))return H;return-1},[b]),oe=Math.max(0,b.length-P),te=b.length-1,ce=ge(()=>{let H=[],V=null;return b.forEach((J,Oe)=>{H[Oe]=V,J.user?.model&&(V={model:J.
user.model,effort:J.user.effort??""})}),H},[b]),de=vd(t);return a(Ja.Provider,{value:de,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:E,children:f("di\
v",{className:"cs-b-col",children:[oe>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let H=E.current;z.current=H?H.scrollHeight-H.scrollTop:null,B(V=>V+Di)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(oe,Di)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(oe).map((H,V)=>{let J=oe+V;return a(Dw,{build:v.get(J)??null,chatBusy:y,compacting:y&&J===te&&t.
activity==="compacting",ctx:e,game:J===X?o:null,isLast:J===te,helpers:k.get(H.key)??null,pickedHelper:k.get(H.key)?.helpers.includes(N)?N:null,latestBuild:J===X,live:y&&J===te,turnStartedAt:y&&J===te?
t?.turnStartedAt??null:null,previousModel:ce[J]??null,onClosePlayer:l,onFrame:d,onOpenAsset:Q,onPlay:c,onSend:u,playerOpen:J===X&&i,root:R,stored:r,turn:H},H.key)}),n,...[...vf(t),...hx(t)].map((H,V)=>a(
gw,{chat:t,stored:r,item:H},H.submission??`q${V}`)),t?.lost?.length&&!y?a(L2,{chat:t,stored:r},"lost"):null,X===-1&&(i||rn(o))&&b.length&&!y?a("div",{className:"cs-b-her",children:i?a(_i,{delivery:null,
onSend:u,ctx:e,game:o,note:null,onClose:l,onFrame:d,stored:r},`player:${o.id}`):a(As,{game:o,onPlay:c,state:"ready"})}):null,g.tail]})}),M?f("button",{className:"cs-b-jump",onClick:W,type:"button",children:[
a(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(Gw,"Transcript");function L2({chat:e,stored:t}){let n=vf(e).length+mi(e).length,r=ds();return f("div",{className:"cs-b-card warn",children:[f("\
div",{className:"cs-row",children:[a(D,{name:"debug-pause",size:14}),a("b",{children:`${_e} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${_e} was working\
, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${_e} pick up where it stopped.`}`}),
e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:s(()=>{Ux(t)},"onClick"),size:"sm",children:e.resuming?
"Continuing…":"Continue"})})]})}s(L2,"LostTurnCard");function Lw({state:e,mountedGame:t,leave:n},r,o,i,c){let l=r?.id,{key:d}=Qe(Er),u=le(t),p=Le(w=>t.set(w?l:null),[t,l]),{openFor:m,since:h,capture:g}=le(e),x=le(h),y=le(wr),b=y[l],A=b?.fromHistory?b:null;
_(()=>{g()},[g,A]),_(()=>{if(!l||o?.busy||o?.opening)return;let w=e.get(),N=b&&b.seq>(w.seen[l]?.seq??0),R=w.startedChat&&[b?.sessionId,b?.conversationId].some(C=>C===w.startedChat||wn.get(C)===w.startedChat),
E=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!A&&x!==void 0;w.since===h&&N&&(R||E)&&(e.set({...w,openFor:l,seen:y}),c())},[e,l,y,b,A,h,x,o?.busy,o?.opening,c]);let v=x!==void 0,S=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&S&&l&&m===l&&rn(r,u===l)),onBound:s(w=>Z0(d,l,w),"onBound"),onFrame:p,onPlay:Le(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:wr.get()})),"onClosePlayer")}}s(Lw,"useInlinePlayer");function Fw(e,t,n){let[r]=K(()=>t!==null?t:Fe(e,po(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Pe(e,po(e,"buildSelected"),t)},[e,n,o,t]),o}s(Fw,"useBuildSelection");function zw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:c,onSelect:l,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=le(Se),g=le(So),[x,y]=K({
bound:{},released:{}}),b=Fw(n,p,l),A=ge(()=>r.map(se=>{let Ke=se.session&&x.released[se.id]!==se.session.storedId?se.session:null,Re=x.bound[se.id],Ee=Ke?.storedId,Ze=(!Ee||Ee===Re?.replaces?Re?.stored:
null)??Ee??null;return{...se,session:Ke,title:se.displayTitle||se.title,buildSession:Ze}}),[r,x.bound,x.released]),v=ge(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(Ke=>Ke.storedId===se.
storedId))].filter(se=>!A.some(Ke=>Ke.buildSession===se.storedId)),[d,i,A]),S=b.startsWith("pending:")?b.slice(8):null,k=S?A.find(se=>se.buildSession===S):null;_(()=>{k&&l(k.id)},[k?.id]),_(()=>{v.some(
se=>h[se.storedId]?.busy===!1)&&c()},[v.map(se=>h[se.storedId]?.busy).join(",")]);let w=k??A.find(se=>se.id===b)??null,N=v.find(se=>se.storedId===S)??null,R=b!=="new"&&!w&&!N,E=o&&R&&!S&&m.includes(b),
C=o&&R&&(S?!h[S]?.busy:!E),M=R&&(!o||!S),G=s(se=>{e&&u.choose(se===b?null:()=>l(se))},"select");_(()=>{C&&G("new")},[C,b]),_(()=>(Bc.set(w?.id??null),()=>Bc.set(null)),[w?.id]);let P=!!(w?.session&&w.
session.thisProfile===!1),B=P?null:w?.buildSession??N?.storedId??null,T=B?h[B]:null,[z,F]=K({}),I=w&&B&&z[w.id]===B?B:null,q=!!(w&&!P&&(!B||I));_(()=>{F(se=>{let Ke=Object.entries(se).filter(([Re,Ee])=>A.
some(Ze=>Ze.id===Re&&Ze.buildSession===Ee));return Ke.length===Object.keys(se).length?se:Object.fromEntries(Ke)})},[A]);let[W,U,ie]=jl(n,b==="new"||q),Y=g.has(w?.id),Q=!!(T?.opening||B&&!q&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted),X=uw(n,B,T?.runtime);_(()=>{B&&T?.runtime&&Ox(B,T.runtime)},[B]),_(()=>{!B||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===B&&w.session.
exists===!1?De(B,se=>se.missing?se:{...se,missing:!0}):jc(B,w?.id))},[B,T?.runtime]),_(()=>{B&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&De(B,se=>({...se,seenAt:Date.now()}))},[B,T?.lastCompleteAt,
T?.busy]);let oe=Lw(u,w,T,!M&&!P,c),te=s(()=>Et()?(L.notify({kind:"warning",message:vn}),!0):!1,"refuseWhileUpdating"),ce=s(async({idea:se,name:Ke,plan:Re})=>{if(te())return!1;let Ee=null;try{Ee=await wf(
Ke.trim()||"New game",W,ie.data);let Ze=await rr({action:"start",stored:Ee,name:Ke.trim()||null,plan:Re}),nt=await Vl(Ee,Ze?.pending?.createdAt);if(!await Dr(Ee,se.trim(),se.trim(),[],{mustLand:!0}))return rr(
{action:"cancel",stored:Ee}).catch(()=>{}),Et()||L.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Be={storedId:Ee,name:Ke.trim()||null,
createdAt:Date.now()/1e3};return t(Ye=>[...Ye,Be]),u.accept(nt,()=>l(`pending:${Ee}`)),c(),!0}catch(Ze){return L.notify({kind:"error",message:`Could not start the conversation: ${Ne(Ze).message}`}),Ee&&
rr({action:"cancel",stored:Ee}).catch(()=>{}),!1}},"startGame"),de=s(async se=>{try{await rr({action:"cancel",stored:se.storedId})}catch(Ke){L.notify({kind:"error",message:`Could not discard it: ${Ne(
Ke).message}`});return}t(Ke=>Ke.filter(Re=>Re.storedId!==se.storedId)),G("new"),c()},"discard"),H=q?null:B,V=H?T:null,J=V?.unsettled?null:V?.items??null,Oe=x.bound[w?.id],xe=Oe&&Oe.stored===B?Oe.replaces??
w.id:B??w?.id??"",he=O(null);(!V?.busy||he.current===null)&&(he.current=J);let me=ge(()=>hd(qr(he.current??[])),[he.current]),Me=s(async(se,Ke=[],Re=se,Ee)=>{if(te())return!1;let Ze=u.state.get().capture();
if(!q)return Ze&&await Ze,X(se,Re,Ke,Ee);let{id:nt,title:Be}=w;if(So.get().has(nt))return!1;So.set(new Set([...So.get(),nt]));try{let Ye=await wf(Be,W,ie.data);return te()?!1:(await Promise.all([rr({action:"\
bind",game:nt,stored:Ye,...I?{replace:I}:{}}),Ze]),oe.onBound(Ye),sv(n,B,w,Ye),y(Ce=>({...Ce,bound:{...Ce.bound,[nt]:{stored:Ye,replaces:B}}})),c(),await Dr(Ye,se,Re,Ke,Ee))}catch(Ye){return L.notify(
{kind:"error",message:`Could not start the conversation: ${Ne(Ye).message}`}),!1}finally{So.set(new Set([...So.get()].filter(Ye=>Ye!==nt)))}},"send"),ne=s(()=>{w&&B&&T?.missing&&!So.get().has(w.id)&&F(
se=>({...se,[w.id]:B}))},"startOver"),ae=s(async se=>{let Ke=se?.buildSession;if(Ke){try{await rr({action:"unbind",game:se.id,stored:Ke})}catch(Re){L.notify({kind:"error",message:`Could not stop editi\
ng ${se.title}: ${Ne(Re).message}`});return}pt("session.set_hidden",{session_id:Ke,hidden:!1}).catch(Re=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ne(Re).message)),
y(Re=>{let Ee={...Re.bound};return delete Ee[se.id],{...Re,bound:Ee,released:{...Re.released,[se.id]:Ke}}}),b===se.id&&G("new"),c()}},"stopEditing"),ve=O({key:"",value:{}}),ze=ge(()=>{let se={};for(let[
Re,Ee]of Object.entries(h))se[Re]={busy:!!Ee?.busy,waiting:!!Ee?.items?.some(Ze=>(Ze.kind==="clarify"||Ze.kind==="approval")&&!Ze.answered),unread:Re!==B&&(Ee?.lastCompleteAt??0)>(Ee?.seenAt??0)};let Ke=JSON.
stringify(se);return Ke!==ve.current.key&&(ve.current={key:Ke,value:se}),ve.current.value},[h,B]),$e=w?.title??N?.name??(M?"Build":"New game"),We=ge(()=>Yx(A,v,ze,b),[A,v,ze,b]),Ge=ge(()=>A.filter(se=>!se.
buildSession&&se.id!==b),[A,b]);return _(()=>{if(!e)return;let se=s(Ke=>{if(!(Ke.ctrlKey||Ke.metaKey)||Ke.altKey||Ke.shiftKey||!/^[1-9]$/.test(Ke.key))return;let Re=We[Number(Ke.key)-1];Re&&(Ke.preventDefault(),
G(Re.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[We,e]),{builds:me,composerKey:xe,discard:de,draftOptions:ie,draftPick:W,elsewhere:P,entries:We,
fresh:q,game:w,inlinePlayer:oe,library:Ge,opening:Q,pendingItem:N,refuseWhileUpdating:te,select:G,selected:b,send:Me,setDraftPick:U,shownChat:V,shownStored:H,startGame:ce,startingGame:Y,startOver:ne,stopEditing:ae,
stored:B,title:$e,unreadable:E,waitingForSelection:M}}s(zw,"useBuildConversation");function Uw({ctx:e,onShowGames:t,draftFocus:n,games:r,selection:o,onSelect:i,pendingGames:c,localPending:l,changePending:d,loaded:u,libraryError:p,unavailable:m=[],onLibraryChanged:h,playerVisit:g,hardwareOn:x=!1,
backendReady:y=!0,updating:b=!1}){let A=le(fi),[v,S]=Vv(e),[k,w]=K(null),[N,R]=K(null),E=zw({backendReady:y,changePending:d,ctx:e,games:r,loaded:u,localPending:l,onLibraryChanged:h,onSelect:i,pendingGames:c,
playerVisit:g,selection:o,unavailable:m}),{builds:C,composerKey:M,discard:G,draftOptions:P,draftPick:B,elsewhere:T,entries:z,fresh:F,game:I,inlinePlayer:{onClosePlayer:q,onFrame:W,onPlay:U,playerOpen:ie},
library:Y,opening:Q,pendingItem:X,refuseWhileUpdating:oe,select:te,selected:ce,send:de,setDraftPick:H,shownChat:V,shownStored:J,startGame:Oe,startingGame:xe,startOver:he,stopEditing:me,stored:Me,title:ne,
unreadable:ae,waitingForSelection:ve}=E,[ze,$e]=K(null);_(()=>$e(null),[J,I?.id]);let We=s((ee,Ue,Je,Xe)=>de(ee,Je??[],Ue??ee,Xe),"sendFromTurn"),Ge=a(Vx,{entries:z,library:Y,onRequestSeen:s(()=>R(null),
"onRequestSeen"),request:N,onDiscard:s(ee=>G(ee),"onDiscard"),onOpenChat:ir,onSelect:te,onStop:me,selected:ce,title:ne}),se=_0({builds:C,onShowGames:t,stop:s(()=>{Wc(J)},"stop"),chat:V,ctx:e,game:I,hardwareOn:x,
onLibraryChanged:h,onPlay:U,pending:X,playing:ie,send:s(ee=>de(ee),"send")}),Ke=tv(e,!T&&y&&!b?I:null,J,V?.busy),Re=ce==="new"?a("header",{className:"cs-b-head",children:Ge}):f("header",{className:"cs\
-b-head",children:[Ge,Ke.header,se?se.track:a(Wx,{builds:C,chat:V,game:I}),se?null:a("span",{className:"cs-grow"}),I&&!T?a(Fn,{name:"build.gameActions",props:{ctx:e,game:I,busy:!!(b||V?.busy)}}):null,
I&&!T?a(Hx,{builds:C,busy:!!(V?.busy||V?.opening||V?.missing||V?.failure||xe||b),game:I,stored:J,onRestore:s((ee,Ue,Je)=>!oe()&&jx(I.id,ee,Ue,Je,(Xe,wt)=>de(Xe,[],wt,{mustLand:!0}),h),"onRestore"),onShow:s(
ee=>w({key:ee,stored:J}),"onShow")},I.id):null,X&&!V?.busy?a(j,{onClick:s(()=>{G(X)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Ee=V?.runtime&&V.busy?V.items?.find(ee=>(ee.kind===
"clarify"||ee.kind==="approval")&&!ee.answered):null,Ze=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Q?"Opening the conversation…":
`Tell ${_e} what to make or change in ${ne}.`}),Q?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),nt=p||(ae?"Could not read the selected game.":null),Be=nt?
a("p",{className:"cs-error cs-b-library-error",role:"alert",children:nt},"library-error"):null,Ye;ve?Ye=nt?null:a("div",{className:"cs-b-empty",children:a(rt,{quiet:!0,children:"Reading your games…"})}):
T?Ye=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${I.session.profileName?`“${I.session.profileName}”`:"other"} Hermes profil\
e. Switch to that profile to keep working on it here.`})}):V?.missing?Ye=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Herme\
s. The game itself is fine."}),I?a(j,{disabled:xe,onClick:he,size:"sm",children:"Start a new conversation"}):null]}):V?.failure?Ye=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",
children:`Could not open this conversation: ${V.failure}`}),a(j,{onClick:s(()=>{Oa(J)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!V?.items?.length||V.unsettled)&&!V?.busy?Ye=a(
"div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Ze,Ke.inline,(ie||rn(I))&&!Q?a("div",{className:"cs-b-her",children:ie?a(_i,{delivery:null,ctx:e,game:I,onSend:We,note:null,
onClose:q,onFrame:W,stored:J},`player:${I.id}`):a(As,{game:I,onPlay:U,state:"ready"})}):null]})}):Ye=a(Gw,{chat:V,contributions:Ke.inline,ctx:e,empty:Ze,game:I,onClosePlayer:q,onFrame:W,onPlay:U,onSend:We,
focusTurn:k?.stored===J?k:null,onFocusHandled:w,playerOpen:ie,stored:J},J??"none");let Ce=!!(B.model&&!P.isFetching),Yt=!y||b||xe||T||V?.missing||V?.failure||V?.deleted,Lt=!ve&&a(fv,{busy:!!V?.busy,game:I,
disabled:!!(Yt||V?.opening||!F&&!V?.runtime),awaitingModel:F&&!Ce,draftOnly:!!(!Yt&&J&&Q&&I?.session?.exists!==!1),onSend:de,onStop:s(()=>{Wc(J)},"onStop"),picker:T||V?.missing?null:F?a(Qf,{ctx:e,disabled:xe||
b,onPick:H,options:P,pick:B}):J?a(bv,{chat:V,ctx:e,disabled:!V?.runtime,stored:J}):null,placeholder:b?"hermretro is updating. You can send again in a moment.":xe?"Starting the conversation…":V?.busy?
`Reply to ${_e}…`:se?.placeholder??`Tell ${_e} what to change in ${ne}…`,status:V?a(dw,{chat:{...V,stored:J},onStop:s(()=>{Wc(J)},"onStop")}):null,ask:Ee&&J?a(cw,{item:Ee,stored:J},Ee.requestId??"\
prompt"):se?.ask??null,review:se?.review??null,stored:J,ctx:e,conversation:Me},`composer:${M}`),At=ce==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(uo,{id:"platformer"},"level"),Re,Be,
a(rc,{ctx:e,draftFocus:n,onStart:Oe,modelReady:Ce,options:P,updating:b,picker:a(Qf,{ctx:e,onPick:H,options:P,pick:B,up:!1})},"new"),a(Jx,{entries:z,onAll:s(ee=>R(Ue=>({view:ee,seq:(Ue?.seq??0)+1})),"o\
nAll"),onSelect:te,others:Y},"shelf")]}):f("div",{className:"cs-b-chat",children:[Re,Be,f("div",{className:"cs-b-body",children:[...se?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-\
b-plan-main",children:[a(Ki.Provider,{value:se.view,children:a(fd.Provider,{value:se.quiet,children:Ye})},"body"),Lt]},"main"),se.sheet]},"plan")]:[Ye,Lt],ze?a(Pd,{...ze,chat:V,game:I,notes:se?.notes,
onClose:s(()=>$e(null),"onClose"),onNotes:se?.onNotes,onSend:J?(...ee)=>qx(J,...ee):null},"popup"):null]})]}),vt=ce!=="new"&&V&&A?.stored===J?a(Zv,{chat:V,onWidth:S,picked:A,stored:J,width:v},`helper:${J}\
:${A.key}`):null;return a(Zt.Provider,{value:lw(I,V?.items??[]),children:a(jr.Provider,{value:$e,children:f("div",{className:"cs-b","data-helper":vt?"true":void 0,style:vt?Qv(v):void 0,children:[At,vt]})})})}
s(Uw,"BuildPage");function qw({status:e}){let t=e.data?.profile,[n,r]=K(!1),[o,i]=K(null),c=!!t?.studio?.exists,l=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await ef(t),L.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:c?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(On,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(c?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(rt,{children:c?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
l?a(rt,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:l?"ghost":"default",children:c?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(qw,"StudioNeeded");function jw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(jw,"blockRetainedControls");function F2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&fp(e)||jw(e)}s(F2,"blockRetainedKeys");function Ww({shell:e}){if(!e.preparing)return a(z2,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(uo,{id:"platformer"}),a(rc,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Ww,"Build");function z2({shell:e}){let t=ge(()=>e.gameList.filter(o=>!Vt(o)),[e.gameList]);if(!e.retainingBuild&&!ut()&&!e.ambientStudio)return a(
qw,{status:e.status},"studio-needed");let n=a(Uw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,onShowGames:s(()=>e.
go("games"),"onShowGames"),pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.
phase==="updating"},"build"),r=e.retainingBuild?jw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?F2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(z2,"C\
onnectedBuild");var rl=new Map,Lo=null,U2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function vm(){Lo=null;let e=[...rl];rl.clear();
for(let[t,n]of e){De(t,o=>n.reduce(Lx,o));let r=Se.get()[t];r&&!r.busy&&r.heldPick&&Mr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&vi(t)}}s(vm,"flushChat\
Events");function q2(e,t){let n=rl.get(e);if(n?n.push(t):rl.set(e,[t]),!U2.has(t.type)){Lo&&Lo.cancel(),vm();return}if(!Lo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(vm);Lo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(vm,50);Lo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(q2,"queueChatEvent");var j2=An();
function Hw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;Fx();let n=j2(e,()=>{zx(),Lo?.cancel(),Lo=null,rl.clear(),px()});if(n.add(hw()),!!t)for(let r of ux)
n.add(t(r,o=>{if(!n.active())return;let i=wn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Oa(i);return}q2(i,o)}}))}s(Hw,"watchBuildChats");var $w=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Yw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var W2="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Vw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${Z};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${Z};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${Z};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${He};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${Z};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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
${He};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${He};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${He};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${He};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${Z};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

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
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${Z};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${Z};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{
padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${W2};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${Z};font-style:normal\
;
letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5p\
x;
width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);display:grid;gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-p\
m-set,
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${He}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Qw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
:0;border-radius:8px;
cursor:pointer;display:block;overflow:hidden;padding:0;width:100%}.cs-b-pc-screen:disabled{cursor:default;opacity:.62}.cs-b-pc-img{aspect-ratio:160 / 144;display:block;image-rendering:pixelated;object\
-fit:cover;
width:100%}.cs-b-pc-go{align-items:center;appearance:none;backdrop-filter:blur(6px);background:color-mix(in srgb,black 62%,transparent);border:0;border-radius:999px;bottom:8px;color:white;cursor:point\
er;
display:inline-flex;font:inherit;font-size:12.5px;font-weight:600;gap:6px;left:8px;padding:6px 13px 6px 10px;position:absolute;transition:background .12s ease}.cs-b-pc-go:hover{background:color-mix(in\

srgb,black 78%,transparent)}.cs-b-pc-wait{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pc.compact{width:auto}.cs-b-pc.compact .cs-b-pc-go{background:var(--ui-accent);border-radius:8px;color:var(\
--ui-bg-editor);
font-size:13px;padding:9px 16px;position:static}.cs-b-pc.compact .cs-b-pc-go:hover{filter:brightness(1.1)}.cs-ip{animation:cs-b-in .22s ease-out;background:color-mix(in srgb,var(--ui-bg-editor) 70%,bl\
ack);
border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-tertiary);container-type:inline-size;display:flex;flex-direction:column;overflow:hidden}.cs-ip-bar{align-items:center;background:var(--ui-bg-sec\
ondary);
border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:4px;min-height:40px;padding:5px 8px 5px 12px;white-space:nowrap}.cs-ip-game .cs-ip-bar{background:none;border:0;flex-wrap:wrap;justif\
y-content:center;
padding:0 4px 8px}.cs-ip-game .cs-ip-pop{bottom:calc(100% + 6px);left:50%;max-height:min(var(--cs-ip-height),65vh);max-width:95cqi;right:auto;top:auto;transform:translateX(-50%)}.cs-ip-game .cs-ip-men\
u:first-child
.cs-ip-pop{left:0;transform:none}.cs-ip-game .cs-ip-lbl{max-width:90px;overflow:hidden;text-overflow:ellipsis}.cs-ip-bar.annotating{background:color-mix(in srgb,var(--ui-accent) 14%,var(--ui-bg-second\
ary))}
.cs-ip-title{font-size:12.5px;margin-left:4px;overflow:hidden;text-overflow:ellipsis}.cs-ip-hint{font-size:12px;margin-left:6px;overflow:hidden;text-overflow:ellipsis}.cs-ip-hint.marked{color:var(--ui\
-accent);
font-weight:600}.cs-ip-ann-ic{color:var(--ui-accent);display:inline-flex}.cs-ip-btn{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:\
inline-flex;
flex:none;font:inherit;font-size:12px;gap:5px;height:28px;padding:0 7px}.cs-ip-btn:hover:not(:disabled){background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-btn:disabled{cursor:default\
;
opacity:.45}.cs-ip-btn[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 18%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 55%,transparent);color:var(--ui-t\
ext-primary)}
.cs-ip-btn.primary{background:var(--ui-accent);color:white}.cs-ip-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--ui-accent) 85%,white);color:white}.cs-ip-menu{flex:none;position:r\
elative}
.cs-ip-pop{background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:9px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb\
,black
35%,transparent);display:flex;flex-direction:column;max-height:300px;min-width:170px;overflow-y:auto;padding:4px;position:absolute;right:0;top:calc(100% + 6px);z-index:20}.cs-ip-pop-row{align-items:ce\
nter;
background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:8px;padding:6px 8px;text-align:left}.cs-ip-pop-row:hover{backgro\
und:var(--ui-bg-tertiary);
color:var(--ui-text-primary)}.cs-ip-pop-row>span{flex:1}.cs-ip-swatch{border-radius:4px;box-shadow:inset 0 0 0 1px color-mix(in srgb,white 25%,transparent);display:block;height:14px;width:14px}.cs-ip-\
body{
display:flex;flex-wrap:wrap;min-height:0}.cs-ip-game{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip.narrow .cs-ip-game{flex:1 0 100%;order:-1}.cs-ip-feedback:not([hidden]){display:flex;f\
lex:1
0 100%;min-width:0}.cs-ip.testing .cs-ip-feedback{border-left:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;flex:0 0 var(--cs-ip-rail)}.cs-ip.testing:not(.narrow) .cs-ip-game{min-height:44\
0px}
.cs-ip.testing:not(.narrow) .cs-ip-feedback{contain:size;overflow-y:auto}.cs-ip.narrow.testing .cs-ip-feedback,.cs-ip.narrow .cs-pc{border-top:1px solid var(--ui-stroke-tertiary);flex:1 1 145px;max-he\
ight:var(--cs-ip-below);
overflow-y:auto}.cs-ip.narrow .cs-ip-aside{width:100%}.cs-ip-aside{border-right:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;flex-direction:column;gap:12px;overflow\
-y:auto;
padding:12px;width:220px}.cs-ip-stage{align-items:center;background:radial-gradient(ellipse at center,color-mix(in srgb,var(--ui-bg-editor) 85%,black),color-mix(in srgb,var(--ui-bg-editor) 55%,black) \
75%);
display:flex;flex:1;flex-direction:column;justify-content:center;min-width:0;padding:16px}.cs-ip-screen{flex:none;max-width:100%;position:relative}.cs-ip-screen[data-view=screen]{border-radius:4px;box\
-shadow:0
0 0 1px color-mix(in srgb,white 8%,transparent),0 20px 50px color-mix(in srgb,black 55%,transparent);overflow:hidden}.cs-ip-screen:fullscreen{align-items:center;background:black;border-radius:0;displa\
y:flex;
height:100%;justify-content:center;width:100%}.cs-ip-fit{flex:none;max-width:100%}.cs-ip-fit>.cs-rp-stage{height:100%;width:100%}.cs-ip-panel{background:var(--ui-bg-secondary);border-left:1px solid va\
r(--ui-stroke-tertiary);
display:flex;flex:none;flex-direction:column;gap:4px;font-size:12.5px;overflow-y:auto;padding:12px 14px;width:300px}.cs-ip-panel.tabs{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);box-s\
izing:border-box;
min-width:0;padding-top:0;width:100%}.cs-ip-sh{align-items:center;color:var(--ui-text-quaternary);display:flex;font:700 10px ${Z};justify-content:space-between;letter-spacing:.08em;margin-top:10px;
text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;li\
st-style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${Z};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc{animation:none}}`,Jw=`.cs-pc{background:var(--ui-bg-secondary);border-right:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;flex:0 0 var(--cs-ip-rail);min-width:0;overflow-y:\
auto;padding:10px 12px}.cs-ip:not(.narrow)
.cs-ip-body>.cs-pc{contain:size}.cs-ip-aside .cs-pc{border:0;flex:none;padding:0}.cs-pc-heading{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;font-si\
ze:13px;
font-weight:600;gap:5px;padding-bottom:9px}.cs-pc-heading b{font-weight:inherit}.cs-pc-heading .cs-ip-btn{padding:0 3px}.cs-pc-heading>.codicon,.cs-pc .cs-b-link{color:var(--ui-text-secondary)}.cs-pc \
.cs-b-link{
align-items:center;display:inline-flex;font-size:12px;gap:4px;margin-top:8px}.cs-pc-row{align-items:center;display:flex;flex-wrap:wrap;font-size:12.5px;gap:6px;justify-content:space-between;padding:11\
px
0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-name{flex:1 1 52px;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);displ\
ay:block;
font-size:11.5px}.cs-pc-caps{display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--u\
i-stroke-secondary);
border-bottom-width:2px;border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${Z};max-width:100%;min-height:23px;min-width:21px;overflow-wrap:anywhere;padding:0 4px;place\
-items:center}
.cs-pc-caps kbd.held{background:var(--ui-accent);border-color:var(--ui-accent);color:white;transform:translateY(1px)}.cs-pc-row:has(.cs-pc-pad) .cs-pc-name{flex-basis:100%}.cs-pc-caps:has(.cs-pc-pad){\

display:flex;flex-wrap:wrap;gap:5px}.cs-pc-caps .cs-pc-pad{display:grid;gap:2px;grid-template-columns:repeat(3,21px)}.cs-pc-pad kbd:nth-child(2){grid-area:1 / 2}.cs-pc-pad kbd:first-child{grid-area:2 \
/
1}.cs-pc-pad kbd:nth-child(3){grid-area:2 / 2}.cs-pc-pad kbd:last-child{grid-area:2 / 3}.cs-pt-footer,.cs-pt-row,.cs-pt-entry{align-items:center;display:flex;gap:8px}.cs-pt-footer,.cs-pt-row{flex-wrap\
:wrap}
.cs-pt-footer,.cs-pt-panel{background:var(--ui-bg-secondary);border:0;border-top:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;margin:0;min-width:0;padding:10px 14px;width:100%}.cs-pt-foot\
er
.cs-b-pm-btn,.cs-pt-panel .cs-b-pm-btn,.cs-pt-editor .cs-b-pm-btn,.cs-pt-panel .cs-b-link,.cs-pt-footer .cs-b-link{align-items:center;display:inline-flex;gap:6px}.cs-pt-note{color:var(--ui-text-second\
ary);
flex:1 1 110px;font-size:12px;overflow-wrap:anywhere}.cs-pt-note+.cs-grow{display:none}.cs-pt-badge{background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${Z};\

padding:2px 5px}.cs-pt-panel{border:0;display:flex;flex-direction:column;gap:10px;padding:10px 12px;scroll-margin-block:12px}.cs-pt-panel>*{flex-shrink:0}.cs-pt-panel .cs-b-link{color:var(--ui-text-se\
condary);
font-size:12px}.cs-pt-panel .cs-ip-btn{padding:0 3px}.cs-pt-options{display:grid;gap:7px;grid-template-columns:minmax(0,1fr)}.cs-pt-issue{align-self:flex-start;margin-top:auto}.cs-ip.narrow .cs-pt-pan\
el{
gap:6px}.cs-ip.narrow .cs-pt-options{gap:5px;grid-template-columns:repeat(auto-fit,minmax(min(108px,100%),1fr))}.cs-ip.narrow .cs-pt-options button{padding:5px 8px}.cs-pt-progress{color:var(--ui-text-\
tertiary);
font:11px ${Z}}.cs-pt-question{font-size:13px;font-weight:500;line-height:1.4;overflow-wrap:anywhere}.cs-pt-panel .cs-b-sugg-chip{border-radius:8px;border-style:solid;font-size:12.5px;overflow-wrap:an\
ywhere;
padding:6px 12px}.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);border:1px solid var(--ui-accent);color:var(--ui-text-primary)}.cs-pt-en\
try{
flex-wrap:wrap;background:var(--ui-bg-editor);border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);padding:8px 10px}.cs-pt-entry:focus-within{box-shadow:inset 0 0 0 1px var(--ui-acc\
ent)}
.cs-pt-entry textarea{background:none;border:0;color:inherit;flex:1 1 90px;font:inherit;min-width:0;outline:none;padding:0;resize:vertical}.cs-pt-thumb{flex:none;position:relative;width:50px}.cs-pt-th\
umb
img,.cs-pt-image img{border-radius:5px;display:block;image-rendering:pixelated;width:100%}.cs-pt-answer{border-bottom:1px solid var(--ui-stroke-tertiary);padding:10px 0}.cs-pt-answer .cs-grow{min-widt\
h:80px;
overflow-wrap:anywhere;white-space:pre-wrap}.cs-pt-list{max-height:260px;overflow-y:auto}.cs-pt-list .cs-b-pm-eyebrow{display:block;margin:10px 0 5px}.cs-pt-check{align-items:center;background:none;bo\
rder:0;
border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;justify-content:space-between;overflow-wrap:anywhere;padding:7px;text-align:left;width:100%}.cs-pt-che\
ck:hover{
background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-stage.marking{position:relative}.cs-ip-stage.marking .cs-ip-screen{visibility:hidden}.cs-pt-editor{align-items:center;container-typ\
e:size;
background:var(--ui-bg-editor);display:flex;flex-direction:column;gap:12px;inset:0;justify-content:center;padding:12px;position:absolute}.cs-pt-image{aspect-ratio:10 / 9;background:transparent;border:\
0;
cursor:crosshair;display:block;padding:0;position:relative;width:min(100cqw,calc((100cqh - 48px) * 10 / 9))}.cs-pt-pin{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);border:2px solid w\
hite;
border-radius:4px;box-shadow:0 0 0 2px var(--ui-accent);height:8%;left:50%;pointer-events:none;position:absolute;top:50%;transform:translate(-50%,-50%);width:7.2%}.cs-pt-pin .cs-ip-n{box-shadow:0 0 0 \
1px
white;position:absolute;right:-10px;top:-10px}.cs-pt-thumb .cs-pt-pin{background:var(--ui-accent);border-radius:50%;height:8px;width:8px}.cs-pt-thumb .cs-ip-n{display:none}@container (max-width: 460px\
){
.cs-ip-bar{gap:1px;padding-left:8px}.cs-ip-bar .cs-ip-btn{padding:0 5px}.cs-pt-panel,.cs-pt-footer{padding:10px}.cs-pt-row,.cs-pt-footer{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5\
px
8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Zw=50,Xw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Zw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
font:10.5px/20px ${Z};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-d\
irection:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${Z}}.cs-b-said\
{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${Z}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:\
normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${Z};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,e1=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${Z};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${Z};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,t1=`.cs-b-bc{align-items:center;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;\
gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);padding-left:12px}
.cs-b-bc-info{align-items:center;display:flex;flex:1 1 auto;flex-wrap:wrap;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:600;line-height:1.35;min-width:0\
;
overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size:12px;gap:4px 10px}.cs-b-bn{b\
order-radius:5px;
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${Z};padding:4px 6px}.cs-b-bn.old{color:var(--ui-text-tertiary)}.cs-b-bn.bad{box-shadow\
:inset
0 0 0 1px color-mix(in srgb,var(--ui-red) 55%,transparent);color:var(--ui-red)}.cs-b-bc-unfinished{border-radius:5px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 45%,transparent);colo\
r:var(--ui-yellow);
flex:none;font-size:11px;font-weight:600;padding:2px 6px}.cs-b-bc-unfinished-why .cs-eyebrow{color:var(--ui-yellow)}.cs-b-bc-note{color:var(--ui-text-secondary);font-size:12.5px;line-height:1.45;margi\
n:0}
.cs-b-bc .cs-b-cmd{align-self:stretch}.cs-b-bc-counts,.cs-b-bc-lines{color:var(--ui-text-tertiary);display:grid;gap:6px 20px;list-style:none;margin:0;padding:0}.cs-b-bc-counts{display:flex;flex-wrap:w\
rap;
font-size:13px}.cs-b-bc-counts li,.cs-b-bc-lines li{align-items:flex-start;display:flex;gap:8px;min-width:0}.cs-b-bc-counts b{color:var(--ui-text-primary);font-weight:600;margin-right:-3px}.cs-b-bc-li\
nes{
color:var(--ui-text-secondary);grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));line-height:20px;margin-top:6px}.cs-b-bc-lines.one{grid-template-columns:1fr}.cs-b-bc-ico{align-items\
:center;
color:var(--ui-text-tertiary);display:inline-flex;flex:none;height:20px;justify-content:center;width:14px}.cs-b-bc-ico.ok{color:var(--ui-green)}.cs-b-bc-ico.bad{color:var(--ui-red)}.cs-b-bc-ico.warn{c\
olor:var(--ui-yellow)}
.cs-b-bc .cs-b-bc-more{color:var(--ui-text-secondary);align-items:center;display:inline-flex;font-size:13px;gap:3px}.cs-b-bc-details{align-self:stretch;border-left:2px solid var(--ui-stroke-tertiary);\

display:grid;flex:1 1 100%;font-size:12.5px;gap:14px 20px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));margin-left:2px;padding:2px 0 2px 14px}.cs-b-bc-wide,.cs-b-bc-details .cs-b\
-next-steps{
grid-column:1 / -1}.cs-b-bc-details p{color:var(--ui-text-secondary);line-height:1.5;margin:6px 0 0}.cs-b-bc-details .cs-b-bc-sum{margin:0}.cs-b-bc-changes{display:flex;flex-wrap:wrap;font-size:12.5px\
;
gap:8px 20px;list-style:none;margin:6px 0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:n\
one;
font:700 12px ${Z};text-align:center;width:10px}.cs-b-bc-changes li[data-kind=added] .cs-b-bc-mark{color:var(--ui-green)}.cs-b-bc-changes li[data-kind=removed] .cs-b-bc-mark{color:var(--ui-red)}.cs-b-\
ba{
display:flex;flex-direction:column;gap:8px}.cs-b-ba-pair{align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px}.cs-b-ba-side{align-items:center;appearance:none;background:repeating-conic-gradien\
t(var(--ui-bg-quaternary)
0 25%,var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);box-sizing:border-box;cursor:zoom-in;display:flex;flex:none;height:52px\
;
justify-content:center;padding:4px;width:52px}.cs-b-ba-side.cover{aspect-ratio:10 / 9;height:auto;max-width:100%;overflow:hidden;padding:0;width:160px}.cs-b-ba-side:not(.now){opacity:.72}.cs-b-ba-side\

img,.cs-b-ba-side .cs-b-spr{height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:auto}.cs-b-ba-cap{color:var(--ui-text-secondary);font-size:12px}.cs-b-ba-arrow\
{
color:var(--ui-text-quaternary);flex:none;font-size:15px}.cs-b-ba-side.now+button{margin-left:8px}.cs-b-replay{align-items:center;display:flex;flex-wrap:wrap;gap:16px;max-width:565px}.cs-b-replay .cs-\
b-th{
aspect-ratio:160 / 144;height:auto;max-width:100%;padding:0;width:160px}.cs-b-replay .cs-b-th img{image-rendering:pixelated;object-fit:contain}.cs-b-replay .cs-b-link{align-items:center;align-self:fle\
x-start;
display:inline-flex;gap:4px}.cs-b-replay input{accent-color:var(--ui-accent);max-width:120px}.cs-b-bc.bad .cs-b-bc-info{align-items:flex-start;flex-direction:column}.cs-b-bc.line{gap:10px}.cs-b-next-s\
teps{
display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.cs-b-sugg-chip{appearance:none;background:transparent;border:1px dashed var(--ui-stroke-secondary);border-radius:14px;color:var(--ui-text-\
secondary);
cursor:pointer;font:inherit;font-size:13px;line-height:1.4;padding:6px 13px;text-align:left;transition:border-color .12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui\
-accent);
color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,n1=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;tr\
ansition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[data-settled]:hover,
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Zw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var r1="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",o1=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Z};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${He};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${Z};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${Z};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${r1} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${Z};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${He};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${r1}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${Z};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${Z};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${Z};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function s1({game:e,prompt:t}){if(Vt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Ao(n?e.session.storedId:"",t)}s(s1,"coverRequested");var i1={id:"build",label:"Build",
Page:Ww,pad:"build",css:[pb,Xw,o1,Qw,e1,$w,t1,fb,Yw,mb,n1,Vw,mg,Jw,hb],register:s(e=>{Hw(e),wb(e),Fu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props:\
 { ctx, game, busy }."},listens:{"games.coverRequested":s1,"games.chatPromptRequested":s1,"emulator.presented":s(e=>Zu(e),"emulator.presented"),"games.removed":s(e=>fx(e?.deleted),"games.removed")}};var wm=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function a1(e,t){let[n,r]=K(()=>({base:3e4,delay:wm(3e4)})),o=je(),i=we({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await ye(qt,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),c=t&&i.data?.cards&&i.data.games.length>0,l=O(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{c?!u&&l.current!==p&&(l.current=p,d({cancelRefetch:!1})):l.current=null},[c,u,p,d]);async function m(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:wm(y)}),x}s(m,"refetch"),Zl(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:c}}s(a1,"useCatalogue");function ol(e,t,n,r=!0,o){let i=je();return we({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:c})=>{if(o&&!i.getQueryState(c)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let l=await ye(qt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!l?.ok||!l.
base64)throw new Error(l?.error||"Could not load image.");return"data:image/png;base64,"+l.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(c=>wm(2e3*2**c),"retryDelay")})}s(ol,"useImag\
e");function l1(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),c=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),l=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?c.sort((d,u)=>d.repository.localeCompare(u.repository)||l(d,u)):r==="genre"?c.sort((d,u)=>d.
genre.localeCompare(u.genre)||l(d,u)):c.sort(r==="reverse"?(d,u)=>l(u,d):l)}s(l1,"results");function c1(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)H2(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(c1,"coverLoader");async function H2(e){let t=e.map(r=>r.file),n;try{let r=await ye(qt,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(H2,"read");function $2({viaProfile:e,game:t,shot:n,index:r}){let o=ol(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s($2,"Screenshot");function Y2({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,c=o.find(R=>R.install?.origin===i),l=c?.install,d=l&&(l.
commit===e.commit||l.version===e.version&&(l.romSha256??c.rom?.sha256)===e.rom.sha256),[u,p]=K(!1),[m,h]=K(null),[g,x]=K(null),y=O(!1),b=Bn(r),A=n[g],v=u||ot(A)||!!(g&&!A&&b[g]),S=!!(d&&!l.repair||A?.
state==="succeeded"),k=S?"View in Games":d?"Restore ROM":c?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(S)return t.go("games");p(!0),x(null),h(null);
try{let R=await ye(qt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!R?.ok||!R.modes?.game?.ok)throw new Error(R?.error||R?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(R.source?.url!==i||R.commit!==e.commit||R.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(R.conflict)throw new Error(
"Another game in Games has this identity.");let E=R.alreadyInstalled?.find(M=>M.sameSource),C=await tn(r,qt,{reviewedSource:R.source,identity:R.id,title:R.title,commit:R.commit,mode:"game",...E?{holder:E.
id,reviewedMode:!0}:{}});if(C.error)throw new Error(C.error);x(C.job?.id??C.requestId)}catch(R){h(R.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let N=m||A?.error?.error;return f(Ie,
{children:[f(j,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(D,{name:v?"loading":S?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),N?a("p",{className:"cs-err\
or",role:"alert",children:N}):null]})}s(Y2,"AddGame");function d1({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,c=we({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ye(qt,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[l,d]=K(null),u=c.isSuccess?c.data:null,p=t.cards?u:e,m=t.cards&&(c.isPending||c.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?l:p;return ue(()=>{m||d(p)},[m,p]),h?a(V2,{game:h,shell:n,jobs:r,back:o},h.commit):f(Ie,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(D,{name:"arr\
ow-left",size:16}),"Discover"]}),c.isError?a("p",{role:"alert",className:"cs-error",children:c.error.message}):a(rt,{quiet:!0,children:"Loading game…"})]})}s(d1,"ListingDetail");function V2({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=ol(o,e.id,e.cover.sha256),c=O(null);return _(()=>{c.current?.focus(),c.current?.scrollIntoView?.({block:"start"})},[]),f(Ie,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:c,onClick:r,children:[a(D,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(Ht,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(Y2,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((l,d)=>a($2,{viaProfile:o,game:e,shot:l,index:d},l.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(V2,"GameDetail");var sl=20;function Q2({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=ss(),c=ol(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[c.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:c.data}):a("span",{className:"cs-screen ph",children:c.isError?a(D,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(Q2,"Cover");function u1({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Or(t,n,r),[i,c]=K(""),l=a1(n,!!i.trim()),d=l.data?.games??[],u=ge(c1,[]),[p,m]=K(""),[h,g]=K("title"),[x,y]=K(sl),[b,A]=K(null),[v,S]=K(!1),k=O(null),w=O(null),N=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),R=ge(()=>l1(d,i,p,h),[d,i,p,h]),E=l.isPending||l.needsDescriptions&&!l.isError,C=d.find(T=>T.id===b);ue(()=>{if(C||!k.current)return;let T=R.findIndex(I=>I.id===
k.current);if(T>=x){y(Math.ceil((T+1)/sl)*sl);return}let F=[...w.current?.querySelectorAll("button")||[]].find(I=>I.dataset.game===k.current);F?.focus(),F?.scrollIntoView?.({block:"nearest"}),k.current=
null},[C,x,R]),ue(()=>{l.isError||S(!1)},[l.isError]);async function M(){l.retryImages();let T=await l.refetch({cancelRefetch:!1});S(T.isError)}s(M,"refresh");function G(T){k.current=T.id,A(T.id)}s(G,
"open");function P(){k.current=R[x].id,y(x+sl)}s(P,"more");function B(T){return z=>{T(z.target.value),y(sl)}}return s(B,"filter"),f("section",{className:"cs-dis",children:[C?a(d1,{entry:C,snapshot:l.data,
shell:e,jobs:o,back:()=>A(null)},JSON.stringify([n,C.id])):f(Ie,{children:[a(Js,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:l.isFetching,onClick:()=>{M()},children:[a(D,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(D,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(c)})]}),f("select",{"aria-label":"Genre",value:p,onChange:B(m),children:[a("option",{value:"",children:"All genres"}),N.map(T=>a("option",{children:T},T))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),l.isError&&(!l.data||v||l.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:l.error?.message||"Could not load Discover."}):null,
l.isError&&!l.data?null:E?a(rt,{quiet:!0,children:"Loading games…"}):!R.length&&l.needsDescriptions?null:R.length?a("div",{ref:w,className:"cs-dis-grid",children:R.slice(0,x).map(T=>a(Q2,{game:T,viaProfile:n,
open:G,batch:l.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!E&&x<R.length?a(j,{size:"sm",variant:"outline",onClick:P,children:"Show \
more"}):null]}),e.games.data?a(Ha,{ctx:t,jobs:o,games:r}):null]})}s(u1,"DiscoverPage");var p1=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
-dis-tools
label,.cs-dis-tools select{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);color:var(--ui-text-primary);font:12px/1.4 ${Z};min-width:0;padding:0 12px;height:38px}.cs-dis-too\
ls
label{align-items:center;display:flex;gap:9px;color:var(--ui-text-tertiary)}.cs-dis-tools input{background:transparent;border:none;color:var(--ui-text-primary);flex:1;font:inherit;min-width:0;outline:\
none}
.cs-dis-tools select{cursor:pointer}.cs-dis-tools label:focus-within,.cs-dis-tools select:focus-visible{border-color:var(--ui-accent);outline:1px solid var(--ui-accent)}.cs-dis-grid{display:grid;grid-\
template-columns:repeat(auto-fill,minmax(min(100%,clamp(178px,16cqi,280px)),1fr));
gap:28px clamp(14px,1.7cqi,26px)}.cs-dis-cover{all:unset;cursor:pointer;min-width:0;display:grid;align-content:start;gap:7px;grid-template-columns:minmax(0,1fr)}.cs-dis-cover .cs-screen,.cs-dis-shots \
img{
outline:1px solid var(--ui-stroke-secondary);outline-offset:-1px}.cs-dis-cover .cs-screen{margin-bottom:5px}.cs-dis-cover:hover .cs-screen,.cs-dis-cover:focus-visible .cs-screen{outline:2px solid var(\
--ui-accent);
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${He};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
hidden}
.cs-dis-meta{display:flex;justify-content:space-between;gap:8px;font:11px/1.4 ${Z};color:var(--ui-text-secondary)}.cs-dis-meta span+span{flex:none;color:var(--ui-accent)}.cs-dis-back{all:unset;align-i\
tems:center;
display:inline-flex;gap:8px;cursor:pointer;color:var(--ui-text-secondary);font:700 12px/1.4 ${Z};justify-self:start;scroll-margin-top:85px}.cs-dis-back:hover{color:var(--ui-accent)}.cs-dis-back:focus-\
visible{
outline:2px solid var(--ui-accent);outline-offset:4px}.cs-dis-game{display:grid;align-items:center;grid-template-columns:minmax(160px,min(28%,270px)) minmax(0,1fr);gap:clamp(24px,4cqi,64px)}.cs-dis-ga\
me
.cs-cart{pointer-events:none}.cs-dis-info{display:flex;flex-direction:column;gap:14px;overflow-wrap:anywhere;align-items:start}.cs-dis-author{color:var(--ui-accent);font:13px/1.4 ${Z}}.cs-dis .cs-lede\
{
white-space:pre-wrap;overflow-wrap:anywhere}.cs-dis .cs-error{flex-basis:100%}.cs-dis-shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:clamp(12px,2cqi,24px);ma\
x-width:1020px}
.cs-dis-shots .cs-screen{max-width:320px}@container (max-width: 620px){.cs-dis-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-dis-tools label{grid-column:1 / -1}.cs-dis-grid{grid-template-col\
umns:repeat(2,minmax(0,1fr))}
.cs-dis-cover strong{font-size:16px}.cs-dis-meta{flex-wrap:wrap;gap:3px 8px}.cs-dis-game{grid-template-columns:minmax(0,1fr)}.cs-dis-game .cs-cart{width:min(52%,184px);justify-self:center}.cs-dis-shot\
s{
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var f1={id:"discover",label:"Discover",Page:u1,flag:"discover",css:[p1]};function J2({game:e,open:t}){let n=we({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>jt(zh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(fa,{children:et(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(fa,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(J2,"Captures");function Fd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:c,onToggleCaptures:l,onFull:d,backendReady:u=!0}){let p=t?.id===It;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ut,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Fn,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Vt(t)?null:a(Zs,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:c,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ut,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:l,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ut,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(J2,{game:t,
open:u&&i},"caps")]}s(Fd,"EmulatorBar");function zd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(zd,"OverPlayer");var Ud="",km=new WeakMap,m1="hermretro-page-style";function h1(e){Ud=e}s(h1,"installPageStyles");function qd(){return ue(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=km.get(e);
if(!t){let n=e.getElementById(m1);n||(n=e.createElement("style"),n.id=m1,e.head.appendChild(n)),t={count:0,node:n},km.set(e,t)}return t.node.textContent!==Ud&&(t.node.textContent=Ud),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),km.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Ud}):null}s(qd,"PageStyle");var g1=be(!0),$r=be(0),il=be({}),jd=be({}),Oi=new Map,Wd=new Set,Am=s(e=>`side:${e}`,"sideSurface"),b1=s(e=>`${$}.emulator.${e}`,"sideKey");var Hd=s((e,t)=>jd.set({...jd.get(),[e]:t}),"wait");function $d(e,t){if(!t||typeof L.openWorkspace!="function")return!1;let n=b1(t.id),r=Am(t.id),o=document.documentElement.dataset.shell==="portal";o?
Hd(t.id,!0):Wt(r);try{let i=L.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(X2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{Oi.delete(t.id),Hd(t.id,!1),En(r)},"onClose")});return Oi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Hd(t.id,!1),En(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s($d,"openSideEmulator");function Z2(e){let[t,n]=K(typeof ResizeObserver!=
"function");return _(()=>Pt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(Z2,"useOnScreen");function X2({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===It,i=Am(r),c=le(Qt),l=le($r),[d]=K(()=>typeof L.
paneVisibility=="function"?L.paneVisibility(n):g1),u=O(null),p=Z2(u),m=le(d)!==!1&&p,h=!!le(jd)[r],g=c===i,x=g&&m&&!o;_(()=>{m&&(h||c===null)&&(Hd(r,!1),Wt(i))},[c,m,h]),_(()=>()=>En(i),[]);let y=we({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>sa(jt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=O({checking:x,tick:l}),A=y.data?.code==="NO_GAME";_(()=>Ds("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),_(()=>{A&&!y.isError&&!y.isFetching&&Oi.get(r)?.()},[A,y.isError,y.isFetching]),_(()=>{let Q=b.current;b.current={checking:x,tick:l},x&&(!Q.checking||
l!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[x,l]);let v=o?qo:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,k]=K(0),[w,N]=K(null),[R,E]=K(!1),C=le(il)[r]??null,M=O(C?.seq??
0),[G,P]=K(null);_(()=>{let Q=C?.seq??0;Q!==M.current&&(M.current=Q,N(null),k(X=>X+1))},[C?.seq]);let B=C?.note&&G!==C.seq?C.note:null,{player:T,opened:z}=as({scope:"side",id:r,reload:S,game:y.data?.game,
queryFn:s(async()=>(await ln(Jn,{id:r},3e4)).data,"queryFn"),enabled:g}),F=O(null),I=O(null),q=y.isError?null:is(y.data?.game,T.data),W=!!(g&&q&&w!==q),U=g&&T.data?.url?`${z}:${T.data.url}`:null,ie=Xn(
{ctx:e,frameKey:U,frameRef:F,onAnnotate:s(Q=>ia(e,v,Q),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulator",ref:u,
children:[a(qd,{},"style"),...g?[a(Fd,{capturesOpen:R,ctx:e,focused:ie.focused,game:v,hardwareOn:Y,onAsk:s(()=>aa(e,v,ie.snap),"onAsk"),onFull:s(()=>{I.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:s(()=>E(Q=>!Q),"onToggleCaptures"),player:T},"bar"),B?f("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>P(C.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},"note"):
null,a(Gn,{game:v,onRefresh:s(()=>k(Q=>Q+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Ln,{ctx:e,frameKey:U,frameRef:F,game:v,player:T,ready:ie.frame.ready,stageRef:I,visible:!0,over:a(
zd,{game:v,onLater:s(()=>N(q),"onLater"),onReload:s(()=>k(Q=>Q+1),"onReload"),rebuilt:W},"over")},"player")]:[a(Sr,{onBring:s(()=>Wt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(X2,"SideE\
mulator");function x1({ctx:e,game:t,canMovePlayer:n}){let r=typeof L.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&$d(e,t)&&document.documentElement.dataset.shell==="portal"&&Ws("page",()=>L.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(x1,"SideEmulatorRow");function eR(e){let t=e?.name==="tool_call"?jn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ia||e.error)return null;let n=sr(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(eR,"presentedGame");function y1(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:c=!1,sessionId:l,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
Wd.has(u))return!1;Wd.add(u);let p=il.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return il.set(
{...p,[t]:h}),fr("emulator.presented",{gameId:t,...h,fromHistory:c,sessionId:l,conversationId:d}),$r.set($r.get()+1),i||cf()===t?!1:$d(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(y1,"presentGame");
var tR=An();function v1(e){let t=tR(e,()=>{Wd.clear();for(let c of[...Oi.values()])try{c()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof L.onEvent=="function"?L.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",c=>{let l=c?.payload;if(!t.active()||!l||c.replayed)return;let u=(l.name==="tool_call"?jn(l.tool_id??null,"tool_call",l.args)[0]:null)?.name??
l.name;if(yx.has(u))$r.set($r.get()+1);else if(u===Ia){let p=eR(l);p&&y1(e,p,{fromBuild:p.buildConversation===!0||_a(c.session_id),sessionId:c.session_id})}})),t.add(n("message.complete",c=>{if(!t.active()||
c?.replayed)return;i?.();let l=s(async()=>{if(!t.active())return;$r.set($r.get()+1);let u,p=o;try{u=(await ln(Nl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of h)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>m&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||_a(x.sessionId)||_a(x.conversationId);y1(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{l()},600);i=typeof d=="function"?d:null}))}s(v1,"watchBuilds");function w1({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Qe(Er);return[a(Fd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Gn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(w1,"Emulator");function k1({shell:e}){let{player:t}=e;return a(zd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(k1,"EmulatorOverPlayer");var A1=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${Z};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${Z};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function nR({shell:e,canMovePlayer:t}){return a(x1,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(nR,"BelowPlayer");function rR({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(rR,"EmulatorBadge");var S1={id:"emulator",label:"Emulator",Page:w1,Badge:rR,pad:"flush",BelowPlayer:nR,OverPlayer:k1,css:[A1],register:v1,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ll={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Fo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Cs(e){if(!Fo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(Cs,"d\
uration");var cl=s(e=>Fo(e)?`$${e.toFixed(2)}`:"—","usd"),Gt=s(e=>Fo(e)?e.toLocaleString("en-US"):"—","count");function Yd(e){return Fo(e)?e<1e4?Gt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Yd,"compact");function pn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(pn,"batchTitle");var Em={gbdk:"GBDK",gbstudio:"GB Studio"},Yr=s(e=>Fo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),un=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:Cs},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:cl},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Gt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Gt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Gt}],al=s((e,t)=>Fo(e.of(t))?e.of(t):null,"reported"),Sm=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Vd=s(e=>Sm(e)===0,"isRanked");
function Cm(e,t){let n=t.filter(r=>Vd(r)&&al(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Cm,"best");function E1(e,t,n){let r=Math.max(0,...n.map(i=>al(e,i)??0)),o=al(e,t);
return o===null||r===0?0:o/r}s(E1,"share");function C1(e,t,n){let r=s(o=>al(t,o),"value");return[...e].sort((o,i)=>Sm(o)-Sm(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(C1,"boardOrder");
var N1=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Fo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function K1(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>al(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(un[0]),usd:n(un[1])}}s(K1,"totals");var oR=[{label:"\
Fastest",metric:un[0]},{label:"Cheapest to finish",metric:un[1]},{label:"Fewest mistakes",metric:un[3]}],R1=s(e=>oR.map(({label:t,metric:n})=>({label:t,run:Cm(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function B1(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Fo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(B1,"toolRows");function fn({call:e,store:t,reread:n}){let[r,o]=K(!1),[i,c]=K(null);return{busy:r,problem:i,forget:s(()=>c(null),"forget"),ask:s(async(d,u)=>{o(!0),c(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;c(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){c(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(fn,"useStoreChange");function Nm({target:e,store:t,batch:n,folder:r,enabled:o}){let i=we({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Sh,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Nm,"useCover");function Qd(e,t){let n=s(l=>t.providers.find(d=>d.slug===l.provider)?.name??l.provider,"provider"),r=[l=>kt(l.model).name,l=>l.
model,l=>`${l.model} · ${n(l)}`,l=>`${l.model} · ${l.provider}`,l=>`${l.model} · ${l.provider} · ${l.place}`],o=new Map(e.map(l=>[l.folder,0])),i=s(l=>r[o.get(l.folder)](l),"label"),c=s(()=>e.filter(
l=>o.get(l.folder)<r.length-1&&e.some(d=>d!==l&&i(d)===i(l))),"shared");for(let l=c();l.length;l=c())l.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(l=>[l.folder,i(l)]))}s(Qd,"run\
Labels");function Gi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let c=!!r.game?.made,l=Nm({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&c)}),d=r.state==="running"||r.state===
"waiting";return a(Ht,{className:c||r.state==="running"?"":"ghost",image:c&&l?{thumb:l,cover:!0}:null,label:o,onClick:i,title:c?r.game.title??o:d?ll[r.state]:"No game"})}s(Gi,"RunCart");function Li({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(bn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(Li,"RunName");var Jd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ll[e.state]??e.state}),"RunState");var sR=5,P1=212,iR=40,aR=6,lR=s(e=>Math.max(0,Math.min(aR,Math.floor((e+iR)/P1)-1)),"stacksThatFit");function M1(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ll.stopped:`${t} of ${e.runs.length} finished`}}s(M1,"batchState");function T1({batch:e}){let{state:t,told:n}=M1(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(T1,"BatchState");function _1({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
c=Nm({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:l}=kt(r.model);return a(Ht,{className:c?"":"ghost",disabled:!0,image:c?{thumb:c,cover:!0}:null,label:l,title:l})}s(_1,"StripCart");function I1({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[c,l]=ss(),d=pn(n),u=Yr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:c,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(_1,{batch:n.id,onScreen:l,run:p,store:t,target:e},p.folder))}),a(T1,{batch:n})]})}s(I1,"BatchRow");function cR({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=ss(),c=pn(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,sR).map(l=>a(_1,{batch:n.id,
onScreen:i,run:l,store:t,target:e},l.folder))}),f("button",{"aria-label":`${c}, ${Yr(n)}, ${M1(n).told}`,className:"cs-bm-open",onClick:r,title:c,type:"button",children:[a("b",{children:c}),a(T1,{batch:n})]})]})}
s(cR,"BatchStack");function D1({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=O(null),[c,l]=K(5*P1);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>l(d.clientWidth),"measure");return u(),Pt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,lR(c)).map(d=>a(cR,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(D1,"BatchShelf");var dR=8;function Km({target:e,store:t,reread:n,onDeleted:r}){let o=fn({call:e.call,store:t,reread:n}),[i,c]=K(null),l=s(async()=>{let{ids:u}=i;c(null);let p=await o.ask(kh,{batches:u});p&&r(p.deleted)},
"remove"),d=a(xt,{open:!!i,onOpenChange:s(u=>{u||c(null)},"onOpenChange"),children:i?f(yt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(zt,{children:[a(j,{onClick:s(()=>{l()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>c({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Km,"useDeleteBatches");function O1({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:c,onDeleted:l}){let[d,u]=K(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),h=Km({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(A=>!y.includes(A))??null),
l(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;h.ask(p,y?pn(y):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>dR,onClick:s(()=>c(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(I1,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(O1,"AllBatches");var Rm="benchmark",uR=2e4,pR=3e3,G1=s(e=>Wt(Rm,e),"takePlayer"),dl=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function L1({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:c}){let l=le(Qt)===Rm,[d,u]=K(0),[p,m]=K(null),h=O(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>En(Rm),[]);
let x=O(l);_(()=>{l?x.current=!0:x.current&&c()},[l]);let[y,b]=K({attempt:-1}),A=y.attempt===d?y:{isFetching:!0};_(()=>{let E=l;return E&&t.call(Rh,{store:n,batch:r.id,run:o.folder}).then(C=>({data:C?.
ok?C:{error:C?.error||"This game could not be played."}}),C=>({isError:!0,error:C})).then(C=>E&&b({attempt:d,...C})),()=>{E=!1}},[d,l]);let v=l&&A.data?.url?`${d}:${A.data.url}`:null,k=Xn({ctx:e,frameKey:v,
frameRef:h,visible:l}).frame.ready,w=s(()=>u(E=>E+1),"again"),N=O({heard:!1,wait:null});_(()=>{let E=N.current={heard:!1,wait:null},C=s(M=>{h.current&&M.source===h.current.contentWindow&&M.data?.cs===
Jt.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",C),()=>{window.removeEventListener("message",C),clearTimeout(E.wait)}},[v]);let R=s(()=>{let E=N.current,C=s(()=>{E.heard||
m(v),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?C():E.wait=setTimeout(C,pR)},"onLoad");return _(()=>{if(!v||k)return;let E=setTimeout(()=>m(v),uR);return()=>clearTimeout(E)},[v,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Gn,{game:g,onRefresh:w,
player:A,refreshing:A.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(dl,{onClick:w})]})}):a(Ln,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:R,player:A,ready:k,visible:!0})]})}s(L1,"PlayView");var fR=[1,2,3,4,5];function Zd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:c}){let l=fn({call:e.call,store:t,reread:c}),d=s(async u=>{await l.ask(Mh,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:fR.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:l.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),l.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:l.problem}):null]})}s(Zd,"Stars");var F1=s(e=>e.stopPropagation(),"keep"),mR={key:"time",down:!1};function hR({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(E1(e,t,n)*100)}%`}})})]})}s(hR,"Measure");function gR({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...un.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(gR,"Head");function bR({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:c,reread:l,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:F1,role:"cell",children:!i&&r.result?a(Zd,{batch:n.id,label:o,refresh:c,reread:l,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:F1,role:"cell",children:r.game?.playable?a(dl,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(bR,"After");function z1({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:c,running:l,sort:d=mR,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let x=un.
find(v=>v.key===d.key),y=l?r:C1(r,x,d.down),b=new Map(un.map(v=>[v.key,l?null:Cm(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(gR,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:l,sort:d}),...y.map((v,S)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!l&&Vd(v)?S+1:""}),a("span",{role:"cell",children:a(Gi,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Li,{catalog:i,label:o.
get(v.folder),marks:c,run:v}),a(Jd,{run:v})]}),...un.map(k=>a(hR,{metric:k,off:!l&&!Vd(v),run:v,runs:r,top:b.get(k.key)===v},k.key)),a(bR,{batch:n,label:o.get(v.folder),onPlay:m,refresh:h,reread:g,run:v,
running:l,store:t,target:e})]},v.folder))]})}s(z1,"Board");var U1="Other",q1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],xR=s(e=>q1.find(([,t])=>t.test(e))?.[0]??U1,"kindOf"),yR=s(e=>e.reduce((t,n)=>t+n,0),"total");function j1(e){let t=B1(e);return[...q1.map(([n])=>n),U1].map(n=>({name:n,tools:t.
filter(r=>xR(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>yR(n.tools.map(i=>i.counts[o])))}))}s(j1,"toolKinds");var vR=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function wR({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,c)=>a(
"td",{children:a("span",{style:vR(i,n),children:i||""})},t[c].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((c,l)=>a("td",{children:a("span",{children:c||""})},t[l].folder))]},i.name)):[]]}s(wR,"kindRows");function W1({runs:e,labels:t,open:n=[],onOpen:r}){let o=j1(
e),i=Math.max(...o.flatMap(l=>l.counts)),c=s(l=>r(n.includes(l)?n.filter(d=>d!==l):[...n,l]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(l=>a("th",{scope:"col",title:t.get(l.folder),children:t.get(l.folder)},l.folder))]})}),
a("tbody",{children:o.flatMap(l=>wR({kind:l,runs:e,most:i,open:n.includes(l.name),onToggle:s(()=>c(l.name),"onToggle")}))})]})}):null}s(W1,"ToolTable");function kR({target:e,store:t,batch:n,labels:r,onRun:o}){let i=R1(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(c=>f("div",{children:[a(Gi,{batch:n.id,label:r.get(c.run.folder),
onClick:s(()=>o(c.run.folder),"onClick"),run:c.run,store:t,target:e}),a("small",{children:c.label}),a("b",{children:r.get(c.run.folder)}),a("span",{children:c.value})]},c.label))}):null}s(kR,"Verdicts");
function AR({batch:e,runs:t}){let n=K1(t),r=e.effort?gr.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Cs(n.seconds)],["Cost",
cl(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,c])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:c})]},
i))})]})}s(AR,"Asked");function H1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:c,arranged:l,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:x,reread:y,again:b}){let A=fn(
{call:t.call,store:n,reread:y}),v=Km({target:t,store:n,reread:y,onDeleted:m}),S=A.busy||v.busy,k=A.problem||v.problem,w=r.state==="running",N=Dn(w),{runs:R}=r,E=R.filter(B=>!["waiting","running"].includes(
B.state)).length,C=w?R.map(B=>N1(B,N)):R,M=s(async()=>{await A.ask(_h,{batch:r.id}),x()},"stop"),G=s(async()=>{let B=await A.ask(Eh,{batch:r.id});B&&await yn(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=s(async()=>{let B=await A.ask(El,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:T,model:z})=>({provider:T,model:z})),effort:r.effort,turns:r.turns});B?b.started(B.batch):x()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:pn(
r)}),a("span",{className:"cs-bm-note",children:Yr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(E+1,R.length)}\
 of ${R.length}`:r.state}),w?a(j,{disabled:S,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(j,{disabled:S,onClick:G,size:"sm",variant:"outline",children:"Export"}),w?null:a(j,{disabled:S,
onClick:s(()=>v.ask([r.id],pn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(j,{disabled:S||b.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(AR,{batch:r,
runs:C})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(kR,{batch:r,labels:o,onRun:g,store:n,target:t}),a(z1,{batch:r,catalog:i,labels:o,marks:c,onPlay:h,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:x,reread:y,running:w,runs:C,sort:l.sort,store:n,target:t}),w?null:a(W1,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:l.open,runs:R}),v.dialog]})}s(H1,"BatchView");var SR="custom";function Xd(e){let t=we({...ta(je(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ge(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==SR&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let c=o.find(
l=>l.slug===i.provider);return!r||!!(c&&(c.models.includes(i.model)||c.partial||(c.total_models??0)>c.models.length))},"available")}},[n,t.isError])}s(Xd,"useCatalog");var Y1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),V1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function ER(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),c=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};c.all.push(r),t.set(i,c)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let c=i.filter(l=>l.state==="finished"&&l.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(l=>l.state==="finished").length,values:Object.fromEntries(un.map(l=>[l.key,
Y1(c.map(l.of).filter(V1))])),rating:Y1(i.map(l=>l.rating).filter(V1))}})}s(ER,"modelRows");var CR=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Q1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let c=we({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Ah,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),l=ge(()=>c.data?.ok?c.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[c.data]),d=ge(()=>ER(l??[]),[l]),u=ge(()=>Qd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=c.data?.error||c.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return l?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:l.map(h=>f("li",{children:[a("b",{children:pn(h)}),a("span",{className:"cs-bm-note",children:Yr(h)}),a("span",{className:"cs-bm-note",children:Em[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...un.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Li,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Em[h.kind]},"kind")]})}),a("td",{children:`${Gt(h.finished)} of ${Gt(
h.runs)}`}),...un.map(g=>a("td",{className:CR(d.filter(x=>x.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(rt,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Q1,"CompareVie\
w");var J1=s((e,t)=>e.map((n,r)=>a(Pn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Z1({items:e,running:t}){let n=qr(e);return n.flatMap((r,o)=>{let i=Qa(r,null),c=t&&
o===n.length-1;return[...J1(i.intro,`i${r.key}`),i.entries.length||c?a(nl,{endedAt:i.end?.at??null,live:c,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...J1(i.outro,`o${r.key}`)]})}s(Z1,"SimpleChat");var NR=6,KR=600,RR=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Bm=s(e=>e<10?`${e.toFixed(1)} s`:Cs(e),"stepSeconds");function BR(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(BR,"sentCode");function PR(e){let t=sr(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(PR,"returnedCode");function MR(e){let t=e.split(RR);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(MR,"colored");function X1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,c]=K(!1),l=e.split(`
`,NR).join(`
`).slice(0,KR),d=!i&&l.length<e.length,u=d?`${l}…`:e,p=s(async()=>c(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?MR(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(X1,"Clamped");var ek=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),tk=ro(
({name:e,args:t,result:n,size:r,load:o,held:i,state:c,startedAt:l,took:d})=>{let[u,p]=K(null),m=u??{args:t,returned:n},h=BR(e,m.args),g=ge(()=>typeof m.returned=="string"&&m.returned?PR(m.returned):null,
[m.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":c,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
c==="running"?f("span",{children:["running ",a(Vs,{since:l})]}):typeof d=="number"?a("span",{children:`took ${Bm(d)}`}):null,g?a("span",{children:`returned ${Yd(r??n.length)} characters`}):null]}),a(ek,
{label:"Sent",children:h?a(X1,{code:h,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(ek,{label:"Returned",children:a(X1,{bad:c==="failed",code:g,more:x})}):null]})});var TR=[];function _R(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Es,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(ks,{assets:TR,named:!0,tool:e}),a(tk,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(_R,"stepView");function IR(e){return a(Es,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Bm(e.took)}`}):null]})},`call${e.number}`)}s(IR,"callView");function DR(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>_R(o,n,r)):e.kind==="call"?IR(e):e.kind==="thought"||e.
kind==="assistant"?a(Es,{at:e.at,since:n,children:a(Ld,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(DR,"itemView");function nk({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>DR(o,i,n,r))})})}s(nk,"TechnicalChat");var OR=2e3,GR=200,LR=32e3,FR=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function zR(e){let{message:t,notLoaded:n}=Ne(e);return n||e?.code===4007||FR.test(t.trim())}s(zR,"ref\
used");function UR(e,t,n){let[r,o]=K([]),[i,c]=K(!1),l=O(e.call),d=O({key:null,session:null,cursor:null,rows:[]});return l.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),c(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await l.current("session.transcript",{session_id:t,order:"\
oldest",limit:GR,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(zR(y)){c(!0);return}h+=1}!p&&(n||!x)&&(m=setTimeout(g,Math.min(OR*2**h,LR)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(UR,"useChatRows");var rk=[["s\
imple","Simple"],["technical","Technical"]],qR=rk.map(([e])=>e);function ok({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:c,gone:l}=UR(e,t,n),d=ge(()=>Tr(c,n,null,!0),[c,n]),u=d.
find(x=>x.kind==="user")?.at,[p,m]=K("simple"),h=O(null),g=O(!0);return ue(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),l&&!c.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:rk.map(([x,y],b)=>a("button",{...Na(qR,p,b,m,!1),"aria-checked":x===p,onClick:s(
()=>m(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(Z1,{items:d,running:n}):a(nk,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(ok,"LiveChat");async function jR(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(ku,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[c,l]of Object.entries(i.cut))n.cut[c]={...n.cut[c],...l};r=i.next}return n}s(jR,"readStored");function sk({target:e,store:t,batch:n,run:r}){
let o=O(e.call);o.current=e.call;let i=ge(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),l=we({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>jR(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ge(()=>l?Tr(l.messages,!1,null,!0,!0):null,[l]),u=Le(async p=>{let m=await o.current(ku,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:jn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return l&&{items:d,partial:l.partial,
cut:l.cut,seconds:l.seconds,whole:u}}s(sk,"useStoredChat");function WR(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(WR,"clockAt");var HR=s(e=>nn({name:e})[1],"words");function ik({target:e,store:t,batch:n,run:r}){let o=we({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Oh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(ik,"useTimeline");function ak({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:WR(t.at)}),a("span",{children:HR(t.tool)}),t.calls>1?a("small",{children:`×${Gt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Gt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Gt(e.more)} more`}):null]}):null}s(ak,"Timeline");var $R=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],lk=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Gt(n)]),"byUse"),Ns=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Pm({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(Pm,"List");function YR({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Ns,{label:"Time",value:Cs(t)}),a(Ns,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:cl(e.cost?.usd)}),a(Ns,{label:"Model calls",value:Gt(e.calls)}),a(Ns,{label:"Tool calls",value:Gt(e.tool_calls)}),a(Ns,{bad:e.tool_errors>0,label:"Mistakes",value:Gt(e.tool_errors)}),a(Ns,
{label:"Builds",value:Gt(e.builds)}),e.kind?a(Ns,{label:"Made with",value:Xl[e.kind]}):null]})}s(YR,"Facts");function ck({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:c,onBack:l,onPlay:d,refresh:u,
reread:p}){let m=je(),h=fn({call:e.call,store:t,reread:p}),g=ik({target:e,store:t,batch:n.id,run:r}),x=sk({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",A=y??r.live,v=Dn(b),S=s(
async()=>{await h.ask(Ch,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=lk(A?.tools),
N=lk(g?.errors),R=a(ak,{data:g}),E=[r.game?.playable?a(dl,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>ir(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${pn(n)} · ${Yr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Gi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Li,{catalog:i,label:o,marks:c,run:r}),f("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Jd,{run:r}),y?a(Zd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(YR,{numbers:A,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(ok,{
fallback:R,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):R,f("aside",{className:"cs-bm-side",children:[A?a(Pm,{label:"Tokens",rows:$R.map(([C,M])=>[C,Yd(A.tokens?.[M])])}):
null,w.length?a(Pm,{label:"Tools",rows:w}):null,N.length?a(Pm,{label:"Mistakes",rows:N}):null]})]})]})}s(ck,"RunView");var VR=600,QR=new Set(["STORE_CHANGED","FLAG_OFF"]),ul={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},dk=s(e=>Object.keys(ul).find(t=>ul[t].fields.includes(e)),"groupOf"),JR={prompt:null,text:"",models:[],
effort:"high"},Mm=new Map;function ZR(e,t){let n=new Set,r=new Set,o={...JR,...t},i=null,c={...o,problem:i,taken:0,alone:0},l=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,x=0,y=0,b=null,A=s(()=>{c=
{...o,problem:i,taken:g,alone:x},n.forEach(w=>w())},"show"),v=s(w=>{let N=JSON.stringify(o.models);for(let[R,{fields:E}]of Object.entries(ul))r.has(R)||(o={...o,...Object.fromEntries(E.filter(C=>C in w).
map(C=>[C,w[C]]))});g+=JSON.stringify(o.models)===N?0:1},"refresh");async function S(){if(p){m=!0;return}if(u||!l||!r.size)return;let w=[...r],N=Object.fromEntries(w.flatMap(C=>ul[C].fields.map(M=>[M,
o[M]]))),R=[];r.clear(),p=!0,m=!1;try{let C=await l(Dh,{store:e,...N});if(C?.ok){i=null,R=w.filter(G=>!ul[G].kept(C.setup,N));let M=g;v(Object.fromEntries(Object.entries(C.setup).filter(([G])=>!w.includes(
dk(G))))),x=g===M?x:Date.now()}else R=w,QR.has(C?.code)?(u=!0,d()):i=C?.error||"The benchmark could not be saved.";A()}catch{R=w}finally{p=!1,y=Date.now()}let E=r.size>0||m;R.forEach(C=>r.add(C)),E&&S()}
s(S,"send");let k=s(()=>{clearTimeout(b),b=setTimeout(()=>{S()},VR)},"later");return{get:s(()=>c,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(N=>r.add(dk(N))),o={...o,...w},A(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(b),S()},"flush"),reach:s((w,N)=>{l=w,d=N},"reach"),answered:s((w,N)=>{u=!1,!p&&N>y&&(v(w),
A()),r.size&&k()},"answered")}}s(ZR,"makeDraft");function uk(e,t){let n=JSON.stringify([e,t.store]);return Mm.has(n)||Mm.set(n,ZR(t.store,t.setup)),Mm.get(n)}s(uk,"draftFor");var XR=80;function Tm({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(D,{name:"check",size:13}):null},"tick"),r]})}s(Tm,"MenuChoice");function pk({effort:e,onChange:t}){let n=Wp(),r=gr.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Hp,role:"menu",children:gr.map(([i,c])=>a(Tm,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:c},i))}):null]})}s(pk,"EffortMenu");function eu({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:c,off:l=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=Wp(),[g,x]=K(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,A=i||l;_(()=>{h.open||(x(null),m())},[h.open]);let v=s(async R=>{let E=h.opening(),C=await R;E()?C&&h.close():m()},"answered"),S=s((R,E)=>{
v(u(R,E))},"save"),k=s(R=>{h.close(),d(R)},"choose"),w=s((R,E,C)=>f("button",{disabled:E,onClick:C,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),N=g===
null?[n?w("Save changes",A||!r||!o,()=>S(n.name,n.id)):null,w("Save as new",A||!r,()=>x("")),n?w("Delete",A,()=>{v(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:XR,onChange:s(R=>x(R.target.value),"onChange"),onKeyDown:s(R=>{R.key==="Enter"&&g.trim()&&!A&&S(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:A||!g.
trim(),onClick:s(()=>S(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:l,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(D,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:Hp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(R=>a(Tm,{disabled:A,on:R.id===n?.id,onClick:s(()=>k(R.id),"onClick"),children:R.name},R.
id)),a(Tm,{disabled:A,on:!n,onClick:s(()=>k(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),N,c?a("p",{className:"cs-bm-note",role:"alert",children:c},"problem"):null]}):null]})}s(
eu,"SavedMenu");var fk=24,eB=6,hk=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),mk=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function tB({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[c,l]=Ji(e),d=O(null),{providers:u}=t,
p=ge(()=>so(u),[u]),m=ge(()=>new Set(n.map(g=>yr(g.provider,g.model))),[n]),h=Zi(u,c);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Xi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Us(()=>{}):null,onStar:l,picked:s(g=>m.has(yr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:c,starredEmpty:"No starred models."})})}s(tB,"ModelPanel");function nB({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=kt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(hk,{}):a(bn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}s(nB,"ModelChip");function gk({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:c,
reread:l,show:d}){let u=n.lineups??[],{models:p}=o,m=fn({call:c,store:n.store,reread:l}),[h,g]=K(!1),x=O(null),[y,b]=K(null),A=n.lineups!==null&&n.asked>=o.alone,v=A?u.find(M=>y?M.id===y.id:mk(M.models,
p))??null:null;_(()=>{b(null),n.asked<o.alone&&l()},[o.taken]);let S=ge(()=>so(i.providers),[i.providers]),k=s(M=>{let G=p.filter(P=>P.provider!==M.provider||P.model!==M.model);(G.length<p.length||p.length<
fk)&&(b({id:v?.id??null}),r.change({models:G.length<p.length?G:[...p,M]}))},"toggle"),w=s(async(M,G)=>{let P=await m.ask(Kh,{id:G,name:M,models:p});return P&&(d({lineups:P.lineups}),b({id:P.lineup})),
!!P},"save"),N=s(async()=>{let M=await m.ask(Nh,{id:v.id});return M&&(d({lineups:M.lineups}),b({id:null})),!!M},"remove"),R=s(M=>{let G=u.find(P=>P.id===M);b({id:G?.id??null}),G&&r.change({models:G.models})},
"choose"),E=s(M=>S.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),C=s(M=>`${M.provider}:${M.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,eB).map(M=>a("i",{children:a(bn,{className:"cs-bm-chip-mark",letters:E(M),slug:M.
provider})},C(M)))},"marks"):null,p.every(i.available)?null:a(hk,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:h,onOpenChange:g,children:h?f(yt,{className:"cs-bm-sheet",onCloseAutoFocus:s(M=>{M.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(eu,{busy:m.busy,changed:v?!mk(v.models,p):!0,chosen:v,items:u,off:!A,onChoose:R,onClosed:m.forget,onDelete:N,onSave:w,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(nB,{mark:E(M),missing:!i.available(M),onRemove:s(()=>k(M),"onRemove"),pair:M,provider:i.providers.find(G=>G.slug===M.provider)},C(M)))}),a(
tB,{catalog:i,ctx:e,full:p.length>=fk,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(gk,"ModelsBox");var rB=8e3;function bk({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:c}=e,l=fn({call:r,store:e.store,reread:o}),d=c.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let x=t.choices(),y=await l.
ask(Ph,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await l.ask(Bh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=c.find(x=>x.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(eu,{busy:l.busy,changed:d?.text!==n.text,chosen:d,items:c,onChoose:m,onClosed:l.forget,onDelete:p,onSave:u,problem:l.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:rB,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(bk,"PromptBox");function oB({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(c=>c.id===t.prompt&&c.text===t.text),i=s(async()=>{let c={text:t.text,models:t.models,effort:t.effort},l=await n.ask(El,{request:r.requestFor(
JSON.stringify(c)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});l?r.started(l.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}s(oB,"RunBox");function xk({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let c=uk(t.key,n),l=le(c),d=Xd(t),u=fn({call:t.call,
reread:r,store:n.store});return _(()=>c.reach(t.call,r)),_(()=>c.answered(n.setup,n.asked),[c,n.setup,n.asked]),_(()=>()=>c.flush(),[c]),[f("div",{className:"cs-bm-box",children:[a(bk,{call:t.call,draft:l,
kept:c,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(gk,{call:t.call,catalog:d,ctx:e,draft:l,kept:c,reread:r,show:o,state:n,target:t},"models"),a(pk,{effort:l.effort,onChange:s(
p=>c.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(oB,{change:u,draft:l,runs:i,state:n},"run")]},"foot")]},"box"),l.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:l.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(xk,"Setup");function yk(){let e=pe(),t=ut(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Zn;if(pe()!==e)throw new Error(
"The connection changed.");return gt(n,o,i)},"call")}}s(yk,"benchmarkTarget");var vk=2e3,tu="plugin.hermretro.benchmark";function wk({target:e,store:t,open:n}){let r=we({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Ih,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?vk:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=we({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(Th,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?vk:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,c=o.refetch,l=s(()=>{i(),n&&c()},"refresh");_(()=>typeof L.
onEvent=="function"?L.onEvent(tu,l):void 0,[i,c,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:l}}s(wk,"useWatch");var sB=s(()=>pr().replaceAll("-","").slice(0,16),"requestId");function iB({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[c,l]=K(void 0),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),[x,y]=K({}),b=O(
null),[A]=K(()=>Date.now()),v=Xd(t),S=ge(()=>so(v.providers),[v.providers]),{history:k,batch:w,refresh:N}=wk({target:t,store:n.store,open:c?.batch??null}),R=k.data?.ok?k.data.batches:null,E=R?.find(Y=>Y.
state==="running")??null,C=!!R&&k.dataUpdatedAt>=A;_(()=>{c===void 0&&C&&l(E?{batch:E.id}:null)},[c,C,E]);let M=c&&w.data?.ok&&w.data.batch.id===c.batch?w.data.batch:null,G=M&&c.run?M.runs.find(Y=>Y.folder===
c.run):null,P={catalog:v,marks:S,store:n.store,target:t},B=s(Y=>(b.current?.asked!==Y&&(b.current={asked:Y,request:sB()}),b.current.request),"requestFor"),T=s(Y=>{b.current=null,N(),l({batch:Y.id})},"\
started"),z=s(Y=>{l(null),m(Y)},"compare"),F=s(Y=>{l(Q=>Q&&Y.includes(Q.batch)?null:Q),u(Q=>Q&&Y.includes(Q.batch)?null:Q),m(Q=>Q?.some(X=>Y.includes(X))?null:Q)},"close"),I=s(Y=>{N(),F(Y)},"left");_(
()=>typeof L.onEvent=="function"?L.onEvent(tu,Y=>Y?.payload?.deleted&&F(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{R&&!R.length&&g(!1)},[R]);let q=ge(()=>Qd(M?.runs??[],v),[M,v]),W=h?"Al\
l batches":"Benchmark",U=d&&M?.id===d.batch?M.runs.find(Y=>Y.folder===d.run):null,ie=s(Y=>{G1(()=>u(null)),u({batch:M.id,run:Y})},"onPlay");if(U)return a(L1,{...P,back:G?q.get(G.folder):pn(M),batch:M,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:U},`play ${U.folder}`);if(G)return a(ck,{...P,batch:M,label:q.get(G.folder),onBack:s(()=>l({batch:M.id}),"onBack"),onPlay:ie,refresh:N,reread:r,run:G},"run");
if(M)return a(H1,{...P,again:{off:!!E,requestFor:B,started:T},arranged:x.batch===M.id?x:{},back:W,batch:M,ctx:e.ctx,labels:q,onArrange:s(Y=>y(Q=>({...Q.batch===M.id?Q:{},...Y,batch:M.id})),"onArrange"),
onBack:s(()=>l(null),"onBack"),onDeleted:I,onPlay:ie,onRun:s(Y=>l({batch:M.id,run:Y}),"onRun"),refresh:N,reread:r},"batch");if(p&&!c)return a(Q1,{...P,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(c){let Y=w.data?.error||w.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${W}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(rt,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&R?.length?a(O1,{batches:R,onBack:s(()=>g(!1),"onBack"),onCompare:z,onDeleted:I,onOpen:s(
Y=>l({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(uo,{id:"platformer"},"level"),i,a(xk,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:C,
running:!!E,requestFor:B,started:T,refresh:N}},"setup"),R?.length?a(D1,{batches:R,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>l({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(iB,"Views");var _m=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function kk({shell:e}){let t=je(),n=yk(),r=[$,"benchmark",n.key],o=we({queryKey:r,queryFn:s(async()=>{let l=Date.now();return{...await n.call(wh),asked:l}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),c=o.refetch;if(_(()=>typeof L.onEvent=="function"?L.onEvent(tu,l=>l?.payload?.
reset&&void c()):void 0,[c]),o.data?.ok){let l=o.data.store;return _m(a(iB,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===l?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?_m([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):_m([i,a(rt,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(kk,"Benchmark");var Ak=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${Z};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${Z};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${Z}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${Z};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${Z};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${Z}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var Sk=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${Z};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${Z};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${He};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${Z}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${Z};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${Z};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Ek=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${Z};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${Z};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${Z};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${Z};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${Z};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var aB="96px",lB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",cB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",Ck=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${lB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${cB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${aB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${Z};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var Nk={id:"benchmark",label:"Benchmark",Page:kk,pad:"flush",css:[Ak,Ck,Sk,Ek],flag:"benchmark"};var Im=[i1,Jy,f1,S1,Nk];var Kk=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),Rk=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var Bk=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function nu(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(nu,"rngOf");var Ct=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),on=32;function Pk(e){let t=Math.ceil(e.W/on)+1,n=Math.ceil((e.H+64)/on)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,c)=>{let l=Math.max(0,Math.
floor(c.x/on)),d=Math.min(t-1,Math.floor((c.x+c.w)/on)),u=Math.max(0,Math.floor((c.y+64)/on)),p=Math.min(n-1,Math.floor((c.y+c.h+64)/on));for(let m=u;m<=p;m++)for(let h=l;h<=d;h++)i[m*t+h].push(c)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(Pk,"indexColliders");function Ks(e,t,n,r){let o=[],i=++e.stamp,c=Math.
max(0,Math.floor((n.x-8)/on)),l=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/on)),d=Math.max(0,Math.floor((n.y-8+64)/on)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/on));for(let p=d;p<=u;p++)for(let m=c;m<=
l;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(Ks,"near");function sn(e,t,n,r=.25){let o=null,i=null,c=!1;t.vy=Math.min(t.vy+r,5);let l=e.sGrid?
Ks(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Ks(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of l)Ct(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,c=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,c=!0));t.x<0&&(t.x=0,c=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,c=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of l)Ct(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:c}}s(sn,"physStep");function Mk(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of Ks(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of Ks(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(Mk,"solidAt");var Rs=2,Tk=1e3/60,dB=150,uB=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function pB(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/Rs),Math.ceil((i.right-n.left)/Rs)])}return r}s(pB,"flatSpans");function _k({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:c,setTimer:l,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,A="",v="",
S="",k=null,w=null,N=null,R=0,E=null,C=null,M=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Rs}px`);let G=s(()=>{k!==null&&c(k),k=null,N=null},"pause"),P=s(W=>{if(k=null,g()||
M()){G();return}R+=Math.min(100,W-(N??W)),N=W;let U=0;for(;R>=Tk&&U<4;)b.step(),R-=Tk,U++;U&&b.render(),k=i(P)},"frame"),B=s(()=>{if(w=null,g())return;let W={width:e.offsetWidth,height:e.offsetHeight};
if(W.width<40||W.height<40){G();return}let U=Math.ceil(W.width/Rs),ie=Math.ceil(W.height/Rs),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=pB(e,t),X=JSON.stringify(Q),oe=nc(e,p),te=uB(oe.rgb);if(oe.
css!==S&&e.style.setProperty("--cs-at-bg",oe.css),S=oe.css,!b||b.W!==U||b.H!==ie||A!==X){let ce=b;if(b=n(o),b.build(U,ie,{flat:Q}),A=X,t.style.width=`${U*Rs}px`,t.style.height=`${ie*Rs}px`,b.attach(t,
te),M())for(let de=0;de<90;de++)b.step();ce&&Object.assign(b,{score:ce.score,coinsGot:ce.coinsGot}),(Y||ce?.arriving)&&(b.arrive(),b.arriving=Y),b.render()}else v!==te&&(b.setPalette(te),b.render());!!b.
arriving!==Y&&(Y&&b.arrive(),b.arriving=Y,b.render()),v=te,!M()&&k===null&&(k=i(P))},"sync"),T=s((W,U=!b)=>{g()||w!==null||E||(U?E=u(()=>{E=null,B()}):w=l(B,W))},"schedule"),z=s(()=>{E?.(),E=null,w!==
null&&d(w),w=null},"cancelSync"),F=s(()=>{(g()||M())&&G(),!E&&(z(),T(0))},"motionChanged"),I=s(()=>{if(g())G(),e.style.removeProperty("--cs-at-bg"),S="",C?.(),C=null;else if(!C){let W=m("data-at-flat",
()=>T(dB)),U=y(()=>T(0));C=s(()=>{W(),U()},"unwatchPage")}z(),T(0,!0)},"visibilityChanged"),q=x(I);return h?.addEventListener("change",F),I(),()=>{G(),z(),C?.(),q(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",F)}}s(_k,"runAttract");function Dk(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let c=0;for(;c<e.cols;){let l=e.at(c,i);if(n(l)&&!n(e.at(c,i-1))){let d=c;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:c*24,x1:(d+1)*24,y:e.oy+i*24}),c=d+1}else c++}}let r=[];for(let i of t){let c=Math.max(0,i.x0),l=Math.min(e.W,i.x1);l-c>=12&&r.push({...i,x0:c,x1:l})}let o=[];for(let i of r)for(let c of fB(
e,i))c.id=o.length,o.push(c);e.surfaces=o}s(Dk,"buildSurfaces");function fB(e,t){let n=s(l=>{let d={x:l-10/2,y:t.y-28,w:10,h:28-.5};for(let u of Ks(e,e.sGrid,d))if(Ct(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],c=null;for(let l=Math.ceil(r);l<=o+1;l++){let d=l<=o&&n(l);d&&c===null&&(c=l),!d&&c!==null&&(l-1-c>=2&&i.push({...t,x0:Math.max(t.x0,c-
4),x1:Math.min(t.x1,l-1+4),l:c,r:l-1}),c=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(fB,"standRuns");function mB(e,t){let n=s((i,c)=>{let l={x:i-10/
2,y:c-28,w:10,h:28-.5};for(let d of Ks(e,e.sGrid,l))if(Ct(l,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;
for(;o>=r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(mB,"trimSpan");function Ps(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(Ps,"surfaceAt");function Vr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},c=r!=="walk",l=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=sn(e,i,l>0||!1,.25);if(l>0&&l--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!c){if(h===0)return null;continue}if(p===0)continue;return{s:Ps(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}c=!0}return null}s(Vr,"simulate");function Ok(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let c=0;c<200;c++){let l=o.x+10/2;o.vx=Math.abs(r-l)>1.2?Math.sign(r-l)*1.4:0;let d=sn(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
c>0)return d.ground.mover?null:i}return null}s(Ok,"trail");function Om(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let c=sn(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(c.ground)return c.ground.mover?null:Ps(e,r.x+10/2,r.y+28)}return null}s(Om,"landsFrom");var Ik=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Gk(e,t){let n=new Map,r=s((l,d,u,p)=>{if(!l||!l.s||l.s===t)return;let m=l.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(l.s.id);(!h||m<h.cost)&&n.set(l.s.id,{to:l.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let l=t.l+i;l<t.r-6;l+=i)o.add(Math.round(l));let c=e.oneways.some(l=>!l.mover&&Math.abs(l.y-t.y)<.5&&l.x<=t.x0+1&&l.
x+l.w>=t.x1-1);for(let l of o){for(let d of Ik)r(Vr(e,l,t.y,"jump",l+d),l,l+d,"jump");for(let d of Ik)r(Vr(e,l,t.y,"djump",l+d),l,l+d,"djump");if(c)for(let d of[-21,0,21])r(Vr(e,l,t.y,"through",l+d),l,
l+d,"through")}for(let[l,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Vr(e,l,t.y,"walk",l+d*u),l,l+d*u,"walk");return[...n.values()]}s(Gk,"edgesFor");function ou(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(ou,"withoutMovers");function Lk(e){ou(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Gk(e,t))})}s(Lk,"buildEdges");function Fk(e,t){let n=e.surfaces.filter(l=>Math.abs(l.y-e.groundY)<1),r=s(()=>{let l=new Set;for(let d of n)if(!l.has(d.id))for(let u of Ms(e,d.id).dist.keys())l.add(
u);return l},"reach"),o=s(l=>Math.round((l-e.oy)/24),"rowOf"),i=new Set,c=0;for(let l=0;l<90;l++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,N)=>N.y-w.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((w,N)=>{if(w>=e.gTop-1||N<0||N+2>=e.cols)return!1;for(let R=N;R<N+3;R++)if(!t(R,w)||e.at(R,w)!==0||e.at(R,w-1)!==0||e.at(R,w-2)!==0||e.
at(R,w+1)!==0||R>0&&e.at(R-1,w)!==0&&R===N||e.at(R+1,w)!==0&&R===N+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let N of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+w,N)){x={r:m+w,c:N};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:A}=x;for(let w=A;w<A+3;w++)e.grid[b*e.cols+w]=5;let v={x:A*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let S=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/on));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/on));w++)for(let N=Math.max(0,Math.floor(v.x/on));N<=Math.min(S-1,Math.floor((v.x+v.w)/on));N++)e.oGrid[w*S+N].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!mB(e,k)){i.add(p.id);continue}e.surfaces.push(k),ou(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,Gk(e,w))}),c++}return c}s(Fk,"connect");function Ms(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,c=1/0;for(let[l,d]of n)!o.has(l)&&d<c&&(c=d,i=l);if(i===null)break;o.add(
i);for(let l of e.edges.get(i)||[]){let d=c+l.cost;d<(n.get(l.to)??1/0)&&(n.set(l.to,d),r.set(l.to,{from:i,e:l}))}}return{dist:n,prev:r}}s(Ms,"shortest");function zk(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let c=e.prev.get(r);if(!c)return null;o=c.e,r=c.from}return o}s(zk,"firstEdge");function Uk(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(Ct({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Ct({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),c=n*r>38e4?56:42,l=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<c),"crowded"),d=s((x,y)=>{let b=[];for(let A of x){
let v={x:A.x,y:A.y,w:12,h:16};if(i(v)||l(v))return null;b.push(A)}for(let A of b)y&&(A.arc=y),e.coinSpots.push(A);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));ou(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=y.y+4).sort(()=>t()-.5);for(let A of b){
let v=Ok(e,A.tx,y.y,A.lx);if(!v)continue;let S=[],k=null;for(let C of v)(!k||Math.hypot(C.x-k.x,C.y-k.y)>=30)&&(S.push({x:Math.round(C.x)-6,y:Math.round(C.y)-8}),k=C);let w=S.slice(1,-1).filter(C=>!i(
{x:C.x,y:C.y,w:12,h:16}));if(w.length<3)continue;let N=Math.floor((w.length-Math.min(4,w.length))/2),R={from:x,to:A.to,tx:A.tx,lx:A.lx,coins:[]},E=d(w.slice(N,N+Math.min(4,w.length)),R);if(E){R.coins=
E,e.arcs.push(R);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&h[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of h)x.sort(()=>t()-
.5);let g=[];for(let x=0;h.some(y=>y.length);x++){let y=h[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(A=>A.from===x.id||A.to===x.id)&&t()<(c<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let A=0;A<y&&e.coinSpots.length<m;A++){let v=x.l+A*b,S=v+b,k=S-v>=90&&t()<.6?3:2,w=30,N=t()<.25?52:0,R=(k-1)*w,E=v+R/2+t()*Math.max(
0,S-v-R);d(Array.from({length:k},(C,M)=>({x:Math.round(E+(M-(k-1)/2)*w)-6,y:x.y-22-N})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let S of e.surfaces)
x.x+6>=S.l-1&&x.x+6<=S.r+1&&S.y>=x.y+16&&(!b||S.y<b.y)&&(b=S);if(!b)return!1;let A={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(Ct(A,y))return!0;let v={...A,vy:-6.6};for(let S=0;S<90;S++){if(sn(e,v,
!1),Ct(v,y))return!0;if(v.vy===0&&S>2)break}return!1})}s(Uk,"placeCoins");function qk(e,t,n,{flat:r=[]}={}){let o=nu(n),i=Math.ceil(e/24),c=Math.max(4,Math.floor(t/24)),l=t-c*24,d=new Uint8Array(i*c),u=s((P,B)=>P<0||P>=i||B<0||B>=c?0:d[B*i+P],"at"),p=s((P,B,T)=>{P>=0&&P<i&&
B>=0&&B<c&&(d[B*i+P]=T)},"set"),m=s(P=>l+P*24,"cellY"),h=s((P,B)=>B>=1,"free"),g=c-2;for(let P=0;P<i;P++)p(P,g,1),p(P,g+1,2);let x=new Uint8Array(i),y=s((P,B)=>{for(let T=Math.max(0,P);T<=Math.min(i-1,
B);T++)x[T]=1},"claim"),b=s((P,B)=>{for(let T=P;T<=B;T++)if(T<2||T>i-3||x[T])return!1;return!0},"open"),A=[],v=s((P,B,T)=>{for(let z=1;z<=T;z++)p(P,g-z,6),p(P+1,g-z,6);A.push({c:P,dir:B,h:T,x:P*24,y:m(
g-T),timer:60+Math.floor(o()*300)}),y(P-1,P+2)},"pipe");for(let[P,B]of r)y(Math.floor(P/24)-1,Math.ceil(B/24));if(i>=10&&c>=6){!x[1]&&!x[2]&&(v(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let B=0;B<P*3&&A.length<2+P;B++){let T=4+Math.floor(o()*(i-8));b(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let S=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let B=0;B<P*6&&S.length<
P;B++){let z=3+Math.floor(o()*(i-6-2));if(b(z-2,z+2+1)){for(let F=z;F<z+2;F++)p(F,g,0),p(F,g+1,0);S.push({c0:z,c1:z+2-1}),y(z-2,z+2+1)}}}if(c>=9){let P=Math.floor(i/22);for(let B=0,T=0;B<P*6&&T<P;B++){
let z=2+Math.floor(o()*2),F=3+Math.floor(o()*(i-6-2*z));if(b(F-1,F+2*z)){for(let I=0;I<z;I++)for(let q=0;q<=I;q++)p(F+I,g-1-q,8),p(F+2*z-1-I,g-1-q,8);y(F-1,F+2*z),T++}}}if(c>=18){let P=Math.floor(i/30);
for(let B=0,T=0;B<P*8&&T<P;B++){let z=4+Math.floor(o()*Math.min(6,c/4)),F=4+Math.floor(o()*(i-9)),I=b(F-1,F+2);for(let q=1;q<=z+2&&I;q++)for(let W=F-1;W<=F+2;W++)(!h(W,g-q)||u(W,g-q)!==0)&&(I=!1);if(I){
for(let q=1;q<=z;q++)p(F,g-q,8),p(F+1,g-q,8);p(F-1,g-z,5),p(F+2,g-z,5),y(F-1,F+2),T++}}}let k=[],w=s((P,B,T=3)=>{for(let z=0;z<=T;z++)if(u(P,B+z)!==0&&z>0)return!1;return u(P,B)===0},"clear");{let P=[];
for(let B=g-3;B>=1;B-=3)P.push(B);P[P.length-1]>1&&P.push(1),P.forEach((B,T)=>{let z=T===P.length-1,F=(T%2?0:3)+Math.floor(o()*2),I="";for(;F<i;){let q=z?3+Math.floor(o()*3):3+Math.floor(o()*2),W=[];for(let te=F;te<
Math.min(i,F+q);te++)W.push(te);let U=s(te=>u(te,B-1)===0&&(B<2||u(te,B-2)===0),"head"),ie=W.filter(te=>h(te,B)&&u(te,B)===0&&U(te)&&w(te,B,2)),Y=W.filter(te=>h(te,B)&&u(te,B)===0&&U(te)&&w(te,B,2)),Q=o();
(z||T===0)&&(Q=0);let X=Q<.52?"ledge":Q<.84?"brick":"qline";X===I&&X!=="ledge"&&(X="ledge"),X==="island"&&(B>g-4||Y.length<3||Y.some(te=>!h(te,B+1)||u(te,B+1)!==0))&&(X="ledge"),(X==="brick"||X==="qli\
ne")&&Y.length<3&&(X="ledge");let oe=!1;if(X==="ledge")for(let te of ie)p(te,B,5),oe=!0;else if(X==="brick"){for(let ce of Y)p(ce,B,3);let te=Y[1+Math.floor(o()*(Y.length-2))];p(te,B,4),oe=!0}else if(X===
"island"){for(let te of Y)p(te,B,1),p(te,B+1,2);oe=!0}else{for(let te=0;te<Y.length;te+=2)p(Y[te],B,4);oe=!0}oe&&(I=X),F+=q+(oe?2+Math.floor(o()*2):1)}})}let N=[];if(e>=300&&c>=8)for(let P of[1,-1]){let B=Math.
max(4,Math.floor(i/4)),T=[];for(let I=3;I<g-3;I++)for(let q=0;q<B;q++){let W=P>0?i-1-q:q;(u(W,I)===5||u(W,I)===3)&&u(W,I-1)===0&&u(W-P,I-1)===0&&h(W,I-1)&&T.push([W,I])}if(!T.length)continue;let[z,F]=T[Math.
floor(o()*T.length)];p(z,F-1,7),N.push({c:z,r:F-1,x:z*24,y:m(F-1),timer:100+Math.floor(o()*200),dir:-P})}let R=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(u(P,g)===1&&u(P,g-1)===0&&u(P+1,g-1)===0){R={x:P*
24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let P of S){let B=g-3,T=P.c0*24-40,z=(P.c1+1)*24-8+48;for(let F=Math.floor(T/24)-1;F<=Math.ceil(z/24);F++)for(let I of[B,B-1])u(F,I)===5&&p(F,I,0);for(let F=Math.
floor(T/24)-2;F<=Math.ceil(z/24)+1;F++)for(let I of[B-2,B-3])(u(F,I)===3||u(F,I)===4)&&p(F,I,5)}let E=[],C=[];for(let P=0;P<c;P++){let B=0;for(;B<i;){let T=u(B,P);if(T===1||T===2||T===3||T===6||T===7||
T===8){let z=B;for(;z+1<i&&[1,2,3,6,7,8].includes(u(z+1,P));)z++;E.push({x:B*24,y:m(P),w:(z-B+1)*24,h:24,kind:"tile"}),B=z+1}else if(T===4){let z={c:B,r:P,x:B*24,y:m(P),active:!0,bump:0,reset:0};k.push(
z),E.push({x:z.x,y:z.y,w:24,h:24,kind:"block",ref:z}),B++}else if(T===5){let z=B;for(;z+1<i&&u(z+1,P)===5;)z++;C.push({x:B*24,y:m(P),w:(z-B+1)*24,h:8,kind:"ledge"}),B=z+1}else B++}}let M=[];for(let P of S){
let B=m(g-3);if(B<48)continue;let T=P.c0*24-40,z=(P.c1+1)*24-8,F={x:T,y:B,w:48,h:8,x0:T,x1:z,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(F),C.push(F)}let G={W:e,H:t,cols:i,rows:c,oy:l,gTop:g,grid:d,
at:u,solids:E,oneways:C,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:S,movers:M,cannons:N,flag:R,rng:o,groundY:m(g)};Pk(G),Dk(G),Lk(G),G.steps=Fk(G,h),Uk(G,o),G.decos=[];for(let P=0;P<i;P++){if(u(P,
g)!==1||u(P,g-1)!==0)continue;let B=o();B<.22?G.decos.push({type:"bush",x:P*24,y:G.groundY}):B<.36?G.decos.push({type:"flower",x:P*24+4,y:G.groundY,ph:Math.floor(o()*60)}):B<.42&&G.decos.push({type:"t\
ree",x:P*24,y:G.groundY})}return G}s(qk,"buildLevel");var jk={pickGoal(e){let t=this.L,n=this.girl,r=Ms(t,e.id),o=[],i=s((m,h,g)=>{let x=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),c=this.coinsLeft(),
l=c.all?1-c.n/c.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*l),cost:g,far:l>.5})}for(let m of t.arcs){let h=m.live.filter(x=>x.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*l),cost:g,far:l>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let x=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(x?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,c={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},l=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!l&&p>0&&c.vy>=-.5&&(c.vy=-5.2,l=!0);let m=c.x+10/2;c.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=c.y+28,g=sn(i,c,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&Ct(c,u)){if(!(r.stompable&&c.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,y=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Ct(c,y))&&!!Ps(i,c.x+10/2,c.y+28)}if(c.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let c=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),l=c(0);if(Math.abs(l.x+10-r)<160&&l.y>o-170&&l.y<o+20&&!this.safeJump(r,o,e,{...l,w:20,h:12,path:c,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Om(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Om(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),c=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||c&&Math.abs(o-t)<32){let l=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+l,alt:[o+l,o+r.vx*22,o+l*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let l=e.ground.mover?null:Ps(this.L,t,n),d=e.
ground.mover?"mover":l?l.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?Ps(this.L,t,n):null;if(!o){for(let l of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Vr(this.L,t,n,l,t+d);if(u&&u.s){this.startExec(l,t+d);return}}return}let i=Ms(this.L,o.id),c=this.L.surfaces.filter(l=>i.dist.has(l.id)&&Math.hypot((l.l+l.r)/2-t,l.
y-n)>160);if(c.length){let l=c[Math.floor(this.rng()*c.length)];e.goal={kind:"wander",s:l,x:(l.l+l.r)/2,jump:!1,w:1,cost:i.dist.get(l.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let l=e.exec;l.t++,!l.dj&&!e.ground&&e.vy>=-.5&&(l.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(l.target-r)>1.2?Math.sign(l.target-r):0,e.ground||(l.left=!0),(e.ground&&l.left&&l.t>1||l.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let l=e.ground.mover?null:Ps(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Vr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(l?l.l:r,Math.min(l?l.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(l){
e.seen.set(l.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(l);let p=e.goal;if(p)if(p.s.id===l.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==l.id&&(e.paths=Ms(t,l.id),e.pathsFrom=l.id);let m=zk(
e.paths,l.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let x of h){let y=Vr(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
m*40,-m*40,m*70,-m*70]){let y=Vr(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=sn(t,e,e.through>0);e.through>0&&e.
through--;let c=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&c&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(c||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&c&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let l of this.coins)l.on&&Ct(e,l)&&(l.on=!1,this.coinsGot++,this.score+=100,this.sparkle(l.x,l.y),this.lastCoin=this.frame);if(!this.coins.some(l=>l.pending)){let{n:l,
all:d}=this.coinsLeft();d&&l<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let l of this.items)Ct(e,l)&&(l.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,l.x,l.y-6),this.sparkle(l.x+4,l.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var hB=[-1,1],gB=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],bB={bug:[20,15],spiny:[20,14],blob:[18,13]},Wk={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let c=0;c<80;c++){let l=sn(t,o,!1);if(l.wall)break;if(l.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=sn(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(c=>Math.abs(c.x-i.x-14)<40&&Math.abs(c.y-i.y)<28))){let c=n(),l=c<.5?
"bug":c<.75?"spiny":"blob",d=bB[l];this.enemies.push({kind:l,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(l==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:l==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(c=>c.x1-c.x0>=72&&c.y<e.groundY-1);if(i.length){let c=i[Math.
floor(n()*i.length)],l={x:c.x0,w:c.x1-c.x0};this.enemies.push({kind:"bug",x:l.x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let c=i.
kind==="blob"?i.res:sn(e,i,!1);if(c.wall&&i.t>500&&e.pipes.some(l=>i.y+i.h>l.y&&i.y<l.y+l.h*24&&(i.vx>0?Math.abs(i.x+i.w-l.x)<3:Math.abs(i.x-l.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(c.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&c.ground&&Math.abs(i.y+i.h-e.groundY)<1){let l=i.vx>0?i.x+i.w:i.x;l>e.tunnel.x0&&l<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(c.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let l=i.vx>0?i.x+i.w+1:i.x-1;Mk(e,l,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Ct(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let c=i+1;c<this.enemies.length;c++){let l=this.enemies[i],d=this.enemies[c];
if(l.state!=="walk"||d.state!=="walk"||!Ct(l,d)||Math.abs(l.y-d.y)>3)continue;let u=Math.sign(l.x-d.x)||1;l.vx=Math.abs(l.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let c={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};Ct(t,c)&&(t.vy>0&&t.y+28-c.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,c.x,c.y),this.sparkle(c.x+4,c.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,c.x,c.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,Ct(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of hB)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of gB)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Hk={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},su={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Hk,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Hk,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var xB=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Gm=xB.map(e=>[...e].reverse().join("")),yB=22,iu=12,au=15,Lm=s(([e,t])=>[yB-1-e,t],"ngM"),Fm={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Lm),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Lm),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Lm)},$k=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],vB={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Qk(){return Array.from({length:40},()=>Array(30).fill("."))}s(Qk,"ngGrid");function Qr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Qr,"ngPut");function fl(e,t,n,r){t.forEach((o,i)=>{for(let c=0;c<o.length;c++)o[c]!=="."&&Qr(e,n+c,r+i,o[c])})}s(fl,"ngStamp");function zm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let c=Math.abs(r-t),l=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=c+l;for(;Qr(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=l&&(p+=l,t+=d),m<=c&&(p+=c,n+=u)}}s(zm,"ngLine");function ml(e,t,n,r,o,i){
zm(e,t,n,r,o,i),zm(e,t+1,n,r+1,o,i)}s(ml,"ngThick");var lu=s(e=>e*Math.PI/180,"ngRad");function Yk(e,t,n,r,o,i){let c=e+Math.sin(lu(n))*o,l=t+Math.cos(lu(n))*o,d=n+r;return{kx:c,ky:l,ex:c+Math.sin(lu(
d))*i,ey:l+Math.cos(lu(d))*i}}s(Yk,"ngLimb");function Jk(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Jk,"ngOutline");function cu(e,t,n=()=>!0){let r=Qk();t(r),Jk(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(cu,"n\
gLayer");var Ts={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Vk(e){let t=Qk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),c=["b","f"].map(E=>{let[C,M]=e.legs[E];return{k:E,...Yk(n+(E==="f"?1:-2),i,C,-M,
r,o)}}),l=e.lift==null?38-Math.max(...c.map(E=>E.ey)):-e.lift;i+=l;for(let E of c)E.ky+=l,E.ey+=l;let d=e.lean||0,u=i-2,p=u-$k.length,m=p+1,h=n-iu+d,g=p-Gm.length+1+(e.lag||0),x=s(E=>{let C=n+d+(E==="\
f"?Ts.dx:-Ts.dx),[M,G]=e.arms[E];return{sx:C,...Yk(C,m+1,M,G,Ts.upper,Ts.fore)}},"arm"),y=s((E,C)=>{let M=Ts.thick?ml:zm,G=Ts.ink||"W";M(E,C.sx,m+1,C.kx,C.ky,G),M(E,C.kx,C.ky,C.ex,C.ey,G),Ts.hand&&Qr(
E,C.ex,C.ey+1,"W")},"drawArm"),b=s((E,C,M)=>{let G=Math.round(C.ex),P=Math.round(C.ey)+1;for(let B=-1;B<=(M?2:1);B++)Qr(E,G+B,P,"K");Qr(E,G,P-1,"K"),Qr(E,G+1,P-1,"K")},"shoe"),A=Gm.slice(au),v=A.map(E=>E.
slice(0,iu-1)),S=A.map(E=>".".repeat(iu-1)+E.slice(iu-1));fl(t,v,h,g+au);let k=x("b");cu(t,E=>y(E,k));let w=c[0];cu(t,E=>{ml(E,n-2,i,w.kx,w.ky,"W"),ml(E,w.kx,w.ky,w.ex,w.ey,"W")}),b(t,w,!1),fl(t,vB[e.
skirt||"still"],n-6,u),fl(t,$k,n-5+d,p);let N=c[1];if(cu(t,E=>{ml(E,n+1,i+1,N.kx,N.ky,"W"),ml(E,N.kx,N.ky,N.ex,N.ey,"W")},(E,C,M)=>!(M==="K"&&C<i+1)),b(t,N,!0),fl(t,Gm.slice(0,au),h,g),fl(t,S,h,g+au),
e.blink)for(let[E,C]of Fm.open)Qr(t,h+E,g+C,"W");if(e.eyes==="x"){for(let[E,C]of Fm.hurtW)Qr(t,h+E,g+C,"W");for(let[E,C]of Fm.hurtK)Qr(t,h+E,g+C,"K")}let R=x("f");return cu(t,E=>y(E,R)),Jk(t),t.map(E=>E.
join(""))}s(Vk,"ngDraw");var wB=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Zk(){let e={};for(let[t,n]of Object.entries(wB))e[t]=Array.isArray(n)?n.
map(Vk):Vk(n);return e}s(Zk,"ngFrames");var Xk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],eA=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],tA=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Um=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],nA=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],rA=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],qm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],oA=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var sA=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],iA=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],aA=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],lA=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],cA=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],dA=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Xr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Xr,"canvas");function Zr(e,t){let n=Xr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let c=0;c<
o.length;c++){let l=o[c];l!=="."&&t[l]&&(r.fillStyle=t[l],r.fillRect(c,i,1,1))}}),n}s(Zr,"sprite");function kB(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
c=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),l=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!c(u,d)&&(c(u-1,d)||c(u+1,d)||c(u,d-1)||c(u,d+1))&&l.push([u,d]);n.fillStyle=t;for(let[d,u]of l)
n.fillRect(d,u,1,1);return e}s(kB,"outlined");function Jr(e,t){let n=Zr(e,t);return[n,uA(n)]}s(Jr,"pair");function uA(e){let t=Xr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(uA,"flipped");var AB=Zk();function pA(e){let t=su[e],n=s((i,c)=>{let l=i[0].length+2,d=Zr([".".repeat(l),...i.map(u=>"."+u+"."),".".repeat(l)],c);return t.girlLine&&
kB(d,t.girlLine),[d,uA(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(AB).map(([c,l])=>[c,Array.isArray(l[0])?l.map(d=>n(d,i)):n(l,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:sA.map(i=>Jr(i,t.bug)),bugFlat:Jr(iA,t.bug),spiny:aA.map(i=>Jr(i,t.spiny)),blob:lA.map(i=>Jr(i,t.blob)),blobFlat:Jr(cA,t.blob),bat:dA.map(i=>Jr(i,t.bat)),bullet:Jr(eA,t.bullet),cannon:Jr(
nA,t.cannon),coin:Xk.map(i=>Zr(i,t.coin)),coinHud:Zr(rA,t.coin),wing:Jr(tA,t.wing),heart:Zr(qm,{K:t.hud[0],R:t.hud[2]}),heartOff:Zr(qm,{K:t.hud[0],R:t.hud[4]}),spark:oA.map(i=>Zr(i,{W:t.spark})),q:Zr(
Um,{K:t.block[3]}),qHi:Zr(Um,{K:t.block[2]})}}s(pA,"makeSprites");var SB={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},EB={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},hl=new Map;function fA(e,t){return hl.has(e)||(hl.size>300&&hl.clear(),hl.set(e,t())),
hl.get(e)}s(fA,"remember");function du(e,t){return fA(`t|${e}|${t}`,()=>{let n=Xr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(SB[o]?.split(" ")||[]).forEach((l,d)=>{
for(let u=0;u<5;u++)l[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(du,"pixelText");function mA(e,t){return fA(`s|${e}|${t}`,()=>{let n=Xr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=EB[e[o]];if(i)for(let c=0;c<15;c++){if(i[c]!=="1")continue;let l=o*4+c%3+1,d=Math.floor(c/3)+1;r.fillStyle="#000",r.fillRect(l+1,d+1,1,1),r.fillStyle=t,r.fillRect(l,d,1,1)}}return n})}s(mA,"smal\
lText");function hA(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let c=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,c,o+2),c+=9;c+=6,t.drawImage(i.coinHud,c,o+1),c+=10;let l=du("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(l,c,o+2),c+=l.width+6;let d=du("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=du("DEMO PLAY",n.hud[3]),p=du("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>c+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
c+14+p.width<h-12&&t.drawImage(p,c+14,o+2)}s(hA,"drawHud");var CB=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),NB=[[3,3],[20,3],[3,20],[20,20]],KB=[[4,4],[19,4],[4,19],[19,19]],RB=[0,0,1,2,3],BB=[-6,-2,2,6],PB=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],gA={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=su[e],this.spr=pA(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Xr(t,n+2),i=o.getContext("2d");for(let c=0;c<n+2;c++)for(let l=0;l<t;l++){if(!(r.some(p=>(l-p.cx)**2+(c-
p.cy)**2<=p.r*p.r)&&c<=n))continue;let u=!r.some(p=>(l-p.cx)**2+(c-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||c>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(l,c,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Xr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(CB);for(let y=0;y<r;y++){let b=y/r*h,A=Math.min(
h-1,Math.floor(b)),v=b-A;for(let S=0;S<n;S++){let k=A;A<h-1&&v>.78&&(k=(S+y)%2===0?A+1:A),A<h-1&&v>.9&&(k=A+1-((S+y*3)%4===0?1:0));let w=(y*n+S)*4,N=x[k];g.data[w]=N[0],g.data[w+1]=N[1],g.data[w+2]=N[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let v=-9;v<=9;v++)v*v+A*A<=81&&(v+4)**2+(A-2)**2>40&&i.fillRect(y+v,b+A,1,1)}}this.stars=[];let c=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):c.push(y)}}let l=e.groundY,d=s((h,g,x,y,b,A)=>{i.fillStyle=A;for(let v=0;v<n;v++){let S=Math.round(g+h*(.5+.5*Math.sin(v*x+b))+h*.35*Math.sin(v*y+b*2));i.fillRect(v,l-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),c.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of c)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Xr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let x=e.at(g,h),y=g*24,b=e.oy+h*24;x===1?this.drawGround(p,y,b,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,h)!==5,e.at(g+1,h)!==5):x===8&&this.drawStone(p,y,b)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let l of this.stars){let d=(o+l.ph)%l.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
l.lvl?n.cloud[1]:i,e.fillRect(l.x,l.y,1,1),u&&l.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.
clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),
t.flag){let l=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],l+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
l+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],l+u,d+p-1,1,1)}e.drawImage(this.spr.q,l+5,d+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let d=l.
x0;d<l.x1+l.w;d+=6)e.fillRect(Math.round(d),l.y+12,2,1)}for(let l of t.blocks){let d=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,d,24,24),this.px(
e,n.block[0],l.x+1,d+1,22,22),this.px(e,n.block[2],l.x+1,d+1,22,1),this.px(e,n.block[2],l.x+1,d+1,1,22),this.px(e,n.block[1],l.x+1,d+24-2,22,1),this.px(e,n.block[1],l.x+24-2,d+1,1,22);for(let[p,m]of NB)
this.px(e,n.block[3],l.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,l.x+7,d+5)}else{this.px(e,n.used[1],l.x,d,24,24),this.px(e,n.used[0],l.x+1,d+1,22,22);for(let[u,p]of KB)this.px(e,n.used[1],
l.x+u,d+p,2,2)}}for(let l of t.pits){let d=l.c0*24,u=(l.c1-l.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let d=o+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.
px(e,n.deco[2],l.x+2+d,l.y-10,5,4),this.px(e,n.deco[2],l.x+3+d,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+d,l.y-9,1,2)}for(let l of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(
l.y)-d)}for(let l of this.coins){if(!l.on||l.loose&&l.life<120&&o&4)continue;let d=RB[(o+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state===
"emerge"||l.state==="leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let d=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(d))}
for(let l of this.bullets)e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let c=this.girl;if(this.arriving){let l=c.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(l+42*Math.cos(u)-6),Math.round(c.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(c.y+28+2),36,2)}if(!(c.inv>0&&o&4&&c.power<=
0)){let d=c.stun>0||c.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:c.stun>0?u=d.hurt:c.ground?c.cheerT>0?u=d.cheer[c.cheerT>>3&1]:c.landT>0?u=d.land:c.skidT>0&&c.vx!==0?u=d.skid:
c.vx!==0?u=d.run[Math.floor((c.dist||0)/3)%8]:u=c.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=c.vy<-1.6?d.jumpUp:c.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=c.spin>0&&!c.ground&&(c.spin>>2)%2?-c.face:c.face;c.spin>
0&&!c.stun&&!c.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(c.x+10/2-m.width/2),Math.round(c.y+28-m.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(mA(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];
let d=l.t<7?2:1;e.fillRect(Math.round(l.x),Math.round(l.y)-d,d,d)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];
for(let d of BB)e.fillRect(Math.round(l.x+d*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||hA(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let c=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,c.grass[0],t,n,24,1),this.px(e,c.grass[1],t,n+1,24,3);for(let l=0;l<24;l++){let d=(l*7+t)%5<2?1:0;this.px(e,c.grass[1],
t+l,n+4,1,d+1),this.px(e,c.grass[2],t+l,n+5+d,1,1)}for(let l=1;l<24;l+=4)this.px(e,c.grass[0],t+l,n+2,1,1);o&&this.px(e,c.grass[2],t,n,1,6),i&&this.px(e,c.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let c=this.p;if(this.px(e,c.dirt[0],t,n,24,24),i){this.px(e,c.dirt[2],t,n+24-2,24,2);for(let l=1;l<24;l+=3)this.px(e,c.dirt[2],t+l,n+24,1,1+l%2)}for(let[l,d]of PB)this.px(e,c.dirt[1],t+l,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var gl=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=nu(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=qk(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let c=Math.max(3,Math.round(t/90));for(let u=0;u<c;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let l=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
l;let d=Ms(o,l.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),c=10+Math.floor(o()*6),l=[];for(let d=0;d<4;d++)l.push({cx:6+o()*(i-12),cy:c-4-o()*(c-8),r:4+o()*(c*.55)});return l.push({cx:i/2,cy:c-5,r:c*.5}),{x:t,y:n,vx:r,circles:l,w:i,
h:c,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(sn(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(gl.prototype,jk,Wk,gA);var bA={id:"platformer",css:[Bk],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=_k({host:e,canvasEl:r,
makeWorld:s(i=>new gl(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var uu=[bA];var xA=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var yA=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var vA=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Z};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:22px
34px 18px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 34px/1 ${He};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-subhead{align-it\
ems:center;
display:grid;grid-template-columns:1fr minmax(0,4fr) 1fr;margin-bottom:18px}.cs-opt-subhead h2{margin:0;overflow-wrap:anywhere}.cs-opt-subhead button{appearance:none;background:none;border:0;color:var\
(--ui-accent);
cursor:pointer;font:700 16px/1 ${Z};justify-self:start;padding:6px;text-transform:uppercase}.cs-opt-subhead button:hover{color:var(--ui-text-primary)}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:24px;\

justify-content:center;margin:20px 0 26px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;font:700 16px/1 ${He};padding:0;text-transform:upper\
case}
.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-underline-offset:6px}.cs-opt-tabs.at button[aria-se\
lected=true]{
background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(\
0,1fr)}
.cs-opt-body.aside{align-items:center;grid-template-columns:minmax(0,1fr) 190px}.cs-opt-heading{align-items:center;color:var(--ui-accent);display:flex;font:700 11px/1.3 ${Z};gap:12px;letter-spacing:.0\
95em;
margin:20px 9px 6px;text-transform:uppercase}.cs-opt-heading:first-child{margin-top:0}.cs-opt-heading::after{background:var(--ui-stroke-secondary);content:"";flex:1;height:1px}.cs-opt-list:has(.cs-opt\
-heading){
max-height:max(205px,100cqh - 320px);scroll-snap-type:none}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:auto;overscroll-behavior:contain;position:relative\
;
scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 16px;align-items:center;cursor:pointer;display:grid;font:700 18px/1 ${He};grid-template-columns\
:var(--cs-opt-mark)
minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.preview{grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) max-content 190px;h\
eight:auto;
padding-block:4px}.cs-opt-row.pick{grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-se\
condary);
font-weight:700;overflow:hidden;text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 \
10.5px/1.3
${Z};letter-spacing:.12em;margin-top:4px;white-space:normal}.cs-opt-row>span{align-items:center;color:var(--ui-text-primary);display:inline-flex;gap:14px;padding-left:14px}.cs-opt-row>span:has(button+\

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
h3{color:var(--ui-text-primary);font:700 26px/1 ${He};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${Z};margin:0}.cs-opt-dlg form{display:grid;gap:14px}\

.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${He};letter-spacing:.12em;outline:none;
padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${Z};letter-spacing:\
normal;
text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:pointer;font:700 19px/\
1
${He};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}.cs-opt-dlg butto\
n.danger{
color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{border-top:1px solid var(--ui-stroke-secondary);padding-top:18px;color:var(--ui-text-tertiary);display:flex;flex\
-wrap:wrap;
font:700 10.5px/1 ${Z};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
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
span:has(button+button){min-width:100px}.cs-opt-row>span{gap:8px;padding-left:6px}}`;var wA=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
cursor:pointer;font:700 18px/.9 ${He};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${Z};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${Z};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${Z};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${Z};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function kA(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[wc,wA,Fp,vA,yA,...uu.flatMap(n=>n.css??[]),...e.flatMap(t),xA].join("")}s(kA,"composeStyles");var MB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),TB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),AA=/^[a-z][a-z0-9-]*$/,_B=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Fi=s(e=>typeof e=="function","isFunction");function IB(e,t=Kk){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((c,l)=>{let d=`page/pages/${c?.id??`<#${l}>`}/index.js`;if(!c||typeof c!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${l+
1}`);return}(!AA.test(c.id??"")||r.has(c.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(c.id)}`);let u=Array.isArray(c.tabs)?c.tabs:[],p=c.flag!=null||!Fi(c.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);l===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(c.id),i.push(...SA(c,d,
MB,n,t,p).map(h=>({...h,owner:c.id}))),!Fi(c.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!AA.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Fi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...SA(h??{},g,TB,n,t,p||h?.flag!=null).
map(x=>({...x,owner:c.id})))}});for(let{kind:c,name:l,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!_B.test(l)||!l.startsWith(`${u}.`)?n.push(`${d}: ${c} "${l}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[c].has(l)&&n.push(`${d}: ${c} "${l}" is declared twice; one page owns each name`),o[c].add(l);for(let{kind:c,name:l,where:d,value:u}of i)c===
"listens"&&!o.events.has(l)?n.push(`${d}: listens to "${l}", which no page declares in events`):c==="listens"&&!Fi(u)?n.push(`${d}: listens["${l}"] must be a function (payload, ctx) => ...`):c==="cont\
ributes"&&!o.slots.has(l)?n.push(`${d}: contributes to "${l}", which no page declares in slots`):c==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Fi))&&n.push(`${d}: contributes["${l}"] must b\
e a list of components`);return n}s(IB,"pageProblems");function SA(e,t,n,r,o,i){for(let l of Object.keys(e))n.has(l)||r.push(`${t}: unknown field "${l}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let l of["Badge","BelowPlayer","OverPlayer","register"])e[l]!=null&&!Fi(e[l])&&r.push(`${t}: ${l} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let l of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${l}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(l=>typeof l=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let c=[];for(let l of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[l]??{}))(l==="events"||l==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${l}["${d}"] needs a one-line description (what it is, the payload or props)`),c.push({kind:l,
name:d,value:u,where:t});return c}s(SA,"describe");function DB(e,{events:t,slots:n}){let r=IB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(c=>({owner:i.id,item:c}))]);for(let{owner:i,item:c}of o)
Object.entries(c.events??{}).forEach(([l,d])=>t.declare(l,i,d)),Object.entries(c.slots??{}).forEach(([l,d])=>n.declare(l,i,d));for(let{owner:i,item:c}of o)Object.entries(c.contributes??{}).forEach(([l,
d])=>d.forEach(u=>n.fill(l,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:c})=>Object.entries(c.listens??{}).map(([l,d])=>({name:l,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(DB,"wirePages");var jm=DB(Im,{events:ji,slots:bp});h1(kA(Im));var EA=jm.pages,Wm=s(e=>EA.find(t=>t.id===e)??null,"pageById");function CA(e,t=EA){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(CA,"visiblePages");var OB=An();function NA(e){let t=OB(e);for(let n of jm.
registers)n(e);for(let{name:n,fn:r}of jm.listeners)t.add(ji.on(n,o=>{t.active()&&r(o,e)}))}s(NA,"startPages");var pu=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var _s=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],GB=["games","benchmark"],fu=Object.fromEntries(_s.map(e=>[e.id,GB.includes(e.id)?"keep":"delete"])),Vm=s(
e=>_s.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function xl(e){return e?.route?.connectionId||L.activeConnectionId?.()||"local"}s(xl,"connectionOf");function Qm(){try{return L.
state.profile?.get?.()??null}catch{return null}}s(Qm,"appProfile");var bl="resetDone",$m=["history","logs","games","benchmark","chats","settings","toolchain"],LB=6e5,Ym=s(e=>_s.find(t=>t.id===e)?.label??
e,"label");function KA(e,t={},n=_s){let r={...e},o={};for(let{id:l}of _s)n.some(d=>d.id===l)||(r[l]="keep");for(let[l,d]of Object.entries(t))d&&(r[l]="keep",o[l]=d);let i=s((l,d,u)=>{r[l]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let c={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(c.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(c.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:c}}s(KA,"settleChoices");function Jm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...$m.filter(t).map(n=>({id:n,label:Ym(n)})),...t("profile")?[{id:"profile",label:Ym("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Jm,"resetSteps");
async function FB(e,t){if(typeof L.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await L.deleteProfile(e.route??ke),tg(
t,e.route)}s(FB,"deleteStudioProfile");async function Hm(e,t,n={}){let r=await Nn(e,Qh,{part:t,...n},LB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Ym(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Hm,"backendPart");function RA(e){let t=Fe(e,bl);return t&&typeof t=="object"?t:null}s(RA,"pendingReset");function Zm(e){Pe(
e,bl,null)}s(Zm,"forgetReset");function zB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===xl(t)}s(zB,"sameInstall");async function Xm(e){try{return di(await Nn(e,_n,{action:"status"},15e3))}catch{
return di(null)}}s(Xm,"installIdle");async function BA({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:c,root:l,version:d,parts:u,owner:p,onStep:m=s(()=>{},"onStep")}){let h=p,g=Jm(t),x=new Set,
y=s(()=>Vm(u).filter(v=>!x.has(v.id)).map(v=>v.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:c},A=t.profile==="delete";for(let[v,S]of g.entries()){m(v);try{
if(S.id!=="update"&&!x.has("profile")){let k=await en(i);if(k.length)throw new Error(tr(k,"reset hermretro"))}if(S.id==="stop")await Hm(o,"stop",{parts:g.map(k=>k.id).filter(k=>$m.includes(k))});else if($m.
includes(S.id))b.deleted+=await Hm(o,S.id);else if(S.id==="profile"){let k=pe();await FB(i,p);let w=pe();k===p&&p.profile===ke&&w.profile==="default"&&w.connectionId===p.connectionId&&w.id===p.id+1&&(h=
w),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===ke&&(b.ambient="default"),c&&await Hm(c,"links")}else if(c){let k={profile:c.profile,connectionId:n},w=ii(e,k),N=Fe(
e,w),R=Fe(e,ls);if(R&&!zB(R,c))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let E=s(C=>Pe(e,w,{at:Date.now(),...C,connectionId:xl(c),profile:c.profile}),
"mark");Pe(e,bl,b),b.update=await wa({install:c,pending:N,version:d,root:l,owner:h,studio:!A&&i?{...i,owner:h}:null,busy:s(()=>en(A?null:i),"busy"),confirmInstallIdle:s(()=>Xm(A?c:i??c),"confirmInstal\
lIdle"),mark:E,refused:s(()=>Pe(e,w,null),"refused"),remember:s(C=>{Kn(e,k,{...C,root:l,from:d})&&Pe(e,w,null),Pe(e,bl,{...b,update:{kind:"updated",restart:C.restart}})},"remember")}),b.update.kind===
"partial"&&E({...Fe(e,w),error:b.update.error??null})}}catch(k){b.failed={step:S.label,error:String(k?.message??k)},b.deleted+=k?.removed??0,k?.partly&&(x.add(S.id),b.kept=y());break}S.id!=="stop"&&S.
id!=="update"&&(x.add(S.id),b.kept=y())}return b.update&&Pe(e,bl,b),b}s(BA,"runReset");var eh=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],MA="reset",mu=s(e=>e.typed.trim().toLowerCase()===MA,"typedReset");function UB(e,t){let n=t[e]??{},r=n.bytes>0?Kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(UB,"detail");function qB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[UB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(uh,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:eh,sizing:"equal",value:e.choices[n]})})]},n))})}s(qB,"Choose");function PA({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:_s.find(c=>c.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Kt(r[i].bytes):
"")})]},i))})]})}s(PA,"Column");function jB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(PA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(PA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:MA})]}),a(kl,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(jB,"Confirm");function WB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(WB,"Steps");function HB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(HB,"versionLine");function $B({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",HB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s($B,"Done");function YB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(qB,{reset:e});case"confirm":return a(jB,{reset:e});case"running":return a(WB,{
reset:e});default:return a($B,{reset:e})}}s(YB,"body");function VB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!mu(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(VB,"footer");var QB={running:"Resetting hermretro",done:"hermretro is reset"};function hu({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":QB[e.phase]??"Factory reset hermretro"})}),YB(e),a(zt,{className:"cs-rst-foot",children:VB(e)})]})})}s(hu,"ResetDialog");var JB="No studio profile",ZB="Not made by hermretro";async function gu(e,t){let r=(typeof L.profileRoutes=="function"?await L.profileRoutes()??[]:[]).find(o=>at(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(gu,"profileOn");async function TA(e,t,n=[]){let o=(typeof L.profileRoutes=="function"?await L.profileRoutes()??[]:[]).filter(c=>(c.connectionId||"local")===e).map(at),
i=[...new Set([ke,t,...o].filter(c=>c&&!n.includes(c)))];for(let c of i){let l=await gu(c,e);if(l)try{let d=await Nn(l,Nt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:l}}catch{}}return null}s(TA,"\
statusOn");async function _A(e){let t;try{t=await Nn(e,Cu,{},12e4)}catch(n){throw Ne(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(_A,"readPlan");async function XB(){let e=pe(),t=xl({route:null}),n=Qm(),r=await TA(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,c=o.profile?.studio??{},l=!!(o.profile?.is_studio||c.exists&&c.ours&&c.installed),d=l?i.profile===ke?i:await gu(ke,t):null;if(l&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await _A(u),m=!l&&!!c.exists;if(d&&!p.parts.profile?.ours){let v=await TA(t,n,[ke]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,m=!0,{status:o,answered:i}=v,u=i,p=await _A(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,x=g?await gu(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await Nn(x,Cu,{},12e4).then(v=>!!v?.ok,()=>!1):!1,b=d?null:m?ZB:JB,A=!!h?.linked||h?.profile===
ke;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(A?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof L.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(XB,"readContext");function bu(e){let t=je(),[n,r]=K(()=>{let A=RA(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[o,i]=K(fu),[c,l]=K(!1),[d,u]=K(""),p=n.context??null,m=Vm(p?.parts),h=KA(o,
p?.locked,m);_(()=>{if(n.phase!=="loading")return;let A=!0;return XB().then(v=>A&&r({phase:"choose",context:v}),v=>A&&r({phase:"failed",error:String(v?.message??v)})),()=>{A=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&Nn(A,Nt,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(S=>({...S,version:v.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let A=Jm(h.choices);r(S=>({...S,phase:"running",steps:A,step:0})),zn(!0);let v;try{v=await BA({ctx:e,choices:h.choices,...p,onStep:s(S=>r(k=>({...k,step:S})),"onStep")})}finally{
zn(!1),h.choices.toolchain==="delete"&&(Tl(),t.resetQueries({queryKey:Jo}))}r(S=>({...S,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Zm(e),i(fu),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{l(!0);try{let A=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(A&&xl({route:null})!==A||v&&Qm()!==v)throw new Error("Hermes is on another connection now.");
let S=pe(),k=await gu(v,A);if(!k)throw new Error("The gateway is unavailable.");let w=await en(k);if(w.length)throw new Error(tr(w,"restart"));let N=await Xm(k);if(N)throw new Error(N);if(S!==pe())throw new Error(
"The active Hermes profile changed.");await L.restartGateway()===!0&&Zm(e)}catch(A){L.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{l(!1)}},"restart");
return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((A,v)=>{u(""),i(S=>({...S,[A]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(fu).
map(A=>[A,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(A=>({...A,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof L.restartGateway=="function",restarting:c,restart:s(()=>{b()},"restart")}}s(bu,"useReset");function IA({ctx:e}){let t=bu(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:pu}),a(Jp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(ah,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(hu,{reset:t})]})}s(IA,"SettingsPage");var DA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var OA={hermes:DA};var LA="background",xu=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],GA=be(null);function eP(e){let t=Fe(e,LA);return xu.some(n=>n.id===t)?t:xu[0].id}s(eP,"storedLook");function yu(e){
let t=le(GA)??eP(e),n=Le(r=>{e.storage.set(LA,r),GA.set(r)},[]);return[t,n]}s(yu,"useLook");var vu=new Map(uu.map(e=>[e.id,e]));function tP(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,c=new n.ResizeObserver(()=>{c.disconnect(),i=n.setTimeout(o,0)});return c.observe(r),()=>{
c.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),c=n.matchMedia?.("(prefers-color-scheme: dark)"),l=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",l),c?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",l),c?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let c=`[${o}]`,l=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(c));for(let g of d)h.has(g)||(l?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(l?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(c)||h.querySelector?.(c)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return l?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),l?.disconnect()}},
"observeLayout")}}s(tP,"browserEnv");function FA({background:e,shown:t}){let n=O(null);return ue(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:tP(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(FA,"BackgroundSlot");var nP=1230;function zA({id:e}){let t=O(null),[n,r]=K(0);return ue(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
c=s(()=>r(o.clientWidth/nP),"measure"),l=typeof i=="function"?new i(c):null;return c(),l?.observe(o),()=>l?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(FA,{background:vu.get(e),shown:!0})})})}s(zA,"BackgroundPreview");function UA({ctx:e}){let[t]=yu(e),[n,r]=K(gp),o=t==="blank"?null:n,[i,c]=K([]);ue(
()=>{let d=s(()=>r(gp()),"update");return d(),bb(d)},[]),o&&!vu.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let l=o&&vu.has(o)&&!i.includes(o)?[...i,
o]:i;return ue(()=>{l!==i&&c(l)},[l,i]),l.map(d=>a(FA,{background:vu.get(d),shown:d===o},d))}s(UA,"BackgroundLayer");var rP=[{id:!0,label:"On"},{id:!1,label:"Off"}];function yl({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i,heading:c,preview:l}){return{id:e,label:t,value:n,gap:r,tone:o,note:i,heading:c,preview:l}}s(
yl,"row");function an({choices:e,current:t,choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(l=>l.id===t)),c=s(l=>n(e[(i+l+e.length)%e.length].id),"step");return{...yl({...o,value:e[i]?.label}),
change:r||e.length<2?null:c}}s(an,"choiceRow");function wu({on:e,set:t,...n}){return an({...n,choices:rP,current:e,choose:t})}s(wu,"toggleRow");function Tt({run:e,...t}){return{...yl(t),open:e??null}}
s(Tt,"actionRow");function ur({screen:e,...t}){return{...yl(t),screen:e}}s(ur,"screenRow");function Yn(e){return yl(e)}s(Yn,"infoRow");function qA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,
current:i,switchTo:c,...l}){let{change:d}=o?an({...l,choices:o,current:i,choose:c}):{};return{...yl(l),title:n,picked:e,pick:t,verb:r,change:d}}s(qA,"itemRow");function eo({studio:e,setting:t,label:n,heading:r,forcedOn:o=!1,choices:i}){let{status:c,statusKey:l}=e,d=je(),u=c?.[t],p=s(async g=>{let x=await ye(Cl,{key:t,value:g}).catch(y=>({ok:!1,error:et(y,"ch\
ange this setting")}));if(!x?.ok){L.notify({kind:"error",message:x?.error||"The setting could not be changed."});return}d.setQueryData(l,y=>y&&{...y,...x.settings}),d.invalidateQueries({queryKey:gn})},
"set"),m={id:t,label:n,heading:r,locked:o};if(!o&&typeof u!="boolean")return Yn(m);let h=o||u;return i?an({...m,choices:i,current:h,choose:p}):wu({...m,on:h,set:p})}s(eo,"useHermesSetting");var oP=[{id:!1,label:"Build now"},{id:!0,label:"Guided"}];function sP(e){let t=xr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Xo("")},...t]}s(sP,"efforts");function iP({ctx:e,back:t}){let{pick:n,
providers:r,pending:o,slug:i,chooseModel:c}=Wl(e),l=r.flatMap(d=>d.models.map(u=>qA({id:`${d.slug}:${u}`,label:zs(u),title:u,value:d.name,picked:d.slug===i&&u===n.model,choose:s(()=>{c(d,u),t()},"choo\
se")})));return!o&&!l.length&&l.push(ur({id:"providers",label:"Model providers",screen:jA})),{rows:l,start:Math.max(0,l.findIndex(d=>d.picked))}}s(iP,"useModelRows");var aP={title:"Model",useRows:iP};
function lP(){let e=wo({checks:!1}),t=e.binding.current,n=t?.data.completed&&t.data.studio_route&&tt(t),{catalog:r,busy:o,error:i,refresh:c,manage:l}=Ba(n?t:null),d=e.error||i;_(()=>{d&&L.notify({kind:"\
error",message:d})},[d]);let p=(n?r?.providers??[]:[]).filter(m=>m?.authenticated).map(m=>Yn({id:`provider:${m.slug}`,label:m.name||m.slug,value:"Connected",tone:"good"}));if(!p.length){let h=i||e.error||
t&&!n?"Unavailable":o||!n?"…":"None";p.push(Yn({id:"providers",label:"Connected providers",value:h}))}return{start:p.length,rows:[...p,Tt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?l:null}),
Tt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?c:null})]}}s(lP,"useProvidersRows");var jA={title:"Providers",useRows:lP};function cP({ctx:e,studio:t}){let[n,r]=Qu(),o=Wl(e),i=eo({studio:t,
setting:"live_player",heading:"After each successful build",label:"Refresh playable copy"}),c=o.pick.effort??"";return{rows:[an({id:"start",heading:"New games",label:"First step",choices:oP,current:n,
choose:r}),ur({id:"model",heading:"AI models",label:"New chat model",value:o.pick.model?zs(o.pick.model):"Choose model",screen:aP}),o.effortOpen&&!br(o.caps)&&an({id:"effort",label:"Reasoning effort",
choices:sP(o.caps),current:c,choose:s(l=>o.change({effort:l}),"choose")}),o.fastOffered&&wu({id:"fast",label:"Fast mode",on:o.pick.fast===!0,set:s(l=>o.change({fast:l}),"set")}),ur({id:"providers",label:"\
Model providers",value:o.connected==null?"":`${o.connected} connected`,screen:jA}),i]}}s(cP,"useBuildRows");var WA={id:"build",label:"Build",useRows:cP};var nh="HermRetro Recorder",dP="https://github.com/HermRetro/hermretro-recorder",HA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},th={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function $A(){let[e,t]=K(null),[n,r]=K(!1),[o,i]=K(null),c=O(null),
l=O(!1);async function d(u,p){let m=c.current;if(!(l.current||!m)){l.current=!0,r(!0);try{let h=await it(m,Yh,{action:u,reviewed:p},18e4);if(m!==c.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&L.notify({kind:"success",message:"Recorder verified."})}catch(h){m===c.current&&tt(m)&&(u==="status"&&t({state:"unreleased"}),L.notify({kind:"e\
rror",message:h.message}))}finally{l.current=!1,m===c.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=ut();if(!u){t({state:"unreleased"});return}return c.current={owner:pe(),revision:ct.
get(),route:u.route},d("status"),()=>{c.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s($A,"useRecorder");function uP({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=$A(),[c,l]=K(!1),d=t?.release&&th[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{l(x),o("prepare")},"ask"),m=c?"Uninstall":r&&th[r.state],h=c?r?.installed:r?.release,g=m&&h&&a(
ps,{title:`${m} ${nh} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:c,disabled:n,run:s(()=>{o(c?"remove":"install",r)},"run")}]});return{rows:[u&&Yn({id:"\
version",label:"Version",value:u}),Yn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),Yn({id:"status",label:"Status",value:HA[t?.state]??"…"}),d&&Tt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Tt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Tt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Tt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(dP)},"run")})],dialog:g}}s(uP,"useRecorderRows");var pP={title:nh,useRows:uP};function YA(){let{plan:e}=$A(),t=e?.release&&th[e.state]||
HA[e?.state]||"…";return ur({id:"recorder",heading:"Recording",label:nh,value:t,screen:pP})}s(YA,"useRecorderRow");var fP=["loading","choose","confirm"];function VA(e){_(()=>{e&&L.notify({kind:"error",message:e})},[e])}s(VA,"useNotifyError");function mP(){let e=wo({checks:!1});return VA(e.error),{rows:[],below:a(Ca,
{binding:e.binding.current})}}s(mP,"useImageRows");var hP={title:"Image generation",useRows:mP};function gP({reset:e}){let t=s(()=>mu(e)&&e.run(),"go");return a(ps,{title:"Type reset",onCancel:e.back,
onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!mu(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"\
onChange"),spellCheck:!1,value:e.typed})})}s(gP,"TypeReset");function bP({studio:e,back:t}){let{reset:n}=e,r=O(n),o=O(!1);return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>fP.includes(r.current.
phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:c})=>an({id:i,label:c,note:n.forced[i]??n.notes[i],choices:eh,current:n.
choices[i],choose:s(l=>n.choose(i,l),"choose"),locked:!!n.forced[i]})),Tt({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),Tt({id:"reset",label:"Reset",tone:"danger",run:n.phase===
"choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(gP,{reset:n})}}s(bP,"useResetRows");var xP={title:"Reset",useRows:bP};function yP({removal:e}){return a(ps,{title:"Remove downloaded tools",onCancel:e.
cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("p",{children:yc})})}s(yP,"RemoveDialog");function vP({studio:e}){let t=wo({checks:!1}),
n=O(null),r=vc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),o=t.state?.first,i=!!(o?.completed&&o.studio_route),c=o?.state==="repair",l=s((d,u)=>()=>!t.busy&&
void t.act(()=>t.request(d,{},u)),"run");return VA(t.error),{rows:[Tt({id:"tools",label:"Game tools",value:c?"Repair":o?.completed?"Ready":"",tone:c?"warn":"good",heading:"Installation",run:c?l("retry\
_install"):i?l("verify"):null}),Nr(o)&&Tt({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:l("repair_profile",24e4)}),i&&Tt({id:"remove",heading:"Removal & reset",label:"Remove down\
loaded tools",tone:"danger",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),ur({id:"reset",label:"Factory reset",tone:"danger",screen:xP})],dialog:r.state==="confirm"&&a(yP,{removal:r})}}
s(vP,"useToolsRows");var wP={title:"Tools & reset",useRows:vP};function kP({ctx:e,studio:t}){let[n,r]=yu(e),o=eo({studio:t,setting:"image_generation",heading:"AI artwork",label:"Allow image generation"}),
i=a("div",{className:n==="blank"?"cs-opt-preview blank":"cs-opt-preview",children:n!=="blank"&&a(zA,{id:n},n)});return{rows:[an({id:"background",heading:"Appearance",label:"Background",choices:xu,current:n,
choose:r,preview:i}),o,t.status?.image_generation&&ur({id:"images",label:"Image provider & model",screen:hP}),Yn({id:"version",heading:"Installation",label:"Studio version",value:t.status?.plugin?.version??
""}),ur({id:"tools",label:"Tools & reset",screen:wP})]}}s(kP,"useStudioRows");var QA={id:"studio",label:"Studio",useRows:kP};var AP=[{id:"screen",label:"Screen only"},{id:"device",label:"Chromatic"}],SP=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],EP=lo.map(e=>({id:e,label:Ql(e)}));async function CP(e){let t=await jt(Jh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){L.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await yn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(CP,"openSkinsFolder");function NP({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(NP,"SkinArt");function KP({ctx:e,studio:t}){let[n,r]=da(e),o=n.view==="devic\
e",i=we({queryKey:[$,"optionSkins",t.scope],queryFn:s(u=>t.read(u,p=>p(Jn,{})),"queryFn"),enabled:t.ready&&o,staleTime:0,retry:!1}),c=xn(t.games.find(u=>u.imageVersion)??null,t.ready),l=(i.data?.skins??
[]).map(u=>({id:u.id,label:u.name})),d=l.some(u=>u.id===n.finish)?n.finish:i.data?.skin??"";return{rows:[an({id:"view",heading:"Emulator",label:"Player view",choices:AP,current:n.view,choose:s(u=>r({view:u}),
"choose")}),o&&an({id:"skin",label:"Device skin",choices:l,current:d,choose:s(u=>r({finish:u}),"choose")}),o&&Tt({id:"skins",label:"Open skins folder",run:s(()=>{CP(e)},"run")}),!o&&an({id:"scale",label:"\
Screen scale",choices:EP,current:n.scale,choose:s(u=>r({scale:u}),"choose")}),an({id:"panel",heading:"When the player opens",label:"Playtest panel",choices:SP,current:n.panel,choose:s(u=>r({panel:u}),
"choose")})],beside:o?a(NP,{screen:c?.thumb??null,skin:d,url:i.data?.ok?i.data.url:null}):c?.thumb&&a("img",{alt:"",className:"cs-opt-game",src:c.thumb,"data-scale":n.scale})}}s(KP,"usePlayerRows");var RP={
id:"player",label:"Player",useRows:KP};function BP({ctx:e,studio:t}){let n=t.deviceSetup,r=Ea(t.status?.deps?.device_cli);return{rows:[eo({studio:t,setting:"hardware_enabled",heading:"Device access",label:"\
Allow hardware tools"}),Tt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?()=>{n.start()}:null}),Tt({id:"firmware",label:"Firmware & activation",value:"Open guide",run:s(()=>{e.
os.openExternal(Cn.quickstart)},"run")}),YA()],dialog:n.dialog}}s(BP,"useChromaticRows");var PP={id:"chromatic",label:"Chromatic",useRows:BP},MP=[{id:!1,label:"Standard"},{id:!0,label:"Full Custom"}];
function TP({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[eo({studio:e,setting:"flag_custom_games",heading:"New games",label:"Game development",choices:MP,forcedOn:t(
"custom_games")}),eo({studio:e,setting:"flag_discover",heading:"Experimental pages",label:"Show Discover",forcedOn:t("discover")}),eo({studio:e,setting:"flag_benchmark",label:"Show Benchmark",forcedOn:t(
"benchmark")})]}}s(TP,"useLabsRows");var _P={id:"labs",label:"Labs",useRows:TP},JA=[WA,RP,PP,QA,_P];var IP=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function XA(e,t=!1,n=!1){return IP.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(XA,"footHints");function DP({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(c=>{c.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(DP,"Value");var ZA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function eS({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=O(
null);return ue(()=>{let c=i.current,l=c?.querySelector(".on"),d=l?.previousElementSibling,u=d?.classList.contains("cs-opt-heading")?d.offsetTop:l?.offsetTop;l&&u<c.scrollTop?c.scrollTop=u:l&&l.offsetTop+
l.offsetHeight>c.scrollTop+c.clientHeight&&(c.scrollTop=l.offsetTop+l.offsetHeight-c.clientHeight)},[t,e.length,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((c,l)=>[
c.heading?a("div",{className:"cs-opt-heading",role:"heading","aria-level":3,children:c.heading},`${c.id}-heading`):null,c.gap?a("div",{className:"cs-opt-gap"},`${c.id}-gap`):null,f("div",{"aria-curren\
t":l===t||void 0,className:["cs-opt-row",c.preview?"preview":"",c.pick?"pick":"",l===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(l),c.pick?c.pick():c.screen&&c.open()},"onClick"),onKeyDown:l===
t?void 0:ZA(["Enter"," "]),onKeyUp:l===t?void 0:ZA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&l!==t&&r(l,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&l===t&&o(
d.currentTarget),"onPointerLeave"),role:"listitem",title:c.title,children:[a("i",{children:"▶︎"}),f("b",{children:[c.label,c.note&&a("small",{children:c.note})]}),a(DP,{row:c}),c.preview]},c.id)])})}
s(eS,"OptionRows");var Uo=-1;function OP(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(OP,"nextTab");function GP({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:c,setLit:l,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:x}){let{rows:y,beside:b,below:A,dialog:v,start:S=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((M,G)=>{let P=M.screen?()=>m(M.screen):M.open,B=M.change&&
(T=>{R(G),M.change(T)});return{...M,change:B,open:P&&(()=>{R(G),P(),h()})}}),w=o===Uo?Uo:o==null?S:Math.max(0,k.findIndex(M=>M.id===o)),N=k[w],R=s(M=>{i(M===Uo?Uo:k[M]?.id),l(!0)},"point"),E=s(M=>Math.
max(u?Uo:0,Math.min(k.length-1,w+M)),"next"),C=s(M=>E(M)!==w&&R(E(M)),"move");return d.current=(M,G)=>{if(M==="Escape")p();else if(c)if(M==="ArrowUp")C(-1);else if(M==="ArrowDown")C(1);else if(M==="Ar\
rowLeft"||M==="ArrowRight"){let P=M==="ArrowLeft"?-1:1;w===Uo?u(P):N?.change?.(P)}else if(M==="Enter"&&G)(N?.pick??N?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[f("d\
iv",{className:"cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(eS,{at:c?w:null,onHover:s((M,G)=>{R(M),g(G)},"onH\
over"),onLeave:s(M=>{l(!1),x(M)},"onLeave"),onPoint:R,rows:k}),b&&a("div",{className:"cs-opt-aside",children:b}),A]}),a("div",{className:"cs-opt-foot",children:XA(k,!!u,!c).map(([M,G])=>f("span",{children:[
a("kbd",{children:M}),G]},G))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(M=>M.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(GP,"OptionsBody");function tS({ctx:e,studio:t,
onClose:n,tabs:r=JA}){let[o,i]=K(r[0].id),[c,l]=K(null),[{screens:d,lit:u},p]=K({screens:[],lit:!1}),m=O(null),h=O(null),g=O(!1),x=O(!1),y=O(null),b=r.find(E=>E.id===o),A=d.at(-1);_(()=>{let E=m.current,
C=E.ownerDocument,M=C.activeElement,G=new C.defaultView.MutationObserver(()=>{let P=C.activeElement;(P===C.body||E.contains(P)&&P.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return G.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{G.disconnect(),M?.focus?.({preventScroll:!0})}},[]),_(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((E,C)=>{i(E),l(C),S(!1),m.current?.focus?.({preventScroll:!0})},"pick"),S=s(E=>p(C=>({...C,lit:E})),"setLit"),k=s(E=>p(C=>({...C,screens:E(C.screens)})),"setScreens"),w=s(E=>{let C=!g.
current;p(M=>{let G=E(M.screens);return G===M.screens?M:{screens:G,lit:C}})},"turn"),N=A?{at:A.at,onBack:s(()=>w(E=>E.at(-1)?.key===A.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(C=>[...C.slice(0,-1),{
...C.at(-1),at:E}]),"setAt"),view:A}:{at:c,onBack:n,onTab:s(E=>v(OP(r,o,E),Uo),"onTab"),setAt:l,view:b};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Settings",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{y.current=x.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,x.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(S(!0),E.preventDefault(),E.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||Up(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(GP,{...N,bar:A?f("div",{className:"cs-opt-subhead",children:[a("button",{type:"button",onClick:N.onBack,children:"◀︎ Back"}),a("h2",{children:A.title})]}):[a("h2",{children:"Settings"},"title"),
a("div",{"aria-label":"Settings tabs",className:u&&c===Uo?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===o,onClick:s(()=>v(E.id,null),"onClick"),role:"\
tab",type:"button",children:E.label},E.id))},"tabs")],ctx:e,keys:h,lit:u,onHover:s(E=>{let C=m.current?.querySelector("button:focus");C&&!E.contains(C)&&m.current.focus({preventScroll:!0})},"onHover"),
onLeave:s(E=>{let C=E.ownerDocument.activeElement;C===y.current&&E.contains(C)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>w(
C=>[...C,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:S,studio:t},A?d.map(E=>E.title).join("/"):o)]})})}s(tS,"OptionsMenu");function nS({open:e,onToggle:t}){return f("button",{"aria-label":"S\
ettings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-label",children:"Settings"})]})}s(nS,"SettingsB\
utton");function rh({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:c=null,update:l=null}){let{page:d}=t,u=O(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),c?a(Ut,{label:`Showing the "${c}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${c}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),c]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&l?a(Dp,{update:l}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(nS,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(rh,"StudioNav");function rS({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),c="Checking hermretro…",l=a(rt,{children:"Asking the plugin for its status."});if(e==="offline")c="Waiting for Hermes",l=a(rt,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")c="hermretro reported a problem",l=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")c="Could not read hermretro's status",l=f("div",{className:"cs-content",children:[a(On,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ne(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ne(t.error);c=
"hermretro is not switched on in any profile",l=f("div",{className:"cs-content",children:[a(On,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>L.navigate(jo),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(qg,{command:gh})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:c})]}),l]})})}s(rS,"NotRunning");function LP(e,t){let n=Fe(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(LP,"storedTab");function FP({page:e,shell:t}){let[n,r]=K(()=>LP(t.ctx,e)),o=e.tabs.find(c=>c.id===n)??e.
tabs[0],i=s(c=>{r(c),Pe(t.ctx,`tab:${e.id}`,c)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(c=>a("button",{"aria-selected":c.id===o.
id,className:c.id===o.id?"on":"",onClick:s(()=>i(c.id),"onClick"),role:"tab",type:"button",children:c.label},c.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(FP,"TabbedPage");function oh({page:e,shell:t}){return Array.isArray(e.tabs)?a(FP,{page:e,shell:t}):a(e.Page,{shell:t})}
s(oh,"PageView");var zP=["failed","running","done"];function oS({reset:e}){return zP.includes(e.phase)&&[a("style",{children:pu},"style"),a(hu,{reset:e},"dialog")]}s(oS,"ResetRun");var sS=s(e=>[gn[1],Jo[1]].includes(e.queryKey[1]),"backendQuery");async function iS(e,t,n){if(!n())return;let r=pe(),o=eg({rescan:!0}),i=s(()=>ft()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:sS,refetchType:"none"}),!i())return;let c=await t.refetch?.();if(i()){if(c?.isSuccess&&c.data?.ok&&c.data.doctorTarget){let{doctorTarget:l,routeRevision:d}=c.data,u=s(()=>i()&&hn(r,l.route,
d)&&Il(r,l),"routeCurrent");e.prefetchQuery(Pu(c.data)),dp(e,l,u)}e.invalidateQueries({queryKey:[$],predicate:s(l=>!sS(l)&&l.queryKey[1]!=="player","predicate")})}}s(iS,"refreshStudio");function sh(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Xu():null}}s(sh,"pageVisit");function aS({ctx:e}){let[t,n]=K({fast:!0,
pollDoctor:!1}),r=Zp(e),o=r.workspace,i=ju(o,r.awaiting),c=ge(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),l=fg({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(ti.Provider,{value:l.backend==="ok",children:a(Ol.Provider,{value:l.canOpenPlayer,children:a(UP,{ctx:e,buildCtx:c,backendState:l,setPolling:n,flow:r})})})}
s(aS,"StudioPage");function UP({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=je(),[c,l]=K(()=>{let fe=Fe(e,"page","build");return sh(Wm(fe)?fe:"build",0,t.workspace)}),d=c.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||m.isFetching,A=u==="ok",v=tf({backend:u,doctor:m,status:x}),S=ft(),k=A?x.data.via_profile??null:null,w=A?!k&&
!!x.data.profile?.is_studio:null;ue(()=>{w!==null&&ng(S,w)},[S,w]);let N=O(null);(N.current===null||x.data&&!x.isFetching)&&(N.current=Rk(x.data));let R=CA(N.current),E=R.find(fe=>fe.id===d)??R[0],C=E.
id,M=ge(()=>C===d&&c.workspace===t.workspace?c:sh(C,c.visit+1,t.workspace),[C,d,c,t.workspace]);ue(()=>{A&&M!==c&&l(fe=>fe===c?M:fe)},[A,M,c]);let{buildSelection:G,buildPending:P,buildPlayer:B,visit:T}=M,
z=Le(fe=>{l(st=>st.page==="build"&&st.visit===T?fe(st):st)},[T]),F=Le(fe=>{z(st=>st.buildSelection===fe?st:{...st,buildSelection:fe})},[z]),I=s(fe=>{z(st=>({...st,buildPending:fe(st.buildPending)}))},
"changeBuildPending"),q=!!x.data?.hardware_enabled,W=A&&(!!(m.data||m.verified)||m.isError),[U,ie]=K(null),Y=O(null),Q=!!U&&U.session===o.data?.session&&U.installation===o.data.installation&&U.owner===
o.binding?.owner&&U.revision===o.binding.revision,X=ms(o.data)&&(!o.buildReady||Q)||Q&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{U&&(!Q||!X)&&ie(null)},[U,Q,X]);let oe=X||
o.state!=="ready"&&!o.buildReady&&!o.reconciling,te=Q?"emulator":"build",ce=v.find(fe=>fe.id==="toolchain"),de=A&&ce?.state==="todo",H=o.state==="ready"&&A,V=Vp({ctx:e,enabled:H,polling:H&&de}),J=zp({
ctx:e,installing:V.starting||V.busy,installError:V.updateBlock,confirmInstallIdle:V.confirmIdle,running:H,status:x}),Oe=es(A?jt:null);rf({doctor:m,install:V,setPolling:r,studioActive:H,toolchainStep:ce});
let xe=s((fe,st=null)=>{if(!R.some(Tn=>Tn.id===fe))return;let to=s(()=>{l(Tn=>fe===Tn.page&&st===null?Tn:sh(fe,Tn.visit+1,t.workspace,st)),Pe(e,"page",fe)},"visitPage");B&&(fe!==d||st!==null)?B.leave(
to):to()},"go"),he=O(xe);he.current=xe,_(()=>hg((fe,st)=>he.current(fe,st)),[]);let me=O(null);ue(()=>{if(!o.arrived)return;let fe="buildHandoff:"+o.data.installation,st=o.data.session;me.current===fe+
st||Fe(e,fe)===st||(me.current=fe+st,Pe(e,po(t,"buildSelected"),"new"),Pe(e,fe,st),he.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let Me=s(()=>iS(i,x,g),"refresh"),ne=Ju(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:C,buildPlayer:B}),{pageLive:ae,frameRef:ve,readMetadata:ze,retainingBuild:$e,actionsReady:We,canUseBackend:Ge,canHandoff:se,canMovePlayer:Ke}=ne,[Re,
Ee]=K(!1),Ze=String(le(Sn).id),nt=!oe&&Re,Be=bu(e),Ye=yo(e,{options:!0,softwareOnly:!0,visible:nt}),Ce=mp({...ne,returning:o.returning,canOpenPlayer:p,ctx:e,gated:oe,go:xe,isCurrentGateway:g,optionsOpen:Re,
page:C,running:A}),Yt=$e||!A&&Ce.playerVisible,Lt={ambientStudio:!!w,draftFocus:Y,preparing:X?o.data:null,setupModel:o.setupModel,ctx:X||C==="build"?t:e,page:C,go:xe,refresh:Me,refreshing:b,backend:u,
doctor:m,gateway:h,status:x,viaProfile:k,install:V,pluginUpdate:J,hardwareOn:q,buildSelection:G,buildPending:P,buildPlayer:B,retainingBuild:$e,changeBuildPending:I,selectBuild:F,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(fe=>({id:Ce.game.id,reload:fe.reload+1})),"reload"),refresh:s(()=>{Me(),Ce.setEmu(fe=>({id:fe.id,reload:fe.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
fe=>!fe),"toggleCaptures")}},At=!oe&&(A||Yt),vt=ge(()=>({key:ne.playerTarget,actionsReady:We,canUseBackend:Ge}),[ne.playerTarget,We,Ge]),ee=A?null:a(rS,{backend:u,gateway:h,onRefresh:Me,refreshing:b,status:x},
"off"),Ue=At?a(Er.Provider,{value:vt,children:a(oh,{page:E,shell:Lt},C==="build"?C+t.workspace:C)},"page"):X?Q?a(qp,{flow:o,ctx:e},o.data.session):a(oh,{page:Wm("build"),shell:Lt},"draft"):oe?a(Qp,{flow:o,
ctx:e},"first-run"):ee,Je=X?Q?"flush":"build":oe?"cs-fr-pad":At?E.pad??null:null,Xe=H&&W&&!oe?v.find(fe=>!fe.complete):null,wt=At&&E.OverPlayer?a(E.OverPlayer,{shell:Lt},"over"):null,Rt=Ce.showPlayerStage||
Ce.frameKey?ae?a(Ln,{ctx:e,frameKey:Ce.frameKey,frameRef:ve,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:wt},"player"):Ce.onEmulator?a(Sr,{onBring:s(()=>Wt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${nt?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":X?te:C,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${OA.hermes}")`,"--cs-cart":Oe?`url("${Oe.cart}")`:void 0},children:[a(qd,{},"style"),!oe&&a(Lp,{update:J},"update-dialog"),a(oS,{reset:Be},"reset-run"),X?a(rh,{pages:R.filter(fe=>["build","games",
"emulator"].includes(fe.id)),nav:{page:te},progress:a(hc,{flow:o,onBuild:Q?()=>ie(null):null},o.data.operation),onGo:s(fe=>ie(fe==="emulator"?{session:o.data.session,installation:o.data.installation,owner:o.
binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):oe?null:a(rh,{nav:{page:C,playing:!!(Rt&&Ce.game&&Ce.player.data?.url)},onGo:s(fe=>{Ee(!1),xe(fe)},"onGo"),onRefresh:Me,progress:o.
buildReady?a(hc,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Re&&m.verified&&m.refetch(),Ee(fe=>!fe)},"toggle"),menu:Re?a(tS,{ctx:t,onClose:s(()=>Ee(!1),"onClose"),studio:{games:Ce.gameList,
read:ze,ready:We,scope:ne.metadataScope,status:x.data,statusKey:y,reset:Be,deviceSetup:Ye}},Ze):null},pages:R,update:J,viaProfile:k},"nav"),f("div",{className:Je?`cs-pad ${Je}`:"cs-pad",inert:nt||void 0,
children:[a(UA,{ctx:e},"background"),Xe?a(nf,{step:Xe},"repair"):null,a(Cf.Provider,{value:N.current,children:Ue}),oe?null:Rt,!oe&&Je&&se&&Ce.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Lt,canMovePlayer:Ke},
"side"):null,!oe&&Yt?ee:null,Je?null:a(jg,{ctx:e},"foot")]},"pad")]})})}s(UP,"StudioContents");var Oce={id:$,name:"hermretro",register(e){pg(e),NA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(IA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:ch,data:{
path:Is},render:s(()=>a(aS,{ctx:e}),"render")},{id:"nav",area:ph,order:60,data:{codicon:"game",label:"HermRetro",path:Is}},{id:"open",area:lh,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>L.navigate(Is),"run")}}])}};export{Oce as default};
