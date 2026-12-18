/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 7cfeba86e4495b28af45b2fb3bcf601dde24adb3dcbbd8b4f5259d3ef9a76236
 * body: sha256 78cb2b2c959111a7641e01fe624ba156177a1188a7de0beae5f9472bff29fce4
 */
var Zk=Object.defineProperty;var s=(e,t)=>Zk(e,"name",{value:t,configurable:!0});import{atom as he,Button as q,Codicon as O,CopyButton as el,Dialog as xt,DialogContent as yt,DialogFooter as Dt,DialogHeader as ht,DialogTitle as gt,host as z,Input as tl,ListRow as ym,MessageTextContent as ki,
PALETTE_AREA as wm,randomUuid as Jn,ROUTES_AREA as vm,SandboxedFrame as km,ScrollArea as Am,SegmentedControl as Sm,SIDEBAR_NAV_AREA as Em,Tip as Ot,ToolsetConfigPanel as Cm,useQuery as we,useQueryClient as Oe,
useTheme as Km,useValue as oe}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as _B,memo as Gr,useCallback as Pe,useContext as Ze,useEffect as _,useId as nl,useLayoutEffect as de,useMemo as fe,
useRef as D,useState as R,useSyncExternalStore as Nm}from"react";import{Fragment as Ue,jsx as a,jsxs as f}from"react/jsx-runtime";var W="hermretro",gs="/hermretro",Mt="demo",vo={id:Mt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ne="hermretro",Rm=`hermes plugins enable ${W}`,Bm=`/settings?tab=plugins&agent=${W}&profi\
le=${Ne}`,bs=`/capabilities?tab=plugins&plugin=${W}`,Ee="HermRetro";function Lr(e="accounts",t=Ne,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Lr,"providerSettings");function eA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(eA,"createEv\
ents");var Ai=eA(),xs=s((e,t)=>Ai.on(e,t),"on"),Xn=s((e,t)=>Ai.emit(e,t),"emit");function mn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(mn,"createRegistration");var ve=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
plugin.${W}.benchmark_batch_delete`,benchmark_compare:`plugin.${W}.benchmark_compare`,benchmark_cover:`plugin.${W}.benchmark_cover`,benchmark_export:`plugin.${W}.benchmark_export`,benchmark_keep:`plug\
in.${W}.benchmark_keep`,benchmark_lineup_delete:`plugin.${W}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${W}.benchmark_lineup_save`,benchmark_play:`plugin.${W}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${W}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${W}.benchmark_prompt_save`,benchmark_rate:`plugin.${W}.benchmark_rate`,benchmark_run:`plugin.${W}.benchmark_run`,benchmark_run_start:`\
plugin.${W}.benchmark_run_start`,benchmark_run_stop:`plugin.${W}.benchmark_run_stop`,benchmark_runs:`plugin.${W}.benchmark_runs`,benchmark_setup_save:`plugin.${W}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${W}.benchmark_timeline`,benchmark_transcript:`plugin.${W}.benchmark_transcript`,build:`plugin.${W}.build`,build_restore:`plugin.${W}.build_restore`,builds:`plugin.${W}.builds`,capture_image:`p\
lugin.${W}.capture_image`,captures:`plugin.${W}.captures`,device_install:`plugin.${W}.device_install`,device_software:`plugin.${W}.device_software`,doctor:`plugin.${W}.doctor`,first_run:`plugin.${W}.f\
irst_run`,game_build_status:`plugin.${W}.game_build_status`,game_check_updates:`plugin.${W}.game_check_updates`,game_contributions:`plugin.${W}.game_contributions`,game_delete:`plugin.${W}.game_delete`,
game_go_back:`plugin.${W}.game_go_back`,game_image:`plugin.${W}.game_image`,game_inspect:`plugin.${W}.game_inspect`,game_install:`plugin.${W}.game_install`,game_jobs:`plugin.${W}.game_jobs`,game_share:`\
plugin.${W}.game_share`,game_share_setup:`plugin.${W}.game_share_setup`,game_thumb:`plugin.${W}.game_thumb`,game_update:`plugin.${W}.game_update`,game_updates:`plugin.${W}.game_updates`,games:`plugin.${W}\
.games`,install:`plugin.${W}.install`,page_art:`plugin.${W}.page_art`,player:`plugin.${W}.player`,plugin_setting:`plugin.${W}.plugin_setting`,presentations:`plugin.${W}.presentations`,recorder:`plugin\
.${W}.recorder`,releases:`plugin.${W}.releases`,remove_tools:`plugin.${W}.remove_tools`,reset:`plugin.${W}.reset`,reset_plan:`plugin.${W}.reset_plan`,skins_folder:`plugin.${W}.skins_folder`,status:`pl\
ugin.${W}.status`,studio_profile:`plugin.${W}.studio_profile`}),Mm=ve.asset,Pm=ve.asset_info,Tm=ve.asset_restore,_m=ve.assets,Im=ve.benchmark,Dm=ve.benchmark_batch_delete,Om=ve.benchmark_compare,Gm=ve.
benchmark_cover,Lm=ve.benchmark_export,Fm=ve.benchmark_keep,zm=ve.benchmark_lineup_delete,Um=ve.benchmark_lineup_save,jm=ve.benchmark_play,qm=ve.benchmark_prompt_delete,Wm=ve.benchmark_prompt_save,$m=ve.
benchmark_rate,Hm=ve.benchmark_run,rl=ve.benchmark_run_start,Ym=ve.benchmark_run_stop,Vm=ve.benchmark_runs,Qm=ve.benchmark_setup_save,Jm=ve.benchmark_timeline,Ud=ve.benchmark_transcript,jd=ve.build,Xm=ve.
build_restore,Zm=ve.builds,eh=ve.capture_image,th=ve.captures,ys=ve.device_install,qd=ve.device_software,Si=ve.doctor,In=ve.first_run,nh=ve.game_build_status,rh=ve.game_check_updates,ko=ve.game_contributions,
Ei=ve.game_delete,ws=ve.game_go_back,oh=ve.game_image,Zn=ve.game_inspect,Gt=ve.game_install,Wd=ve.game_jobs,Ao=ve.game_share,er=ve.game_share_setup,sh=ve.game_thumb,Ci=ve.game_update,zB=ve.game_updates,
ih=ve.games,tr=ve.install,ah=ve.page_art,Dn=ve.player,ol=ve.plugin_setting,sl=ve.presentations,lh=ve.recorder,ch=ve.releases,Ki=ve.remove_tools,dh=ve.reset,$d=ve.reset_plan,uh=ve.skins_folder,Pt=ve.status,
il=ve.studio_profile;var tA=mn(),So,nA=0,al,dt=he(0),Eo=he(0),vs=new Map,nr=new Map;function ph(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(ph,"newDiscovery");function ks(){try{
return z.state.profile?.get?.()??null}catch{return null}}s(ks,"activeProfile");var nn=s(()=>z.activeConnectionId?.()??z.state.connectionId?.get()??null,"ambientConnection");function ke(){let e=nn(),t=ks();
if(So?.connectionId!==e||So?.profile!==t){let n=So,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?vs.set(n.key,o):vs.delete(n.key)}So=
{connectionId:e,profile:t,key:r,id:++nA,stamp:Symbol(),discovery:ph(vs.get(r))},n&&al?.(n)}return So}s(ke,"routingVisit");var hn={get:ke,listen(e){let t=z.state.connectionId?.listen?.(e),n=z.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function fh(e,t){al=t;let n=tA(e,()=>{let r=So;So=void 0,al=void 0,vs.clear();for(let{pending:o}of nr.values())for(let i of o)i();nr.clear(),r&&t(r)});n.add(z.state.
connectionId?.listen?.(ke)),n.add(z.state.profile?.listen?.(ke))}s(fh,"watchRouting");var ut=s(()=>ke().discovery,"currentRouting");function mh({owner:e=ke(),rescan:t=!1}={}){if(e!==ke())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=ph(null,t?0:r,n),al?.(e),e.discovery}s(mh,"forgetRoute");var Hd=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ll=s((e,t)=>Hd(t?.connectionId??
e.connectionId,ct(t)??e.profile),"targetRouteKey"),cl=s((e,t)=>(nr.get(e)?.deletedAt??0)>t,"deletedAfter"),rn=s((e,t,n=0)=>!cl(ll(e,t),n),"routeStillPresent");async function Ni(e,t,n={},r,o=dt.get()){
let i=ll(e,t),l=s(()=>!cl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=nr.get(i)??{deletedAt:0,pending:new Set};nr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=wt(t,Pt,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&nr.get(i)===c&&nr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Ni,"readRouteStatus");function wt(e,t,n,r,o){return e?o!==void 0?z.requestProfile(e,t,n,r,o):r===void 0?z.requestProfile(e,t,n):z.requestProfile(e,t,n,r):r===void 0?z.request(
t,n):z.request(t,n,r)}s(wt,"requestRoute");function hh(e,t){let n=ke(),r=Hd(t?.connectionId??e.connectionId,ct(t)??Ne),o=nr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,nr.set(r,o);let i=s(
(c,d)=>c?.route&&Hd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of vs)i(d)&&vs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(hh,"forgetDeletedStudio");var On=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function gh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Eo.set(Eo.get()+1))}s(gh,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=ut();
return e?.profile===Ne?e:t||ks()===Ne?{route:null,profile:null}:null}s(pt,"studioTarget");var rr=s(()=>pt()?.route?.connectionId??nn(),"studioConnection"),bh=3e4;function ct(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(ct,"routeProfile");async function rA(e,t){if(typeof z.profileRoutes!="function"||typeof z.requestProfile!="function")return[];let n=await z.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(ct(o)===Ne)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(rA,"profileRoutes");async function*xh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await rA(e,t),c=n?l.filter(d=>ct(d)===Ne):l.filter(d=>(d?.profile??ct(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=ll(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Ni(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:ct(d),stillPresent:m,revision:r})}catch{}if(n&&!cl(u,r))return}}if(!c.some(d=>cl(ll(e,d),i)))return}}s(xh,"probeRoutes");async function Yd(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Yd(e),"resume")}}s(Yd,"nextCandidate");function yh(e,t){return Yd(xh(e,t,!1))}s(yh,"findRoute");function wh(e,t){return Yd(xh(e,t,!0))}s(wh,"readStudioRoute");var dl=he(0),ul=s(()=>dl.set(dl.get()+1),"toolsChanged"),Co=15e4;function Ko(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||ct(e.route)===Ne))}s(Ko,"verifiedStudio");function vh(e){if(!Ko(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Ne:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===ke()&&r===dt.get()&&d===ut(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>wt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Ni(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(vh,"returningStudio");var hl=Bt(()=>!0);function Ae(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ae,"describeRequestError");var kh=he(
null);function Sh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ks(),connectionId:nn()}}s(Sh,"backendTarget");async function Vd(e,t,n,r,o=null,i=null){let l=Sh(
o,i);return t===Pt?{...await Ni(e,o,n,r),profile:i,target:l}:{data:await wt(o,t,n,r),profile:i,target:l}}s(Vd,"requestBackend");function Jt(e,t={},n){let r=ke(),o=r.discovery;return Eh(r,o,()=>ut()===
o,e,t,n)}s(Jt,"callBackend");function Ah(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Ah,"keepFallbackProbe");async function oA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<bh)return;t.scannedAt=Date.now(),Ah(t,yh(e,()=>ut()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Ah(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(oA,"discoverFallback");async function Eh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Ne)try{return await Vd(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ae(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Vd(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Pt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ae(d).notLoaded||!n()||!t.selection?.route&&(await oA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await Vd(e,r,o,i,u.route,u.profile)}catch(p){throw Ae(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Eh,"callDiscoveredBackend");async function sA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Eh(e,t,n,Pt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ne){let u=t.adoption??=
{first:wh(e,()=>ut()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Ne&&(t.scan=null,t.selection={route:p.route,profile:Ne}),t.selection.route===p.route))return{data:{...p.data,via_profile:Ne,doctorTarget:Sh(p.route,Ne)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(sA,"fetchStatus");var on=[W,"status"],No=[W,"doctor"],iA=mn(),pl;
function Qd(e,t){return!t?.doctorTarget||rn(e,t.doctorTarget.route,t.routeRevision)}s(Qd,"statusTargetPresent");function fl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(fl,"statusMatchesSelection");function Ch(e){fh(e,n=>{pl?.cancelQueries(
{queryKey:on,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),iA(e,()=>{pl=void 0}).add(dt.listen(()=>{pl?.invalidateQueries({queryKey:on,predicate:s(({queryKey:n,state:r})=>!Qd(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Ch,"startBackend");function ml({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(ml,"\
cancelQuery");async function aA(e,t,n,r){let o=ke();if(o.profile!==t||o.connectionId!==n)return ml(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ut()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await sA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(aA,"fetchStatusForQuery");async function Ro(e,t,n){
if(!t())return ml(e),null;try{let r=await n();return t()?r:null}finally{t()||ml(e)}}s(Ro,"fetchWhileCurrent");async function lA(e,t){if(e?.route)return z.requestProfile(e.route,Si,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Ro(t,()=>e.profile===ks()&&e.connectionId===nn(),()=>z.request(Si,{},6e4))}s(lA,"fetchDoctor");function Jd(e,t=ks()){let n=e?.doctorTarget;return{queryKey:[
...No,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>lA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(Jd,"doctorQueryOptions");function cA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:on}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(cA,"lastStatus");function Kh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=Oe();_(()=>{pl=l},[l]);let c=oe(z.state.gateway);oe(z.state.connectionId??kh),oe(z.state.
profile??kh),oe(dt);let d=ke(),{connectionId:u,profile:p}=d,m=oe(z.state.focusedSessionId),h=c==="open",g=s(()=>d===ke(),"isCurrentGateway"),b=[...on,m??null,p,u];o&&b.push(o.key);let y=we({queryKey:b,
queryFn:s(T=>aA(T,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(T=>e?4e3:o&&T.state?.data?.ok&&!T.state.error?Co:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>cA(l,p,u,o),"placeholderD\
ata"),retry:!1}),x=y.data,S=!!x?.ok,w=x?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&Qd(d,x)&&(!w||fl(d,w)&&(x.routeVisit===d.stamp||!!w.route)),"canOpenPlayer"),k=!!(w&&Qd(d,x)&&(w.route||w.connectionId===
u&&w.profile===p)),v=o&&k&&S&&!y.isError&&!x.restart_needed&&x.engine?.present&&x.engine.verified&&x.engine.identity?o.operation:null,C=Jd(y.data,p),N=l.getQueryState?.(C.queryKey),E=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),B={...we({...C,enabled:n&&r&&(!v||t||!!E)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:v},
F="checking";return h?i?F="checking":y.isError?F=Ae(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?F="error":S&&(!o||k&&fl(d,w))&&(F="ok"):F="offline",{backend:F,canOpenPlayer:A,connected:h,
doctor:B,gateway:c,isCurrentGateway:g,status:y,statusKey:b}}s(Kh,"useBackend");async function Lt(e,t={},n){let r=ut().selection?.route;return wt(r,e,t,n)}s(Lt,"callStudio");function gl(e,t){let n=ke();
return r=>n!==ke()||!t()?(ml(r),null):Lt(Dn,{id:e},3e4)}s(gl,"studioPlayerRequest");async function Xd(e=Lt,{catalog:t=!1}={}){let n=await e(ih,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(Xd,"readGamesShelf");async function be(e,t={},n,r){let o=pt();if(!o)throw new On;return wt(o.route,e,t,n,r)}s(
be,"callStudioOnly");function tt(e,t){let{message:n,notLoaded:r}=Ae(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(tt,"studioEr\
ror");function je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(je,"stored");function Re(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Re,"remember");var Ri=null;function Nh(e){return Ri=e,()=>{Ri===e&&(Ri=null)}}s(Nh,"lendGo");async function eu(e,t){try{return await z.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(eu,"insertText");
async function dA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await eu(t,n))return!0}return!1}s(dA,"insertWhenMount\
ed");var Zd=s(()=>z.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function uA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);z.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await eu(null,t)){Zd();return}if(!o())return;let c=z.state.focusedSessionId.get();if(c&&await eu(c,t)){Zd();return}}if(!o())
return;if(typeof z.newChat=="function")try{if(await(i?z.newChat(r.chatRoute??i):z.newChat()),await dA(e,"new",t,o)){Zd();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
z.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(uA,"\
sendPromptToChat");var jt=s(e=>!!e&&e.id!==Mt&&e.source!==!0,"chatless");function Xt(e,t,n=null,r=()=>!0){if(r()){if(t.id===Mt)return n?uA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!jt(t)){if(n&&Xn("g\
ames.chatPromptRequested",{game:t,prompt:n}),Ri){Ri("build",t.id);return}Re(e,"page","build")&&Re(e,"buildSelected",t.id),z.navigate(gs)}}}s(Xt,"openGameChat");var or=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],sr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function ir(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...or,["ultra","Ultra","Maximum reasoning"]]:or).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(ir,"effort\
Levels");var Bo=s(e=>or.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function vt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(vt,"modelName");
var As=s(e=>{let{name:t,tags:n}=vt(e);return[t,...n].join(" ")},"modelTitle"),tu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Fr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Fr,
"providerMarks");var pA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},fA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},mA=new Map(Object.entries(fA).flatMap(([e,t])=>t.map(n=>[n,e]))),Rh=s(e=>pA[mA.get(String(e??"").toLowerCase())]??null,"providerBrand");var hA=[`${W}-session`,"page-art"];function Mo(e=null){let{data:t}=we({queryKey:hA,queryFn:s(()=>e(ah,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Mo,"usePageArt");function Bh(e){let t=Mo()?.logos,n=Rh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Bh,"useProvider\
Logo");function sn({slug:e,letters:t,className:n,fallback:r}){let o=Bh(e),i=Km().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(sn,"ProviderMark");var Po="*starred",ar=s((e,t)=>`${e}:${t}`,"starKey");function Mh(e,t,n,r){return fe(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||vt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Po)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(ar(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(Mh,"useModelRows");function Ph({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Po,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(sn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(Ph,"ProviderRail");function gA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=vt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(sn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(gA,"ModelRow");function Th({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(x=>i(x.target.value),"onChange"),onKeyDown:s(x=>{x.key==="Ente\
r"&&y&&!(u&&!c(y))&&(x.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(S=>a(gA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:m,onStar:h,row:S,starred:p.has(ar(S.provider,S.model)),withProvider:b},ar(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(Th,"ModelList");
var Ss=s(e=>()=>{e(),z.navigate?.(Lr("accounts",void 0,rr()))},"connectProvider");function Bi(e){let[t,n]=R(()=>{let o=je(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Re(e,"buildModelStars",[...i])},
"toggle")]}s(Bi,"useModelStars");function Mi(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===Po||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=Mh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(Mi,"useModelBrowse");function bA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Po)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(bA,"listHead");function xA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Po?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(xA,"\
listEmpty");function Pi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:S,needle:w,openTab:A,query:k,setQuery:v}=e,C=t.find(N=>N.slug===x)??null;return[a(Ph,{marks:n,onConnect:d,onTab:A,providers:t,tab:w?null:x},"rail"),a(Th,{empty:xA(e,p,m,h),full:y,groups:S,
head:bA(e,C,g,u),many:b,marks:n,onChoose:c,onStar:s(N=>o(ar(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&x===Po},"list")]}s(
Pi,"ModelBrowser");var _h=5e3,Ih="modelCatalogs",yA=4,nu=new Map,ru=null,Ti=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),bl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),ou=s((e,t)=>bl(e).find(n=>n?.slug===
t.slug),"rowOf");function su(e){ru=e??null,nu.clear()}s(su,"keepCatalogs");function Dh(){let e=je(ru,Ih);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Dh,"saved");var Oh=s(e=>nu.get(e)??{providers:Dh().
find(([t])=>t===e)?.[1]},"settledOn");function Gh(e,t){let n=Ti(e),r=Ti(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Gh,"keepListed");function wA(e,t){let n=Oh(e),r=bl(t).map(o=>o.total_models>Ti(o).length?Gh(ou(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));nu.set(e,{providers:r}),Re(ru,Ih,[...Dh().filter(([o])=>o!==e).slice(1-yA),[e,r]])}s(wA,"settle");var vA=s((e,t)=>bl(
t).length?{...t,providers:t.providers.map(n=>Gh(ou(e,n),n))}:t,"keepModels"),kA=s((e,t)=>bl(t).some(n=>Ti(ou(e,n)).some(r=>!Ti(n).includes(r))),"leavesOut");function _i(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Oh(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<_h;return h&&!g&&!kA(p.first,m)?(i?.promise===l&&o()&&wA(c,m),{answer:m,source:c,since:null}):{answer:vA(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?_h:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(_i,"catalogRead");var xl=new Set(["openai-codex","openai-api"]),zr=s((e,t)=>xl.has(e)&&t?.fast===!0,"hasFastMode"),Es=s((e,t)=>({model:t.model,provider:t.provider,...e&&!zr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function yl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(yl,"confirmedProvider");function iu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=yl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(iu,"allowedDraft");function au(e,t){if(!pt()||!e?.latest()||e.owner!==ke()||e.source!==rr()||e.revision!==dt.get()||e.studio!==Eo.get()||!iu(e,t))throw new Error("Choose \
an available studio model.")}s(au,"requireDraftRoute");function Ii(e,t){let n=D(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Ii,"useModelReturn");var lu=0,Lh=he(0);function cu(e,t){let n=fe(()=>he(++lu),
[e,t]);return Ii(!0,()=>n.set(++lu)),de(()=>()=>n.set(++lu),[n]),n}s(cu,"useDraftCatalogVisit");function To(e,t=!0,n=Lh){let r=oe(hn),o=oe(z.state.gateway),i=oe(dt),l=oe(Eo),c=pt(),d=rr(),u=Oe(),p=oe(
n),m=[W,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&rr()===d&&ke()===r&&dt.get()===i&&Eo.get()===l,"current"),b=_i(u,m,()=>d,()=>be("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>Ro(A,g,b.queryFn),"queryFn"),x=we({...b,select:e?b.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Ii(h&&
n===Lh,()=>x.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(m)?.dataUpdateCount,w=fe(()=>{if(e)return x.data;if(x.isError||x.isPending||!x.data||!c)return null;let A=s((v,C)=>({...v,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(m);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===C},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let v=u.getQueryState(m);return!g()||!v?.
data?null:A(v.data.latest??v.data.answer,v.dataUpdateCount)},"afterInstall");return{...A(x.data,S),afterInstall:k}},[e,x.data,x.isError,x.isPending,c,r,i,l,d,S,n,p]);return{...x,data:w}}s(To,"useModel\
Options");var zh="buildModel",du=he({saves:0,unsaved:null});function wl(e){let t=je(e,zh);return t&&typeof t=="object"?t:{}}s(wl,"savedDraftModel");function vl(e,t){du.set({saves:du.get().saves+1,unsaved:Re(e,zh,
t)?null:t})}s(vl,"saveDraftModel");var AA=s((e,t)=>!e||!sr(e)&&ir(e).some(([n])=>n===t),"effortAllowed");function Fh({effort:e,...t},n){return e&&AA(n,e)?{...t,effort:e}:t}s(Fh,"withEffort");var _o=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Di=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),uu=s((e,t,n)=>Di(e,t)?.capabilities?.[n]??null,"modelCaps"),Oi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function kl(e,t){let{unsaved:n}=oe(du),r=To(null,t,e.modelVisit),o=n??wl(e),i=o.provider||o.model?o:r.data,l=iu(r.data,i)?i:null,c=_o(r.data),d=uu(c,l?.provider,
l?.model),u=Fh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Oi(m,r)||vl(e,Fh(m,uu(c,m.provider,m.model)))},"update"),r]}s(kl,"useDraftPick");
function Al(e){let[t,n,r]=kl(e,!0),o=fe(()=>_o(r.data),[r.data]),i=Di(o,t.provider)?.slug??t.provider,l=uu(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:zr(i,l),effortOpen:Oi(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Es(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(Al,"useNewChatModel");var Uh="buildStartWith",Ur=he(!1),pu=null,jh=null;function fu(e){jh=e}s(fu,"setStartPlanListener");function mu(e){pu=e??null;try{Ur.set(pu?.storage?.get(Uh,null)==="plan")}catch{}}s(mu,"restoreStartPl\
an");function hu(){let e=s(t=>{Ur.set(t),Re(pu,Uh,t?"plan":"build"),jh?.(t)},"choose");return[oe(Ur),e]}s(hu,"useStartPlan");async function Gi(e,t){let n=await e(nh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Gi,"readGameBuildStatus");async function lr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Lt(eh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:tt(n,"save screenshots")}}}s(lr,"saveCapture");function SA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(SA,"annotationText");async function Li(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let{path:o,failure:i}=await lr(t,typeof n.image=="string"?n.image:"");r()&&(await Xt(e,t,SA(t,n,o),r),i&&z.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Li,"annotateGame");async function Fi(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await lr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Xt(e,t,c,r),l&&z.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Fi,"askAboutGame");var qt=he(null),Cs=new Set,zi=new Map;function Sl(e,t=()=>{}){let n=[...Cs].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Sl,"afterSaves");var Ft=s((e,t=()=>{})=>{if(qt.get()!==e&&!zi.has(e)){let n=s(o=>()=>{zi.delete(e),o()},
"settled"),r=Sl(n(()=>qt.set(e)),n(t));r&&zi.set(e,r)}},"claimLive"),gn=s(e=>{zi.get(e)?.(),zi.delete(e),qt.get()===e&&qt.set(null)},"releaseLive"),Ks=s((e,t)=>qt.get()===e?Sl(t):t(),"leaveLive");var EA=he(null),Cl="emulatorGame";function qh(e){let t=je(e,Cl);return typeof t=="string"&&t?t:null}s(qh,"pickedGame");function Wh({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=D(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return de(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(Wh,"useMountedGame");function Ui(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Ui,"playerBackend");var El=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function gu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=Oe(),c=D(null),d=D(!1),u=D(null),p=ke(),m=ut().selection,h=Ui(p,m),g=n.data?.routeRevision??0,b=e==="ok",y=b&&t()&&rn(p,h.route,g),x=b||e==="checking",S=c.current,w=S&&rn(S.owner,S.route,S.revision),
A=w&&S.key===h.key,k=A||w&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,v=w&&(x&&S.owner===p||(m?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
C=y?{...h,owner:p,revision:g,frameKey:k?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(x||e==="failed")&&v?S:null,N=y;de(()=>(c.current=C,d.current=N,()=>{d.current=!1}),[C,N]);let E=oe(qt),
K=E==="page",B=D(null),F=oe(i?.mountedGame??EA),T=!N&&!!(C&&K&&B.current),M=!N&&!!(C&&o==="build"&&i&&(F||u.current===i));de(()=>{u.current=M?i:null},[M,i]);let P=s(()=>!!(C&&p===ke()&&c.current?.token===
C.token&&rn(C.owner,C.route,C.revision)),"stillCurrent"),U=s(()=>Ui(p,ut().selection).key===C.key,"onServingBackend"),G=D(null);de(()=>{G.current=()=>d.current&&P()&&t()&&U()});let I=C?.token,j=Pe(()=>!!(I&&
p===ke()&&I===c.current?.token&&G.current?.()),[p,I]),H=s(()=>{if(!P()||!El(C,c.current))return!1;let Y=z.state.focusedSessionId.get()??null,Q=l.getQueryData([...on,Y,p.profile,p.connectionId,...r.slice(
5)]);return Q?.routeVisit!==p.stamp||El(C,Ui(p,Q.doctorTarget))},"metadataCurrent");return{liveOwner:E,pageLive:K,frameRef:B,buildFrame:F,retainingEmulator:T,retainingBuild:M,canUseBackend:j,actionsReady:N,
canMovePlayer:s(()=>H()&&El(C,Ui(p,ut().selection)),"canMovePlayer"),readMetadata:s((Y,Q)=>Ro(Y,H,()=>Q((re,ee)=>{let te=Ui(p,ut().selection),me=El(C,te)?te.route:C.route;return wt(me,re,ee)})),"readM\
etadata"),canHandoff:!!(C&&h.key===C.key),playerTarget:C?.frameKey??"null",gamesProfile:C?.viaProfile??null,metadataScope:C?.key??null}}s(gu,"usePlayerContinuity");var Io=he({});function bu({gameId:e,...t}){Io.set({...Io.get(),[e]:t})}s(bu,"notePresented");function $h(e=null,t=void 0){let n=he(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=be(
sl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ae(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Io.get(),since:n,
capture:o,startedChat:e}}s($h,"selectionState");async function Kl(e,t){let n=$h(e,t);return await n.capture(),n}s(Kl,"playerSelection");function xu(){let e=he($h()),t=he(null),n=null,r=s(i=>Ks(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Kl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(xu,"createBuildPlayerVisit");var kt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Wt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),eT=Object.freeze(["full","screen","device"]),tT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Do=160,vn=144,Hh=850/1440,Yh=.621177;var jr=Object.freeze(["fit",2,3,4]),Nl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),CA=s(e=>({width:Do*e,height:vn*e}),"screenAt"),KA=s(e=>{let t=Do*e/Yh;return{width:t,height:t/Hh}},"deviceAt");function NA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(NA,"largestStep");function Vh(e,t,n){let r=e==="device"?KA:CA,o=NA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:jr.filter(l=>l==="fit"||l<=o)}}s(Vh,"playerSize");var Xh="inlinePlayer",Qh={view:"screen",scale:"fit",finish:"",panel:!1},yu=he(null);function Zh(e){let t={...Qh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:jr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Qh.finish,panel:t.panel===!0}}s(Zh,"clean");var Jh=s(e=>yu.get()??Zh(e.storage.get(Xh,null)),"current");function ji(e){
let t=oe(yu)??Jh(e),n=Pe(r=>{let o=Zh({...Jh(e),...r});e.storage.set(Xh,o),yu.set(o)},[]);return[t,n]}s(ji,"usePlayerPrefs");var Rl=new Map,qi;function RA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return qi??=new IntersectionObserver(n=>{for(let r of n)Rl.get(r.target)?.(r.isIntersecting)}),Rl.set(e,t),qi.
observe(e),()=>{Rl.delete(e),qi.unobserve(e),Rl.size||(qi.disconnect(),qi=null)}}s(RA,"observe");function Oo(e=!0){let t=D(null),[n,r]=R(!1);return _(()=>e&&t.current?RA(t.current,r):void 0,[e]),[t,n]}
s(Oo,"useOnScreen");var BA={get:s(()=>null,"get")};function eg(e,t){let n=oe(z.state.profile??BA),r=ut().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=we({queryKey:[W,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Lt(
oh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(eg,"useGameImageQuery");function kn(e,t){return eg(e,t).image}s(kn,"useGameImage");function cr(e){let[t,n]=Oo(!!e?.imageVersion),{image:r,pending:o}=eg(
e,n);return[t,r,o]}s(cr,"useVisibleGameImage");function Go({game:e,...t}){let[n,r,o]=cr(e);return a(zt,{...t,image:r,imageRef:n,pending:o})}s(Go,"Cartridge");function zt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=D(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(zt,"CartridgeButton");var wu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ns(e){return`Build ${wu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ns,"buildPrompt");function vu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[W,"games",t.profile,t.scope,t.key]:[W,"games",o,i],u=ut(),p=s((N,E)=>t?
Ro(N,()=>t.current(u),()=>E(t.request)):l(N,E),"read"),m=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let b=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?E=>t&&E.state?.data&&
!E.state.error?Co:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=we({...b(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,E=>Xd(E,{catalog:!0})),"queryFn")}),x=we({...b(r&&!n),queryKey:d,
queryFn:s(N=>p(N,Xd),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&x.data?{...y,data:x.data}:y,w=Array.isArray(x.data?.games)?x.data.games:[],A=(x.data??y.data)?.demo,k={...vo,
...A&&typeof A=="object"?A:{},id:Mt},v=h?.scope===m&&h.id===c?y.data?.games.find(N=>N.id===c):null;return{games:x,demo:k,gameList:w,shelf:n?S:x,catalogPick:v,seedPlay:s(N=>g({id:N,scope:m}),"seedPlay")}}
s(vu,"useGamesShelf");function Et(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Et,"formatBytes");function tg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(tg,"ago");function ku(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=D(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(ku,"useVisibleInterval");function An(e,t=1e3){let[n,r]=R(()=>Date.now());return ku(e,t,()=>r(Date.now()),{immediate:!0}),n}s(An,"useNow");function Rs(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Rs,"spanWords");function Wi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Wi,"clock");function Bs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Bs,"timeOfDay");function Ms({since:e}){let t=An(!!e);return e?Wi(t-e):""}s(Ms,"Elapsed");function Bl(e,t,n){let r=D(n),o=D(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Bl,"useVisibleRefresh");var Ml={gbstudio:"GB Studio",gbdk:"GBDK"},Ps={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Au(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Ml[e.kind]??e.kind??null:null,e.rom?.size?Et(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${tg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(Au,"gameMeta");function Su(e){return`The last build of ${wu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Su,"fixPrompt");function Eu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=Oe();_(()=>xs("games.removed",l=>{let c={queryKey:[W,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Eu,"useRemovedGames");var Cu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",ze="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var bn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ut({ctx:e,href:t,children:n,variant:r="link"}){return f(q,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(Ut,"ExternalLink");function ng({command:e}){return f("div",{style:{...Cu.row,gap:4},children:[a("code",{className:"font-mono",style:Cu.code,children:e}),a(el,{appearance:"icon",label:"Copy command",
text:e})]})}s(ng,"CommandLine");async function an(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);z.notify({kind:"info",message:o?n:t})}}s(an,
"revealOrCopy");function rg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ut,{ctx:e,href:bn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(rg,"Footer");function Ts({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Ts,"PageHead");function _s({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Ot,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(q,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(_s,"AsyncButton");function Sn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Sn,"Lede");function $i({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s($i,
"Small");var og="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:og,pathLength:100}),a("path",{className:"run",d:og,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function Pl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Pl,"playableSha");function MA(e){return e?.web?.buildId??Pl(e)}s(MA,"playableIdentity");function Lo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=MA(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Lo,"playableUpdate");function ig(e,t){return t?.isError?Ae(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":tt(t.error,"run the player"):e?.
id===Mt&&t?.data?.error?String(t.data.error):null}s(ig,"playerFailure");function En({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||ig(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(q,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(En,"PlayerNotice");function sg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(sg,"Starting");
var PA=8e3;function TA(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),PA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(TA,"useFrameShown");function Cn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=TA(c??null,o),g=null;if(e){let b=n?.data;ig(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Sn,{children:b.error}),jt(e)?null:a(_s,{icon:"comme\
nt-discussion",run:s(()=>Xt(u,e,Ns(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(sg,{game:e},"starting"),a(km,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(sg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Cn,"PlayerStage");function dr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Sn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(q,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(dr,"PlayerAway");var Ds=he(new Map),Is=null;function ag(e){return oe(Ds).get(e)??{}}s(ag,"useInstallation");function lg(e,t){de(()=>{if(t)return Is=e,()=>{Is===e&&(Is=null)}},[e,t])}s(lg,"usePlayingRequest");function Ku(e,t){
Ds.set(new Map(Ds.get()).set(e,t))}s(Ku,"update");function Nu(e,t){return Ds.get().get(e)?.pending?!1:(Ku(e,{pending:t,held:null,saving:[]}),!0)}s(Nu,"restoreSwap");async function Ru(e,t){let n=Ds.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Is?.id===e?Is:null,o=r?[...Cs].map(l=>l()).filter(Boolean):[];if(Ku(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Hi(e,t,!1),"Could not save the game. Try again."}s(Ru,"holdForSwap");function Hi(e,t,n){let r=Ds.get().get(e);if(r?.pending===t){if(!n&&r.held===Is)for(let o of r.
saving)o.resume();Ku(e,{revision:n?t:r.revision})}}s(Hi,"finishSwap");var cg=0,Os=Bt(!0),ur=Bt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),dg=he(null),pg=he(null),fg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function _A(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||z.state.gateway.get()!=="open"||!t.isActive()||fg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>wt(i.route,Dn,c,d),"queryFn")}).catch(()=>{})}s(_A,"recoverOpen");function Bu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[W,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:fg(l)+ +(l.state.fetchStatus!=="idle")}]));pg.set({target:t,isCurrent:n,attempts:i})}s(Bu,"recoverPlayerOpens");function ug(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(ug,"unavailable");function Fo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=Ze(Os),{revision:p,
pending:m,held:h}=ag(t),g=u&&d&&!m,b=Oe(),y=oe(pg);oe(z.state.connectionId??dg),oe(z.state.profile??dg);let x=ke(),[S,w]=R(null),[A,k]=R(()=>({target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:ug(
o,null),key:++cg})),[v,C]=R(null),N=S?.key===A.key?S:null,E=ug(o,N),K=l&&g?Lo(o,N):null,B=A.visit!==x&&(!N||c===null&&A.visit.connectionId!==x.connectionId),F=A.id===t&&A.revision!==p,T=F||B||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==E||K&&K!==A.build,M=T&&!F&&r&&!!N&&v!==A.key,P=T&&!M?{target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:E,build:K,key:++cg}:A;P!==A&&k(P),_(
()=>{M&&Sl(()=>C(A.key))},[M,A.key,c,t,n,K]);let U=fe(()=>[W,"player",...e?[e]:[],P.id,P.reload,P.key],[e,P]),G=we({queryKey:U,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),I=m&&P!==h?{isPending:!0}:G,{url:j,buildId:H,romSha256:$,builtAt:ae}=I.data??{};return lg(P,r&&!!j),_(()=>{if(!r||!g||!y)return;let Y=b.getQueryCache().find({queryKey:U,exact:!0}),Q=y.attempts.
get(Y);Q&&(y.attempts.delete(Y),_A(b,Y,P.id,Q,y))},[r,g,y,b,U,P.id]),_(()=>{r&&j&&w({key:P.key,url:j,buildId:H,romSha256:$,builtAt:ae})},[P.key,r,j,H,$,ae]),{player:I,opened:`${P.target}:${P.id}:${P.reload}\
:${P.revision??""}`}}s(Fo,"usePlayerQuery");function Tl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Tl,"backgroundOf");var IA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,DA=/^#[0-9a-f]{6}$/i;var qr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Yi=s(e=>typeof e=="string"&&e.length<=4e6&&IA.test(e)?e:"","cleanImage"),mg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&DA.test(t)):null,"cleanColors");function hg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[qr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:qr(
n,600)]))}s(hg,"cleanMetadata");function OA(e,t){let n=mg(e?.colors),r=mg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:qr(e?.id,200),name:qr(e?.name,120),role:qr(e?.role,40),
metadata:hg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Yi(e?.image)}}s(OA,"cleanMark");var Mu=s(e=>Array.isArray(e)?e.slice(0,20).map(OA).filter(t=>t.id):[],"cleanMarks");function gg(e){
return{target:{name:qr(e?.target?.name,120),role:qr(e?.target?.role,40),metadata:hg(e?.target?.metadata)},note:qr(e?.note,2e3),image:Yi(e?.image)}}s(gg,"cleanNote");var bg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},xg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},yg=s(e=>Object.hasOwn(xg,e)?xg[e]:e.length===1?e.toUpperCase():e,"cap"),GA=new Set(["shift","control","alt","meta","tab","escape"]);function Pu(e){
let t=new Map;for(let[r,o]of Object.entries(bg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!GA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(bg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(yg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Pu,"bindingsFor");var wg=Pu(),Vi=wg.buttons;function vg(e,t=wg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?yg(n):null}
s(vg,"gameKey");var FA="input, textarea, select, [contenteditable]",zA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",UA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",kg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),jA=2500;function qA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Tl(e.parentElement,getComputedStyle).css,ink:t.color}}s(qA,"appColours");function WA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(WA,"themeCss");function Tu(e,t){let n=e.target;return!vg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(FA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(zA):!e.key.startsWith("Arrow")||!n?.closest?.(UA)}s(Tu,"forwardsGameKey");function Gn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(kg),[p,m]=R([]),h=D(new Map),g=D(0),b=D({}),y=D(),x=D(!o),S=D(!1),w=D(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let A=Pe(P=>{try{t.current?.contentWindow?.postMessage(P,"*")}catch{}},
[]),k=Pe((P,U={})=>A({cs:"cmd",...U,type:P}),[]),v=Pe(()=>k(b.current.visible?kt.RELEASE:kt.HOLD),[]),C=D(""),N=Pe(P=>{let U=t.current?WA(qA(t.current)):"";U&&!(P&&U===C.current)&&(C.current=U,k(kt.THEME,
{css:U}))},[]),E=Pe(()=>{for(let{key:P,code:U}of w.current.values())k(kt.KEY,{key:P,code:U,down:!1});w.current.clear()},[]),K=Pe(()=>{y.current=void 0,u(kg),m([]),w.current.clear(),S.current=!1;for(let P of h.
current.values())P();h.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let P=s(U=>{x.current=!!(o.current&&U.target&&o.current.contains(U.target)),x.current||E()},"arm");return window.addEventListener(
"pointerdown",P,!0),window.addEventListener("focusin",P,!0),()=>{window.removeEventListener("pointerdown",P,!0),window.removeEventListener("focusin",P,!0)}},[]);let B=Pe((P,U,G=jA)=>new Promise(I=>{let j=++g.
current;h.current.set(j,(H=U)=>I(H)),k(P,{id:j}),e.setTimeout(()=>{h.current.has(j)&&(h.current.delete(j),I(U))},G)}),[]);_(()=>{let P=s((I,j)=>{let H=h.current.get(I);H&&(h.current.delete(I),H(j))},"\
answer"),U={[Wt.LISTENING]:I=>{K(),S.current=I.saves===!0,v(),N(!1)},[Wt.FOCUS]:I=>c(!!I.value),[Wt.SNAP]:I=>P(I.id,Yi(I.url)),[Wt.STATE]:I=>{N(!1),y.current=Pu(I.controls),u({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!I.paused,muted:!!I.muted,annotating:!!I.annotating,recording:!!I.recording})},[Wt.MARKS]:I=>m(Mu(I.marks)),[Wt.TAKEN]:I=>P(I.id,{image:Yi(I.image),marks:Mu(I.marks)}),
[Wt.FLUSHED]:I=>P(I.id,I.kept===!0),[Wt.NOTE]:I=>{b.current.onAnnotate?.(gg(I))},[Wt.LOG]:I=>I.level==="error"&&console.warn("[Chromatic player]",String(I.text??"").slice(0,500))},G=s(I=>{let j=t.current,
H=I.data;j&&I.source===j.contentWindow&&H&&typeof H=="object"&&U[H.cs]?.(H)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),_(()=>{if(!n)return;
let P=s(U=>{let G=U.type==="keydown",I=U.code||U.key,j=w.current.get(I);if(!G&&j){w.current.delete(I),k(kt.KEY,{...j,down:!1});return}!t.current||!x.current||!Tu(U,y.current)||(U.preventDefault(),U.repeat||
(G&&w.current.set(I,{key:U.key,code:U.code}),k(kt.KEY,{key:U.key,code:U.code,down:G})))},"forward");return window.addEventListener("keydown",P),window.addEventListener("keyup",P),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",P),window.removeEventListener("keyup",P),window.removeEventListener("blur",E),E()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let P=new MutationObserver(()=>N(!0));return P.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>P.disconnect()},[n,i]),
_(v,[n,i]),_(()=>{let P=s(()=>S.current?{kept:B(kt.FLUSH,!1),resume:s(()=>k(kt.RESUME),"resume")}:null,"save");return Cs.add(P),()=>Cs.delete(P)},[]);let F=Pe(P=>k(kt.PRESS,{action:P}),[]),T=Pe(()=>B(
kt.SNAP,""),[]),M=Pe(()=>B(kt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:F},marks:p,snap:T,send:k,press:F,takeMarks:M}}s(Gn,"usePlayerBridge");function Ag(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Ag,"shrinkFrame");function Sg({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=D(null),p=D(new Set),m=Oe();return de(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,b,y=s(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=s(async w=>{
if(!y(w))return;let A=await i(),k=y(w)?await Ag(A):"";if(y(w)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await Lt(sh,{id:r,png:k}),m.invalidateQueries({queryKey:[W,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",Ae(v).message)}}},"capture"),S=s(()=>{let w=++g;b?.(),y(w)&&h.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(w)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",S),S(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,m,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}s(
Sg,"useTitleScreen");function _u({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:y,
readMetadata:x,returning:S,retainingBuild:w,retainingEmulator:A,running:k}){let v=g==="emulator",[C,N]=R(()=>({id:qh(o),reload:0})),[E,K]=R(!1),[B,F]=R(null),[T,M]=R(!1),P=!!(C.id&&C.id!==Mt),U=e&&P,G=we(
{queryKey:[W,"gameBuildStatus",c,C.id,m],queryFn:s(Ie=>x(Ie,rt=>Gi(rt,C.id)),"queryFn"),enabled:U,refetchInterval:U&&v&&b?5e3:!1,refetchOnWindowFocus:v&&b,retry:!1}),I=G.data?.game,{games:j,shelf:H,demo:$,
gameList:ae,catalogPick:Y,seedPlay:Q}=vu({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:C.
id});Eu({emulator:A?C.id:null,inline:w?t:null,refetchBuild:G.refetch,refetchShelf:j.refetch,isCurrentGateway:u});let re=H.isError?tt(H.error,"list your games"):null,ee=ae.find(Ie=>Ie.id===C.id),te=G.data?.
code==="NO_GAME"&&!G.isFetching&&!G.isError,me=P&&(k||A)&&te,le=me||C.id===Mt||!C.id?$:I?{...Y??ee,...I}:Y??ee??null,L=Wh({frameRef:b?i:null,target:y,profile:c,selection:C,game:le}),Z=L?null:G.isError?
tt(G.error,"read the game build"):re;_(()=>{me&&(N(Ie=>({id:null,reload:Ie.reload})),Re(o,Cl,null))},[me,C.id]),_(()=>{v&&L&&K(!0)},[v,L?.id]),_(()=>{v&&k&&p===null&&Ft("page")},[v,k,p]),_(()=>()=>gn(
"page"),[]);let{player:V,opened:ye}=Fo({id:L?.id??null,reload:C.reload,game:I,queryFn:gl(L?.id,()=>!!le&&n()),enabled:(k||A)&&E&&!!L&&b,canRequest:e&&!!le,target:y}),ge=D(null),Ye=Lo(G.isError?null:I,
V.data),pe=!!(b&&Ye&&B!==Ye),Se=k&&!l&&(E||v),ie=(Se||A)&&b&&L&&V.data?.url&&!V.isError&&!V.data.error?`${ye}:${V.data.url}`:null,ce=!!(Se||ie)&&b&&v,Te=Gn({ctx:o,frameKey:ie,frameRef:i,onAnnotate:s(Ie=>Li(
o,L,Ie,r),"onAnnotate"),visible:ce&&!h}),Ve=s(()=>Fi(o,L,Te.snap,r),"ask"),$e=G.isError?null:I,Qe=kn($e,e&&v&&b),ne=e&&v&&b&&$e?.id===L?.id&&Qe&&!Qe.thumb?$e?.id:null,xe=ce&&Te.frame.ready&&!Te.frame.
paused,Ge=Sg({ctx:o,frameKey:ie,frameRef:i,gameId:ne,playing:xe,snap:Te.snap,canUseBackend:r});return{ask:Ve,bridge:Te,capturesOpen:T,currentBuild:Ye,frameKey:ie,game:L,gameError:Z,gameList:ae,games:j,
libraryError:re,onEmulator:v,onFrameLoad:Ge,play:s(Ie=>{Ks("page",()=>{Q(Ie),N(rt=>({id:Ie,reload:rt.reload+1})),Re(o,Cl,Ie)}),d("emulator")},"play"),player:V,playerVisible:ce,rebuilt:pe,selected:le,setCapturesOpen:M,
setDismissed:F,setEmu:N,shelf:H,showPlayerStage:Se,stageRef:ge}}s(_u,"useStudioEmulator");var Eg="96px",Cg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${J};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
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
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${J};font-style:normal;letter-spaci\
ng:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,Kg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Ng=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${Eg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Eg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
font:700 18px ${J};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:\
2px
solid var(--ui-accent);outline-offset:4px}`,Rg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Gs=[],Iu=new Set,Bg=s(()=>{for(let e of Iu)e()},"changed");function Du(){return Gs.length?Gs[Gs.length-1].id:null}s(Du,"wantedBackground");function Mg(e){return Iu.add(e),()=>Iu.delete(e)}s(Mg,"on\
BackgroundChange");function Wr({id:e}){return de(()=>{let t={id:e};return Gs.push(t),Bg(),()=>{Gs.splice(Gs.indexOf(t),1),Bg()}},[e]),null}s(Wr,"Background");function $A(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s($A,"noProviderReady");function Pg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!$A(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ne} profile yet.`}),` ${Ee} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ne}\
.`]}),f(q,{onClick:s(()=>z.navigate?.(Lr("accounts",void 0,rr())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(Pg,"ProviderNoti\
ce");function Tg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ne,t.installation,t.session])}s(Tg,"studioWorkspace");function $r(e,t){
return e.workspace?t+":"+e.workspace:t}s($r,"workspaceKey");function _g(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=je(e,t);if(n==null)continue;let r=$r(e,t);Re(e,r,n)&&Re(e,
t,null)}}s(_g,"restoreWorkspace");var Qi=new Map;function Ig(e){Qi.clear(),mu(e),fu(t=>{for(let n of Qi.values())n.value.get().idea||n.edit({plan:t})})}s(Ig,"registerDrafts");function Dg(e){let t=$r(e,"buildNewGame");if(!Qi.has(t)){let n=je(
e,t),r=he({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Ur.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Re(e,t,c.idea||c.plan!==Ur.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Ur.get()})},"clear");Qi.set(t,{value:r,starting:he(!1),edit:o,clear:i})}return Qi.get(t)}s(Dg,"newGameDraft");var HA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function _l({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Dg(e),m=oe(c),h=m.idea,g=m.plan?"plan":"build",b=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),x=oe(d),S=D(null);de(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),de(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:v,end:C,direction:N}=t.current;t.current=null,k.focus(),k.setSelectionRange(
v,C,N)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let w=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let v=g===
"build"?"plan":"build";y(v),k.currentTarget.parentElement?.querySelector(`[data-mode="${v}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:s(k=>b(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),w())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||x||l||!h.trim(),onClick:s(()=>{w()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a(Pg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:HA.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(_l,"BuildNewGame");function YA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(YA,"createSlots");var Ou=YA();
function Hr({name:e,props:t={},slots:n=Ou}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Hr,"Slot");var ln=Bt(null),ju=Bt(!1),pr=new Map,Ln=new Map,Dl=new Set,Yr=new Set,Fu=he(0),Og=200,Gu=32*1024*1024,VA=15e3,Ji={state:"loading"},Gg={state:"none"},Il=0,Lu=0,zu=!1,Lg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Uu=s(e=>pr.get(e)??Ln.get(e),"findAsset"),Fg=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>VA,"expired");function qu(e){let t=Ln.get(e);t&&(Il-=t.bytes,Ln.delete(e),Dl.delete(e))}s(qu,"dropCac\
hedAsset");function QA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=Ln.size<Og&&Il+r<=Gu;if(!(r>Gu||!e.listeners.size&&!o))for(e.bytes=r,Ln.set(e.
key,e),e.listeners.size||Dl.add(e.key),Il+=r;Ln.size>Og||Il>Gu;)qu(Dl.values().next().value??Ln.keys().next().value)}s(QA,"keepCachedAsset");async function JA(e){let{path:t,version:n,root:r}=e,o=Gg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await be(Mm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(pr.get(e.key)===e&&!(!e.listeners.size&&(pr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),QA(e);for(let i of e.listeners)i(o)}}s(JA,"loadAsset");
function XA(){for(zu=!1;Lu<4&&Yr.size;){let e=Yr.values().next().value;if(Yr.delete(e),!e.listeners.size){pr.delete(e.key);continue}Lu+=1,JA(e).finally(()=>{Lu-=1,zg()})}}s(XA,"pumpAssets");function zg(){
!zu&&Yr.size&&(zu=!0,queueMicrotask(XA))}s(zg,"scheduleAssetPump");function Wu(e,t,n,r){let o=Lg(e,t,n),i=Uu(o),l=Fg(i);if(i?l?(qu(o),i.result=Ji,i.failedAt=0,Yr.add(i)):Ln.delete(o)&&(Ln.set(o,i),Dl.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:Ji,failedAt:0},Yr.add(i)),pr.set(o,i),i.listeners.add(r),zg(),l)for(let c of i.listeners)c(i.result);else i.result!==Ji&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||pr.get(o)!==i||(Yr.delete(i)||i.result!==Ji)&&pr.delete(o)})}}s(Wu,"subscribeAsset");function Ol(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of Ln)n(o)&&qu(r);for(let[r,o]of pr)n(o)&&(pr.delete(r),Yr.delete(o));Fu.set(Fu.get()+1)}s(Ol,"forgetAsset");
function $u(){return oe(Fu)}s($u,"usePutBack");function $t(e,t){let n=$u(),r=Ze(ln),o=Ze(ju),i=e?Lg(e,t,r):null,l=i&&!o?Fg(Uu(i)):!1,c=Pe(d=>e&&!o?Wu(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Nm(c,()=>i?Uu(
i)?.result??Ji:Gg)}s($t,"useAsset");function Vr(e,t){let n=Ze(ln),r=$t(e,t),{state:o,asset:i}=r,l=D(null);de(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Vr,"useAssetPreview");var Ug={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Hu({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=Ug[n]??Ug.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Hu,"UpdateChip");function Gl(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Gl,"parts");function Kn(e,t){let[n,r]=[Gl(e),Gl(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(Kn,"isNewer");function Yu(e,t,n){return Gl(n)?(Array.isArray(e)?e:[]).filter(r=>Kn(r.version,t)&&!Kn(r.version,n)):[]}s(Yu,"releasesBetween");function zo(e){
return Gl(e)?.join(".")??null}s(zo,"stable");async function Vu(e){let n=(await wt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===W);return n?.catalog_name&&n.update_available&&(await wt(e.route,Pt,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(Vu,"readPlugin");function Qu(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=zo(n?e.catalog_version:r);return o&&t&&!Kn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(Qu,"offerFor");function Ls(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(Ls,"sameOffer");async function jg(e,t,n,r){let o=await Vu(e);if(!o)throw new Error("Hermes could not confirm the instal\
led plugin.");let i=Qu(o,t);if(r){if(r.confirmed||Kn(o.version,r.from??t)||o.installed_sha&&o.installed_sha===r.offer?.revision)return{reload:!0,restart:r.restart};if(!r.offer&&!r.from)return{changed:o};
if(!Ls(r.offer,i))throw new Error("Check the installation in Hermes Market before continuing.")}return n&&!Ls(n,i)?{changed:o}:{offer:i}}s(jg,"checkOffer");var Ll=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Fn="update",Kt="updatePending",ZA=3e5;function Nn(e,t,n,r){return wt(e.route,t,n,r)}s(
Nn,"requestOn");async function Ju(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof z.profileRoutes!="function"||typeof z.requestProfile!="function")
return null;let i=(await z.profileRoutes().catch(()=>[])??[]).find(l=>ct(l)===n&&(l.connectionId??"local")===r);return i&&t===ke()?{route:i,profile:n}:null}s(Ju,"installTarget");async function Fl(e=!1){
let t=ke(),n=pt();if(n)return{route:n.route,profile:Ne,owner:t};if(typeof z.profileRoutes!="function"||typeof z.requestProfile!="function"){if(e)throw new Error("this Hermes cannot reach the hermretro\
 profile from here");return null}let o=(await z.profileRoutes()??[]).find(i=>ct(i)===Ne&&(i.connectionId??"local")===(t.connectionId??"local"));if(o)return{route:o,profile:Ne,owner:t};if(e)throw new Error(
"the hermretro profile is not reachable right now");return null}s(Fl,"studioReloadTarget");var eS=new Set(["starting","working","waiting","streaming"]);async function zn(e){if(!e)return[];let t=await Nn(
e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>eS.has(n?.status)).map(n=>String(n.title||n.preview||
"a chat").trim())}s(zn,"busyChats");function Uo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Gam\
es are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}s(Uo,"busySentence");async function Xi(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;
if(typeof e!="function")return!1;try{return await e(),!0}catch{return!1}}s(Xi,"refreshDesktopHalf");async function tS(e){if(e.owner&&e.owner!==ke())return!1;let t=e.route;if(!t?.connectionId){let o=e.
owner;if(!o||typeof z.profileRoutes!="function")return!1;let i=ct(t)??e.profile??o.profile;if(t=(await z.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&ct(c)===i),!t||o!==ke())return!1}
let n=s(o=>z.requestProfile(t,"plugins.manage",{action:"toggle",name:W,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.
ok)throw new Error("hermretro could not be switched back on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}s(tS,"reloadStudio");async function qg({install:e,studio:t,busy:n,
confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ne&&e.profile!==Ne){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await Nn(e,il,{},24e4)}catch(p){
u={ok:!1,error:String(p?.message??p)}}if(!u?.ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=
1,d>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}o(null);let c=await r();
if(c)return{ok:!1,error:c};try{return{ok:!0,reloaded:await tS(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(qg,"loadIntoStudio");async function Zi({install:e,studio:t,options:n={},version:r,
expected:o,owner:i,pending:l,busy:c=s(async()=>[],"busy"),confirmInstallIdle:d,onStep:u=s(()=>{},"onStep"),onWaiting:p=s(()=>{},"onWaiting"),mark:m=s(()=>{},"mark"),refused:h=s(()=>{},"refused"),remember:g=s(
()=>{},"remember"),waitMs:b=2e3,checkTries:y=5}){let x;try{x=await jg(e,r,o,l)}catch(v){return{kind:l?"partial":"failed",error:String(v.message??v)}}if(x.changed)return l&&h(),{kind:"changed",row:x.changed,
error:"Check for updates again on the hermretro page."};if(!x.reload&&!x.offer)return{kind:"current"};let S;try{S=await c()}catch(v){return{kind:"failed",error:`Could not check whether a game is being\
 built (${String(v?.message??v)})`}}if(S.length)return{kind:"busy",chats:S};let w=await d();if(w)return{kind:"failed",error:w};if(i&&i!==ke())return{kind:"failed",error:"The active Hermes profile chan\
ged."};u(0);let A;if(x.reload)A={ok:!0,restart_required:x.restart};else{m({offer:x.offer,from:r});let v=s(C=>(l||h(),C),"refuse");try{A=await Nn(e,"plugins.manage",{action:"update",name:W,...n},ZA)}catch(C){
let N=String(C?.message??C??"The update did not finish.");return typeof C?.code=="number"?v({kind:"failed",error:N}):{kind:"partial",error:`Hermes's answer was lost (${N}), so the update may not have \
finished`}}if(A?.scan_blocked){let C=Array.isArray(A.scan_findings)?A.scan_findings:[];return v(A.scan_verdict==="caution"&&!n.force?{kind:"review",findings:C,lines:[],retry:{...n,force:!0}}:{kind:"bl\
ocked",error:`Hermes's security check stopped this version (${A.scan_verdict??"blocked"}).`})}if(A?.consent_required)return v(n.accept_capabilities?{kind:"failed",error:A.error??"Hermes did not apply \
the update."}:{kind:"review",findings:[],lines:Array.isArray(A.delta_lines)?A.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!A?.ok)return v({kind:"failed",error:A?.error??"The update did not\
 finish."});if(A.unchanged&&l)return{kind:"partial",error:"Hermes could not confirm the earlier installation."};if(A.unchanged)return v({kind:"current"});m({offer:x.offer,from:r,confirmed:!0,restart:!!A.
restart_required})}let k=!!A.restart_required;if(u(1),t&&t.profile!==e.profile){let v=await qg({install:e,studio:t,busy:c,confirmInstallIdle:d,onWaiting:p,waitMs:b,checkTries:y});if(!v.ok)return{kind:"\
partial",error:v.error};k=!v.reloaded||k}return u(2),g({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await Xi()}}s(Zi,"runUpdate");async function ea({install:e,studio:t,
busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check wheth\
er a game is being built (${String(p?.message??p)})`}}if(d.length)return{kind:"busy",chats:d};let u=await qg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.
ok?u.reloaded?(o(),{kind:"reloaded",pageRefreshed:await Xi()}):{kind:"restart"}:{kind:"failed",error:u.error}}s(ea,"runReload");var Xu=he(!1);function Tt(){return!!Xu.get()}s(Tt,"isUpdating");function ta(){return!!oe(Xu)}s(ta,"useUpdating");function fr(e){Xu.set(!!e)}s(fr,"setUpdating");var cn="hermretro is updating. You can s\
tart again in a moment.";var nS=[["new","New"],["fixed","Fixed"]];function rS({release:e,dated:t}){let n=nS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(rS,
"Release");function Zu({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(rS,{dated:t.length>1,release:n},n.version))}):null}s(
Zu,"ReleaseNotes");function oS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(oS,"ridge");var sS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:oS(t)}));function Wg(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),sS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(Wg,"Sunset");function ep({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(Zu,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(O,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(O,{name:"chevron-down",size:16})]}),a(Zu,{releases:t})]})]})}s(ep,"Highlights");function Qr({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(Wg,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(O,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(Qr,"UpdateHead");var Jr=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),jo=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function tp({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(O,
{name:"clock",size:13}),e]}):null}s(tp,"WaitLine");function $g({update:e}){return e.queued?a(q,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(q,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s($g,"UpdateButton");function iS({step:e,waiting:t}){let n=t?.length?Ll.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Ll;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(iS,"Steps");function aS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(aS,"Findings");var na=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function lS(e,t){let n={from:e.version,to:e.latest},r=a(q,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Qr,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Ll.length*100}%`}})},"bar"),a(iS,{step:e.step,waiting:e.waiting},"s"),a(Jr,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Qr,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[na(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(aS,{review:e.review},"f"):null]},"b"),a(Jr,{children:[a(q,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(jo,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Qr,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:na(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Jr,{children:[r,a(jo,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Qr,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?na(e.error||"Hermes could not confirm the installation."):na(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(tp,{text:e.blocked},"w"),a(Jr,{children:[r,a(jo,{},"fill"),a(q,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"s\
m",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[a(Qr,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:na(`The new version is install\
ed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),a(Jr,{children:[a(jo,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"\
done":return[a(Qr,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(ep,{releases:e.installedNotes},"n"),
a(Jr,{children:[f("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),"Ready to use"]},"ok"),a(jo,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:
return[a(Qr,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(ep,{releases:e.notes},"n"),e.notes.length?null:f(q,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:[
"What's new",a(O,{name:"link-external",size:12})]},"new"),a(tp,{text:e.blocked},"w"),a(Jr,{children:[a(q,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"lat\
er"),a(jo,{},"fill"),a($g,{update:e},"go")]},"f")]}}s(lS,"content");var cS='summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function np({update:e}){let{
open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="updating",l=s(()=>r(!1),"close"),c=D(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(
()=>[...c.current?.querySelectorAll(cS)??[]],"inside");(p()[0]??c.current)?.focus();let m=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let b=g.indexOf(document.activeElement),
y=h.shiftKey?b<=0?g.length-1:b-1:b===-1||b===g.length-1?0:b+1;h.preventDefault(),g[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.
focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.
removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro u\
pdate","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:lS(e,i?l:null)})}):null}s(np,"UpdateDialog");var rp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
.cs-upd-head h2{font-size:30px;padding-right:24px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:center;color:var(--ui-text-secondary);display:flex;font:700 11px ${J};gap:8px;
letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui-text-primary);padding:3px 7px}.cs-upd-x{appearance:none;background:non\
e;
border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-upd-notes,.cs-upd-body{border-top:1px solid var(--ui-stroke\
-secondary);
display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin\
:0}
.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top:1px dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10p\
x}
.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${J};letter-spacing:.08em}.cs-upd-relh span{color:var(--ui-text-tertiary);font:11px ${J}}.cs-upd-grp{display:flex;flex-direction:column;
gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${J};letter-spacing:.14em;padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,va\
r(--ui-accent)
16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-mix(in srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:colu\
mn;
gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center\
;
border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px 24px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-it\
ems:center;
color:var(--ui-green);display:flex;font:700 11px ${J};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{
background:var(--ui-accent);display:block;height:100%;transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:va\
r(--ui-text-primary);
display:flex;font-size:13px;gap:8px;line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px solid va\
r(--ui-stroke-secondary);
display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:flex;font-size:13.5px;gap:10px}.cs-\
upd-steps
li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text-secondary)}.cs-upd-steps li[data-state=\
done]>
:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:11.5px/1.5 ${J};margin:0;max-height\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var dS=15*6e4;function zl(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(zl,"belongs");function Hg({ctx:e,scope:t,studioOwnsInstall:n,version:r,stale:o,settled:i,resolving:l,
state:c,setState:d,offer:u,latest:p}){let m=JSON.stringify([t.connectionId,t.profile]),h=D(null),[g,b]=R(null),[y,x]=R(null),S=y?.key===m?y:je(e,"updateLater"+m)??je(e,"updateLater"),w=!!(u&&(S?.target===
u.revision||p&&S?.version===p)),A=JSON.stringify([m,u?.source,u?.revision]),k=c.phase==="idle"&&!c.queued,v=h.current?.key===m,C=!t.profile&&h.current?.connectionId===t.connectionId&&c.phase==="partia\
l",N=k?!!(u&&(g===A||!l&&!w)):g===m;_(()=>{if(!i)return;let K=je(e,"updateVersion"+m),B=h.current?.key!==m;if(h.current={key:m,connectionId:t.connectionId},!o&&zo(r)&&(!zo(K)||Kn(r,K))&&Re(e,"updateVe\
rsion"+m,r),B){let F=je(e,Fn),T=je(e,Kt);if(F&&zl(F,t)&&(Re(e,Fn,null),Date.now()-Number(F.at??0)<dS)){let M=F.restart&&!(n&&!o&&Kn(r,F.from));d({phase:M?"restart":"done",step:0,announce:M,restartFor:"\
hermes",from:F.from,external:F.external}),b(M?null:m);return}if(T&&zl(T,t)){d({phase:"partial",step:0,error:T.error??null}),b(null);return}d({phase:"idle",step:0}),b(null)}!o&&(B||k)&&Kn(r,K)&&(d({phase:"\
done",step:0,from:K,external:!0}),b(m))},[m,r,o,i,n]);let E=s(()=>{if(u){let K={key:m,version:p,target:u.revision};x(K),Re(e,"updateLater"+m,K)}b(null)},"later");return{open:(v||C)&&N,initializedHere:v,
later:E,show:s(()=>b(m),"show"),hide:s(()=>b(null),"hide"),setOpen(K){K?b(k?A:m):k?E():(b(null),c.phase==="done"&&d({phase:"idle",step:0}))}}}s(Hg,"useNotices");var Ul=30*6e4,uS=5e3,pS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function fS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
fS,"queuedSentence");var op={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function sp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=Oe(),c=t.data?.
plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,u=t.data?.plugin?.version??null,p=ke(),m={connectionId:p.connectionId??"local",profile:d},h=[W,"plugin-update",d,m.connectionId],g=we({queryKey:h,
queryFn:s(async()=>{let V=await Ju(c,p);return V?{target:V,row:await Vu(V)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:Ul,staleTime:Ul/2,refetchOnWindowFocus:!1,retry:!1}),[b,y]=R(
{phase:"idle",step:0}),x=!!t.data?.restart_needed,S=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,w=g.data?.target??null,A=g.data?.row??null,k=n&&d&&w&&!x&&!g.isError?Qu(A,u):null,v=!!(k&&!k.
latest),C=we({queryKey:[W,"releases",v],queryFn:s(async()=>(await Jt(ch,{tags:v},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!k||b.phase==="done"),refetchInterval:Ul,staleTime:Ul/2,refetchOnWindowFocus:!1,
retry:!1}),N=C.data?.ok?C.data.releases:[],E=k?.latest??(v?zo(N.find(V=>V.sha===k.revision)?.version):null),K=!!k&&(!E||Kn(E,u)),B=Yu(N,u,E),{open:F,setOpen:T,later:M,show:P,hide:U,initializedHere:G}=Hg(
{ctx:e,scope:m,version:u,stale:x,state:b,setState:y,settled:S,studioOwnsInstall:d===Ne&&t.data?.profile?.is_studio,resolving:v&&C.isFetching&&!C.data,offer:K?k:null,latest:E}),I=D(!1),j=D({tried:!1,after:-1}),
H=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);_(()=>{b.announce&&z.notify({kind:"warning",message:`hermretro was updated. ${op.hermes} to finish loading it.`})},[b.announce]);let $=S&&
G&&x,ae=K&&b.phase==="idle"&&(F||!!b.queued)||b.phase==="partial"||$,Y=we({queryKey:[W,"update-busy",m.connectionId],queryFn:s(async()=>zn(await Fl(H)),"queryFn"),enabled:n&&ae,refetchInterval:uS,retry:!1}),
Q=b.raced&&(Y.dataUpdatedAt??0)>b.racedAt,re=!Q&&b.raced||(Array.isArray(Y.data)?Y.data:[]);_(()=>{Q&&y(V=>({...V,raced:void 0,racedAt:void 0}))},[Q]);let ee=s(V=>r?pS(V):o||(re.length?Uo(re,V):null),
"blockedFor"),te=ee("update"),me=s(async(V={options:{},offer:k,owner:p,profile:d})=>{if(I.current||!w)return;let ye=je(e,Kt),ge=!!ye,{options:Ye}=V;if(V.owner!==ke()||V.profile!==d||!ge&&!Ls(V.offer,k)){
y({phase:"idle",step:0}),U();return}if(P(),!zl(ye,m)){y({phase:"failed",step:0,error:"Another Hermes installation has an unfinished update."});return}if(te){o||y(ie=>({...ie,queued:V}));return}I.current=
!0,fr(!0),y({phase:"updating",step:0});let pe;try{let ie=null;try{ie=await Fl(H)}catch(ce){pe={kind:"failed",error:`Could not reach the hermretro profile (${String(ce?.message??ce)})`}}pe??=await Zi({
install:w,studio:ie,options:Ye,expected:V.offer,owner:p,pending:ye,version:u,busy:s(()=>zn(ie),"busy"),confirmInstallIdle:i,onStep:s(ce=>y(Te=>({...Te,step:ce})),"onStep"),onWaiting:s(ce=>y(Te=>({...Te,
waiting:ce})),"onWaiting"),mark:s(ce=>Re(e,Kt,{...m,...ce,at:Date.now()}),"mark"),refused:s(()=>Re(e,Kt,null),"refused"),remember:s(ce=>{Re(e,Kt,null),Re(e,Fn,{...ce,...m,from:ye?.from??u})},"remember")})}finally{
I.current=!1,fr(!1)}if(pe.kind==="changed"){l.setQueryData(h,{target:w,row:pe.row}),y({phase:"idle",step:0}),U();return}l.invalidateQueries({queryKey:[W]}),pe.kind==="partial"||je(e,Kt)&&["failed","bl\
ocked"].includes(pe.kind)?(Re(e,Kt,{...je(e,Kt),at:Date.now(),error:pe.error??null}),y({phase:"partial",step:0,error:pe.error??null})):pe.kind==="updated"?y({phase:pe.restart||!pe.pageRefreshed?"resta\
rt":"done",step:2,restartFor:pe.restart?"hermes":"app",from:u}):pe.kind==="current"?(y({phase:"idle",step:0}),M(),z.notify({kind:"success",message:"hermretro is already up to date."})):pe.kind==="busy"?
y(ie=>({phase:ge?"partial":"idle",step:0,error:ge?ie.error??null:null,queued:ge?!1:V,raced:pe.chats,racedAt:Y.dataUpdatedAt??0})):pe.kind==="review"?y({phase:"review",step:0,review:pe,attempt:V}):y({phase:"\
failed",step:0,error:pe.error,attempt:V})},"start"),le=s(async()=>{if(I.current)return;I.current=!0,fr(!0),y({phase:"updating",step:1});let V;try{let ye=null;try{let Ye=ke();ye=await Fl(H)??{...Ye.discovery.
selection,owner:Ye}}catch(Ye){V={kind:"failed",error:`Could not reach the hermretro profile (${String(Ye?.message??Ye)})`}}let ge=await Ju(c,p);!V&&!ge&&d&&d!==Ne&&(V={kind:"failed",error:`Could not r\
each the ${d} profile, where hermretro is installed`}),V??=await ea({install:ge,studio:ye,busy:s(()=>zn(ye),"busy"),confirmInstallIdle:i,loadedNow:s(()=>Re(e,Fn,{...m,result:"updated",external:!0,restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{I.current=!1,fr(!1)}(V.kind!=="reloaded"||!V.pageRefreshed)&&Re(e,Fn,null),V.kind==="busy"?(j.current={tried:!1,after:Date.now()},y({phase:"idle",step:0})):
V.kind==="failed"?y({phase:"partial",step:0,error:V.error,reloadOnly:!0}):y({phase:V.kind==="reloaded"&&V.pageRefreshed?"done":"restart",step:2,restartFor:V.kind==="restart"?"hermes":"app",from:u}),l.
invalidateQueries({queryKey:[W]})},"reload"),L=$&&["idle","failed"].includes(b.phase)&&Array.isArray(Y.data)&&(Y.dataUpdatedAt??0)>j.current.after&&!ee("reload");_(()=>{S&&G&&!x&&(j.current={tried:!1,
after:-1})},[S,G,x]),_(()=>{L&&!j.current.tried&&!I.current&&(j.current={...j.current,tried:!0},le())},[L]),_(()=>{let V=b.queued||b.attempt;V&&(!Ls(V.offer,k)||V.owner!==p||V.profile!==d)?(y({phase:"\
idle",step:0}),U()):b.queued&&b.phase==="idle"&&!te&&!I.current&&me(b.queued)},[b.queued,b.attempt,b.phase,p,d,te,k?.revision,k?.source,k?.latest]);let Z=b.phase;return{visible:Z!=="idle"||G&&K,ready:K,
external:b.external,from:b.from,checked:!!A,linked:!!c?.linked,phase:Z,step:b.step,blocked:b.queued&&te&&!o?fS(re,r):te,queued:!!b.queued,queueable:!o,waiting:b.waiting??null,error:b.error??null,uncertain:Z===
"partial"&&!b.reloadOnly&&!je(e,Kt)?.confirmed,review:b.review??null,version:u,latest:E,notes:B,installedNotes:b.from?Yu(N,b.from,u):N.filter(V=>V.version===u),restartAdvice:op[b.restartFor]??op.hermes,
open:F,setOpen:T,start:s(()=>{me()},"start"),canFinish:S&&G&&(b.reloadOnly||!!w),finish:s(()=>{b.reloadOnly?le():me()},"finish"),agree:s(()=>{me({...b.attempt,options:b.review.retry})},"agree"),cancel:s(
()=>{y({phase:"idle",step:0}),!b.attempt||Ls(b.attempt.offer,k)?M():U()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(bn.releases)},"whatsNew"),openPlugins:s(()=>z.navigate(bs),"openPlugins")}}s(sp,
"usePluginUpdate");function ip(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(ip,"containTab");function qo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=D(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),ip(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(qo,"Opt\
ionsDialog");var Xr="Restart Hermes to load the updated plugin.";function mS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(mS,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===ke()&&rn(e,t,n)}s(nt,"bindingCurrent");function mr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(mr,"repairable");async function Yg(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await wt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(Yg,"readAt");async function at(e,t,n,r){return mS(await Yg(
e,t,n,r))}s(at,"requestAt");async function Fs(e){return!!(await at(e,Pt,{sync:!1,restart_only:!0})).restart_needed}s(Fs,"restartNeeded");function hS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ut();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Ko(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return at(l,In,{},5e3).then(c=>!nt(
l)||i!==ut()||i.selection?.route!==o||r!==dt.get()||!Ko({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(hS,"returningProbe");function Vg(e,t,n){let{owner:r,route:o}=e,i=ct(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(Vg,"legacy");
async function ra(e,t){let n=await gS(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await at(n,Pt,{sync:!1}),o=typeof z.profileRoutes=="function"?await z.profileRoutes():[];return Vg(
n,o??[],r)}s(ra,"readFirstRun");async function gS(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},o=hS(r,t),i;try{if(i=await at(r,In),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ae(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&nt(u)&&ut().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof z.profileRoutes=="function"?await z.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(ct(p)===Ne)-+(ct(u)===Ne)),d=!1;for(let u of c){if(i&&ct(u)!==Ne)continue;let p={owner:e,revision:n,route:u},m;try{m=await at(p,In)}catch(h){if(Ae(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&ct(u)===Ne};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>ct(p)===Ne),null,...c.filter(p=>ct(p)!==Ne)]){let p={owner:e,revision:n,route:u};try{let m=await at(p,Pt,{sync:!1});if(m.plugin?.id==="hermretro")return Vg(p,c,m)}catch(m){if(!Ae(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(gS,"readBinding");async function Qg(e,t=!1){let n=await ra(ke());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await Yg(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(Qg,"studi\
oModels");function oa(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(oa,"deviceSoftware");function bS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Et(n.bytes)]}),n&&a(Ut,{ctx:e,href:bn.terms,children:"ModRetro’s terms"}),!t&&a(Ut,{ctx:e,href:bn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(qo,{title:u,
onCancel:i,actions:m,children:h}):a(xt,{open:!0,onOpenChange:g=>{g||i()},children:f(yt,{children:[a(ht,{children:a(gt,{children:u})}),h,a(Dt,{children:m.map(({label:g,run:b,disabled:y},x)=>a(q,{size:"\
sm",variant:x?"default":"outline",disabled:y,onClick:b,children:g},x))})]})})}s(bS,"SetupDialog");function Zr(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=Oe(),c=D(null),
[d,u]=R(null),[p,m]=R(!1),h=oe(hn);_(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(v=>{c.current===v&&(c.current=null,u(null),m(!1))},"finish");_(()=>{let v=c.current;!i&&v&&!v.submitted&&g(v)},
[i]);let b=s(v=>{if(c.current!==v||!nt(v.target)||(n?n.current!==v.target:pt()?.route!==v.target.route))throw new Error("The studio connection changed.")},"check"),y=s((v,C)=>{c.current===v&&(g(v),v.submitted&&
l.invalidateQueries({queryKey:on}),z.notify({kind:"error",message:tt(C,"set up your Chromatic")}))},"failed"),x=s(v=>{b(v),g(v),l.invalidateQueries({queryKey:on}),r?.(),v.ready?.(v.target)},"done"),S=s(
async(v,C)=>{if(c.current)return;let N=n?n.current:{owner:ke(),revision:dt.get(),route:pt()?.route},E={target:N,ready:C};c.current=E,m(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");b(E);let K=v?await at(N,ys,{action:"prepare",game:v.id}):await at(N,qd,{action:"prepare"});b(E);let{download:B,hardware_enabled:F}=K;if(typeof F!="boolean"||B!==null&&B?.terms!==bn.
terms)throw new Error("Could not verify the Chromatic setup.");let T=!o&&!F;if(!B&&!T)return x(E);m(!1),u({task:E,download:B,enable:T})}catch(K){y(E,K)}},"start"),k=d&&a(bS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:v,download:C,enable:N}=d;if(!v.submitted){v.submitted=!0,m(!0);try{if(b(v),C){let E=await at(v.target,qd,{action:"install",reviewed:C,acceptVendorTerms:!0},24e4);if(b(v),E.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await at(v.target,ol,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");x(v)}catch(E){y(v,E)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(Zr,"u\
seDeviceSetup");function ap({ctx:e,flow:t}){let n=oe(qt),r=n==="setup",o=D(null);_(()=>{n===null&&Ft("setup")},[n]),_(()=>()=>gn("setup"),[]);let i=we({queryKey:[W,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Dn,{id:Mt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=Gn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(En,{game:vo,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Cn,{ctx:e,game:vo,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(dr,{onBring:s(()=>Ft("setup"),"onBring"),where:"Playing beside the chat"})}s(ap,"SetupDemo");function sa({binding:e}){let t=e?.route?.connectionId??nn(),n=fe(()=>({profile:Ne,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(Cm,{toolset:"image_gen",profile:n},
t)}s(sa,"ImageSettings");var lp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function jl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):lp[e.key]&&r.length?r[(o+lp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(jl,"moveFocus");function ia(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=lp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(ia,"radioProps");var zs="[role^=menuitem]";function hr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=D({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let m=i??window,h=s(b=>{t.current&&!t.current.contains(b.target)&&p.current.onClose()},"away"),g=s(b=>{b.key==="Escape"&&(c&&b.stopPropagation(),d&&b.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(hr,"useDismiss");function cp(){let[e,t]=R(!1),n=D(null),r=D(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return hr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(zs))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(cp,
"usePop");var dp=s(e=>e.target.matches(zs)?jl(e,e.currentTarget,zs):null,"menuKeys");var Wo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},xS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Jg(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Jg,"componentState");var Xg={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function up(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Wo[u.id]).join(" + "),detail:Et(l)+(c?" / "+Et(c):"")+(d?" · "+Et(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Xg[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Wo[r.id]}}s(up,"instal\
lActivity");function yS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(yS,"statusLabel");function ql({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=D(null),{data:u,progress:p,retry:m}=e,h=Object.keys(Wo).find(C=>Jg(p,C)==="failed"),g=up(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",x=yS(e,h,b,g);hr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async C=>{i(!0),c("");try{await C(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),w=s((C,N,E=!1)=>a("button",{type:"button",disabled:o||E,onClick:s(()=>{S(N)},"onClick"),children:C},C),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
v=l||e.error||m&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(C=>{C.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Wo).map(([C,N])=>{let E=Jg(p,C);return f(
"div",{children:[N,a("span",{"data-state":E,children:E==="running"&&Xg[p.run?.components?.[C]?.activity?.stage]||xS[E]})]},C)}),v&&a("p",{role:"alert",children:v}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?w(h&&!A?"Retry "+Wo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&w("Pause",e.cancel,!!p.cancel_requested_at),mr(u)&&
w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(ql,"InstallStatus");var Zg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var eb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var $l=[W,"install"],aa="installStartPending",tb="start_admitted",wS=6e4,vS=new Set(["idle","running","done","failed","cancelled","interrupted"]),Bn="The install status could not be confirmed.",kS="Th\
e game tools are being installed.";function Us(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&vS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Us,"confirmedInstall");function Rn(e){return e.storage.get(aa,null)}s(Rn,"pendingStart");function rb(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(rb,"validAdmission");function eo(e,t){return rb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(eo,"sameAdmission");function pp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}s(pp,"installBusy");async function nb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);
let{data:i}=await Jt(tr,o,3e4);if(Us(i))return i;n=i}catch(o){let{message:i,notLoaded:l}=Ae(o);n={error:i,unsupported:l}}let r=e.getQueryData($l);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Bn}}s(nb,"fetchInstall");function Wl(e,t){return e&&t?.ok===!0&&eo(e.admission,t.expired_admission)}s(Wl,"expired");function fp({ctx:e,
enabled:t,polling:n}){let r=Oe(),o=D(!1),[i,l]=R(null),c=Rn(e),d=we({queryKey:$l,queryFn:s(()=>nb(r,Rn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let A=w?.state?w.state.data:w;return Rn(e)||A?.ok===
!1||pp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Us(d.data),p=pp(d.data),m=c&&!Wl(c,d.data),h=i===!0||!!m&&eo(i,c.admission),g=d.isError?Ae(d.error).message:d.data?.error,b=m&&(c.error||
Bn)||!u&&(g||d.data&&Bn)||null,y=!m&&!p&&u;return _(()=>{Wl(c,d.data)&&eo(c.admission,Rn(e)?.admission)&&e.storage.set(aa,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||
Rn(e)||Tt())return null;o.current=!0,l(!0);let w=null;try{let{data:A}=await Jt(tr,{action:"prepare_start"},3e4);if(A?.ok!==!0||!rb(A.admission))return{ok:!1,error:A?.error||Bn};if(Rn(e)||Tt())return null;
if(e.storage.set(aa,{admission:A.admission}),!eo(A.admission,Rn(e)?.admission))return{ok:!1,error:Bn};w=A.admission}catch(A){return{ok:!1,error:Ae(A).message||Bn}}finally{o.current=!1,l(w)}try{let A;try{
A=(await Jt(tr,{action:tb,admission:w},wS)).data}catch(C){A={error:Ae(C).message}}let k=eo(w,A?.admission)&&Us(A,!0),v=A?.ok===!1&&(eo(w,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAV\
AILABLE"||A.error===`Unknown action '${tb}'.`);if(!eo(w,Rn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:$l}),!eo(w,Rn(e)?.admission))return null;r.setQueryData($l,A)}if(k||v)e.storage.
set(aa,null);else{let C=A?.error||Bn;e.storage.set(aa,{admission:w,error:C}),A={...A,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),A}finally{l(A=>A===w?null:A)}},"start"),starting:h,unavailable:b,
confirmIdle:s(async()=>{let w=Rn(e),A=await nb(r,w),k=Rn(e);return o.current||pp(A)?kS:w&&!Wl(w,A)||k&&!Wl(k,A)?k?.error||w?.error||Bn:Us(A)?null:A.error},"confirmIdle"),updateBlock:b||(u?null:Bn)}}s(
fp,"useInstall");async function AS(e){let{status:t}=e.data,n=ct(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ne)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Xr);let o={profile:n,route:r},i=await ea({install:null,studio:o,busy:s(()=>zn(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await at({...e,route:r},tr,{action:"status"});return Us(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:Bn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Uo(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Xr)}s(AS,"activate");function ob({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{r(!0);try{await AS(e),nt(e)&&t()}catch(c){nt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a("p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>z.navigate(bs),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(ob,"LegacyGateway");function la(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=Oe(),p=D(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??nn(),b=s(()=>u.invalidateQueries(
{queryKey:[W,"models",g]}),"invalidate"),y=s(()=>z.navigate(Lr("accounts",void 0,g)),"manage"),x=s(async S=>{let w={again:!1};p.current=w;let A=s(()=>p.current===w,"current");l(!0),d("");try{if(n&&!await n(
A)){w.again=!1;return}if(!h&&!S)return;let k=await Qg(m,S);if(!A()||!nt(e))return;w.again||o(k),S&&b()}catch(k){A()&&!w.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,w.again&&nt(e)?x(!1):
l(!1))}},"load");return Ii(!t&&h,()=>{p.current?p.current.again=!0:x(!1)}),de(()=>(o(null),e&&x(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:b,refresh:s(()=>x(!0),"re\
fresh")}}s(la,"useProviderCatalog");function sb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),m=yl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],b=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":b,x=g?.capabilities?.[y],S=!y||sr(x)?[]:ir(x),w=u?.effort??"",A=y&&(!w||S.some(([C])=>C===w)),k=s(
()=>{if(!A)return;let C={provider:g.slug,model:y,...w?{effort:w}:{}};p(C),n(C)},"submit"),v=s(C=>{let N=e.find(E=>E.slug===C);p({provider:C,model:N.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(Ue,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:C=>v(C.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(C=>a("option",{value:C.slug,children:C.name||C.slug},C.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:C=>p(
{provider:g.slug,model:C.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(C=>a("option",{value:C,children:As(C)},C))]})]}),!!y&&(!!S.length||!A)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([C,N])=>a("button",{"ari\
a-pressed":C===w,onClick:()=>p({provider:g.slug,model:y,effort:C}),children:N},C))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(sb,"ProviderDefaults");function Hl({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),m=!n,h=s(async v=>n&&await Fs(t)?(v()&&d(!0),!1):v(),"beforeLoad"),{catalog:g,busy:b,error:y,manage:x,
invalidate:S,refresh:w}=la(t,{paused:c,beforeLoad:h}),A=D(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async v=>{if(!nt(t))return;let C=++A.current,N=s(()=>C===A.current,"current");l(!0),p("");
try{if(r?.(v),v&&(vl(e,v),m&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!nt(t))return;o()}catch(E){N()&&(E.code==="UNKNOWN_ACTI\
ON"?d(!0):p(E.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:Xr}):f("section",{className:"cs-fr-providers",onKeyDown:v=>{v.key!=="Escape"&&v.key!=="Tab"&&v.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),b&&a("p",{role:"status",children:"Checking models…"}),a(sb,{saved:wl(e),saving:i,options:_o(g),catalog:g,busy:b,
save:k,settings:m,refresh:()=>{p(""),w()},manage:x})]})}s(Hl,"ProviderPicker");var ca=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var SS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],ib={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function ES({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...SS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Et(e.bytes,
{approx:!0})} download · ${Et(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(ES,"Welcome");function mp({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=up(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ca}),a(st,{quiet:!0,children:ib.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:ca}),a(Wr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${eb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:Zg,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(ES,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(ob,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Hl,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:ib[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),mr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(b=>Wo[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(mp,
"FirstRunScreen");var Yl="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Vl({status:e,removeTools:t}){let n=Oe(),[r,o]=R("idle"),i=ta(),l=s(async()=>{if(Tt()){
z.notify({kind:"error",message:cn}),o("idle");return}o("working");try{let c=t?await t():(await Jt(Ki,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");z.notify({kind:"\
success",message:`Downloaded tools removed (${Et(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ae(c);z.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),ul(),n.resetQueries({queryKey:No})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(Vl,"useRemoveTools");function ab({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=Vl(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:Yl}),a(q,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(q,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(q,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(ab,"RemoveTools");function lb(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return at(e,In,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(lb,"sender");function $o({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=oe(z.state.connectionId),d=oe(z.state.profile),u=D(null),p=D(0),m=Pe(async()=>{let w=++p.current;try{let A=await ra(ke()),k,v;e&&A.data.completed&&A.data.studio_route&&
(k=await at(A,Pt,{sync:!1}),v=await at(A,Si)),w===p.current&&(u.current=A,n({first:A.data,data:k,report:v}),o(""))}catch(A){w===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=Pe((...w)=>lb(u.current)(...w),[]),g=s(async w=>{l(!0);try{await w(),await m()}catch(A){o(A.message)}finally{l(!1)}},"act"),b=Pe(()=>Fs(u.current),[]),y=Pe(()=>at(u.current,
Ki,{},12e4),[]),x=Pe((w,A,k)=>at(u.current,w,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:x,act:g,removeTools:y,hold:s(()=>{let w=u.current;return{request:lb(
w),removeTools:s(()=>at(w,Ki,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}s($o,"useStudioSetup");var cb=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Ql=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${cb}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${ze};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${J}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${J};letter-spacing:.1em;padding:10px;text-align:center;text-transform:upp\
ercase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function hp({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:b}=$o({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
x=Zr(e,{softwareOnly:!0,binding:d,refresh:m}),S=i?.data?.deps?.device_cli,w=oa(S),A={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(v=>v.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Ql+ca}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(v=>`${v.label??v.id} ${v.detected}`)].filter(Boolean).join(" · ")}),a(q,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(q,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),mr(i?.first)&&a(q,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Hl,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(q,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(q,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(sa,{binding:y}),
a(ab,{status:A,removeTools:b}),f("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a($i,{tone:"warn",children:S.detail}):a(q,{disabled:c||!w.missing||x.pending,onClick:s(
()=>{x.start()},"onClick"),children:w.missing?"Install device software":`Device software · ${w.value}`}),a(Ut,{ctx:e,href:bn.quickstart,children:"Firmware & activation"}),x.dialog]})]})]})}s(hp,"Setu\
pSettings");var CS=new Set(["failed","cancelled","interrupted"]),db="Restart Hermes to finish.",js=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),KS={state:"checking"},gr=null;function Ho(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Ho,"canDraft");function Jl(e,t){let n=!!(Ho(
e)&&e.studio_route&&e.build_ready&&!js(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(Jl,"buildAccess");function Xl(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Xl,"sameOperation");function NS(e,t,n){if(js(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(NS,"nextDelay");function gp(e){let t=oe(z.state.gateway),n=oe(dt),r=oe(hn),o=oe(dl),i=D(null),[l,c]=R(null),d=D(null),[u,p]=R(null),[m,h]=R(0),g=Pe(()=>h(T=>T+1),[]),b=Pe(async(T,M={},P)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:G,operation:I,snapshot:j}=U.data;return at(U,In,{session:G,operation:I,snapshot:j,...M,action:T},P)},[r]),y=Pe(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Fs(i.current)},[r]),x=D(null),S=D(null),w=D(null),A=D({}),k=D(null),v=D(null);_(()=>{let T=s(()=>{k.current=
v.current},"online"),M=s(()=>{k.current=null},"offline");return window.addEventListener("online",T),window.addEventListener("offline",M),()=>{window.removeEventListener("online",T),window.removeEventListener(
"offline",M)}},[]),_(()=>{let T=!0,M,P,U=!1,G=!1,I="",j=s(ee=>{if(T){if(ee.state==="ready"){let te=JSON.stringify([r,n,ee.arrived??!1,ee.data]);if(te===I)return;I=te}else I="";p({owner:r,revision:n,tools:o,
...ee})}},"publish"),H=s(ee=>{T&&(clearTimeout(M),G=ee===3e4||ee===Co,M=setTimeout(re,ee))},"later"),$=s(()=>{if(T){if(document.visibilityState==="hidden"){G&&(clearTimeout(M),U=!0);return}U&&(U=!1,H(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",$);function ae(ee){gr={owner:r,revision:n,route:i.current.route,data:ee,workspace:d.current};let te=!!(ee.session&&
x.current===ee.session);j({data:ee,state:"ready",returning:te?null:vh(i.current),arrived:te}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:H(Ko(i.current)?Co:3e4)}s(ae,"ready");async function Y(ee,te){
let le=await b(te?"verify_build":"verify");if(T){if(le?.studio_route&&nt(ee)&&Xl(ee.data,le)&&ee.data.snapshot===le.snapshot&&!js(le)){if(!te&&le.completed&&le.state==="ready"){i.current={...ee,data:le},
ae(le);return}if(te?.state==="running"&&le.build_ready&&le.state==="installing"){i.current={...ee,data:le},j({data:le,state:le.state,progress:te,...Jl(le)}),H(500);return}}H(0)}}s(Y,"verify");let Q=!u&&
!v.current?gr:null;async function re(){G=!1;let ee=Q;Q=null;let te=!1,me=!1;try{let le=P?{...P,data:await at(P,In)}:await ra(r,ee);if(!T)return;i.current=le,d.current=Tg(le),_g({storage:e.storage,workspace:d.
current});let L=le.data;if(v.current={installation:L.installation,session:L.session,operation:L.operation},Xl(k.current,L)||(k.current=null),P){let ce=P.data;if(le.data.installation===ce.installation&&
le.data.state===ce.state&&le.data.snapshot===ce.snapshot&&le.data.studio_route===ce.studio_route&&le.data.session===ce.session&&le.data.operation===ce.operation){j({state:"error",data:L,...Jl(L),error:P.
problem||"Studio verification could not be confirmed."}),H(4e3);return}P=null}let Z=L.state;if((Z!=="ready"||!L.studio_route)&&(gr=null),Z==="ready"&&L.studio_route){ae(L);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(Z)){j({data:L,state:Z,shown:le}),H(4e3);return}if(!L.completed&&L.session&&L.provider_decision!=="legacy"&&(x.current=L.session),Z==="recover"||Z==="installing"&&
L.profile_state==="missing"){j({data:L,state:"profile"}),await b("profile"),H(0);return}if(Z==="verify"||Z==="connect"){if(le.stale){j({data:L,state:"error",error:db}),H(1800);return}j({data:L,state:"\
connect"}),L.studio_route?(te=!0,await Y(le)):H(1800);return}if(!["installing","repair"].includes(Z))throw new Error("Reconnect to the updated HermRetro plugin.");Z==="installing"&&L.profile_state==="\
owned"&&!L.completed&&!L.build_ready&&(L.provider_decision==="pending"||Ho(L))&&p(ce=>ce?.owner===r&&ce.revision===n&&ce.state===Z&&Xl(ce.data,L)&&ce.data.snapshot===L.snapshot&&ce.data.studio_route===
L.studio_route&&ce.data.provider_decision===L.provider_decision&&ce.data.image_decision===L.image_decision&&!ce.buildReady?ce:{owner:r,revision:n,state:Z,data:L});let V=(await at(le,tr,{action:"status",
progress_only:!0})).install;if(!T)return;if(!V||typeof V.state!="string")throw new Error("The installer could not be reached.");let ye=V.state==="running"||V.elsewhere||V.worker_left,ge=V.state==="int\
errupted"&&V.resumable,Ye=V.state==="failed"&&V.code==="NETWORK"&&V.retry_network&&Xl(k.current,L)&&window.navigator.onLine!==!1,pe=L.admitted&&V.run_id===L.operation&&(ge||Ye),Se=Z==="repair"&&!["can\
celled","interrupted"].includes(V.state);if(!ye&&(Se||pe)&&!V.cancel_requested_at&&!L.repair_paused&&S.current!==L.operation){k.current=null,S.current=L.operation;let ce=await b("retry_install",{automatic:!0});
S.current=ce.operation??L.operation,H(0);return}if(!ye&&Z==="installing"&&(!L.admitted||V.run_id!==L.operation)&&(V=(await b("install")).install,!T))return;let ie=!ye&&(CS.has(V.state)||Z==="repair");
if(le.stale&&V.state==="done"&&!ye&&!ie&&!js(L)){j({data:L,state:"error",error:db}),H(1500);return}if(j({data:L,state:"installing",progress:V,retry:ie,...Jl(L)}),Ho(L)&&L.image_decision==="pending"){me=
!0,await b("skip_image"),H(0);return}if(Ho(L)&&L.studio_route&&L.build_ready===!1&&!js(L)&&V.state!=="done"&&V.run_id===L.operation&&!V.worker_left&&w.current!==L.operation&&["gbdk","cli"].every(ce=>V.
run?.components?.[ce]?.state==="done")){await Y(le,V),T&&(w.current=L.operation);return}if(ie){H(4e3);return}V.state==="done"&&L.studio_route&&!js(L)&&!ye?(te=!0,await Y(le)):H(NS(L,V,A.current))}catch(le){
if(le.code==="SETUP_CHANGED"||le.code==="INSTALL_IN_PROGRESS")H(1500);else if(T){gr=null,I="";let L=i.current,Z=L?.owner===r&&L.revision===n?L.data:null,V=Jl(Z,le.code),ye=!te&&!me&&Z?.state==="instal\
ling"&&Z.profile_state==="owned"&&Z.provider_decision==="pending";j({state:ye?"installing":"error",error:le.message,data:Z,...V}),te&&(!le.answered||V.buildReady)&&(P={...L,problem:le.message}),(!te||
P)&&H(4e3)}}}return s(re,"tick"),t==="open"?re():(i.current=null,p(null)),()=>{T=!1,clearTimeout(M),typeof document<"u"&&document.removeEventListener("visibilitychange",$)}},[t,r,n,o,m,b]);let C=u?.owner===
r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&gr?.owner===r&&gr.revision===n,E=C?u:N?{data:gr.data,state:"ready"}:KS,K=!C&&u?.state==="ready",B=C?i.current:null,F=N?Ko({data:gr.data}):K&&!!u.returning;
return{...E,workspace:N?gr.workspace:d.current,awaiting:F,reconciling:K,state:t==="open"||E.state==="ready"?E.state:"offline",request:b,reload:g,restartNeeded:y,binding:B,selectModel:s(T=>c({owner:r,session:E.
data.session,pick:T}),"selectModel"),setupModel:l?.owner===r&&l.session===E.data?.session?l.pick:null,read:B?(T,M,P)=>at(B,T,M,P):null,adopt:s(()=>at(E.shown,In,{action:"adopt",session:E.data.session,
snapshot:E.data.snapshot,adoptable:E.data.adoptable}),"adopt"),cancel:s(async()=>{let T=i.current;if(!T||E.progress?.run_id!==T.data.operation)throw new Error("This install changed.");await at(T,tr,{action:"\
cancel",run_id:T.data.operation}),g()},"cancel")}}s(gp,"useFirstRun");async function RS(e){if(Tt())throw new Error(cn);let{data:t}=await Jt(il,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(RS,"createStudioProf\
ile");var bp=null;function xp(e){return bp??=RS(e).finally(()=>{bp=null}),bp}s(xp,"createStudioProfileOnce");function BS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(BS,"nodeState");var ub={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function MS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(MS,"toolchainState");function yp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?BS(r.node).ok?MS(r,n):"blocked":"waiting"};return Object.keys(
ub).map(i=>({id:i,title:ub[i],state:o[i],complete:o[i]==="done"}))}s(yp,"computeSteps");var pb={profile:"Studio profile",toolchain:"Game toolchain"};function wp({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${pb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(q,{size:"sm",variant:"outline",onClick:s(()=>z.navigate(Bm),"onClick"),children:"Repair"})]})}s(wp,"RepairBanner");function vp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=D(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=D(null),m=D(!1),h=D({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,b=h.current,y=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?b.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!S&&(!g||!x)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===b.fast&&y.pollDoctor===b.pollDoctor?y:
b)},[o?.state,l])}s(vp,"useInstallVerification");var da=new WeakMap;async function fb(e){if(!e)return null;let{owner:t}=e;try{if(!await PS()&&!da.has(t))return e;let r=Symbol();da.set(t,r);let o=await e.afterInstall();return o?.latest()&&da.get(t)===
r&&da.delete(t),o}catch(n){throw da.set(t,Symbol()),n}}s(fb,"prepareBuildChat");async function PS(){let e=await be(jd,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(Xr):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(PS,"waitForPlugins");async function Un(e){let t=await be(jd,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Un,"buildRpc");var to=s(e=>e.key??e.path,"attachmentKey");function kp(e,t){let n=new Set(e.map(to));return[...e,...t.filter(r=>!n.has(to(r)))]}s(kp,"mergeAttachments");var mb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ua="chromatic_present_game",Yo="chromatic_rom_build",hb=new Set([Yo,"chromatic_web_preview"]),Zl="chromatic_build_report",no="delegate_task";var ec=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Sp="async_delegation_complete",TS=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var lt=s(e=>typeof e=="string"?e:"","text"),Mn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),br=s((e,t=220)=>{let n=lt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function pa(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(pa,"helperStatus");var bb=s(e=>e.status!=="working","settled");function _S(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(_S,"withTail");
function IS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(IS,"activityOf");function xb(e={},t,n=Date.now()){let r=t.payload??{},o=lt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&bb(i))return e;let c=t.type==="subagent.complete",d=c?pa(lt(r.status),!0):
"working",u=t.type==="subagent.tool"&&lt(r.tool_name)?{name:r.tool_name,text:br(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&br(r.text)?{text:br(r.
text)}:null,m=Mn(r.duration_seconds),h={id:o,parentId:lt(r.parent_id)||i?.parentId||null,depth:Mn(r.depth)??i?.depth??1,goal:lt(r.goal)||i?.goal||"",model:lt(r.model)||i?.model||null,delegationId:lt(r.
delegation_id)||i?.delegationId||null,childSession:lt(r.child_session_id)||i?.childSession||null,taskIndex:Mn(r.task_index)??i?.taskIndex??0,taskCount:Mn(r.task_count)??i?.taskCount??1,status:d,activity:IS(
i?.activity??null,t.type,u,p),tail:u?_S(i?.tail??[],u):i?.tail??[],summary:c&&br(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}s(xb,"reduceHelpers");function yb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=lt(o?.subagent_id),l=r[i];
if(!i||l&&bb(l))continue;let c=pa(lt(o.status)),d=Mn(o.started_at),u=lt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:lt(o.parent_id)||l?.parentId||null,depth:Mn(o.depth)??l?.depth??1,goal:lt(o.goal)||l?.goal||"",model:lt(o.model)||l?.model||null,delegationId:lt(o.delegation_id)||l?.delegationId||null,childSession:lt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(yb,"rosterHelpers");function gb(e,t){return{
index:Mn(e.task_index)??t,status:pa(lt(e.status)||(e.error?"failed":"completed"),!0),summary:br(e.summary||e.error,400)||null,duration:Mn(e.duration_seconds),subagentId:lt(e.subagent_id)||null,model:lt(
e.model)||null}}s(gb,"outcomeOf");var Ap=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function wb(e){if(!e||typeof e!="object")return null;let t=Ap(e.results),n=lt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>br(d,400)):[],o=Ap(e.refused).map(gb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>lt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Ap(e.units).
map(d=>({delegationId:lt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Mn(u)!=null):[]})),results:t.map(gb)}}s(wb,"delegationOf");var DS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},OS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,GS=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function LS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(LS,"metadataOf");function FS(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(GS)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:pa(l[2],!0),summary:br(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:pa(t,!0),summary:br(
r,400)||null,duration:o?Number(o):null}]:[]}s(FS,"noticeTasks");function tc(e){return e?.display_kind?e.display_kind===Sp:TS.test(lt(e?.text??e?.content))}s(tc,"isHelperNotice");function nc(e,t=lt(e?.
text)||lt(e?.content)){let n=LS(e),r=lt(e?.display_text)||lt(n.display_text),o=OS.exec(r.trim()),i=FS(t),l=Mn(n.task_count)??(i.length||1),d=(Mn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?DS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:lt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:br(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(nc,"helperNotice");function rc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(rc,"noticesOf");function oc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(oc,"noticedTask");var zS=new Set(["added","changed","removed"]),US=new Set(["passed","failed","not run","blocked","needs review"]),jS=100,qS=9,WS=160,dn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),qs=s((e,t,n)=>Array.isArray(e)?e.map(r=>dn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Ep(e,t,n=null){let r=dn(e,WS);return r?{reason:r,notVerified:qs(t,8,300),notCurrent:dn(n,300)}:null}
s(Ep,"normalizeUnfinished");function Cp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Cp,"mergeUnfinished");function Kp(e){if(!e||typeof e!="object")return null;let t=dn(e.title,60),n=dn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:dn(o?.id,qS),text:dn(o?.text,100),result:US.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,jS);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:zS.has(o?.kind)?o.kind:"changed",text:dn(o?.text,140),asset:dn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:dn(o?.
check,80),question:dn(o?.question,140),works:dn(o?.works,32),issues:qs(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:qs(e.tested,6,100),untested:qs(e.untested,6,100),
checks:r,difficulty:dn(e.difficulty,240),notes:qs(e.notes,3,200),suggestions:qs(e.suggestions,4,60),unfinished:Ep(e.unfinished,e.notVerified)}}s(Kp,"normalizeReport");var fa=s(e=>`${e.id} · ${e.text}`,
"checkLine");function vb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(fa)],failed:t.filter(r=>r.result==="failed").map(
fa),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${fa(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(vb,"reportLines");var Ws=s((e,t)=>String(e??"")===Zl?Kp(t):null,"rep\
ortOf");function jn(e){if(e&&typeof e=="object")return e._multimodal?jn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(jn,"toolResultObject");function Ab(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(Ab,"toolBuildRef");function Sb(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Sb,"jsonValue");function kb(e){let t=Sb(e);return t&&typeof t=="object"?t:null}s(kb,"callArgs");function Pn(e,t,n){let r=kb(n);if(t==="to\
ol_call"){let o=Sb(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:kb(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Pn,"unwrapCalls");function sc(e){let t=jn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(sc,"toolFailed");function $S(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s($S,
"engineError");var HS=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],YS=16;function Vo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of HS){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,YS).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
s(Vo,"stepArgs");function ic(e,t,n=!0){let r=jn(t),o=n&&e===Yo?Ab(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=s(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Zl&&i.ok===!0?Kp(i.report):null,
p=String(e??"")===ua&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===no?wb(i):null;return{error:(c(i.error)??$S(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,unfinished:p?Ep(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(ic,"stepInfo");function xr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}s(xr,"withInfo");var ac=he(null),Np=s(()=>ac.get(),"buildShowing"),ro=he({});function Hs(e,t){let n=ro.get();ro.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Hs,"injectBuildDraft");var Le=he({}),lc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),oo=he(new Set),un=new Map,ma=s(e=>un.has(e),"isBuildSession"),$s=new Map,Eb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ec],Ys=he(null),Rp=s((e,{key:t,id:n,origin:r})=>Ys.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),cc=s(()=>Ys.set(null),
"closeHelperPanel"),Cb=s(()=>typeof Jn=="function"?Jn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Bp(){let e=pt()?.route;if(!e||
typeof z.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??nn(),ct(e)??"default"]),n=$s.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>z.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{$s.get(t)===r&&$s.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ae(o).message)});$s.set(t,r),await r}s(Bp,"retainChatRoute");function dc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(dc,"detachedChat");function Kb(){for(let n of $s.values())n.then(r=>r?.()).catch(
()=>{});$s.clear(),un.clear();let e=Le.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=dc(o);Le.set(n)}}s(Kb,"releaseBuildChats");async function ft(e,t={},n){
let r=pt();if(!r)throw new On;return wt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function Nb(e=[]){let t=new Set(e);for(let[n,r]of un)t.has(r)&&un.delete(n);for(let n of t)Le.get()[n]&&
Fe(n,r=>({...dc(r),busy:!1,missing:!0,deleted:!0}))}s(Nb,"forgetDeletedChats");function Fe(e,t){let n=Le.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Le.set({...n,[e]:o})}s(Fe,"\
patchChat");function Rb(e,t){return au(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&xl.has(e?.provider)?{fast:e.fast}:
{}}}s(Rb,"newChatChoice");var Bb=new Map;async function uc(e,t){let n=Le.get()[e];return n?.runtime?(Fe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:yr(e)):{ok:!1}}s(uc,"pic\
kBuildModel");async function yr(e,{confirmed:t=!1}={}){let n=Le.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Fe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Fe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Fe(e,c=>xr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Fe(e,l=>xr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Fe(e,l=>xr(l,{fast:o}))),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=Le.get()[e];return i?.
heldPick&&!i.busy&&yr(e),{ok:!0}}catch(o){let{message:i}=Ae(o);return Bb.set(e,Date.now()),Fe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),z.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(yr,"applyBuildPick");async function Mb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Le.get()[e];if((Bb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await yr(e)}return{ok:!0}}s(Mb,"settleBuildPick");function Pb(e){Fe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Pb,"cancelBuildPick");var VS=200;function QS(e){let t=rc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===no&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!oc(t,
o,i)))}))}s(QS,"helpersMayRun");async function Tb(e){let t=Le.get()[e];if(!(!t?.runtime||!QS(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Fe(e,
r=>({...r,helpers:yb(r.helpers,n.subagents)}))}catch{}}s(Tb,"refreshHelpers");async function pc(e,t){let n=Le.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ae(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&z.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(pc,"stopHelpers");async function _b(e,t,n=null){let r=Le.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:VS,...n?{cursor:n}:{}}):
null}s(_b,"readHelperTranscript");var JS=new Set(["signature","projection","data","type"]);function Mp(e,t){if(Array.isArray(e))e.forEach(n=>Mp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))JS.has(n)||Mp(r,t)}}s(Mp,"nestedReasoning");function XS(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Mp(o,r);return n.join(`

`)}s(XS,"detailsText");function Ib(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Ib,"displayRows");function Db(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??XS(n?.reasoning_details)}s(Db,"storedThough\
t");function Pp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Pp,"settledThoughts");function Ob({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Ob,"thoughtBeforeWords");function ZS(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(ZS,"messageText");function eE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(eE,"matchingStep");function wr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Ib(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,b=s(()=>{if(d){let x=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((x,S,w,A,k)=>{let v={id:`history-${p++}`,gatewayId:x.
id,name:x.name,args:Vo(x.args),report:Ws(x.name,x.args),state:x.name===Yo?"unknown":"done",startedAt:S},C=i[i.length-1];return r&&Object.assign(v,{sent:x.args,call:`${A}:${w}`,member:k}),C?.kind==="to\
ols"?C.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let S=ZS(x),w=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,A=w===null?null:w*1e3;if(x.role==="user"){if(!S.trim())continue;if(tc({...x,text:S})){let v=nc(x,S);b(),i.push({kind:"user",text:v.title,at:A,notice:v});continue}let k=x.display_kind===
"steer";k||b(),i.push({kind:"user",text:S,at:A,followup:k})}else if(x.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:A,took:A&&h?(A-h)/1e3:null});let k=Db(x,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:A}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:A});for(let v of Array.isArray(x.tool_calls)?x.tool_calls:[]){let C=v?.id??null,N=v?.function?.name??v?.name,E=g?.get(
C)??0,K=Pn(C,N,v?.function?.arguments??v?.args).map((B,F)=>y(B,A,C,E,F));g?.set(C,E+1),C&&c.set(C,{name:N,steps:K,finished:new Set})}}else if(x.role==="tool"){d=!0;let k=x.tool_call_id??null,v=x.name??
x.tool_name,C=c.get(k),N=Pn(k,v,x.args),E=S||x.content,K=jn(E),B=sc({result:K}),F=N.length===1&&(!C||C.steps.length===1),T=C?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(N[0].name),
M;T&&(F||B)?M=C.steps.filter(P=>!C.finished.has(P)):M=N.map((P,U)=>{let G=eE(C,P,U,N.length)??y(P,A,k,(g?.get(k)??0)-1);return G.args=G.args??Vo(P.args),r&&(G.sent=G.sent??P.args),G});for(let P of M)P.
finishedAt=A,A&&P.startedAt&&(P.duration=Math.max(0,(A-P.startedAt)/1e3)),F&&typeof k=="string"&&w!==null&&(P.resultCall={id:k,timestamp:w}),E&&(r&&(P.returned=E),P.info=ic(P.name,E,F)??P.info,B?P.state=
"failed":P.state==="unknown"&&(P.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(P.state="done")),C?.steps.includes(P)&&C.finished.add(P);C&&(T||C.finished.size===C.steps.length)&&c.
delete(k)}A&&(u=A),o&&(h=A)}if(t)for(let[x,{steps:S,finished:w}]of c)for(let A of S.filter(k=>!w.has(k)))Object.assign(A,{state:"running",callId:x,turn:null});else b();return i}s(wr,"historyItems");async function fc(e,t){let n=await be(Zm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(fc,"requestBuildSnapshots");function mc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(mc,"snapshotFor");var tE=400;async function Gb(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Gb,"thoughtsShown");async function nE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Yo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await fc(t,e).catch(()=>!1);return new Set(
r.filter(i=>mc(i,o)))}s(nE,"confirmedBuilds");function Lb(e,t,n,r){return[r.some(o=>o.held)?Gb(n).then(o=>({shown:o,confirmed:new Set})):null,nE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Lb,"historyAnswers");function Fb(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Le.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,tE);Promise.all(t).then(r)})}s(Fb,"answersSo\
on");function zb(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Pp(r,t)}s(
zb,"answered");async function Ub(e,t){if(!Le.get()[e]?.items.some(r=>r.held))return;let n=await Gb(t);n!==null&&Fe(e,r=>({...r,items:Pp(r.items,n)}))}s(Ub,"settleThoughts");var Vs=s(e=>e.items[e.items.length-1],"lastItem");function hc(e){let t=Vs(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(hc,"closeThought");function bt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:hc(e)}s(bt,"sealText");function rE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...hc(
e),reply:{text:t,at:n}}}s(rE,"holdWords");function oE(e,t,n){let r=Vs(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=bt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(oE,"appendThought");function Tp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(Tp,"updateTool");function Qo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Qo,"touched");function sE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===no&&r.state==="running"))return!0}return!1}s(sE,"waitsOnHelpers");function ha(e,t){
return e.activity===t?e:{...e,activity:t}}s(ha,"withActivity");function Qs(e,t,n=Date.now()){let r=bt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Qs,"endTurn");function gc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(gc,"lostTurns");function jb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>tc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(jb,"queuedTurns");var _p=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function qb(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Vs(e)?.kind==="end"&&!e.reply))return e;if(ec.includes(t.type)){let i=xb(e.helpers,t,o);return i===e.helpers?e:sE(e)?Qo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||Vs(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Sp){let d=nc(n);e={...bt(e),items:[...bt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...bt(e),items:[...bt(e).items,d],queued:c}}return{...bt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return bt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Qo(ha({...rE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Qo(ha(i?oE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Qo({...e,items:Ob(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Qo(ha(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?ha(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?bt(e):{...bt(e),items:[...bt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Qo(ha(bt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&Tp(e,n.tool_id,u=>u)!==
e)return e;let i=bt(e),l=Pn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Vo(u.args),report:Ws(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=Vs(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Qo(Tp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Pn(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??Vo(n.args),report:u.report??Ws(u.name,i[0]?.args),state:sc(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:ic(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=Tp(e,n.tool_id,l);return{...c!==e?c:{...bt(e),items:[...bt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:Vo(u.args),report:Ws(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&Vs(e)?.kind==="end"&&!e.reply)return e;let i=bt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Qs(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...bt(e),waiting:!0,lastEventAt:o,items:[...bt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=xr(e,n);if(!Array.
isArray(n.pending))return i;let l=gc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...bt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...bt(e),items:[...bt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Qs(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(qb,"reduceChat");var vr=null;function Wb(){vr??=new Map}s(Wb,"startPromptChecks");function $b(){for(let e of vr.values())clearTimeout(e);vr=null}s($b,"stopPromptChecks");function iE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(iE,"toolRunning");function aE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?bt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(aE,"mergeOpenRequests");async function lE(e,t){
if(vr!==t)return;t.delete(e);let n=Le.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(vr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Fe(e,i=>{let l=aE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Qs(l,"complete"):l}),vr===t&&!Le.get()[e]?.busy&&Le.get()[e]?.heldPick&&yr(e)}catch{if(vr!==t)return;Fe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}vr===t&&Le.get()[e]?.busy&&Js(e,iE(Le.get()[e])?
2500:4e3)}}s(lE,"checkOpenRequests");function Js(e,t=1200){let n=vr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{lE(e,n)},t))}s(Js,"schedulePromptCheck");var ga={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function bc(e,t){let n=Le.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>Le.get()[e]?.openId===r,"active");Fe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Bp(),!o())return;let i=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&un.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Le.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=wr(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Fe(e,g=>({...xr(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:jb(d,u),lost:gc(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&Js(e),Tb(e);let h=Lb(e,t,l,p);for(let g of h)g.then(b=>{o()&&Fe(e,y=>({...y,items:zb(y.items,b)}))});if(m){if(await Fb(e,h),!o())return;Fe(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=Ae(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Fe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(bc,"openBuildChat");async function ba(e){if(!Le.get()[e]?.opening){for(let[n,r]of un)r===e&&un.delete(n);Fe(e,dc),await bc(e)}}s(ba,"reopenBuildChat");async function Ip(e,t,n){await Bp();let r=await fb(
n);if(Tt())throw new Error(cn);let o=Rb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==
o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return un.set(c,l),Fe(l,u=>({...xr(u,d),runtime:c,title:e,items:[]})),
l}s(Ip,"createBuildChat");async function Jo(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Tt())return z.notify({kind:"warning",message:cn}),!1;if(!Le.get()[e]?.
runtime&&(await bc(e),Tt()))return z.notify({kind:"warning",message:cn}),!1;let d=Le.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await Mb(e):{ok:!0},p=Le.get()[e];if(i&&(p?.assetChange!==i||!lc(p)))return!1;
let m=Date.now(),h=!!p?.runtime,g=!!p?.lost?.length,b=!!p?.busy||g,y=Cb(),x={kind:"user",text:n,at:m,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};Fe(e,w=>({...w,busy:h&&!g,activity:h&&!g?"thinking":w.activity,turnStartedAt:h&&!g?w.busy&&w.turnStartedAt?w.turnStartedAt:m:w.turnStartedAt,lastEventAt:m,
failedTurn:null,items:[...hc(w).items,x]})),c?.();function S(w){let A={kind:"error",text:w};l||(A.resend={text:t,shown:n,attachments:r}),Fe(e,k=>{let v=Qs({...k,items:[...k.items,A]},"error");return{...v,
failedTurn:[{...x,followup:!1},A,v.items.at(-1)]}})}if(s(S,"failed"),!p?.runtime)return S("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return S("The model change \
did not go through, so the message was not sent."),!o;Js(e);try{let w=r.length?`${r.map(mb).join(`
`)}
${t}`:t,A=await ft("prompt.submit",{session_id:p.runtime,submission_id:y,text:w});b&&(A?.status==="queued"||A?.status==="streaming")&&Fe(e,k=>{let v=k.items.findIndex(B=>B.submission===y);if(v===-1)return k;
let C={...k.items[v],followup:!1},N=k.items.filter(B=>B.submission!==y);if(A.status==="queued")return{...k,items:N,queued:[...k.queued??[],C]};let E=N.findIndex((B,F)=>F>=v&&B.kind==="end"),K=E===-1?v:
E+1;return{...k,items:[...N.slice(0,K),C,...N.slice(K)]}})}catch(w){let{message:A}=Ae(w);return S(A),/not.?found|4007|unknown session/i.test(A)&&ba(e),!o}return!0}s(Jo,"sendBuildChat");async function Dp(e){
let t=Le.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Dp,"stopBuildChat");async function Hb(e){let t=Le.get()[e];if(!(!t?.runtime||t.resuming)){if(Tt()){z.
notify({kind:"warning",message:cn});return}Fe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of gc(o)){if(Tt()){Fe(e,c=>({...c,resuming:!1})),z.notify({kind:"warning",message:cn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Fe(e,l=>({...l,lost:[],resuming:!1})),i||await Jo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Fe(e,r=>({...r,resuming:!1,lostFailure:Ae(n).message}))}}}s(Hb,"resumeBuildChat");async function Op(e,t,n){let r=Le.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ae(l).notLoaded)throw l;if((await ft(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ga[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Fe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){z.notify({kind:"error",
message:`Could not answer Hermes: ${Ae(l).message}`})}}s(Op,"answerBuildPrompt");function qn(e){let t=pt();t&&typeof z.openSession=="function"&&z.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>z.notify({kind:"error",message:`Could not open the chat: ${Ae(n).message}`}))}s(qn,"openInFullChat");var Gp=s(e=>lc(e)&&!e.assetChange,"canSendAssetChange");async function Yb(e,t,n,r){if(!Gp(Le.get()[e]))return!1;let o={path:r[0].path,text:n};Fe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Le.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Ol(o.path),Fe(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Le.
listen(d);try{return c=await Jo(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(Yb,"sendAssetChange");async function Vb(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await be(Xm,{game:e,...t},6e4)}catch(d){return i(),z.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ae(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return z.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),z.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return z.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return z.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ae(d).message}`}),!0}return z.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Vb,"restoreProjectBuild");function Qb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ms,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(Qb,"BuildPill");var cE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Jb({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),b=D(null);hr(l,
b,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){m(null);return}let k=!0;return u(null),fc(n.id,r).then(v=>k&&u(v)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,x=[
...e].reverse().map(k=>({build:k,snapshot:mc(k,d),key:k.key})),S=x.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(x.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let v=String(k.id),C=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,N=k.reason==="before-restore"||Number.isFinite(k.backup?.at),E=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,K=new Date(E);(N||C&&!w.has(v))&&Number.isFinite(E)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${v}`,snapshot:{id:v},at:E,savedAt:cE.format(K),backup:N})}return x.push(...A.sort((k,v)=>v.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(q,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:k,snapshot:v,key:C,savedAt:N,backup:E})=>{let K=k===
y,B=k===S,F=!k||k.state!=="failed"&&!(B&&K&&n.state!=="changed"),T=v?.id===p?.snapshot.id&&v?.buildRef===p?.snapshot.buildRef,M=k?.title??(E?"Before-restore backup":"Saved snapshot"),P=k?`build #${k.n}`:
`${M.toLowerCase()} from ${N}`,U=k?[k.endAt?Bs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":B?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${N} · ${v.id}`:N;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(O,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:M}),a("small",{children:U})]}),p?.key===C?f("span",{className:"\
cs-b-brow-acts",children:[a(q,{"aria-label":h?"Restoring…":`Restore ${P}`,disabled:h||t||!T||!F,onClick:s(async()=>{g(!0);try{await i(v,P,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(q,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(q,{onClick:s(()=>{c(!1),o(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,F?a(Ot,{label:t?`Wait until ${Ee} finishes`:v?`Put the game back to ${P}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(q,{disabled:t||h||!v,onClick:s(()=>m({key:C,snapshot:v}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Jb,"BuildsMenu");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Nt,"watchSize");function Xb({game:e}){let[t,n]=cr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(Xb,"SwitcherThumb");function Zb(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Ee} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Ps[i.state]??Ps.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(Zb,"switcherEntries");var Lp=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Ee} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),dE=s(e=>(Ps[e.state]??Ps.unbuilt)[1],"libraryWhen");function ex({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,y]=R(""),[x,S]=R(null),w=D(null),A=D(null),k=e.filter($=>$.key!==n),v=k.filter($=>$.state?.waiting).length,C=k.filter($=>$.state?.busy&&!$.
state?.waiting).length,N=k.some($=>$.state?.unread),E=b.trim().toLowerCase(),K=E?t.filter($=>$.title.toLowerCase().includes(E)):t,B=s(()=>{m(!1),g("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let $=s(
()=>[...w.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=s(Q=>{w.current&&!w.current.contains(Q.target)?B():x&&!Q.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),Y=s(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?S(null):h==="library"?(g("menu"),y("")):(B(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let re=$(),ee=re.indexOf(document.activeElement);Q.preventDefault(),re[(ee+(Q.key==="ArrowDown"?1:-1)+re.length)%re.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",Y)}},[p,h,!!x]),_(()=>{if(p)if(x)w.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let $=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];($.find(ae=>ae.
getAttribute("aria-current")==="true")??$[0])?.focus?.()}},[p,h,x?.key]);let F=s($=>{B(),o($)},"pick"),T=s(($,ae,Y)=>{if(!$.stored)return;let Q=A.current?.getBoundingClientRect?.();S({key:$.key,x:Q?ae-
Q.left:16,y:Q?Y-Q.top:16})},"openMenuAt"),M=x?e.find($=>$.key===x.key):null,P=M?f("div",{"aria-label":`${M.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:s(()=>{B(),i(M.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!M.
state?.busy,onClick:s(()=>{B(),M.pending?c(M.pending):l(M.game)},"onClick"),role:"menuitem",title:M.state?.busy?`Wait for ${Ee} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
M.pending?"Discard":"Stop editing"]})]}):null,G=e.filter($=>$.game).map($=>$.title),I=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,j=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>F("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map(($,ae)=>f("button",{"aria-current":n===$.key?"true":void 0,className:`cs-b-game${$.
state?.waiting?" wait":""}`,onClick:s(()=>F($.key),"onClick"),onContextMenu:s(Y=>{$.stored&&(Y.preventDefault(),T($,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if($.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let Q=Y.currentTarget.getBoundingClientRect();T($,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Xb,{game:$.game}),
f("span",{className:"nm",children:[a("b",{children:$.title}),a("small",{children:$.sub})]}),Lp($.state),ae<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},$.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s($=>y($.target.value),"onChange"),onKeyDown:s($=>{$.key==="Enter"&&K[0]&&($.preventDefault(),F(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map($=>f("button",{className:"cs-b-game",onClick:s(()=>F($.id),"onClick"),role:"menuitem",type:"button",children:[a(Xb,{game:$}),f("span",{className:"nm",children:[a("b",{children:$.
title}),a("small",{children:dE($)})]}),a("span",{className:"go",children:"Start editing"})]},$.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),I?a("p",{className:"cs-b-sw-foot",children:I},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?B():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter($=>$.state?.waiting).map($=>$.title).join(", "),type:"button",children:`${v} needs you`}):C?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?H:j,P]}):null]})}s(ex,"BuildSwitcher");var Fp=126,tx=560;function uE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(uE,"shelfOrder");function pE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(pE,"labelNote");function fE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Fp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(fE,"shelfFit");function nx({entries:e,others:t,onSelect:n,onAll:r}){let o=D(
null),[i,l]=R({width:5*Fp,height:tx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*Fp),height:p.clientHeight}),
"measure");return m(),Nt(m,p)},[]);let c=uE(e);if(!c.length||i.height<tx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,fE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Go,{game:p.game,label:`${p.title}, ${p.sub}`,note:pE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Lp(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(nx,"CartShelf");var zp=Bt(new Set),Wn=s(e=>Ze(zp).has(e),"useFlag");var xc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function rx(e,t,n){try{let r=await be(Ao,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:tt(r,"reach Discover")}}}s(rx,"discover");function mE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),de(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(mE,"useGallery");function ox(e,t,n,r,o){let[i,l]=R(!1),c=t?.github?.login,d=t?.published?.commit,u=o&&
i&&!!c,p=t?.card||e.card,m=u&&t.hasGallery,{gallery:h,loading:g,retry:b}=mE(e.id,c,m?d:null,n.verify),y=h?.listing||(n.commit&&n.commit!==d?null:n.listing),[x,S]=R(!1),[w,A]=R({}),[k,v]=R(null),C=e.rom?.
sha256,N=k?.build===C?k?.answer:null,[E,K]=R(0),B=D(null);de(()=>{c&&(B.current?.account!==c||B.current.commit!==d)&&(A({}),S(!1),B.current={account:c,commit:d})},[c,d]),de(()=>{o||(i&&r(),l(!1),A({}),
v(null),S(!1))},[o]),_(()=>{if(!u)return;let j=!0;return rx("discoverCheck",e.id).then(H=>{j&&v({build:C,answer:H})}),()=>{j=!1}},[u,E,e.id,C]);function F(j){r(),A(H=>({...H,...j}))}s(F,"edit");function T(j){
l(j),v(null),F({rights:!1,mirror:!1})}s(T,"toggle");function M(){r(),v(null),K(j=>j+1)}s(M,"recheck");let P=[...new Set([...h?.screenshots||[],...N?.screenshots||[]])],U=d?h?.screenshots||[]:P.slice(0,
1),G={title:w.title??(y?.title||p?.title||e.displayTitle||e.title||N?.title||""),description:w.description??(y?.description||p?.description||N?.description||p?.tagline||""),genre:w.genre??(y?.genre||p?.
genres?.find(j=>xc.includes(j))||"Other"),screenshots:w.screenshots??U,rights:w.rights||!1,...w.mirror===!0?{mirror:!0}:{}},I=!g&&!x&&N?.ok&&!N.checks.some(j=>j.status==="failed")&&G.title.trim()&&G.title.
length<=64&&G.description.trim()&&G.description.length<=500&&xc.includes(G.genre)&&G.screenshots.length&&G.screenshots.length<=3&&G.rights;return{enabled:u,toggle:T,reading:x,setReading:S,edit:F,captured:P,
local:N,recheck:M,listing:G,ready:I,loading:g,galleryError:!w.screenshots&&h?.error,retry:b}}s(ox,"useListing");function yc(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,
failed:"discoverSubmit"}:r||{}),l=!!r,c=D(0),d=D(null),u=D(null);de(()=>(u.current={started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=Pe(async(b,y)=>{let x=u.current,S=++x.started,
w=x.renamed,A=await rx(b,e,y);return x!==u.current||(A.code==="REPO_RENAMED"&&S>x.verified&&(x.renamed=S,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(x.verified=
Math.max(x.verified,S)),S<x.renamed||!A.ok&&x.renamed!==w)?null:A},[e]);function m(){if(d.current)return d.current;let b=h("discoverStatus",{},!0).finally(()=>{d.current===b&&(d.current=null)});return d.
current=b,b}s(m,"checkStatus");async function h(b,y,x=!1){let S=++c.current;x||i(A=>b==="discoverSubmit"?{busy:b,listing:y.commit===n?A.listing:null}:{...A,busy:b,error:null,backoff:0});let w=await p(
b,{account:t,...y});if(S===c.current){if(!w||w.code==="REPO_RENAMED"){x||i(A=>({...A,busy:null}));return}if(x&&(w.error||w.status===o.status&&w.number===o.number)){i(A=>({...w.error?A:{...w,listing:w.
listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>w.error?{...A,busy:null,error:w.error,failed:b}:{...w,listing:w.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),
"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,checkStatus:m,verify:p,submit:s(b=>h("discoverSubmit",{rights:!0,...b?{commit:b}:{}}),"submi\
t"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(yc,"useSubmission");var hE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Up({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Up,"Rights");function wc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:m,error:h,busy:g,number:b,feedback:y,url:x,listing:S,failed:w}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(m),k=!!b&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),v=k&&c===b;Bl(A&&!g&&!v&&(!h||w==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=w===
"discoverSubmit",E=!r&&m==="changesRequested",K=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),B=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",F={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function T(M){p(!1),d(M)}return s(T,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!S)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",F[g]||hE[m]||(N?"Submission failed":"Status unavailabl\
e")]}),x&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(x)?f(Ut,{ctx:e,href:x,children:["#",b]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{T(null),t.refresh()},children:[
a(O,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&v?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",b,"?"]}),a("button",{type:"button",onClick:()=>T(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{T(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&c==="submit"?f(Ue,{children:[f("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(Up,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>T(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{T(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(E||N||K||k)?f("div",{className:"c\
s-share-bar",children:[E?a("button",{type:"button",onClick:l,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?f("button",{type:"button",onClick:()=>T(
"submit"),children:[B," v",n]}):null,k?a("button",{type:"button",onClick:()=>T(b),children:"Withdraw"}):null]}):null]})}s(wc,"DiscoverStatus");function gE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=yc(t,n.account,n.commit,n.submission);return Wn("discover")?a(wc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(gE,"SubmissionResult");function sx({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(gE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,f("div",{className:"cs-share-ac\
tions",children:[i.url?a(Ut,{ctx:e,href:i.url,children:"Open on GitHub"}):a(q,{variant:"outline",onClick:()=>{an(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(q,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(q,{onClick:n,children:"Done"})]})]})}s(sx,"ShareResult");var qp="gameJobs",xa=he(null),kc=new Set,so=he({}),vc=new Map,jp=0,Xo=he(0),bE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},lo=s(e=>bE[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function ix(e){for(let[n,r]of Object.entries(e.storage.get(qp,{})??{})){let o=so.get()[n];if(o&&!it(o))continue;
let i=ax(r?.method,r?.params??{});i&&Nu(i,n)&&lx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof z.onEvent=="function"?z.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Ac(e,n.
payload)}),t("plugin.hermretro.updates",()=>Xo.set(Xo.get()+1)))}s(ix,"watchJobs");function Ac(e,t){let n=so.get()[t.id];n&&!it(n)||(so.set({...so.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(Xo.set(
Xo.get()+1),$p(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),xE(t),yE(e,t)))}s(Ac,"record");function xE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Xn("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Xn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(xE,"removed");function yE(e,t){io(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&z.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&z.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&ao(e,t.id))}s(yE,"settle");function io(e){return xa.get()===null&&xa.set(e.storage.get(qp,{})??{}),xa.get()}s(io,"started");function Wp(e,t){e.storage.set(qp,t),xa.set(
t)}s(Wp,"keep");function ao(e,t){let{[t]:n,...r}=io(e);$p(t,!1),Wp(e,r)}s(ao,"forget");function xn(e){return io(e),oe(xa)}s(xn,"useStarted");function ax(e,t){if(e===Ci)return t.updateId;if(e===ws)return t.
id;if(e===Gt)return t.holder}s(ax,"swapTarget");function lx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(jp||r||kc.has(n))){r=!0;try{let i=await be(Wd,{ids:[n]});if(!vc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Ac(e,l):cx(e,n)}catch{}finally{r=!1}}},2e3);vc.set(n,{id:t,stop:o})}s(lx,"followSwap");function $p(e,t){let n=vc.get(e);n&&(vc.delete(e),n.stop(),Hi(n.id,
e,t))}s($p,"endSwap");function cx(e,t){$p(t,!0),ao(e,t)}s(cx,"lostSwap");async function Ht(e,t,n){let r=Jn(),o=ax(t,n);if(o){let l=ke(),c=await Ru(o,r);if(c)return{error:c};if(l!==ke())return Hi(o,r,!1),
{error:"The connection changed. Try again."};lx(e,o,r)}Wp(e,{...io(e),[r]:{method:t,params:n}}),kc.add(r);let i;try{i=await be(t,{...n,requestId:r})}catch(l){return l instanceof On||Ae(l).notLoaded?(ao(
e,r),{error:tt(l,"install games")}):{requestId:r}}finally{wE(e,r)}return i?.ok===!0&&i.job?(Ac(e,i.job),{job:i.job}):(ao(e,r),{error:i?.error||"The change could not start."})}s(Ht,"startJob");function wE(e,t){
kc.delete(t);let n=io(e)[t];n&&Wp(e,{...io(e),[t]:{...n,sentAt:Date.now()}})}s(wE,"sent");function vE(e,t,n){return!kc.has(t)&&(io(e)[t]?.sentAt??0)<n}s(vE,"couldSee");function kr(e,t,n){let r=Oe(),o=oe(
so),i=oe(Xo),l=xn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>(jp++,()=>{jp--}),[]);let u=we({queryKey:[W,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await be(Wd,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(b=>b.id)),m=u.data.askedAt??0,h=s(b=>!p.has(b)&&vE(e,b,m),"gone");for(let b of u.data.jobs)Ac(e,b);for(let b of Object.keys(io(e)))h(b)&&cx(e,b);let g=Object.values(
so.get()).filter(b=>it(b)&&h(b.id));g.length&&(so.set(Object.fromEntries(Object.entries(so.get()).filter(([b])=>!g.some(y=>y.id===b)))),Xo.set(Xo.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),o}s(kr,"useJobs");function co(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(co,"jobFor");var Sc=s(e=>"data:image/png;base64,"+e,"png");async function kE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Sc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(kE,"readScr\
eenshot");function AE({editor:e}){let t=D(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(kE));if(!t.current)return;let b=[...i,...g];if(new Set(
b).size!==b.length)throw new Error("Choose different screenshots.");l({screenshots:b})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(O,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:Sc(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(AE,"Screenshots");function SE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(O,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(SE,"Checks");function dx({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=D(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:xc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(AE,{editor:e}),a(SE,{local:i,recheck:l}),a(Up,{checked:r.rights,onChange:d=>o({rights:d})}),f("label",{className:"cs-share-check",children:[a("input",{type:"chec\
kbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No AI training\
."]})]}):null]})}s(dx,"DiscoverListing");function ux({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=D(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},[]),f("s\
ection",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Sc(n)}),f("div",{children:[a("h3",{children:e.title}),
f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discover hosti\
ng enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Sc(i)},l))})]})}s(ux,"DiscoverPreview");function ya({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(Ue,{children:[a("cod\
e",{children:o}),a(el,{label:"Copy sign-in command",text:o}),a(q,{onClick:r,children:"Check GitHub sign-in"})]}):f(Ue,{children:[a(q,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ut,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(Ue,{children:[t.installer?a(q,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ut,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(ya,"GithubSetup");function Ec({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=D(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(Ue,{children:[a(O,{name:"\
link-external",size:r?14:13}),"Share"]});return f(Ue,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(q,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(xt,{open:o,onOpenChange:i,children:a(NE,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Ec,"ShareButton");function px(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(px,"size");function Hp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(Hp,"Choices");function Ar({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Ar,"Row");function EE({game:e,report:t,github:n}){let r=kn(e,!0),o=Mo(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&px(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(zt,{disabled:!0,
image:r,title:l}):a(O,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(O,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(EE,"GameSummary");function Yp(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(Yp,"setupProblem");function CE({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=D(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Ar,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",px(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(CE,"ReviewDetails");var KE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function NE({ctx:e,game:t,close:n,
opener:r}){let o=kr(e,"share",[t]),i=xn(e),[l,c]=R(()=>Object.keys(i||{}).find(se=>i[se].params.id===t.id&&[Ao,er].includes(i[se].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===er?
"publish":"export")),m=u==="publish",[h,g]=R(()=>["ready","unchecked"].includes(t.state)),[b,y]=R(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[x,S]=R(null),[w,A]=R(!1),[k,v]=R(
null),[C,N]=R(!1),[E,K]=R(""),[B,F]=R(null),T=B!==null,[M,P]=R(0),[U,G]=R(null),I=D(0),j=s(()=>P(se=>se+1),"refresh"),H=!!(l&&(!d||it(d))),$=["installCli","installGit"].includes(d?.kind),ae=d?.result&&
!$?d.result:x?.settled?x:null,Y=m&&x?.github?.signedIn?x.github.login:null,Q=Wn("discover"),re=yc(t.id,Q&&!ae?Y:null,x?.published?.commit),ee=ox(t,x,re,le,Q),te=Y&&ee.enabled?ee.listing:null;_(()=>{d?.
state==="failed"?(G(null),K(d.error?.error||"Try again."),c(null),A(!1),S(se=>U&&se?{...se,review:null}:null)):$&&d?.state==="succeeded"?(c(null),j()):l&&!d&&!i?.[l]&&(G(null),c(null),A(!1),S(null),K(
"Connection lost. Check the destination before retrying."))},[l,d,i,$]);async function me(se){let Xe=++I.current;F("review"),K("");try{if(m&&!se){let He=await be(er,{action:"status"});if(Xe!==I.current)
return;if(!He?.ok)throw new Error(He?.error||"Could not check GitHub setup.");if(v(He),!He.git||!He.gh){S(null);return}}let et=se&&te?{...te,title:te.title.trim(),description:te.description.trim()}:null,
Be=await be(Ao,{...b,id:t.id,kind:u,action:"review",...et?{account:Y,discover:et}:{}},et?12e4:void 0);if(Xe!==I.current)return;if(!Be||Be.error){K(Be?.error||"Could not review the game."),S(He=>He&&{...He,
review:null});return}let Je=Be.warnings?.some(He=>He.code==="ROM_OMITTED"),mt=Be.blocking?.some(He=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(He.code));if(Be.rom?g(!0):(Je||mt)&&g(!1),
!m&&!M&&!se&&b.mode==="source"){let He=Be.blocking?.some(fn=>fn.code==="NO_SOURCE");if(He||b.format==="zip"&&Je){y(He?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),j();return}}m&&Be.blocking?.
some(Yp)?N(!0):m&&Be.github?.signedIn&&N(!1),S(Be),G(se&&Be.review?et:null),A(!!(se&&Be.review&&(!ee.enabled||et)))}catch(et){Xe===I.current&&K(tt(et,"review the game"))}finally{Xe===I.current&&F(null)}}
s(me,"review"),_(()=>(l||me(!1),()=>{I.current+=1}),[u,M]);function le(){I.current+=1,G(null),F(se=>se==="review"?null:se),K(""),A(!1),S(se=>se&&{...se,review:null,blocking:[],warnings:[],manifest:null,
removed:[]})}s(le,"invalidate");function L(se,Xe){se==="account"?(ee.toggle(!1),S(null)):le(),y(et=>({...et,[se]:Xe,...se==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","b\
ump"].includes(se)&&j()}s(L,"change");function Z(){N(!1),S(se=>se&&{...se,blocking:se.blocking?.filter(Xe=>!Yp(Xe))}),j()}s(Z,"signedIn");function V(se){se!==u&&(ee.enabled&&ee.toggle(!1),G(null),S(null),
v(null),N(!1),A(!1),p(se))}s(V,"tab");async function ye(se){if(U&&!Q)return;F(se),K("");let Xe=se!=="confirm",et=await Ht(e,Xe?er:Ao,Xe?{action:se,id:t.id}:{action:se,id:t.id,kind:u,review:x.review,...U?
{submit:!0}:{}});F(null),et.error?(G(null),K(et.error),A(!1),S(Be=>U&&Be?{...Be,review:null}:null)):c(et.job?.id||et.requestId)}s(ye,"begin");function ge(){ee.toggle(!0),c(null),S(null),y({account:ae.
account,mode:ae.mode||b.mode,format:b.format,destination:b.destination,name:b.name}),j()}s(ge,"editPublished");async function Ye(){try{let se=await be(Ao,{action:"cancel",id:t.id,requestId:l});se?.ok||
K(se?.error)}catch(se){K(tt(se,"cancel sharing"))}}s(Ye,"cancel");async function pe(){let se=await e.os.pickOpenPath({directories:!0,title:"Export destination"});se&&L("destination",se)}s(pe,"browse");
function Se(se,Xe,et,Be){let Je=(w&&Xe!=="bump"?et:b[Xe])??et??"",mt=Xe==="changes"&&qe;return a(Ar,{name:mt?se+" *":se,children:Xe==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-pat\
h",children:[a("input",{"aria-label":se,value:Je,onChange:He=>L(Xe,He.target.value)}),f("button",{type:"button",onClick:()=>{pe()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):w?a("strong",{children:Je}):
Be?a("select",{"aria-label":se,value:Je,onChange:He=>L(Xe,He.target.value),children:Be.map(He=>a("option",{value:He,children:He},He))}):a("input",{"aria-label":se,value:Je,required:mt,maxLength:Xe==="\
changes"?300:void 0,onChange:He=>L(Xe,He.target.value)})})}s(Se,"field");let ie=x?.manifest,ce=h?"Game + Source":"Source only",Te=[...new Set([x?.github?.login,...k?.accounts||[]].filter(Boolean))],Ve=x?.
blocking||[],$e=m&&k&&(!k.gh||!k.git||C),Qe=$e?Ve.filter(se=>!Yp(se)):Ve,ne=x?.warnings?.find(se=>se.code==="PUBLIC_HISTORY"),xe=(x?.warnings||[]).filter(se=>se.code!=="PUBLIC_HISTORY"),Ge=x?.repo?.state===
"missing"?"Create & publish":x?.published?"Publish update":"Publish",_e=b.format==="zip"?"Export ZIP":"Export folder",Ie=x?.review&&(!m||w)&&(!U||Q),rt=m&&Y&&!w,qe=!!rt&&(!te||!!x.published),ue=T||qe&&
!b.changes?.trim()||rt&&te&&!ee.ready||m&&Q&&["discoverSubmit","discoverWithdraw"].includes(re.busy),St=H||B==="confirm";function Ce(se){r.current?.isConnected&&(se.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Ce,"restoreFocus"),f(yt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:Ce,children:[f(ht,{children:[a(gt,{children:"Share game"}),!ae&&
!St?f(Ue,{children:[a(Hp,{label:"Destination",value:u,change:V,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public rep\
ository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),ae?a(sx,{onEdit:ge,ctx:e,result:ae,close:n,game:t.id}):St?f("div",{className:"cs-share-result",role:"\
status",children:[KE[d?.step]||"Connecting…",d&&!$&&["starting","checking"].includes(d.step)?a(q,{variant:"outline",onClick:()=>{Ye()},children:"Cancel"}):null,E]}):f(Ue,{children:[f("div",{className:"\
cs-share-body",children:[a(EE,{game:t,report:x,github:m}),a(Ar,{name:"Contents",children:w?a("strong",{children:b.mode==="source"?ce:"Game only"}):a(Hp,{label:"Contents",value:b.mode,change:se=>L("mod\
e",se),choices:[["source",ce],["game","Game only"]]})}),ie?a(Ar,{name:"ROM",children:a("code",{children:x.rom||"Not included"})}):null,m?$e?f(Ue,{children:[k.git&&k.gh&&Te.length?a(Ar,{name:"Account",
children:f("select",{"aria-label":"Account",value:"",onChange:se=>L("account",se.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),Te.map(se=>a("option",{value:se,children:se},
se))]})}):null,a(ya,{ctx:e,setup:k,install:ye,refresh:Z})]}):x?.github?.signedIn?f(Ue,{children:[Te.length>1&&!w?Se("Account","account",x.github.login,Te):f(Ar,{name:"Account",children:["@",x.github.login]}),
x.published||w?a(Ar,{name:"Repository",children:a("code",{children:x.repo.name})}):Se("Repository","repo",x.repo.name),Se("License","license",x.licence,x.licenses),Se("Copyright","copyright",x.copyright),
x.published?Se("Version bump","bump","patch",["patch","minor","major"]):null,Se("Changelog","changes",x.changes||b.changes),Q&&!w&&x.published?a(wc,{ctx:e,submission:re,version:x.published.version,commit:x.
published.commit,editing:ee.enabled,onEdit:()=>ee.toggle(!0)},Y):null,Q&&(w?U&&a(ux,{listing:U,report:x}):a(dx,{editor:ee})),x.published?f("details",{children:[a("summary",{children:"Publish history"}),
[x.published,...x.published.history||[]].map(se=>a(Ar,{name:"v"+se.version,children:f("code",{children:[se.commit.slice(0,8)," · ",se.source?"Source":"Game only"]})},se.commit))]}):null]}):null:f(Ue,
{children:[a(Ar,{name:"Format",children:a(Hp,{label:"Format",value:b.format,change:se=>L("format",se),choices:[["folder","Folder"],["zip","ZIP"]]})}),Se("Destination","destination",x?.destination),Se(
"Name","name",x?.name)]}),E?a("div",{role:"alert",children:E}):null,Qe.map((se,Xe)=>a("div",{role:"alert",children:se.message},Xe)),ne?a("div",{className:"cs-share-warn",children:ne.message}):null,x?.
removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",x.removed.length,")"]}),x.removed.map(se=>a("div",{children:se},se))]}):null,ie||xe.length?a(CE,{files:ie,
changed:m&&x.changed,warnings:xe}):null]},u+w),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:w?()=>A(!1):n,children:w?"Back":"Cancel"}),$e?a("button",{type:"button",
disabled:T,onClick:j,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:!!ue,onClick:()=>Ie?void ye("confirm"):void me(!0),children:[a(O,{name:m?"cloud-upload":"d\
esktop-download",size:15}),T?"Checking…":Ie?U?"Publish & submit":m?Ge:_e:te?"Preview listing":m?"Review upload":"Review export"]})]})]})]})}s(NE,"SharePanel");var fx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${ze};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
m,
.cs-share-preview,.cs-share-status{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:12px;padding:14px;background:var(--ui-bg-secondary);border-left:3px solid var(--ui-accent);margin-bl\
ock:0
14px}.cs-share-status{margin:8px 0;padding-block:10px;gap:7px}.cs-share-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.cs-share-form label:not(.cs-share-check),.cs-share-bar>st\
rong,
.cs-share-checks summary{font:700 12px/1.4 ${J};color:var(--ui-text-secondary)}.cs-share-form :is(input:not([type]),select,textarea){display:block;width:100%;min-width:0;margin-top:5px;padding:7px
9px;box-sizing:border-box;font:400 13px/1.4 ${J};color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-form textarea{resize:\
vertical;
min-height:56px}.cs-share-form textarea:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-bar{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap}.cs-share-bar>:fir\
st-child{
margin-right:auto}.cs-share-bar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;min-height:30px;cursor:pointer;font:700 11px/1.3 ${J};background:var(--ui-b\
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
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var mx=fx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root [data-slot=dialog-overlay].cs-share-overlay{backdrop-filter:bl\
ur(2px);background:color-mix(in
srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto \
50%;
translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in\

srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0\
}
.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share [da\
ta-slot=dialog-header]
h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${ze};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;
margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-strok\
e-secondary)}
.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11\
px/1.3
${J};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options butt\
on:not([aria-pressed=true]):hover,
.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share [data-slot=dialog-header] .cs-share-opt\
ions{
gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${ze};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share [data-slot=dialog\
-header]
.cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:n\
one}
.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${J};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var\
(--ui-green)}
.cs-share code{font:12px/1.6 ${J};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;
justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700\

17px/1.2 ${ze};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}\

.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:0;font:12px/1.4 ${J};color:var(--ui-tex\
t-primary)}
.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:sticky;top:0;background:var(--ui-bg-editor);border-top:1px solid va\
r(--ui-stroke-secondary);
justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var(--ui-accent)}.cs-share-review button[aria-expanded=true]{text-decoration:underline;t\
ext-underline-offset:4px}
.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${J}}.cs-share-actions{justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid
var(--ui-stroke-secondary)}.cs-share-actions button,.cs-share-path button{color:var(--ui-text-secondary);border:1px solid var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.\
cs-share-path
button{height:32px;padding:0 8px}.cs-share-actions button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700\

16px/1 ${ze};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-actions .cs-share-primary:hover{background:color-mix(in srgb,var(--ui-accent)\

85%,var(--ui-text-primary));color:var(--ui-bg-editor)}.cs-share-actions button:disabled{opacity:.5;cursor:default;pointer-events:none}.cs-share :is(button,select,input,summary):focus-visible{outline:2\
px
solid var(--ui-accent);outline-offset:2px}.cs-share-setup,.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share .cs-share-warn{color:var(--ui-yellow)}.cs-share [role=alert]{color:var(--ui-red)\
}
.cs-share-result{display:grid;gap:16px;padding:20px var(--share-pad);overflow:auto;overflow-wrap:anywhere}.cs-share-result .cs-share-actions{padding:14px 0 0}@media(max-width:566px),(max-height:580px)\
{
:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 14px;--share-heading: 26px}.cs-share [data-slot=dialog-header]{padding:14px 16px 12px;gap:6px;font-size:12px}.cs-share-game{padding:\
10px
0;gap:10px}.cs-share-game .cs-cart{width:45px}.cs-share-actions{padding-block:10px}.cs-share-actions button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-\
width:480px){
.cs-share-row input,.cs-share-path{width:100%}}`;var hx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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

.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;font:700 5cqw/1.3 ${J};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:c\
enter;
text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart .hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opa\
city
.15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(--ui-accent);border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-item\
s:center;
width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-secondary)}.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard \
h3{
font:700 20px/1 ${ze};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
t:1.4;
margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternary);font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:v\
ar(--ui-text-tertiary);
display:flex;flex-wrap:wrap;font:11px ${J};gap:4px 12px;min-height:18px}.cs-gst{align-items:center;display:inline-flex;font:700 10px/1 ${J};gap:6px;letter-spacing:.08em;text-transform:uppercase;
white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-g\
st.quiet{
color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,black 72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1\

${J};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform:uppercase}.cs-split{display:flex;align-self:end;gap:7px;position:relative}.cs-gprimary{display:fle\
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
border-radius:999px;color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${J};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip\
{
cursor:pointer}button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchi\
p.on
i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1f\
r)}
.cs-empty>.cs-col{gap:16px}.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflo\
w:hidden;
text-overflow:ellipsis;white-space:nowrap}`;var gx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var va=new Map,RE=mn();function wa(e){clearTimeout(va.get(e)?.timer),va.delete(e)}s(wa,"forget");function bx(e){let t=RE(e,()=>va.forEach((r,o)=>wa(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of va)
rn(o.owner,null,o.revision)?ke().key===o.owner.key&&(wa(r),$n("cancel",{session:r},o)):wa(r)},"resume");t.add(hn.listen(n)),t.add(dt.listen(n))}s(bx,"watchDeviceCleanup");async function $n(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await be(ys,o,r);if(!rn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await z.requestProfile(n.route,ys,o,r);
if(e==="cancel"&&ke().key!==n.owner.key){let{session:i}=t;return wa(i),va.set(i,{target:n,timer:setTimeout(()=>wa(i),12e4)}),{ok:!1}}return await z.request(ys,o,r)}catch(o){return{ok:!1,error:tt(o,"in\
stall on your Chromatic")}}}s($n,"askDevice");var Vp=he(0),Qp=he(0),ka=new Map,BE=["scanning","dispatching","flashing"],ME={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},PE=s(
()=>Vp.set(Vp.get()+1),"followFlashes"),xx=s(()=>Qp.set(Qp.get()+1),"forgetDeviceStatus");function yx(e){e?.requestId&&ka.set(e.requestId,Tn(e)?"following":"told"),PE()}s(yx,"followFlash");var Tn=s(e=>!!e&&
e.phase!=="settled","writing");function Cc(e){return Tn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":ME[e?.outcome]??null}s(Cc,"flashLabel");function wx(e){e.outcome===
"succeeded"?z.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&z.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(wx,"tell");function TE(e){for(let t of e){let n=ka.get(t.requestId);Tn(t)?n!=="told"&&ka.set(t.requestId,"following"):n==="following"&&(ka.set(t.requestId,"told"),wx(t))}}s(TE,
"observe");function Jp(e){let t=Oe(),n=oe(Vp),r=oe(Qp),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=we({queryKey:[W,"deviceInstall",r],queryFn:s(()=>$n("status"),"queryFn"),enabled:n>
0||o.some(Tn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Tn)||BE.includes(p?.session?.state)||o.some(Tn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{TE(l),l.some(u=>u.phase==="\
settled"&&ka.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await $n("check",{game:u.id});p.ok!==!0?z.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?z.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&wx(p.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}s(Jp,"useDeviceOps");function vx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(vx,"Art");function kx({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(q,{onClick:s(()=>{an(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(kx,"GamesFolder");var Sr=he(null);function Ax(){let e=oe(Sr),t=oe(hn),n=oe(dt);return _(()=>{e&&e===Sr.get()&&!nt(e.target)&&Sa()},[e,t,n]),e&&nt(e.target)?e:null}s(Ax,"useFlash");var _E={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function Nc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?_E[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(Nc,"installBlocked");var Kc=s(e=>Sr.get()===e&&nt(e.target),"current");function Xs(e,t){let n={...e,...t};return Sr.set(n),
n}s(Xs,"show");async function Aa(e,t,n){if(!nt(n))return;let r=Xs({surface:t,game:e,target:n},{step:"finding"}),o=await $n("devices",{game:e.id},n,12e4);if(!Kc(r)){o.session&&$n("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?Xs(r,{step:"none",diagnostics:o.diagnostics??[]}):(Sr.set(null),z.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=Xs(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await Xp(l,i[0].choice)}s(Aa,"startFlash");
async function Xp(e,t){if(!Kc(e))return;let n=Xs(e,{step:"reading"}),r=await $n("confirm",{session:e.session,choice:t},e.target);if(Kc(n)){if(r.ok!==!0){Sa(),z.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}Xs(n,{step:"confirm",facts:r})}}s(Xp,"chooseDevice");async function Sx(e){if(!Kc(e))return;let t=Xs(e,{step:"sending"}),n=await $n("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Sr.get()===t&&Sr.set(null),nt(e.target)&&(yx(n.record),n.ok!==!0&&z.notify({kind:"error",message:n.error||"Install failed."}))}s(Sx,"confirmFlash");function Sa(){let e=Sr.get();
!e||e.step==="sending"||(Sr.set(null),e.session&&$n("cancel",{session:e.session},e.target))}s(Sa,"closeFlash");var IE=36e5,Rc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Bc=s(e=>!e?.local&&Rc(e?.origin),"fromDiscover");function Ex(e){let t=Wn("discover"),n=Oe();we({queryKey:[W,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await be(rh,{});return r&&n.invalidateQueries({queryKey:[W,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:IE,refetchOnWindowFocus:!1,retry:!1})}s(
Ex,"useUpdateCheck");function Cx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(Cx,"updateLabel");var Nx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Kx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function DE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:jt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>Xt(e,t,Su(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>Xt(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>Xt(e,t,Ns(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ee}\
 shows it beside the chat when it is built.`,run:s(()=>Xt(e,t,Ns(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(DE,"prim\
aryAction");function OE(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(OE,"changeRows");function GE({title:e,children:t}){let n=D(
null);return de(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(GE,"GameMenu");function LE({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,b]=R(!1),[y,x]=R(!1),S=D(null),w=D(
null),A=t.displayTitle||t.title,k=DE(e,t,m),v=!["failed","unbuilt","romChanged"].includes(t.state),C=t.card??null,N=n?.cover??t.cover,E=C?.complete&&(t.imageVersion?N:!0),K=!jt(t),B=K&&t.section!=="do\
wnloaded",F=Nc(t,{busy:r});_(()=>{if(!g)return;if(r){b(!1);return}let I=s(()=>[...w.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),j=s($=>{w.current&&!w.current.contains(
$.target)&&b(!1)},"onDown"),H=s($=>{if($.key==="Escape")b(!1),S.current?.focus();else if($.key==="ArrowDown"||$.key==="ArrowUp"){let ae=I(),Y=ae.indexOf(document.activeElement);$.preventDefault(),ae[(Y+
($.key==="ArrowDown"?1:ae.length-1))%ae.length]?.focus?.()}},"onKey");return I()[0]?.focus?.(),window.addEventListener("mousedown",j),window.addEventListener("keydown",H),()=>{window.removeEventListener(
"mousedown",j),window.removeEventListener("keydown",H)}},[g,r]);let T=s(async I=>{b(!1),x(!0);try{await I()}finally{x(!1)}},"run"),M=s((I,j,H,{disabled:$=!1,why:ae,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:$,onClick:s(()=>{T(H)},"onClick"),role:"menuitem",title:ae,type:"button",children:[a(O,{name:I,size:13}),a("span",{children:j}),ae&&$?a("em",{children:ae}):null]},j),"item"),P=s(
()=>(S.current?.focus({preventScroll:!0}),an(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...OE(e,t,i,M,o),t.state==="changed"&&t.webExport?
M("play","Play last build",()=>m(t.id)):null,v?M("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!F,why:F??void 0}):null,l?.outcome==="unknown"&&u?M("question","Check",()=>u(t)):null,K&&
!B?M("comment-discussion","Open its chat",()=>Xt(e,t)):null,K&&!E&&h?M("sparkle",N?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?M("folder-opened","Show in folder",P):null,p?M("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Hr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:M}},"more")].filter(Boolean),G=k.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:w,onBlur:s(I=>{I.relatedTarget&&!I.currentTarget.contains(I.relatedTarget)&&b(!1)},"onBlur"),children:[a(Ot,{label:k.title,children:f("button",
{className:`main ${G}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{T(k.run)},"onClick"),type:"button",children:[!B||v?a(O,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:S,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${G}`,disabled:r,onClick:s(()=>b(!g),"onClick"),type:"button",children:a(O,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
GE,{title:A,children:U})]}),B&&!k.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>Xt(e,t),"onClick"),type:"button",children:[a(O,{name:"edit",size:14}),"Edit"]}),a(Ec,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(LE,"GameActions");function FE({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(FE,"LayoutTag");function zE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(zE,"DuplicateTag");var UE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function jE({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),lo(t)]});let o=Cc(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return Tn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",Cx(e.install.update)):o?i(UE[n.outcome]??"bad",o):null}s(jE,"ChangeTag");function Rx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let m=Wn("discover")||!Bc(t.install),[h,g,b]=cr(t),y=t.displayTitle||t.title,x=t.card??null,S=x?.tagline||x?.description,w=it(n)||
Tn(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!w,[v,C]=Kx[t.state]??(t.state==="unchecked"?[]:Kx.unbuilt),N=C?Au(t,{kind:!1}):[],E=N[N.length-1];return f("article",{className:"cs-g\
card",children:[a(zt,{disabled:!k,image:g,imageRef:h,pending:b,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.
genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:N.join(" · "),children:[C?f("span",{className:`cs-gst ${v}`,children:[a("i",{}),C]}):
null,a("span",{children:E}),a(jE,{deviceOp:o,game:t,job:n,canUpdate:m}),a(FE,{layout:t.layout}),a(zE,{folders:t.duplicateId})]})]}),a(LE,{ctx:e,game:t,image:g,busy:w,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(Rx,"GameCard");var uo=he(null),qE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Mx(e){let t={
game:e,plan:null};uo.set(t);let n;try{n=await be(Ei,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:tt(r,"delete games")}}if(uo.get()===t){if(n?.ok!==!0){uo.set(null),z.notify({kind:"error",message:n?.
error||"The game could not be read."});return}uo.set({game:e,plan:n})}}s(Mx,"askDelete");var Bx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function WE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:qE[e.code]??"Not now"}s(WE,"why");function Px({ctx:e}){let t=oe(uo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{uo.
set(null);let c=await Ht(e,Ei,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&z.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=WE(l,n);return a(q,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Bx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Bx(l.part,
n.choices.length===1)},l.part)}):[];return a(xt,{open:!!t,onOpenChange:s(l=>{l||uo.set(null)},"onOpenChange"),children:t?f(yt,{className:"cs-delete",children:[a(ht,{children:a(gt,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(Dt,{children:[...i,a(q,{onClick:s(()=>uo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Px,
"DeleteDialog");var Tx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function $E(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s($E,"lastFlashedLine");function Mc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Mc,"Fact");function Pc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Pc,"Notes");function HE(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Pc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(q,{onClick:s(()=>{Xp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Tx(t)},t.choice))}),a(Pc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Mc,{label:"Version",value:t.version??"—"}),a(Mc,{label:"Device",value:Tx(t.device)}),
a(Mc,{label:"ROM size",value:Et(t.sizeBytes,{unit:"KB"})}),a(Mc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:$E(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Pc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(Pc,{diagnostics:e.diagnostics})]})}s(HE,"body");function YE(e){let t=a(q,{disabled:e.step==="sending",onClick:Sa,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(q,{onClick:s(()=>{Aa(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(q,{disabled:e.step===
"sending",onClick:s(()=>{Sx(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(YE,"actions");function Zp({surface:e}){let t=Ax(),n=!!(t&&t.surface===e);return a(xt,{open:n,
onOpenChange:s(r=>{r||Sa()},"onOpenChange"),children:n?f(yt,{className:"cs-flash",children:[a(ht,{children:a(gt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),HE(t),a(Dt,{children:YE(
t)})]}):null})}s(Zp,"FlashDialog");var VE=64*1024*1024,ef=192*1024;function _x(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(_x,"selected");function tf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>QE(t);let n=_x(e.files);return()=>n}s(tf,"gameDrop");async function QE(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(QE,"folderFiles");async function JE(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(JE,"encode");async function Ix(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>VE||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await be(Zn,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let b=0;b<h.size||b===0;b+=ef){if(!n())return null;let y=h.slice(b,b+ef);(u+y.size>ef||
d.length>=64)&&await m(),d.push({path:g,offset:b,data:await JE(y)}),u+=y.size}return d.length&&await m(),n()?await be(Zn,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&be(Zn,{action:"discard",requestId:t}).catch(()=>{})}}s(Ix,"transferFiles");function Dx({select:e,compact:t=!1}){let n=D(null),r=D(null),o=s(i=>{i.target.files.length&&e(_x(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(tf(i.dataTransfer)())},children:[!t&&a(O,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(Ue,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(O,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(O,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Dx,"Import");function XE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(XE,"blocker");var ZE=60,Ox=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function eC(e,t){return[...e].length>ZE?"Too long":t.some(n=>Ox(n)===Ox(e))?"Taken":null}s(eC,"titleBlocker");var tC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function nf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(nf,"List");function nC({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(nf,{items:[...e.deleted,...n?[tC(n,"chat")]:[]],title:"Deleted"}),a(nf,{items:e.replaced,title:"Replaced"}),a(nf,{items:e.added,title:"Added"})]})}
s(nC,"Changes");function Gx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=R(()=>new Set);_(()=>m(new Set),[e]),_(()=>xs("game\
s.removed",A=>{A?.left&&m(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),b=s(async()=>{let A={plan:null};i(A);let k;try{k=await be(Ei,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:tt(v,"overwrite games")}}if(k?.ok!==!0){h(),z.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===A?{plan:k}:v)},"overwrite"),y=s(()=>[
a(ht,{children:a(gt,{children:`You already have ${l.title}`})},"head"),a(Dt,{children:[a(q,{onClick:s(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(q,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(q,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=s(()=>{let A=u?XE(
u):null;return[a(ht,{children:a(gt,{children:`Overwrite ${l.title}?`})},"head"),u?a(nC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(Dt,{children:[a(q,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(q,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=eC(A,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),v=!!A&&!k,C=s(()=>{v&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(ht,{children:a(gt,{children:"Rename"})},"head"),a(tl,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),C())},"onKeyDown"),value:o.title},"\
title"),a(Dt,{children:[a(q,{disabled:!v,onClick:C,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
q,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(xt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(yt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():x(),"shown")()}):null})}s(Gx,"ConflictDialog");var Er="game+source",Lx=s(e=>e.version&&"v"+e.version,"version"),of=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Fx=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),rf=s(e=>e.filter(Boolean).join(" · "),"join"),Tc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function zx({game:e,library:t}){let n=Mo(),
r=kn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(zt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(zx,"Cart");function Zo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Zo,"Row");function Ux({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(zx,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:rf([e.author,Lx(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:rf([Fx(e),of(e),e.licence])})]})]})}s(Ux,"Hero");function rC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ue,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Tc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Tc(o.size)})]},o.path))}):
null]})}s(rC,"Files");function jx({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Er,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Er]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],b=l.url.startsWith("https://github.com/");return f(Ue,{children:[f("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":b?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(Ux,{game:e}),m.length?a(Zo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(Zo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Tc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Er&&e.project?a(Zo,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(Zo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(O,{name:"shield",size:15}),b?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Er?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(rC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(jx,"PackageDetails");function qx({answer:e,mode:t,
result:n}){let r=t===Er;return f("div",{className:"dl-hero",children:[a(zx,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:rf([Lx(e),r?of(e):Fx(e),Tc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(qx,"Ready");function Wx({game:e,approval:t}){return f(Ue,
{children:[a(Ux,{game:{...e,...t},library:e}),a(Zo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Zo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Zo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:of(t)})}),f("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Wx,"BuildDetails");function oC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(oC,"origin");var $x=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Hx=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Ea({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(Ea,"Primary");function Yx({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=R(()=>oC(t.game)),[h,g]=R(null),[b,y]=R(null),[x,S]=R(null),[w,A]=R(
"game"),[k,v]=R(!1),[C,N]=R(null),[E,K]=R(null),[B,F]=R(!1),[T,M]=R(!1),[P,U]=R(null),[G,I]=R(t.build?t.game:null),[j,H]=R(null),$=D(0),ae=xn(e),Y=r[P],Q=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,re=$x(x),ee=o.find(ue=>ue.id===(re?.id??x?.conflict?.holder.id)),te=Object.values(r).find(ue=>ue.kind==="install"&&ue.game===x?.id&&it(ue)),me=T||it(Y)||!!(P&&!Y&&ae[P]),le=me||!!te||ee&&it(co(r,
ee)),L=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),Z=re&&re.commit===x.commit&&(x.local||re.ref===x.source.ref)&&re.mode===w,V=Z&&(re.repair??ee?.install?.repair),ye=Z&&!V,ge=u?"Import":
"Download",Ye=w==="game"?"game":x?.rom?"game + source":"source",pe=V?"Restore ROM":ye?"Installed":re?.mode===w?"Update":ge+" "+Ye,Se=Q&&!G,ie=Q?.playable===!0,ce=G?"Allow build?":Se?(ie?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function Te(){$.current++,v(!1),N(null),S(null),g(null),y(null),K(null),U(null),l(null)}s(Te,"reset");async function Ve({selection:ue,access:St=null,
build:Ce,chooseAccount:se=!1}={}){Te();let Xe=$.current,et=s(()=>Xe===$.current,"active");v(!0),g(St);try{if(se){let mt=await be(Zn,{action:"accounts"});if(!et())return;mt?.accounts?.length?y(mt.accounts):
K({message:mt?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Be=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...St?{account:St}:{}},Je=ue?await Ix(ue,Jn(),
et,N):await be(Zn,Be,66e4);if(!et())return;if(Je?.ok)if(Ce)H(Je.approval);else{let mt=$x(Je),fn=t.source&&mt&&mt.id===t.game.id&&!Je.local?Er:mt?.mode??Er;A(Je.modes[fn]?.ok?fn:Je.modes.game?.ok?"game":
Er),S(Je),l(Je.id)}else{let mt=Be.previewLink&&Be.previewLink.length<=2048&&Je?.code==="BAD_PARAMS";K({message:mt?"Reload HermRetro to preview this game.":Hx(Je),code:Je?.code})}}catch(Be){et()&&K({message:ue?
Be.message:tt(Be,"read game links")})}finally{et()&&v(!1)}}s(Ve,"preview"),_(()=>(t.build?Ve({build:t.game}):t.drop?Ve({selection:t.drop()}):p&&Ve(),()=>{$.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!Q||G))&&n()},[Y?.state]);async function $e(ue){if(me)return;if(!G&&x.conflict&&!ue){F(!0);return}F(!1),M(!0),K(null);let St=G?{action:"build",id:G.id,approval:j}:{reviewedSource:x.
source,commit:x.commit,mode:w,title:x.title,identity:x.id,...re?{holder:re.id,reviewedMode:!0}:{},...ue?{conflict:ue}:{}},Ce=await Ht(e,Gt,St);M(!1),Ce.error?K({message:Ce.error}):U(Ce.job?.id??Ce.requestId)}
s($e,"start");async function Qe(){if(!me||G)return n();if(it(Y))try{let ue=await be(Gt,{action:"cancel",requestId:Y.id,game:Y.game});ue?.ok?n():K({message:Hx(ue)})}catch(ue){K({message:tt(ue,"cancel d\
ownload")})}}s(Qe,"cancel");function ne(ue){Te(),d(ue)}s(ne,"tab");function xe(ue){Te(),m(ue)}s(xe,"change");function Ge(){n(),ie?i(Q.id):Xt(e,{id:Q.id,source:!0})}s(Ge,"finish");function _e(){let ue=o.
find(St=>St.id===Q.id)??{...x,id:Q.id};I(ue),Ve({build:ue})}s(_e,"build");let Ie=E?.message||Y?.error?.error,rt=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),qe=k&&C!==null&&C<100?"Importing "+C+"%":"Reading…";
return a(xt,{open:!0,onOpenChange:ue=>{ue||n()},children:f(yt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:ue=>{t.opener?.isConnected&&
(ue.preventDefault(),t.opener.focus())},children:[a(ht,{children:a(gt,{children:ce})}),f("div",{className:"cs-share-body",children:[!Se&&!G&&f("div",{className:"dl-sources",children:[f("button",{disabled:me,
"aria-pressed":u,onClick:()=>ne("local"),children:[a(O,{name:"folder-opened",size:16}),"Import from computer"]}),f("button",{disabled:me,"aria-pressed":c==="github",onClick:()=>ne("github"),children:[
a(O,{name:"github",size:16}),"Download from GitHub"]})]}),G?j?a(Wx,{game:G,approval:j}):null:Se?a(qx,{answer:x,mode:w,result:Q}):x?a(jx,{answer:x,mode:w,setMode:A,edit:Te,account:h,busy:me}):c!=="gith\
ub"?k?null:a(Dx,{compact:!c,select:ue=>{d("local"),Ve({selection:ue})}}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(O,{name:"\
link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:ue=>xe(ue.target.value),onKeyDown:ue=>{ue.key==="Enter"&&p.trim()&&!k&&Ve()}}),
p?a("button",{"aria-label":"Clear link",onClick:()=>xe(""),children:a(O,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),rt?"SSH":h?"@"+h:
"No GitHub account access"]}),b?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:b.map(ue=>f("button",{className:"dl-browse",onClick:()=>Ve(
{access:ue}),children:["@",ue]},ue))})]}):null]}),k&&(u||G)?a("p",{role:"status",children:qe}):null,te&&!me?a("p",{role:"status",children:lo(te)}):null,Ie?a("p",{role:"alert",children:Ie}):null]}),f("\
div",{className:"cs-share-actions",children:[a("button",{disabled:me&&!it(Y),onClick:Qe,children:Se?"Done":G?me?"Close":"Not now":"Cancel"}),me&&!G?a("button",{onClick:n,children:"Hide"}):null,G?a(Ea,
{icon:"tools",disabled:!j||me,onClick:()=>$e(),children:me?"Building…":"Allow build"}):Se?f("div",{className:"dl-buttons",children:[ie?null:f("button",{onClick:_e,children:[a(O,{name:"tools",size:15}),
"Build ROM"]}),a(Ea,{icon:ie?"play":"folder-opened",onClick:Ge,children:ie?"Play":"Open project"})]}):L?a(Ea,{icon:"refresh",onClick:()=>u?Te():Ve(),children:u?"Choose again":"Preview again"}):x?a(Ea,
{icon:"cloud-download",disabled:le||ye||!x.modes[w]?.ok,onClick:()=>$e(),children:me?lo(Y):pe}):c==="github"?f("div",{className:"dl-buttons",children:[E?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>Ve(
{chooseAccount:!0}),children:"Use GitHub account"}):null,a(Ea,{icon:"arrow-right",disabled:k||!p.trim(),onClick:()=>Ve(),children:k?qe:"Preview"})]}):null]}),x?.conflict?a(Gx,{conflict:x.conflict,mode:B?
w:null,onChoose:$e,onClose:()=>F(!1)}):null]})})}s(Yx,"DownloadDialog");var sC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function iC(e,t,n){let r=t.expect?.baseline??{},o=e?co(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(iC,"changedSince");var aC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function lC(e){if(!e?.saveWarning)return sC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(lC,"choices");function cC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${aC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(cC,"choiceTitle");function Ca({ctx:e,jobs:t,games:n}){let r=xn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,l=Wn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==ws&&(Bc(i?.install)||Rc(o.expect?.source?.url)||Rc(c.params?.reviewedSource?.url)),u=o?d||iC(i,o,t):!1;_(()=>{o&&u&&ao(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(ao(e,o.id),m==="keep_mine"||!c))return;let h=await Ht(e,c.method,{...c.params,choice:m,expect:o.expect});h.error&&z.notify({kind:"error",message:h.error})},"choose");return a(xt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&ao(e,o.id)},"onOpenChange"),children:f(yt,{className:"cs-dl-choice",children:[a(ht,{children:a(gt,{children:cC(o?.expect,i)})}),a(Dt,{children:lC(o?.expect).map(([m,h])=>a(
q,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ca,"ChoiceDialog");async function _c(e,t,n){let r=await Ht(e,t,n);r.error&&z.notify({kind:"error",message:r.error})}s(_c,"changeGame");var Vx=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>_c(e,Gt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return _c(e,Ci,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>_c(e,ws,{id:n.id}),"goBack"),reinstall:s(n=>_c(e,Ci,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function dC({job:e}){return f("article",{className:"cs-gcard",children:[
a(Go,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),lo(e)]})})]})]})}s(dC,"Installing");function uC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>co(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${lo(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(uC,"Announcer");function Qx({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(dC,{job:l},l.id))]}):null,a(Ca,{ctx:e,games:n,jobs:r}),
a(uC,{games:n,jobs:r})]})}s(Qx,"Downloaded");function pC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(q,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(pC,"DeviceStrip");function Jx({ctx:e,game:t,label:n="Install"}){let r=Zr(e),{ops:o}=Jp([t]),i=Nc(t,{busy:it(t.job)||Tn(o[t.id]??t.deviceOp)});return[a(_s,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Aa(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Zp,{surface:"bar"},"dialog"),r.dialog]}s(Jx,"InstallButton");function fC({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(fC,"DeviceChip");function mC({games:e,ops:t}){let n=e.map(r=>[r,Cc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(mC,"FlashAnnouncer");function hC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(hC,"NewGameCard");function gC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=Zr(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(kx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,b]=R(null),[y,x]=R(null),S=Vx(e,b),w=f(q,{onClick:s(K=>b({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Add game"]},"add"),A=f(q,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),k=[g?a(Yx,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:x,close:s(()=>{b(null),x(null)},"close")},"download"):null,a(Zp,{surface:"shelf"},"flash"),u.dialog,a(Px,{ctx:e},"delete"),a(mC,{games:m??[],ops:r.ops},"\
announce")],v=s(K=>a(Rx,{ctx:e,game:K,job:co(n,K),changes:S,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Mx,onInstall:s(B=>u.start(B,F=>Aa(B,"shelf",F)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),C=a(Qx,{ctx:e,reviewing:y,cards:(m??[]).filter(K=>K.section==="downloaded").map(v),games:m??[],jobs:n},"downloaded"),N=o?a(Sn,{children:o}):null;if(o&&!m?.length)return[a(Ts,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:A})]},"err")];if(!m)return[a(Ts,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let E=s(K=>a("div",{className:"cs-library",onDragOver:s(B=>{B.dataTransfer.types.includes("Files")&&B.preventDefault()},"onDragOver"),onDrop:s(
B=>{B.dataTransfer.types.includes("Files")&&(B.preventDefault(),!g&&B.currentTarget.contains(B.target)&&b({drop:tf(B.dataTransfer),opener:B.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return m.length?E([a(Ts,{title:"Your games",children:[a(fC,{hardwareOn:i,onSetUpDevice:p},"hw"),w,a("span",{style:{display:"contents"},children:A},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(K=>K.section!==
"downloaded").map(v),a(hC,{onNewGame:c},"new")]})]},"mine"),C,h,...k]):E([a(pC,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Sn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[w,a(q,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(vx,{})]},"empty"),C,...k])}s(gC,"GamesPage");function Xx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=kr(
e.ctx,e.viaProfile,e.games.data?.games),o=Jp(e.games.data?.games);return Ex(e.viaProfile),a(gC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{Xn("games.coverRequested",{game:i,prompt:Nx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Xx,"Games");var Zx=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
condary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${J};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${J};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${J};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width:\
0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${J}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgrou\
nd:none;
border:0;padding:0;font:600 12px/1 ${J}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-re\
view
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${J};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${J};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:1\
6px}
.cs-download .dl-sources{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.cs-download .dl-sources button{display:flex;align-items:center;justify-content:center;flex:1 1 185px;gap:7px;min-height:4\
2px;
border-radius:6px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;cursor:pointer}.cs-download .dl-sources button[aria-pressed=tru\
e],
.cs-download .dl-sources button:hover{border-color:var(--ui-accent)}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-ac\
cent)
5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-\
download
.dl-browse{font:600 12px/1.2 ${J};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-i\
tems:center;
justify-content:center;gap:8px;font:600 12px/1.4 ${J};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);\

margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;\

display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .\
dl-label{
font:12px/1.5 ${J}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}
.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin\

input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-do\
wnload
.dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-w\
rap:anywhere}
.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-gam\
e{
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var ey={id:"games",label:"Games",Page:Xx,css:[hx,Zx,gx,mx],register(e){ix(e),bx(e)},listens:{"games.removed":xx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Ec],"emulator.barActions":[Jx]}};var bC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),ny=s(e=>new Date(e).toLocaleString(),"date"),sf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),xC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function ry({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?sf(t,"commit")+" · ":"",sf(e.length,"file"),e.some(r=>r.added||r.removed)?f(Ue,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(ry,"Files");function yC({ctx:e,game:t,pull:n}){let r=kn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ut,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:ny(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(ry,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(Ue,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(yC,"PullCard");function wC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(Ue,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(ry,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",sf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(q,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(q,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(q,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:xC[r.kind]})]})]})}s(wC,"Review");function vC({ctx:e,act:t}){let n=we(
{queryKey:[W,"contributionSetup"],queryFn:s(()=>be(er,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(ya,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(q,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(vC,"Connect");function kC({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await be(ko,{id:e.id,local:!0,account:m}));else{let h=await be(Zn,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:tt(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(Ue,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(q,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(q,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(kC,"Comparison");function ty({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=kr(e,"contributions",[t]),u=xn(e),[p,m]=R(()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[ko,er].includes(u[E].method))),[h,g]=R(""),
[b,y]=R(!1),x=d[p],S=b||!!(p&&(!x||it(x)));_(()=>{!p||it(x)||!x&&u?.[p]||(x||g("Connection interrupted. Check the latest status."),x?.state==="failed"&&g(x.error?.error||"Try again."),m(null),r())},[p,
x,u]);async function w(E){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let K=E==="installCli",B=await Ht(e,K?er:ko,K?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});
B.error?g(B.error):m(B.job?.id||B.requestId)}else{let K=await be(ko,{action:E,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(tt(K,"update cont\
ributions"))}finally{y(!1)}}s(w,"act");let A=n.pulls.filter(E=>E.state==="open"),k=n.pulls.filter(E=>E.state==="merged").sort((E,K)=>String(K.mergedAt).localeCompare(String(E.mergedAt))),v=n.pulls.filter(
E=>E.state==="closed"),C=s(E=>a(yC,{ctx:e,game:t,pull:E},E.number),"card"),N=f(Ue,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let E=o.filter(M=>A.some(P=>P.number===M.number)&&(M.kind!=="offline"||n.error)),K=E.filter(M=>["opened","updated"].includes(M.kind)).at(-1),B=E.filter(M=>!["opened","updated","retired",
"adopted"].includes(M.kind)),F=o.filter(M=>["synced","patch","build","retired","adopted"].includes(M.kind)),T=K&&A.find(M=>M.number===K.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!T&&!B.length&&
!F.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,T?C(T):null,B.slice(-4).map(M=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",M.number]})," ",M.text]},
M.id)),F.map(M=>M.kind==="patch"?a(q,{variant:"link",size:"sm",onClick:()=>{an(e,M.text,"Patch path copied.")},children:"Show patch in folder"},M.id):a("span",{children:M.text},M.id)),o.length&&(E.length||
F.length)?a(q,{size:"inline",variant:"link",disabled:S,onClick:()=>{w("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(vC,{ctx:e,act:w}):null,n.draft?a(wC,{draft:n.draft,act:w,waiting:S||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!A.length&&v.length?a(q,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{w("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?f(Ue,{children:[f("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+ny(n.checked*1e3):null,a(q,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(q,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{w("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",A.length,")"]}),A.map(C)]}):null,a(kC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(q,{size:"sm",variant:"link",onClick:()=>{
an(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(C)]},"merged"):null,v.length?f(
"details",{children:[f("summary",{children:["Closed (",v.length,")"]}),v.map(C)]},"closed"):null]})}s(ty,"Contributions");function oy(e,t,n,r){let o=Oe(),i=s(()=>{o.invalidateQueries({queryKey:[W,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[W,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[W,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=we({queryKey:[W,"contributions",t?.id,n],queryFn:s(()=>be(ko,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=we({queryKey:[
W,"contributionFiles",t?.id,n],queryFn:s(()=>be(ko,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(w=>w.state==="open"),b=h.events.slice(h.events.findIndex(w=>w.id===h.ack)+1),y=b.some(w=>w.kind==="comment"&&g.some(A=>A.number===w.number)),x={game:t,ctx:e,data:h,unread:b,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?f(Ue,{children:[f(q,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(w=>w.state==="merged")?"History":"Contributions",y||g.some(bC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(xt,{open:u,
onOpenChange:w=>d(w?t.id:null),children:u?f(yt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(ht,{children:a(gt,{children:"Contributions"})}),a(ty,
{...x,modal:!0,local:m},S)]}):null})]}):null,inline:a(ty,{...x},S)}}s(oy,"useContributions");var sy="buildDrafts",Zs=new Map;function af(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(af,"key");function iy(e){let t=je(e,sy);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(iy,"history");function ay(e,t,n){if(!e.workspace||!t.persistent)return;let r=iy(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Re(e,sy,r.slice(0,20))}s(ay,"save");function ly(e,t,n,r){let o=af(e,t,n),i=Zs.get(o);i&&(Zs.delete(o),i.key=af(e,r),i.persistent=!0,Zs.set(
i.key,i),ay(e,i,o))}s(ly,"bindDraft");function AC(e,t,n){let r=af(e,t,n);if(!Zs.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&iy(e).find(l=>l.key===r);Zs.set(r,{key:r,persistent:o,value:he({text:i?.
text??"",attachments:[]})})}return Zs.get(r)}s(AC,"messageDraft");function SC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&ay(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(SC,"editMessage");
function cy(e,t,n){let r=AC(e,t,n);return SC(e,r,oe(r.value))}s(cy,"useMessageDraft");var Rt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ei=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ti=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Ic({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Rt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(Ic,"AttachmentCh\
ip");var ni=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var dy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),uy=new WeakMap;function po(e,t){let n=t?t.join(","):"plain",r=uy.get(e);if(r||(r=new Map,uy.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&dy.has(p)){let m=d[dy.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(po,"paintSheet");function lf(e){return e<16?0:e/2-8}s(lf,"spriteOriginX");function Cr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=lf(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Cr,"drawSpriteFrame");function Dc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Dc,"spriteAnimations");function ri(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(ri,"spriteFrameMs");function Ka({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Vr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(fo,{animate:n==="lg",loaded:i})})}s(Ka,"AssetThumb");function df(e,t){let[n,r]=R(0);return ku(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(df,"useSpriteTick");function EC({loaded:e,
animate:t=!1}){let n=D(null),r=es(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=df(!!l,ri(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return de(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let b=4,y=p*b,x=m*b;h.width!==y&&(h.width=y),
h.height!==x&&(h.height=x),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=po(r,o.palette??null);d?.length?Cr(g,S,d,{flip:u,height:m,left:0,scale:b,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*b,m*b)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(EC,"SpriteImage");function fo({
loaded:e,animate:t=!1}){return e.sprite?a(EC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(fo,"SheetFrame");function oi({asset:e}){let{state:t,asset:n}=$t(e.path,e.version);return t===
"ok"?a(fo,{loaded:n}):null}s(oi,"AssetImage");function py({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Ka,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
py,"AssetStrip");var cf=new WeakMap;function es(e,t=null){let[n,r]=R(()=>(t&&cf.get(t))??null);return _(()=>{let o=(t&&cf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&cf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(es,"useImage");function fy({image:e,frame:t,scale:n}){let r=D(null);return de(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(fy,"FrameCanvas");var Oc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var my=/(^|\s)@([^\s@]{0,40})$/;function hy({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(CC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Oc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ee} draws them.`}):null]})}s(hy,"MentionPicker");function si(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return be(_m,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(si,"useProjectAssets");function CC({asset:e}){let{state:t,
asset:n}=$t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(fo,{loaded:n}):null})}s(CC,"AssetTile");function Gc(e,t,n=""){let r=ro.get(),o=r[e];ro.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Gc,"attachToBuild");function gy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:b}){let{text:y,setText:x,attachments:S,setAttachments:w,submit:A}=cy(g,b,p),[k,v]=R(
null),[C,N]=R(0),E=oe(ro)[c??""]??null,K=D(null),B=si(k&&p?p.id:null,k?"open":"closed"),F=(k?.query??"").toLowerCase(),T=Array.isArray(B)?B.filter(I=>!F||String(I.name).toLowerCase().includes(F)||String(
I.file??"").toLowerCase().includes(F)).slice(0,8):B===!1?[]:null;_(()=>{E&&!E.used&&(ro.set({...ro.get(),[c??""]:{...E,used:!0}}),E.attach?.length&&w(I=>kp(I,E.attach)),E.text&&x(I=>I.trim()?`${I.trimEnd()}\

${E.text}`:E.text),ni(()=>K.current?.focus?.()))},[E?.seq,c]),de(()=>{let I=K.current;I&&(I.style.height="auto",I.style.height=`${Math.min(I.scrollHeight,200)}px`)},[y]),de(()=>{n&&v(null)},[n]);let M=s(
(I,j)=>{let H=p?my.exec(I.slice(0,j??I.length)):null;H?(v({start:(j??I.length)-H[2].length-1,query:H[2]}),N(0)):v(null)},"track"),P=s(I=>{if(!I||!k||t)return;let j=K.current,H=j?.selectionStart??y.length,
$=`${y.slice(0,k.start)}${y.slice(H)}`.replace(/^\s+$/,"");x($),w(ae=>kp(ae,[{path:I.path,name:I.name}])),v(null),ni(()=>{j?.focus?.(),j?.setSelectionRange?.(k.start,k.start)})},"choose"),U=s(()=>{let I=K.
current,j=I?.selectionStart??y.length,H=y.slice(0,j),$=H&&!/\s$/.test(H)?" @":"@",ae=`${H}${$}${y.slice(j)}`;x(ae),v({start:j+$.length-1,query:""}),N(0),ni(()=>{I?.focus?.(),I?.setSelectionRange?.(j+$.
length,j+$.length)})},"openPicker"),G=s(async()=>{!y.trim()&&!S.length||t||r||(v(null),await A(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ot,{label:`Stop ${Ee}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(hy,{index:C,items:T,onHover:N,onPick:P,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(I=>a(Ic,{item:I,disabled:t,onRemove:s(j=>w(H=>H.filter($=>to($)!==to(j))),"onRemove")},to(I)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>v(null),
"onBlur"),onChange:s(I=>{x(I.target.value),t||M(I.target.value,I.target.selectionStart)},"onChange"),onKeyDown:s(I=>{if(!t&&k&&p){let j=T?.length??0;if(I.key==="Escape"){I.preventDefault(),v(null);return}
if(j&&(I.key==="ArrowDown"||I.key==="ArrowUp")){I.preventDefault(),N(H=>(H+(I.key==="ArrowDown"?1:j-1))%j);return}if(j&&(I.key==="Enter"||I.key==="Tab")&&!I.shiftKey){I.preventDefault(),P(T[Math.min(C,
j-1)]);return}}I.key==="Enter"&&!I.shiftKey&&!I.nativeEvent?.isComposing&&(I.preventDefault(),G())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Ot,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(q,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Ot,{label:`Stop ${Ee}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:G,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(gy,"BuildComposer");var KC="Quicker replies. Uses more of your plan";function by({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=sr(e),l=ir(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:vt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...ia(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(by,"EffortColumn");function xy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],KC]].map(([c,d,u,p],m)=>a("button",{...ia(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ee} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s(xy,"SpeedBar");var NC=560,RC=500,BC=440;function MC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(MC,"panelArea");function yy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[y,x]=R(!1),[S,w]=Bi(e),A=D(null),k=D(null),v=i?.data,C=fe(()=>_o(v),[v]),N=b?null:v,
E={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=fe(()=>Fr(C),[C]),B=Di(C,E.provider),F=B?.
slug??E.provider,T=!!(v&&E.provider&&!B&&Array.isArray(v.providers)),M=b&&!i?.isError&&!i?.isPending&&!E.model&&C.length>0,P=B?.capabilities?.[E.model]??null,U=Mi(C,S,B?.slug),G=!U.needle&&U.activeTab===
F&&zr(F,P),I=E.model?vt(E.model).name:"Default model",[j,H]=R(null),$=!!(j&&j.width<RC),ae=!!(j&&j.width<BC);de(()=>{if(!y||!A.current?.getBoundingClientRect){H(null);return}let re=s(()=>{if(!A.current)
return null;let me=A.current.getBoundingClientRect().left,{start:le,end:L,clip:Z}=MC(A.current),V=Math.min(NC,L-le-24),ye=Math.max(le+12-me,Math.min(0,L-12-me-V));return H(ge=>ge&&ge.left===ye&&ge.width===
V?ge:{left:ye,width:V}),Z},"measure"),ee=re(),te=ee?Nt(re,ee):null;return window.addEventListener("resize",re),()=>{te?.(),window.removeEventListener("resize",re)}},[y]),hr(y,A,()=>x(!1),{event:"mouse\
down",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(U.openTab(null),ni(()=>k.current?.focus?.()))},[y]),_(()=>{o&&x(!0)},[o?.message]);let Y=s(re=>{x(!1),!m&&(b||re.model!==E.model||re.provider!==
F)&&l(Es(E.fast,re),re)},"choose"),Q=s(()=>x(!1),"close");return f("div",{className:M?"cs-b-mp recover":"cs-b-mp",ref:A,children:[M&&f("span",{className:"cs-b-model-warning",children:[a(O,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),x(!y)},"onClick"),title:E.model?`${E.model} · ${B?.name??E.provider??""}`:"Model and effort",type:"button",children:M?["Choose model"]:[T?a(O,{name:"war\
ning",size:12}):a(sn,{className:"cs-b-mp-mark",letters:K.get(B?.slug)??tu(F),slug:F}),a("span",{className:"cs-b-mp-name",children:T?`${E.provider} is signed out`:I}),T?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:Bo(E.effort)}),!T&&E.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Ee} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${$?" narrow":""}${ae?" tiny":""}`,role:"dialog",style:j?{left:j.left,width:j.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(q,{onClick:u,size:"sm",children:"Use it"}),a(q,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(Pi,{browse:U,failed:i?.isError,known:!!v,marks:K,narrow:$,onChoose:Y,onConnect:Ss(Q),onStar:w,picked:s(re=>re.model===E.model&&re.provider===F,"picked"),providers:C,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(by,{caps:P,disabled:m||h,narrow:$,onEffort:c,shown:E})]}),a(xy,{disabled:m||!!o,fast:E.fast,held:r,narrow:$,
onFast:s(re=>d(re,{model:E.model,provider:E.provider}),"onFast"),onManage:Ss(Q),speed:G})]}):null]})}s(yy,"ModelPicker");function wy({ctx:e,stored:t,chat:n,disabled:r}){let o=To(n?.runtime??null,!!n?.
runtime);return a(yy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Pb(t),"onCancelConfirm"),onConfirm:s(
()=>{yr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{uc(t,{effort:i})},"onEffort"),onFast:s(i=>{uc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{uc(t,{...i,fastOk:zr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(wy,"ChatModelPicker");function uf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(yy,{ctx:e,draft:!0,disabled:i,effortLocked:!Oi(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(uf,"DraftModelPicker");var pf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var vy=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),ff=s((e,t,n="a file")=>r=>{let o=Rt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
PC={music:"music",sound:"sound","music sound":"music and sound"},TC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?PC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),_C={...pf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:TC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${vy(e)} guide`,`Read the ${vy(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:ff("Writing","Wro\
te"),patch:ff("Editing","Edited"),read_file:ff("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Rt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Na=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(pf))t===null&&Na.add(e);var mf=new Set(["rom_build","web_build","web_preview","present_game"]),hf=/\.(png|gif|jpe?g|webp)$/i,
Ct=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Yt(e){let t=Ct(e.name),n=_C[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Yt,"stepWords");function ky(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(Ct(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(ky,"stepDetail");function Ay(e,t){return typeof e!="string"||!hf.test(e)?null:ei(e)?e.replace(/^file:\/\//,""):ti(t,e)}s(Ay,"image\
Path");function Sy(e,t){return e.state!=="done"||!Ct(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Ay(n,t)).filter(n=>n&&Kr(n)==="Playtest frame")}s(Sy,"capturedFrames");function Ey(e,t){
let n=[],r=s(o=>{let i=Ay(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Ey,"stepImages");function Kr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Kr,"assetKind");var IC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Cy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(IC)){let i=o[2].trim().replace(/^file:\/\//,""),l=ei(i)?
i:ti(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Cy,"replySegments");function Ra(e,t){return e.flatMap(n=>Cy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Kr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ra,"replyAssets");function DC({asset:e,line:t,onOpen:n,featured:r}){let o=nl(),{state:i,code:l,asset:c}=Vr(e.path,e.version);if(i==="none")return ki?a(ki,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(fo,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(DC,"ReplyImage");var yn=Gr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Cy(e.text,t),i=Ra(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(DC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(ki?a(ki,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Fc=Bt(!1),ii=Bt({aside:null,tail:null}),Lc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],mo=Object.fromEntries(Lc),ai=["style","title","cover"],zc="Approved: ",OC=new RegExp(`^${zc}(${Lc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Ky=s(e=>OC.test(e),"isApproval");function GC(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(GC,"planStep");var LC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Ny({plan:e,work:t,onWork:n}){let r=Lc.findIndex(([o])=>o===GC(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Lc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(Ny,"PlanTrack");function FC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(FC,"sections");function Ry({plan:e}){let t=ai.map(
n=>[n,e.approved.includes(n)?LC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...FC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:mo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Ee}`})]})]})}s(Ry,"PlanSheet");function Nr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Nr,"deriveTurns");function Ba(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.
kind==="tools")for(let N of C.tools){let E=Ct(N.name),K=E==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(l=K,c=N.info?.reportedAt??N.finishedAt??N.startedAt??null),!Na.has(E)&&
!(E==="clarify"&&d)&&n.push({type:"step",tool:N})}else C.kind==="clarify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?o.push(C):C.kind==="end"&&(i=C);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(C=>C.type!=="text"),m=p===-1||p>=u?u:p,h=Math.max(m,n.slice(0,u).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,u),y=[
...n.slice(m,h),...n.slice(u)].map(C=>C.type==="text"?{type:"note",item:C.item}:C),x=y.filter(C=>C.type==="step").map(C=>C.tool),S=[],w=[];for(let C of x){let N=Sy(C,t),E=new Map;for(let K of Ey(C,t)){
let B=S.findIndex(M=>M.path===K),F=UC.test(Ct(C.name))&&(B===-1||S[B].looked);B!==-1&&S.splice(B,1);let T={path:K,version:C.id,kind:Kr(K),step:Yt(C)[1],at:C.startedAt??null,looked:F};S.push(T),E.set(K,
T),!N.length&&!F&&T.kind==="Playtest frame"&&w.push(T)}for(let K of N)w.push(E.get(K))}let A=x.filter(C=>mf.has(Ct(C.name))),k=A[A.length-1]??null,v=[...x].reverse().find(C=>Ct(C.name)==="present_game"&&
C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:y,steps:x,prompts:r,errors:o,end:i,assets:S,frames:w,built:A.some(
C=>C.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??"The build failed.":null,buildState:bf(gf(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Cp(l?.unfinished,v?.info?.unfinished),
running:x.find(C=>C.state==="running")??null}}s(Ba,"turnParts");var zC=new Set(["rom_build","web_build"]);function gf(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)zC.has(
Ct(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(gf,"lastCompile");function bf(e){return e?e.state==="done"?"built":e.state:null}s(bf,"compileState");function By(e){return Ct(
e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(By,"isGameBuild");function Uc(e){let t=[];return e.forEach((n,r)=>{let o=gf(n),i=bf(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.
items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Ct(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Ct(g.name)==="present_game"&&g.state==="d\
one"&&(c=g.info?.unfinished??null);for(let b of g.state==="failed"?[]:g.info?.images??[])Kr(b)==="Playtest frame"&&(u={path:b,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),
m=Ky(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!Cp(l?.unfinished,c),buildRef:By(o)?o.info?.buildRef??
null:null,resultCall:By(o)?o.resultCall??null:null,thumb:u})}),t}s(Uc,"buildHistory");function My(e){let t=bf(gf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&mf.has(Ct(r.name))))}s(My,"turnBuilt");var UC=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function jc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ra(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(jc,"madeAssets");var jC={failed:"error",stopped:"debug-stop",unknown:"question"},qC=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),ts=Gr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Yt(t),d=t.state==="running",u=ky(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:jC[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Ct(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(py,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Rs(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),qC);var WC=[];function Py(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(ts,{assets:WC,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(yn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Na.has(Ct(l.name))));return o(),n}s(Py,"workBlo\
cks");var $C=s(e=>e.name===no&&(!e.args?.action||e.args.action==="spawn"),"spawns"),_y=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter($C):[]),"spawnSteps"),qc=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Ty=s((e,t)=>!!qc(e)&&qc(e).slice(0,400)===qc(t).slice(0,400),"sameGoal");function Iy(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:qc(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Iy,"helperOf");function HC(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(C=>C.index===g)??null,y=i?.results.find(C=>C.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",w=s(C=>x?C.id===x:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?Ty(C.goal,S):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&Ty(C.goal,S)),"matc\
hes"),A=b?null:t.find(C=>!n.has(C.id)&&w(C))??null;A&&n.add(A.id);let k=i?oc(o,i,g):null,v={delegationId:u,callId:p,index:g,goal:S};m.push(Iy(`${e.id}:${g}`,g,S,{found:A,task:k,result:y,id:x,origin:v,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(HC,"spawnHelpers");function YC(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(YC,"noticedHelper");function VC(e){let t=e.flatMap(_y).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(VC,"namedIds");function Wc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:VC(e),notices:rc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=_y(d).reverse().map(p=>HC(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Iy(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:YC(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
Wc,"helperGroups");var QC=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function $c(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&QC(o.origin,t.origin)):[];return r.length===1?r[0]:null}s($c,"findHelper");function Dy(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Dy,
"withoutHelperSteps");var JC=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function XC(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return JC.find(([l])=>l.test(i))?.[1]??null}s(XC,"helperProvider");var ZC=s(()=>null,"NO\
NE"),Ma=Bt(ZC);function Hc(e){let n=To(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return fe(()=>{let i={model:r,provider:o};return l=>XC(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Hc,"useHelperProviders");var Oy=s(e=>Ze(Ma)(e),"useHelperProvider");var Yc={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Gy({name:e,text:t},n){let r=Yt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Rt(t))?`${r} · ${t}`:r}s(Gy,"toolLine");function Ly(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Gy(t,!t.done):t?.text??""}s(Ly,"helperLine");function Fy(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Gy(n,t&&r===e.tail.length-1))}s(Fy,"helperTail");function ho(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(ho,"helperElapsed");function zy(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>ho(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&ho(l,t)!=null?l.startedAt+ho(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(zy,"groupElapsed");var li=s(e=>e==null?"":Rs(e),"elapsedWords");function Pa({status:e,model:t=null}){let n=Oy(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(sn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Pa,"HelperAvatar");function eK({helper:e,now:t}){let n=ho(e,t),r=Fy(e),o=[e.model?["Model",vt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",li(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(eK,"HelperCard");function Uy({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=Ly(e),time:c=null}){let[d,u]=R(!1),p=Yc[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Pa,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??li(ho(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(eK,{helper:e,now:t}):null]})}s(Uy,"HelperRow");function tK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(tK,"Summary");function jy({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=An(i),c=e.
map(d=>a(Uy,{helper:d,now:l,onOpen:s(()=>Rp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Pa,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(tK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:li(zy(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(jy,"HelperGroup");function qy({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Uy,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Rp(n,e.helper):null,time:Bs(t),title:o})})}s(qy,"HelperNotice");function Wy({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await pc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(q,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(Wy,"HelperWaiting");var $y="buildHelperWidth",Vc=320,Qy=420,Hy=16,Yy=s(e=>Number.isInteger(e)&&e>=Vc?e:null,"saved"),Vy=s((e,t)=>Math.round(Math.max(Vc,Math.min(e,t-Qy))),"fitWidth");function Jy(e){let[t,n]=R(()=>Yy(je(e,
$y))),r=Pe((o,i=!0)=>{let l=Yy(o);n(l),i&&Re(e,$y,l)},[]);return[t,r]}s(Jy,"useHelperWidth");var Xy=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function nK(e){let[t,n]=R({now:null,max:null});return de(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(Vc,i.clientWidth-Qy);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Nt(l,o,i)},[]),t}s(nK,"useBounds");function Zy({width:e,onWidth:t}){let n=D(null),r=D(null),[o,i]=R(!1),l=nK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Vc,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?Hy:u.key==="ArrowRight"?-Hy:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=Vy(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=Vy(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(Zy,"PanelEdge");var rK=2500,oK=10;function sK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<oK;h++){let g=await _b(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Ae(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
rK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(sK,"useHelperTranscript");function e0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Ze(ln),l=e?.items,c=e?.helpers,d=fe(()=>Nr(
l??[]),[l]),u=fe(()=>$c(Wc(d,c),n),[d,c,n]),p=u?.status==="working",m=An(p),h=Hc(e),g=sK(t,e?.runtime??null,u?.id??null,p),b=fe(()=>wr(g,p).filter(A=>A.kind!=="user"),[g,p]),y=D(null),x=D(!0);if(de(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),_(()=>{u||cc()},[u]),!u)return null;let S=Yc[u.status],w=li(ho(u,m));return a(Ma.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(Zy,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Pa,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${vt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:cc,type:"button",children:a(O,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;x.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Py(b,i),!p&&u.summary&&!b.some(A=>A.kind==="assistant")?a(yn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Pa,{model:u.model,status:u.status}),a("span",{children:[S,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(q,{onClick:s(()=>{pc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(q,{onClick:cc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(e0,"HelperPanel");function Qc(e,t){let n=Ze(ln),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return be(Pm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Qc,"useAssetInfo");function t0(e,t){let n=Ze(ln),r=$u(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>Wu(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(t0,"useImages");var xf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],iK=["Right","Left","Up","Down"],aK=/^(.*?)\s*\b(right|left|up|down)$/i,Jc=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function n0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>xf.some(([u])=>u===d.kind)).map(d=>i(Jc(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...xf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(n0,"pieceSections");function Xc(e){let t=[];for(let n of e){let r=n.name.match(aK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(Xc,"spriteStates");var Zc=s(e=>iK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),ci=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function r0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(r0,"livelyState");var o0=s(e=>xf.find(([t])=>t===e)?.[1]??null,"sectionName");function s0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(s0,"isCurrent");var ns=Bt(()=>{}),i0=[1,2,3,4,6,8,12,16],ed=s(e=>i0.find(t=>t>e)??16,"zoomIn"),td=s(e=>[...i0].reverse().find(t=>t<e)??1,"zoomOut");function a0(e){let[t,n]=R({width:0,height:0});return de(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Nt(o,r)},[]),t}s(a0,"useBoxSize");function l0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(l0,"fitScale");function c0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(fy,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(c0,"ImageStage");function di({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=D(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return de(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let b=po(e,i);l&&(m.globalAlpha=.28,Cr(m,b,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Cr(m,b,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(di,"SpriteFrameCanvas");function lK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(td(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(ed(e)),"onClick"),type:"button",children:"+"})]})}s(lK,
"ZoomControl");function d0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=D(null);return _(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?ed(o):td(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(lK,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Ee} is working on it`})]}):null]})}s(d0,"StageViewport");function rs(e=t=>t.parentElement){let t=D(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(rs,"useInList");function cK({piece:e}){let{asset:t}=$t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Rt(e.path)})}s(cK,"PieceName");function yf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(oi,{asset:e}):null})}s(yf,"PieceThumb");function dK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=rs();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(yf,{near:l||
t,piece:e}),l||t?a(cK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Rt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(dK,"P\
ieceRow");function uK({sprite:e,state:t,position:n}){let r=ci(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(di,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(uK,"StateRow");function u0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
dK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(uK,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(u0,"PieceList");var wf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],pK=["all","new","noted"],fK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],p0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),f0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function mK(e,t,n){let r=(e||[]).filter(o=>wf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(wf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(mK,"artFilters");function m0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(m0,"artMarks");function hK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:fK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(hK,"ArtRail");function h0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=rs(),l=Ze(ns),c=Jc(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(oi,{asset:c}):null,...m0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(h0,"ArtTile");function gK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=ci(e,Zc(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(di,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(gK,"StateTile");function bK({asset:e,awake:t}){let n=Ze(ns),r=Jc(e),
[o,i]=R(t);t&&!o&&i(!0);let l=Qc(o?e.path:null,e.modifiedAt),{asset:c}=$t(t?r.path:null,r.version),d=es(c?.dataUrl,c),u=l?.sprite??null,p=fe(()=>Xc(Dc(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(b=>b.frames.length>1)),h=df(m,ri(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>a(gK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},b)):a(h0,{asset:e,awake:t})})}s(bK,"SpriteSet");function xK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=rs();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...m0({fresh:n,noted:r})]},"name"),i?a(bK,{asset:e,awake:t},"states"):null]})}s(xK,"SpriteRow");function g0({game:e,notes:t,
since:n}){let r=si(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=rs(()=>null),d=D(null),u=mK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(hK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:wf.
flatMap(([h,g])=>{let b=u[o].filter(y=>y.kind===h);return b.length?[pK.includes(o)?a("small",{children:g},`h:${h}`):null,...b.map(y=>a(h==="sprite"?xK:h0,m(y),y.path))]:[]})})]}):null]})}s(g0,"ArtCard");function b0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(b0,"Screen");function Hn(e,t=!1){return!!(e?.webExport&&Pl(e)||t&&e?.rom)}s(Hn,"canPlayInBuild");function yK({game:e}){let[t,n]=cr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(b0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(yK,"PlayScreen");function os({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(yK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(os,"PlayCard");var wK={done:"Done",now:"Building",next:"Next"};function vK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Yt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(vK,"doing");function kK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Go,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Hn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(kK,"Ready");function x0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(kK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:vK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:wK[u.state]})]},p))})]})}s(x0,"BuildProgress");var AK={...Vi,"D-pad":["←","↑","↓","→"]},SK="ABCDEFGHIJKL",y0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),w0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function EK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:y0(AK[t.button]??[])}),a("td",{children:y0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(EK,"Controls");function CK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),w0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?w0("Controls",a(EK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(CK,"BriefCard");function KK({stage:e,option:t}){return e==="cover"?a(zt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(KK,"Picture");function NK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:mo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(KK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:SK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(NK,"OptionsCard");function RK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${mo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),mo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(RK,"SkipDialog");function v0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:mo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(RK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(v0,"ReviewBar");function vf({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(vf,"LevelCard");function k0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(CK,{brief:c}):null:l==="art"?a(g0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(vf,{tuning:c.tuning}):null:c.options?.length?a(NK,{onPick:ai.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(k0,"StageCard");function A0({children:e}){let t=D(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(A0,"PlanTail");var BK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function S0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=D(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(BK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(S0,"QuestionForm");function MK(e,t,n){let r=ai.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${mo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${zc}${o}. Skip the rest of the reviews and build the\
 game.`:`${zc}${o}.`}s(MK,"approvalMessage");var PK=150;function TK(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=fe(()=>({key:i,seq:0}),[i]),c=D(null);de(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=D(""),u=D({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?Un({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},PK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(TK,"usePlan");function E0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=TK(u,p,u&&p?r?.items?.length??0:0),[g,b]=R(!1),[y,x]=R(
null),[S,w]=R({}),A=m?.shown??null;_(()=>{x(null),w({})},[A]),_(()=>{u&&!p&&c()},[p]);let k=m,v=k&&ai.includes(A)?k.cards[A]?.options??[]:[],C=!!(k&&A)&&!p,N=Object.keys(S).length,E=C&&A==="art",K=C&&
A==="level"?k.cards.level?.tuning??[]:null,B=fe(()=>K?.length?a(vf,{tuning:K}):null,[K]),F=k&&C&&!k.building?f0(r?.items):null,T=fe(()=>{if(!k)return null;let U=null;return k.building?U=a(x0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):C&&!(l&&K?.length)&&(U=a(k0,{game:t,notes:S,onPick:x,pick:y,plan:k,since:F})),U?a(A0,{children:U},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,C,l,K,S,y,F,A]),M=fe(()=>({aside:B,tail:T}),[B,T]);if(!k)return null;let P=s(async U=>{let G=await Un({action:"approve",...u,pick:y,rest:U,review:k.review,stage:A}).catch(()=>null);G?.ok?o(MK(k,y,U)):
z.notify({kind:"error",message:G?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(S0,{onSend:s(U=>{o(U)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:E?S:null,onNotes:E?w:null,placeholder:C?"Or say what to change…":null,review:C?a(v0,{notes:N,onApprove:s(U=>{P(U)},"onApprove"),onNotes:s(()=>{o(p0(S)),w({})},"onNotes"),plan:k,ready:!v.
length||y!=null}):null,sheet:a(Ry,{plan:k}),track:a(Ny,{onWork:s(()=>b(!g),"onWork"),plan:k,work:g}),quiet:!g,view:M}}s(E0,"usePlanSession");var _K={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function kf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(kf,"targetKind");function nd(e,t){let n=kf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":_K[n]??"Part of the screen"}s(nd,"targetLabel");function C0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(C0,"targetRect");function K0(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Pe((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(kt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(kt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(kt.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(kt.MARK_REMOVE,{id:o}),"remove")}}s(K0,"useA\
nnotate");function N0(e){let t=C0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(N0,"markPosition");function IK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${kf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(IK,"markDetail");async function R0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){z.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await lr(t,d.image)),!!l())){if(!i()){c(p);return}DK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(R0,"sendMarks");function DK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${nd(p.
name,p.role)}`,image:p.image,detail:IK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Gc(e,d,u),l&&z.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(DK,"attachMarks");function Af({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=D(null),u=D(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return hr(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(zs)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):jl(m,m.currentTarget,zs),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(O,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(O,{name:"check",size:12}):null]},m.id))}):null]})}s(Af,"BarMenu");function Yn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Yn,"BarButton");function B0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:g,onClose:b}){let y=o.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
Af,{icon:"symbol-color",items:o.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:s(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Yn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Yn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ee}`,onClick:p}),a(Yn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Yn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Yn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Af,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:jr.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:Nl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ee}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(x=>{jr.includes(x)?r({scale:x}):x==="ask"?u():h(x)},"onPick")}),a(Yn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Yn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}s(B0,"ControlBar");function M0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Yn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Yn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(M0,"AnnotateBar");function OK({mark:e,onColor:t}){let n=D(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(OK,"Colors");function GK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:nd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:N0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(OK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(GK,"MarkCard");function P0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(GK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ee}. Change its colours here to try them on the frozen frame.`})]})}s(
P0,"AnnotatePanel");var LK=12,T0=s(e=>String(e).trim().toLowerCase(),"keyOf"),FK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},_0={failed:0,untested:1,review:1,todo:2};function zK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:T0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${T0(o.id)}`,text:fa(o),state:FK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>_0[o.state]-_0[i.state])}s(zK,"reportChecks");var Sf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function I0(e,t,n={}){
let r=n[t]??Sf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of zK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(I0,"checklist");function D0(e,t,n,r){let o=e[t]??Sf(),i={...o.ticks};return r?i[n]=!0:delete i[n],G0(
{...e,[t]:{...o,ticks:i}})}s(D0,"withTick");function O0(e,t,n,r){let o=e[t]??Sf(),i={...o.ticks};return delete i[n],G0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(O0,"withReport");function G0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,LK).map(n=>[n,e[n]]))}s(G0,"trim");function L0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(L0,"promptFor");function F0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(F0,"messageFor");var z0="playtest",UK=40,U0=s(e=>{let t=e.storage.get(z0,null);return t&&typeof t=="object"?t:{}},"readAll"),Rr=new Map,Ef=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function j0(e,t,n){for(let[
r,o]of[...Rr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Rr.delete(r),Rr.set(Ef(e,t,n,d,u),o))}}s(j0,"bindPlaytest");function jK(e){let t=Rr.get(e)??he({entries:[],sending:!1});return Rr.delete(
e),Rr.set(e,t),Rr.size>6&&Rr.delete(Rr.keys().next().value),t}s(jK,"sessionFor");function qK(e,t,n,r){let o=U0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?D0(i,n,c.key,!0):O0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(z0,Object.fromEntries([...l.slice(-(UK-1)),[t,i]]))}s(qK,"remember");function q0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>jK(o)),{entries:u,sending:p}=oe(d),m=D(!1);_(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,w])=>w).filter(w=>w.text.trim()),g=U0(e)[t.id],
b=fe(()=>I0(r,n,n?g:{}),[r,n,g]),y=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),x=s((w,A)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);A?v.set(w,A):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let w=c.current,A=s(()=>m.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[N,E]of h.entries()){if(!E.image)continue;if(!A())return!1;let{path:K,failure:B}=await lr(t,E.image);if(!K)return z.notify({kind:"warning",message:"Could not attach frame: "+B}),!1;let F="F\
rame "+(N+1);k.push({path:K,name:F,image:E.image,detail:F+" for item "+(N+1)+": "+K})}if(!A())return!1;let v=F0(t,n,h);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&qK(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:b,pending:y,update:x,drafts:new Map(u),sending:p,send:S}}s(q0,"usePlaytest");var Ta=s((e,t)=>({x:Math.max(0,Math.min(Do-1,Math.floor(e))),y:Math.max(0,Math.min(vn-1,Math.floor(t)))}),"position");function Cf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Do*100+"%",top:(e.y+.5)/vn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Cf,"Pin");function W0({capture:e,cancel:t}){let[n,r]=R(e.pin),o=D(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??Ta(80,72);r(Ta(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ta(80,72):Ta(Do*(c.clientX-d.left)/d.width,vn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Cf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ta(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(W0,"PinEditor");var Vn={key:null,text:"Report issue"},$0={text:"",image:"",pin:null},WK=s(e=>e.state!=="done"&&e.state!=="reported","available");function H0({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Cf,{point:e.pin})]}):null}s(H0,"Thumbnail");function $K({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(Ue,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(H0,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Vn),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s($K,"Review");function HK({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(WK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(HK,"CheckList");function Y0(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:b,update:y,send:x,sending:S}=q0(e),[w,A]=R("question"),[k,v]=R(null),[C,N]=R(!1),E=D(null),[K,B]=R(!1),F=D(null),T=D(null),M=b.filter(ie=>!h.get(ie.key)?.text.trim()),P=k??M[0]??
b[0]??Vn,U=P===Vn,G=h.get(P.key)??$0,I=U?{text:Vn.text,replies:[]}:L0(P,o),j=w==="review"&&m.length>0,H=w==="list"||!j&&!k&&!b.length&&g.length>0,$=b.findIndex(ie=>ie.key===P.key),ae=!C&&!U&&b.slice($+
1).find(ie=>!h.get(ie.key)?.text.trim()),Y=m.length,Q=S||K,re=c&&U&&!H&&!j;de(()=>{re&&(E.current=h.get(null))},[re]);let ee=s((ie,ce=!1)=>{v(ie),N(ce),A("question"),d(!0)},"select"),te=s(()=>{A("revi\
ew"),d(!0)},"showReview"),me=s(ie=>{v(P);let ce={item:U?null:P,question:I.text,...G,...ie},Te=ce.choice==="Other"?"":ce.choice;ce.text=[Te,ce.note?.trim()].filter(Boolean).join(" · "),y(P.key,ce)},"c\
hange"),le=s(()=>{ae?ee(ae):Y?te():(v(null),d(!1))},"next"),L=s(async(ie,ce=P)=>{let Te=u.current,Ve=h.get(ce.key);B(!0);try{let $e=ie&&Ve?.image||await t.snap();if(!Te||u.current!==Te)return;if(!$e){
z.notify({kind:"warning",message:"The game frame could not be captured."});return}let Qe=s(ne=>y(ce.key,{...$0,item:ce===Vn?null:ce,question:ce===Vn?Vn.text:I.text,...Ve,image:$e,pin:ne}),"apply");v(ce),
ie?l({image:$e,pin:Ve?.pin,apply:Qe}):Qe(null)}finally{B(!1)}},"capture"),Z=s(()=>{ee(Vn),n&&!h.get(null)?.image&&L(!1,Vn)},"reportIssue"),V=s(()=>{y(null,E.current),v(null),C?te():d(!1)},"cancelIssue"),
ye=s(async()=>{await x()&&(v(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!T.current)return;let ie=T.current,ce=ie.closest(".cs-ip"),Te=ie.closest(".cs-b-tx"),Ve=ce.offsetHeight;return Nt($e=>{
let Qe=ce.offsetHeight-Ve;if(Ve=ce.offsetHeight,!$e.some(ne=>ne.target===ie)){if(Qe<=0)return;let ne=ie.getBoundingClientRect(),xe=Te.getBoundingClientRect();if(ne.top-Qe>=xe.bottom||ne.bottom-Qe<=xe.
top)return}ie.scrollIntoView?.({block:"nearest"})},ie,ce)},[c]);let ge=U||G.choice==="Other"||G.addNote||G.image||C;_(()=>{c&&ge&&!Q&&!j&&!H&&F.current?.focus()},[c,ge,Q,j,H,P.key]);let Ye=Y?f("button",
{type:"button",className:"cs-b-link",onClick:te,children:[a(O,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>ee(null),children:[a(O,{name:"checklist",size:14}),"Playtest",M.length?a("span",{className:"cs-pt-badge",children:M.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Ye,f("button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:Z,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let pe=s(()=>{M.length?ee(M[0]):g.length?A("list"):d(!1)},"back"),Se=s(ie=>{y(ie.item?.key??null,null),Y===1&&ee(ie.item??Vn)},"remove");return f("fieldset",{ref:T,className:"cs-pt-panel",disabled:Q,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:j?"Review feedback":H?"All checks":U?"Report issue":"Playtest"}),j&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!H&&!j&&$>=0?f("span",{className:"cs-pt-progress",children:[$+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!j&&!H&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,j?null:Ye,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),j?a($K,{answers:m,edit:ie=>ee(ie,!0),remove:Se,send:ye,enabled:p,back:pe}):H?a(HK,{items:g,choose:ie=>ee(ie)}):f(Ue,{children:[U?null:f(Ue,{children:[a("div",{className:"c\
s-pt-question",children:I.text}),a("div",{className:"cs-pt-row",children:[...I.replies,"Other"].map((ie,ce)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===ie,onClick:()=>me(
{choice:ie,outcome:ie==="Other"?null:ce===0?"works":"issue"}),children:ie},ie))})]}),ge?f("div",{className:"cs-pt-entry",children:[a(H0,{answer:G}),a("textarea",{ref:F,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:ie=>me({note:ie.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>me({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
L(!0)},children:[a(O,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{L(!1)},
children:a(O,{name:"device-camera",size:14})}),!ge&&G.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>me({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),U?a("button",{type:"button",className:"cs-ip-btn",onClick:V,children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(P.key,null),children:"Cle\
ar"}):a("button",{type:"button",className:"cs-ip-btn",onClick:le,children:"Skip"}),G.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:le,children:[ae?"Save & next":"Review",a(O,
{name:"arrow-right",size:14})]}):null]})]})]})}s(Y0,"PlaytestPanel");var YK=["Left","Up","Down","Right"],VK=["A","B","Start","Select"];function QK(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of YK){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===Vi[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...VK.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(QK,"rows");function V0({controls:e,bindings:t=Vi,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Wt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Wt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),QK(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(V0,"PcControls");async function JK({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await lr(e,n);o()&&(i?Gc(t,[{key:i,path:i,name:"this frame"}],r):(Hs(t,r),z.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(JK,"attachFrame");async function Q0({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await JK({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(Q0,"askAboutMoment");var XK=300,ZK=220,J0=176,Kf=16,eN=40,tN=760,nN=.74;function rN(e,t,n){let[r,o]=R({width:0,height:vn});return de(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:nN));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*Kf-eN,y=Math.min(m,3*vn);m=Math.max(y,Math.min(b,4*vn))}o({width:i.clientWidth,height:m})},"measure"),p=Nt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(rN,"useRoom");function oN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(oN,"useFullScreen");function ui({ctx:e,game:t,stored:n,note:r,report:o,build:i,onSend:l,onClose:c,
onFrame:d}){let u=`build:${t.id}`,p=oe(qt),m=p===u,h=Ze(hl);_(()=>{(p===null||p==="page")&&Ft(u)},[p,u]),_(()=>()=>gn(u),[u]);let[g,b]=R(0),[y,x]=ji(e),S=h(),w=Ze(Os)&&S,{key:A,canUseBackend:k}=Ze(ur),
{player:v,opened:C}=Fo({scope:"build",id:t.id,reload:g,game:t,queryFn:gl(t.id,h),enabled:m,canRequest:S,followBuild:!0,target:A}),N=D(null),E=D(null),K=Pe(qe=>{E.current=qe,d(qe)},[d]),B=D(null),F=`${C}\
:${v.data?.buildId??v.data?.romSha256}`,T=m&&v.data?.url?`${F}:${v.data.url}`:null,M=D([]);_(()=>{let qe=M.current.filter(ue=>ue.frame===E.current);if(M.current=w?[]:qe,w)for(let ue of qe)ue.submit()},
[T,w]);let[P,U]=R(null),G=P&&P.frame===T&&m?P:null,I=Gn({ctx:e,frameKey:T,frameRef:E,scopeRef:N,visible:m&&!G}),j=K0(I),{aside:H}=Ze(ii),[$,ae]=R(()=>!H&&y.panel),[Y,Q]=R(!1),re=$&&!G&&!j.active,ee=rN(
N,re,y.view),te=oN(B),me=!!H&&!j.active&&!$,le=ee.width<(j.active?tN:J0+320+2*Kf),L=Ef(A,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),Z=D(y.panel);_(()=>{Z.current!==y.panel&&(Z.current=y.panel,ae(
y.panel))},[y.panel]),_(()=>U(null),[T,L]),_(()=>{if(!j.active)return;let qe=s(ue=>{ue.key==="Escape"&&!ue.target?.closest?.("textarea, input")&&j.cancel()},"escape");return window.addEventListener("k\
eydown",qe),()=>window.removeEventListener("keydown",qe)},[j.active]);let V=v.data?.skins??[],ye=D(null),ge=s(qe=>V.some(ue=>ue.id===qe),"has"),Ye=ye.current?.frame===T?ye.current.id:null,pe=ge(y.finish)?
y.finish:Ye??v.data?.skin??"";ge(pe)&&(ye.current={frame:T,id:pe});let Se=fe(()=>`view=${y.view}&color=${pe}`,[T]),ie=!!v.data?.url&&I.frame.ready,ce=s(()=>{I.send(kt.VIEW,{view:y.view}),I.send(kt.FINISH,
{id:pe})},"sync");_(()=>{ie&&ce()},[ie,y.view,pe]);let Te=le?0:me?ZK:j.active?XK:J0,Ve=te?{width:screen.width,height:screen.height}:{width:Math.max(160,ee.width-Te-2*Kf),height:Math.max(vn,ee.height)},
$e=Vh(y.view,y.scale,Ve);_(()=>{me&&N.current?.scrollIntoView?.({block:"end"})},[me,$e.height]);let Qe={onAsk:s(()=>{Q0({bridge:I,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:j.start,onShot:s(
()=>I.press("screenshot"),"onShot")},ne=s(async()=>{let qe=E.current;if(qe){Q(!0);try{await R0({bridge:I,build:i?.n??null,game:t,notes:j.notes,stored:n,canUseBackend:k,sameFrame:s(()=>E.current===qe,"\
sameFrame"),defer:s(ue=>M.current.push({frame:qe,submit:ue}),"defer")})}finally{Q(!1)}}},"done"),xe=a(V0,{controls:t.card?.controls,bindings:I.frame.buttons,frameRef:E,active:ie&&!G&&!I.frame.paused,stacked:re&&
!le},F),Ge=j.active?a(P0,{annotate:j,layout:le?"tabs":"side"}):me?f("div",{className:"cs-ip-aside",children:[xe,H]}):xe,_e=v.data?.url&&a(Y0,{bridge:I,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&ie,frameRef:E,
game:t,note:r,onSend:l,open:$,ready:ie,report:o,sessionKey:L,setOpen:ae,onPin:s(qe=>U({...qe,frame:T}),"onPin")},L),Ie=j.active?a(M0,{busy:Y,count:j.marks.length,onCancel:j.cancel,onDone:s(()=>{ne()},
"onDone"),title:t.title}):a(B0,{...Qe,fits:$e.fits,finish:pe,frame:I.frame,build:i?.n,onClose:c,onFull:s(()=>{B.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(qe=>qe==="restart"?I.
press("restart"):I.press("record-video"),"onMore"),prefs:y,ready:ie,setPrefs:x,skins:V,title:t.title}),rt=m?f("div",{className:G?"cs-ip-stage marking":"cs-ip-stage",children:[a(En,{game:t,onRefresh:s(
()=>b(qe=>qe+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":y.view,inert:G?!0:void 0,ref:B,children:a("div",{className:"cs-ip-fit",style:{width:`${$e.
width}px`,height:`${$e.height}px`},children:a(Cn,{ctx:e,frameKey:F,frameRef:K,game:t,player:v,query:Se,ready:ie,visible:!0})})}),G?a(W0,{capture:G,cancel:s(()=>U(null),"cancel")}):null]}):a(dr,{onBring:s(
()=>Ft(u),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${le?" narrow":""}${re?" testing":""}`,ref:N,children:[G?null:Ie,f("div",{className:"\
cs-ip-body",children:[rt,le?null:Ge]}),le?Ge:null,a("div",{hidden:!!(G||j.active||!m),children:_e})]})}s(ui,"InlinePlayer");var sN=new Set(["project_create","project_create_blank","project_select"]);function X0(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(sN.has(Ct(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(X0,"rootOf");var rd=/\s*\((recommended|suggested)\)\s*$/i;function iN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(b=>o[b.qid]),m=s((b,y)=>i(x=>({...x,[b]:y})),"pick"),h=D(null);_(()=>{let b=s(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let S=Number(y.key),w=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(w?.choices)?w.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),m(w.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[o]);let g=s(async()=>{u(!0);try{await Op(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,S)=>{let w=rd.test(x),A=x.replace(rd,"");return f("button",{"aria-pressed":o[b.qid]===x,className:"\
cs-b-choice",onClick:s(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(x=>{let S=x.target.value;c(w=>({...w,[b.qid]:S})),m(b.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(q,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Ee} is waiting for you`}),a(q,{onClick:s(()=>qn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(iN,"BuildQuestions");function Z0({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ga[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Ee} needs your OK`:`${Ee} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(q,
{onClick:s(()=>{Op(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ga[i]},i)),a("span",{className:"cs-grow"}),a(q,{onClick:s(()=>qn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(iN,{item:t,stored:e})]})}s(Z0,"BuildPromptCard");function ew({chat:e,onStop:t}){let n=An(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Ee} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Ee} is ${Yt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Ee} is writing`:e.activity==="compacting"?`${Ee} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ee} is getting the next step ready`:`${Ee} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ee} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Wi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(q,{onClick:s(()=>qn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(q,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(ew,"BuildStatus");var aN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function tw(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(tw,"firstVisibleTurn");function nw(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(aN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(nw,"placeFromTurns");function rw(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return nw(r,tw(r,t),t,n)}s(rw,"readingPlace");var _a=new Map;function ow(e,t,n){if(n)return _a.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=tw(i,r);return e&&l?_a.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):_a.delete(e),nw(i,l,r,o)}s(ow,"trackScrollPlace");function Nf(e,t,n){let r=t.findIndex(o=>o.key===_a.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Nf,"placeLimit");function sw(e,t){let n=_a.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(sw,"returnToPlace");function iw(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(iw,"firstSend");function aw(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(aw,"settleEntries");var lN={added:"+",changed:"~",removed:"−"};function lw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(ei(r)?r:ti(t,r));return o?{path:o,version:n,kind:Kr(o),step:e.text}:null}s(lw,"changeImage");
function cw(e,t){let n=jc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:lw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&hf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Rt(p),unlisted:!0,image:lw({asset:p,text:Rt(p)},t,c)}))],edited:l,primary:i}}s(cw,"buildCardArt");function cN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Vr(t?e:null,c),p=Vr(e,d),m=Ze(ln),[h,g]=R(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
x=s(async()=>{g("busy");try{let A=await be(Tm,{path:e,root:m,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");Ol(e,A.path),g("undone")}catch(A){g(null),
z.notify({kind:"error",message:`Could not undo ${y}: ${Ae(A).message}`})}},"undo"),S=s((A,k,v)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(C=>i?.({path:e,version:v?d:c,kind:Kr(e),step:k},C.currentTarget),"onClick"),type:"button",children:a(fo,{loaded:A})}),"side"),w=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?S(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),w&&h!=="undone"?a(q,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&h!==
"undone"?a(q,{disabled:h==="busy",onClick:s(()=>{x()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),w&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(q,{onClick:s(()=>l?.(`I put back the earlier version of ${Rt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(cN,"BeforeAfter");function dw({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:lN[e.kind]??"~"}),e.image?a(Ka,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(dw,"ChangeRow");function dN({change:e,onOpen:t}){let{state:n}=Vr(e.image.path,
e.image.version);return n==="none"?null:a(dw,{change:e,onOpen:t})}s(dN,"UnlistedRow");function uN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?dN:
dw,{change:n,onOpen:t},r))})}s(uN,"ChangeList");function uw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(uw,"Mark");function Rf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(uw,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Rf,"Lines");function pi({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(pi,"Section");function pw({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:g}){let[b,y]=R(!1),x=o?.state==="failed",{changes:S,edited:w}=e,{tested:A,failed:k,untested:v}=vb(l),C=l?.notes??
[],N=l?.difficulty,E=i.unfinished,K=x?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Rt(t):"Done"),B=l?.summary,F=[...new Set([t,...w])].filter(Boolean),T=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([G])=>G),M=B||S.length||T.length||N||E||n,P=F.map(G=>a(cN,
{actions:d&&!p,alone:!o&&G===t,from:i.startedAt,onOpen:m,onSend:h,path:G,to:i.endedAt},G)),U=u&&!x;return f("div",{className:x?"cs-b-bc bad":U?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
x?null:r,...U?P:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:U?K:void 0,children:K}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Bs(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,E?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...U?[]:P,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([G,I,j,H])=>f("li",{children:[a(uw,{icon:I,tone:j}),a("b",{children:G}),a("span",{children:H})]},H))}):null,x&&d&&!p?a("div",{className:"cs-row",children:a(q,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ee} to fix it`})}):null,M?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!b),"onClick"),type:"button",children:["Details",a(O,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[B?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:B}):null,E?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].
filter(Boolean).map((G,I)=>a("p",{children:G},I))]}):null,S.length?a(pi,{heading:S.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(uN,{changes:S,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(pi,{heading:"Play-tested",wide:!0,children:a(Rf,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(pi,{heading:"Failed",wide:!0,children:a(Rf,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(pi,{heading:"Not tested",children:a(Rf,{icon:"circle-large",lines:v,one:!0})}):null,C.length?a(pi,{heading:"You might notice",children:C.map((G,I)=>a("p",{children:G},
I))}):null,N?a(pi,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(pw,"BuildCard");function fw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Hs(e,n),"onClick"),type:"button",children:n},n))})}s(fw,"NextSteps");function mw({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=$t(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Ka,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(mw,"FrameReplay");var pN="800px 0px",hw=new WeakMap;function fN(e,t){let n=e.closest(".cs-b-tx"),r=hw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:pN})},hw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(fN,"whenNear");function gw(){let e=D(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:fN(e.current,()=>n(!0)),[t]),[e,t]}s(gw,"useNearView");var Bf=new Map;function bw(e,t){let[n,r]=R(()=>e!=null&&Bf.has(e)?Bf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Bf.set(e,c),c}),"set")]}s(bw,"useKeptState");var mN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function xw(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
mN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(xw,"useFoldBody");var od="cs-b-fold";function hN({text:e}){let t=D(null),[n,r]=R(!1),[o,i]=R(!1),l=D(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");de(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),de(()=>Nt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(od,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(hN,"Thought");function sd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(hN,{text:e.text.trim()}):
a(yn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(sd,"Said");function gN({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(rd,"")},r))}):null]})}s(gN,"Answered");function ss({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Wi(e-t):""}),n]})}s(ss,
"TraceRow");function bN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(oi,{asset:n})},`${n.path}\
#${n.version}`))})}s(bN,"AssetStack");function Ia({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=nl(),[p,m]=bw(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=xw(h&&e.entries.length>0),b=D(null),y=D(!1);de(()=>{let K=b.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,b.current.focus()),K&&(K.inert=!h)},[h]);let x=e.steps.
length,S=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?Rs(r-n):null,k=t?e.running?Yt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,v=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",C=new Map;for(let K of e.assets){let B=C.get(K.version)??
[];B.push(K),C.set(K.version,B)}let N=jc(e,i),E=g.drawn?e.entries.map((K,B)=>K.type==="step"?a(ss,{at:K.tool.startedAt,since:n,children:a(ts,{assets:C.get(K.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${B}`):a(ss,{at:K.item.at,since:n,children:K.type==="asked"?a(gN,{item:K.item}):a(sd,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${B}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(Ms,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(O,{name:h?"chevron-down":"chevron-right",size:12})]}),N.length&&!h?f("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(N[0],K.currentTarget),"onClick"),type:"button",children:[a(bN,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:E})})}):null]})}s(Ia,"Worked");function yw({user:e,notice:t=null,stored:n}){return e.notice?a(qy,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Ic,{item:r},to(r)))}):null,a("span",{children:e.text})]})}s(yw,"UserMessage");function xN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:S,helpers:w=null,pickedHelper:A=null}){let k=w?.helpers??[],v=Dy(Ba(e,d),w?.stepIds??
[]),C=k.filter(pe=>pe.status==="working"&&(pe.waited||!t)),N=e.user,E=v.end,K=E?.at??null,B=t||e.items.length>0,F=N?.at??E?.startedAt??null,T=Ze(Fc),M=t||!T&&v.entries.length>0,P=E?.status==="complete"&&
l?.state==="failed"?"error":E?.status??null,U=v.report,G=!t&&(l||U),I=t?null:cw(v,d),j=l?.state==="failed"?null:I?.primary,H=v.frames,$=H.at(-1)??null,ae=[...v.assets];for(let pe of[...H,...Ra(v.replies,
d),...I?.changes.map(Se=>Se.image)??[]])pe&&!ae.some(Se=>Se.path===pe.path&&Se.version===pe.version)&&ae.push(pe);let Y=D(null);Y.current=ae;let Q=Pe((pe,Se)=>{let ie=Y.current,ce=ie.findIndex(Te=>Te.
path===pe.path&&Te.version===pe.version);ce===-1?y([...ie,pe],ie.length,Se):y(ie,ce,Se)},[y]),re=m&&!o,[ee,te]=gw(),me=!t&&l?.state!=="failed"&&!j&&$?a(mw,{frames:H,onOpen:Q}):null,le=j?l?[]:[j]:me?H.
map(pe=>pe.path):[],L=null,Z=null;i&&c&&(o?Z=G?a("span",{children:`Playable again when ${Ee} finishes`}):null:re?L=a(ui,{onSend:x,build:l,ctx:u,game:c,note:v.note,onClose:g,onFrame:b,report:U,stored:p},
`player:${c.id}`):Hn(c)?L=a(os,{game:c,onPlay:h,state:"ready"}):L=a(os,{game:c,state:"unplayable"}));let V=re||G||j?null:L,ye=G||j?a(pw,{art:I,primary:j,replay:me,play:re?null:L,at:K,build:l,chatBusy:o,
isLast:S,line:!!l&&!i,onOpenAsset:Q,onSend:x,parts:{...v,startedAt:F??null,endedAt:E?.at??null},playLabel:Z,report:U}):me,ge=v.outro.map((pe,Se)=>a(yn,{item:pe,featuredPaths:le,onOpenAsset:Q,root:d},`\
o${Se}`)),Ye=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ee,children:[N?a(yw,{notice:w?.notice,stored:p,user:N}):null,...e.items.filter(pe=>pe.kind==="user"&&pe.followup).
map((pe,Se)=>a(yw,{user:pe},pe.submission??`followup${Se}`)),B?f("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${vt(
N.model).name}${N.effort?` · ${Bo(N.effort)}`:""}`}):null,...v.intro.map((pe,Se)=>a(yn,{item:pe,featuredPaths:le,onOpenAsset:Q,root:d},`i${Se}`)),M?a(Ia,{endedAt:E?.at??null,folded:T,foldKey:p&&`${p}\
:${e.key}`,live:t,onOpenAsset:Q,parts:v,root:d,startedAt:F??n??(t?Date.now():null),status:P},"worked"):null,k.length?a(jy,{helpers:k,picked:A,stored:p},"helpers"):null,C.length?a(Wy,{helpers:C,stored:p},
"waiting"):null,...ge,ye,re?L:null,V&&v.note?f("div",{className:"cs-b-bc",children:[V,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):V,...v.errors.map(
(pe,Se)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:pe.
text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(pe.text)&&a(q,{size:"sm",variant:"outline",onClick:s(()=>z.navigate(Lr(/api key/i.
test(pe.text)?"keys":"accounts",void 0,nn())),"onClick"),children:"Reconnect provider"}),S&&!o&&pe.resend?a("div",{className:"cs-row",children:a(q,{onClick:s(()=>x(pe.resend.text,pe.resend.shown,pe.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Se}`)),v.buildFailed&&!t&&!G?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(q,{onClick:s(()=>x("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ee} to fix it`})}):null]}):null,E?.status==="interrupted"&&S&&!o?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(q,{onClick:s(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,S&&!o&&!t?a(fw,{stored:p,suggestions:U?.suggestions}):null]}):null]});return a(ju.Provider,{value:!te,children:Ye})}s(xN,"TurnView");var yN=s((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),ww=Gr(xN,(e,t)=>yN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var fi=40,vw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function kw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=Ze(ii),b=t?.items??[],y=!!t?.busy,x=fe(()=>Nr(b,y),[b,y]),S=D(new Map),w=fe(()=>{let L=new Map;for(let Z of Uc(x)){let V=JSON.stringify(Z),ye=S.current.get(Z.key),ge=ye&&ye.sig===
V?ye.build:Z;S.current.set(Z.key,{sig:V,build:ge}),L.set(Z.index,ge)}return L},[x]),A=D(new Map),k=fe(()=>{let L=new Map;for(let[Z,V]of Wc(x,t?.helpers)){let ye=JSON.stringify(V),ge=A.current.get(Z);A.
current.set(Z,ge&&ge.sig===ye?ge:{sig:ye,bundle:V}),L.set(Z,A.current.get(Z).bundle)}return L},[x,t?.helpers]),v=oe(Ys),C=fe(()=>v?.stored===r?$c(k,v):null,[k,v,r]),N=Ze(ln),E=D(null),K=D(!0),[B,F]=R(
!1),[T,M]=R(()=>Nf(r,x,fi)??fi),P=D(!1);de(()=>{let L=Nf(r,x,fi);P.current=L!==null,K.current=L===null,M(L??fi),F(L!==null)},[r]),de(()=>{iw(b)||aw(E.current)},[r,T]);let U=D(null);de(()=>{let L=E.current;
L&&(P.current?(P.current=!1,sw(r,L),I()):U.current!=null?(L.scrollTop=L.scrollHeight-U.current,U.current=null):K.current?L.scrollTop=L.scrollHeight:F(!0))},[b,t?.queued,T]);let G=D(null),I=s(()=>{G.current=
rw(E.current)},"noteReading");_(()=>{let L=E.current,Z=L?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let V=new ResizeObserver(()=>{let ge=G.current;U.current==null&&(K.current?L.
scrollTop=L.scrollHeight:ge?.node.isConnected&&(L.scrollTop+=ge.node.getBoundingClientRect().top-L.getBoundingClientRect().top-ge.offset,K.current=!!ge.closing&&vw(L),F(Ye=>Ye&&!K.current)))}),ye=s(ge=>{
K.current=!1,G.current={...ge.detail,node:ge.target,offset:ge.target.getBoundingClientRect().top-L.getBoundingClientRect().top}},"hold");return V.observe(Z),L.addEventListener(od,ye),()=>{V.disconnect(),
L.removeEventListener(od,ye)}},[r]);let j=s(()=>{let L=E.current;L&&(K.current=vw(L),G.current=ow(r,L,K.current),K.current&&B&&F(!1))},"onScroll"),H=s(()=>{let L=E.current;K.current=!0,F(!1),L?.scrollTo?.(
{behavior:"smooth",top:L.scrollHeight})},"jump"),[$,ae]=R(null);_(()=>{if(!m)return;let L=x.findIndex(V=>V.key===m.key);if(L===-1)return;if(L<x.length-T){M(x.length-L);return}let Z=E.current?.querySelector?.(
`[data-turn="${m.key}"]`);Z&&(h(null),K.current=!1,Z.scrollIntoView?.({block:"start"}),I(),ae({node:Z}))},[m,T,x,h]),_(()=>{if(!$)return;let{node:L}=$;L.setAttribute("data-flash","true");let Z=setTimeout(
()=>L.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),L.removeAttribute("data-flash")}},[$]);let Y=Ze(ns),Q=Pe((L,Z,V)=>Y({assets:L,index:Z,opener:V}),[Y]),re=fe(()=>{for(let L=x.length-
1;L>=0;L-=1)if(My(x[L]))return L;return-1},[x]),ee=Math.max(0,x.length-T),te=x.length-1,me=fe(()=>{let L=[],Z=null;return x.forEach((V,ye)=>{L[ye]=Z,V.user?.model&&(Z={model:V.user.model,effort:V.user.
effort??""})}),L},[x]),le=Hc(t);return a(Ma.Provider,{value:le,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:j,ref:E,children:f("div",{className:"cs-b-col",
children:[ee>0?a("div",{className:"cs-b-earlier",children:a(q,{onClick:s(()=>{let L=E.current;U.current=L?L.scrollHeight-L.scrollTop:null,M(Z=>Z+fi)},"onClick"),size:"sm",variant:"ghost",children:`Sho\
w ${Math.min(ee,fi)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(ee).map((L,Z)=>{let V=ee+Z;return a(ww,{build:w.get(V)??null,chatBusy:y,ctx:e,game:V===re?o:null,isLast:V===te,helpers:k.
get(L.key)??null,pickedHelper:k.get(L.key)?.helpers.includes(C)?C:null,latestBuild:V===re,live:y&&V===te,turnStartedAt:y&&V===te?t?.turnStartedAt??null:null,previousModel:me[V]??null,onClosePlayer:c,onFrame:d,
onOpenAsset:Q,onPlay:l,onSend:u,playerOpen:V===re&&i,root:N,stored:r,turn:L},L.key)}),n,..._p(t).map((L,Z)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${Ee} reads this when it finishes`}),a("span",{children:L.text})]},`q${Z}`)),t?.lost?.length&&!y?a(wN,{chat:t,stored:r},"lost"):null,re===-1&&
(i||Hn(o))&&x.length&&!y?a("div",{className:"cs-b-her",children:i?a(ui,{onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(os,{game:o,onPlay:l,state:"ready"})}):null,g.tail]})}),
B?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(kw,"Transcript");function wN({chat:e,stored:t}){let n=_p(e).length,r=ta();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Ee} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Ee} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Ee} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(q,{disabled:!!(e.resuming||r),onClick:s(
()=>{Hb(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(wN,"LostTurnCard");function Aw({state:e,mountedGame:t,leave:n},r,o,i){let l=r?.id,{key:c}=Ze(ur),d=oe(t),u=Pe(k=>t.set(k?l:null),[t,l]),{openFor:p,since:m,capture:h}=oe(e),g=oe(m),b=oe(Io),y=b[l],x=y?.fromHistory?y:null;
_(()=>{h()},[h,x]),_(()=>{if(!l||o?.busy||o?.opening)return;let k=e.get(),v=y&&y.seq>(k.seen[l]?.seq??0),C=k.startedChat&&[y?.sessionId,y?.conversationId].some(E=>E===k.startedChat||un.get(E)===k.startedChat),
N=Number.isFinite(y?.t)?typeof g=="number"&&y.t>g:!x&&g!==void 0;k.since===m&&v&&(C||N)&&e.set({...k,openFor:l,seen:b})},[e,l,b,y,x,m,g,o?.busy,o?.opening]);let S=g!==void 0,w=i&&!o?.busy&&!o?.opening&&
!o?.missing&&!o?.failure;return{playerOpen:!!(S&&w&&l&&p===l&&Hn(r,d===l)),onBound:s(k=>j0(c,l,k),"onBound"),onFrame:u,onPlay:Pe(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Io.get()})),"onClosePlayer")}}s(Aw,"useInlinePlayer");function Sw(e,t,n){let[r]=R(()=>t!==null?t:je(e,$r(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Re(e,$r(e,"buildSelected"),t)},[e,n,o,t]),o}s(Sw,"useBuildSelection");function Ew({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=oe(Le),g=oe(oo),[b,y]=R({
bound:{},released:{}}),x=Sw(n,p,c),S=fe(()=>r.map(ne=>{let xe=ne.session&&b.released[ne.id]!==ne.session.storedId?ne.session:null,Ge=b.bound[ne.id],_e=xe?.storedId,Ie=(!_e||_e===Ge?.replaces?Ge?.stored:
null)??_e??null;return{...ne,session:xe,title:ne.displayTitle||ne.title,buildSession:Ie}}),[r,b.bound,b.released]),w=fe(()=>[...Array.isArray(d)?d:[],...i.filter(ne=>!(d??[]).some(xe=>xe.storedId===ne.
storedId))].filter(ne=>!S.some(xe=>xe.buildSession===ne.storedId)),[d,i,S]),A=x.startsWith("pending:")?x.slice(8):null,k=A?S.find(ne=>ne.buildSession===A):null;_(()=>{k&&c(k.id)},[k?.id]),_(()=>{w.some(
ne=>h[ne.storedId]?.busy===!1)&&l()},[w.map(ne=>h[ne.storedId]?.busy).join(",")]);let v=k??S.find(ne=>ne.id===x)??null,C=w.find(ne=>ne.storedId===A)??null,N=x!=="new"&&!v&&!C,E=o&&N&&!A&&m.includes(x),
K=o&&N&&(A?!h[A]?.busy:!E),B=N&&(!o||!A),F=s(ne=>{e&&u.choose(ne===x?null:()=>c(ne))},"select");_(()=>{K&&F("new")},[K,x]),_(()=>(ac.set(v?.id??null),()=>ac.set(null)),[v?.id]);let T=!!(v?.session&&v.
session.thisProfile===!1),M=T?null:v?.buildSession??C?.storedId??null,P=M?h[M]:null,[U,G]=R({}),I=v&&M&&U[v.id]===M?M:null,j=!!(v&&!T&&(!M||I));_(()=>{G(ne=>{let xe=Object.entries(ne).filter(([Ge,_e])=>S.
some(Ie=>Ie.id===Ge&&Ie.buildSession===_e));return xe.length===Object.keys(ne).length?ne:Object.fromEntries(xe)})},[S]);let[H,$,ae]=kl(n,x==="new"||j),Y=g.has(v?.id),Q=!!(P?.opening||M&&!j&&!P?.runtime&&
!P?.failure&&!P?.missing&&!P?.deleted);_(()=>{M&&P?.runtime&&Ub(M,P.runtime)},[M]),_(()=>{!M||P?.runtime||P?.opening||P?.failure||P?.deleted||(v?.session?.storedId===M&&v.session.exists===!1?Fe(M,ne=>ne.
missing?ne:{...ne,missing:!0}):bc(M,v?.id))},[M,P?.runtime]),_(()=>{M&&P&&!P.busy&&(P.lastCompleteAt??0)>(P.seenAt??0)&&Fe(M,ne=>({...ne,seenAt:Date.now()}))},[M,P?.lastCompleteAt,P?.busy]);let re=Aw(
u,v,P,!B&&!T),ee=s(()=>Tt()?(z.notify({kind:"warning",message:cn}),!0):!1,"refuseWhileUpdating"),te=s(async({idea:ne,name:xe,plan:Ge})=>{if(ee())return!1;let _e=null;try{_e=await Ip(xe.trim()||"New ga\
me",H,ae.data);let Ie=await Un({action:"start",stored:_e,name:xe.trim()||null,plan:Ge}),rt=await Kl(_e,Ie?.pending?.createdAt);if(!await Jo(_e,ne.trim(),ne.trim(),[],{mustLand:!0}))return Un({action:"\
cancel",stored:_e}).catch(()=>{}),Tt()||z.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let qe={storedId:_e,name:xe.trim()||null,createdAt:Date.
now()/1e3};return t(ue=>[...ue,qe]),u.accept(rt,()=>c(`pending:${_e}`)),l(),!0}catch(Ie){return z.notify({kind:"error",message:`Could not start the conversation: ${Ae(Ie).message}`}),_e&&Un({action:"c\
ancel",stored:_e}).catch(()=>{}),!1}},"startGame"),me=s(async ne=>{try{await Un({action:"cancel",stored:ne.storedId})}catch(xe){z.notify({kind:"error",message:`Could not discard it: ${Ae(xe).message}`});
return}t(xe=>xe.filter(Ge=>Ge.storedId!==ne.storedId)),F("new"),l()},"discard"),le=j?null:M,L=le?P:null,Z=L?.unsettled?null:L?.items??null,V=b.bound[v?.id],ye=V&&V.stored===M?V.replaces??v.id:M??v?.id??
"",ge=D(null);(!L?.busy||ge.current===null)&&(ge.current=Z);let Ye=fe(()=>Uc(Nr(ge.current??[])),[ge.current]),pe=s(async(ne,xe=[],Ge=ne,_e)=>{if(ee())return!1;let Ie=u.state.get().capture();if(!j)return Ie&&
await Ie,M?Jo(M,ne,Ge,xe,_e):!1;let{id:rt,title:qe}=v;if(oo.get().has(rt))return!1;oo.set(new Set([...oo.get(),rt]));try{let ue=await Ip(qe,H,ae.data);return ee()?!1:(await Promise.all([Un({action:"bi\
nd",game:rt,stored:ue,...I?{replace:I}:{}}),Ie]),re.onBound(ue),ly(n,M,v,ue),y(St=>({...St,bound:{...St.bound,[rt]:{stored:ue,replaces:M}}})),l(),await Jo(ue,ne,Ge,xe,_e))}catch(ue){return z.notify({kind:"\
error",message:`Could not start the conversation: ${Ae(ue).message}`}),!1}finally{oo.set(new Set([...oo.get()].filter(ue=>ue!==rt)))}},"send"),Se=s(()=>{v&&M&&P?.missing&&!oo.get().has(v.id)&&G(ne=>({
...ne,[v.id]:M}))},"startOver"),ie=s(async ne=>{let xe=ne?.buildSession;if(xe){try{await Un({action:"unbind",game:ne.id,stored:xe})}catch(Ge){z.notify({kind:"error",message:`Could not stop editing ${ne.
title}: ${Ae(Ge).message}`});return}ft("session.set_hidden",{session_id:xe,hidden:!1}).catch(Ge=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ae(Ge).message)),y(Ge=>{
let _e={...Ge.bound};return delete _e[ne.id],{...Ge,bound:_e,released:{...Ge.released,[ne.id]:xe}}}),x===ne.id&&F("new"),l()}},"stopEditing"),ce=D({key:"",value:{}}),Te=fe(()=>{let ne={};for(let[Ge,_e]of Object.
entries(h))ne[Ge]={busy:!!_e?.busy,waiting:!!_e?.items?.some(Ie=>(Ie.kind==="clarify"||Ie.kind==="approval")&&!Ie.answered),unread:Ge!==M&&(_e?.lastCompleteAt??0)>(_e?.seenAt??0)};let xe=JSON.stringify(
ne);return xe!==ce.current.key&&(ce.current={key:xe,value:ne}),ce.current.value},[h,M]),Ve=v?.title??C?.name??(B?"Build":"New game"),$e=fe(()=>Zb(S,w,Te,x),[S,w,Te,x]),Qe=fe(()=>S.filter(ne=>!ne.buildSession&&
ne.id!==x),[S,x]);return _(()=>{if(!e)return;let ne=s(xe=>{if(!(xe.ctrlKey||xe.metaKey)||xe.altKey||xe.shiftKey||!/^[1-9]$/.test(xe.key))return;let Ge=$e[Number(xe.key)-1];Ge&&(xe.preventDefault(),F(Ge.
key))},"onKey");return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[$e,e]),{builds:Ye,composerKey:ye,discard:me,draftOptions:ae,draftPick:H,elsewhere:T,entries:$e,
fresh:j,game:v,inlinePlayer:re,library:Qe,opening:Q,pendingItem:C,refuseWhileUpdating:ee,select:F,selected:x,send:pe,setDraftPick:$,shownChat:L,shownStored:le,startGame:te,startingGame:Y,startOver:Se,
stopEditing:ie,stored:M,title:Ve,unreadable:E,waitingForSelection:B}}s(Ew,"useBuildConversation");function Cw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=t0(o,`scene:${r}`),l=D(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return de(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-lf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Cr(p,po(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(Cw,"SceneCanvas");function Kw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(Kw,"CoverInGame");var vN=[["½×",.5],["1×",1],["2×",2]];function Nw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(Nw,"HintBar");function Mf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Mf,"NoteBar");function kN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(kN,"Scrubber");function Rw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(kN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:vN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(Rw,"PlaybackBar");var _n={width:160,height:144};function Bw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=D(null),{asset:d}=$t(e.path,e.version),u=es(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return de(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=_n.width*l,h.height=_n.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,_n.width,_n.height,
0,0,_n.width*l,_n.height*l),n&&i)){let b=Math.floor((_n.width-p)/2),y=Math.floor((_n.height-m)/2);Cr(g,po(n,r),i,{flip:o?.flip,height:m,left:b*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(Bw,"OnBackground");function AN({background:e,on:t,onPick:n}){let[r,o]=rs();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(yf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(AN,"BackgroundChoice");function Mw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(AN,{background:r,on:r===t,onPick:n},r.key))]})}s(Mw,"BackgroundStrip");var SN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Pw(e,t){let n=D(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=SN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Pw,"usePopupKeys");var Qn="On a background";function id({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(id,"Segment");function Tw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=si(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=R(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=fe(()=>n0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=b.flatMap(
([,Me])=>Me),[x,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=y.find(Me=>Me.key===x.key)??y.find(Me=>Me.path===x.path)??null,A=x.path,{state:k,asset:v}=$t(A,h.paths.
has(A)?null:x.version),C=es(v?.dataUrl,v),N=o?.lastCompleteAt??0,E=Qc(A,N),K=E?.kind??(v?.sprite?"sprite":v?.kind)??"image",B=K==="sprite"?E?.sprite??null:null,F=fe(()=>Xc(Dc(B)),[B]),T=E?.scenes??[],
M=y.filter(Me=>Me.kind==="background"),P=K==="sprite"?["Alone",...B&&M.length?[Qn]:[],...T.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...T.length?["In game"]:[]]:
[],[U,G]=R(null),I=P.includes(U)?U:P[0]??"Image",[j,H]=R(null),[$,ae]=R(null),[Y,Q]=R(0),[re,ee]=R(!0),[te,me]=R(1),[le,L]=R("fit"),[Z,V]=R(null),[ye,ge]=R(0),Ye=D(null),pe=D(null),Se=D(null),ie=a0(Se),
ce=F[j]??F.find(Me=>Me.name===x.state)??F[r0(F)]??null,Te=Zc(ce),Ve=Te.includes($)?$:Te[0]??"",$e=ci(ce,Ve),Qe=$e?.frames??[],ne=Qe.length?Y%Qe.length:0,xe=(I==="Alone"||I===Qn)&&Qe.length>1,Ge=I==="A\
lone"&&Qe.length>1,_e=E?.palette?.colors??null,Ie=M.find(Me=>Me.key===Z)??M[0]??null,rt=T[ye]??T[0]??null,qe=o?.assetChange?.path===A,ue=!!c,Ce=s0(v,E)&&(ue||!!(d&&Gp(o))),se=w?.name??v?.name??Rt(A),Xe=B?.
name||se,et=K==="sprite"?[Xe,F.length>1?ce?.name:""].filter(Boolean).join(" "):se;_(()=>{G(null),L("fit"),Q(0),H(null),ge(0),ee(!0)},[A,x.version]),_(()=>Q(0),[j,Ve]),_(()=>{if(!xe||!re)return;let Me=setInterval(
()=>Q(wi=>(wi+1)%Qe.length),ri(B?.animSpeed)/te);return()=>clearInterval(Me)},[xe,re,Qe.length,B?.animSpeed,te]),de(()=>{let Me=r??document.activeElement,wi=Ye.current;return wi?.focus({preventScroll:!0}),
()=>{let vi=document.activeElement;Me?.isConnected&&(wi?.contains(vi)||vi===document.body)&&Me.focus({preventScroll:!0})}},[r]);let Be=[C?.naturalWidth??0,C?.naturalHeight??0,48];I===Qn?Be=[_n.width,_n.
height,48]:I==="In game"&&rt?Be=[(Number(rt.width)||20)*8,(Number(rt.height)||18)*8,48]:$e&&(Be=[B.canvasWidth,B.canvasHeight,140]);let Je=le==="fit"?l0(ie,...Be):le,mt=I!=="In game"||K!=="cover",He=s(
Me=>{G(Me),L("fit")},"showView"),fn=s(Me=>S({key:Me.key,path:Me.path,version:Me.version}),"pick"),xi=s(Me=>fn(y[(y.indexOf(w)+Me+y.length)%y.length]),"stepPiece"),yi=s(Me=>{ee(!1),Q((ne+Me+Qe.length)%
Qe.length)},"stepFrame"),Ke=y.length>1&&w;Pw({background:P.includes(Qn)?()=>He(I===Qn?"Alone":Qn):null,close:u,note:Ce?()=>pe.current?.focus():null,piece:Ke?xi:null,play:xe?()=>ee(Me=>!Me):null,side:Ge?
yi:Ke?xi:null,zoom:mt?Me=>L(Me>0?ed(Je):td(Je)):null},pe);let ot;k==="loading"||!C&&k!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):C?I===Qn?ot=a(Bw,{animation:$e,background:Ie,colors:_e,image:C,
scale:Je,sprite:B,tiles:Qe[ne]}):I==="In game"&&K==="cover"?ot=a(Kw,{game:i,image:C}):I==="In game"&&rt?ot=a(Cw,{highlight:B?.id??null,refresh:N,scale:Je,scene:rt}):$e?ot=a(di,{colors:_e,flip:$e.flip,
image:C,scale:Je,sprite:B,tiles:Qe[ne]}):ot=a(c0,{image:C,scale:Je}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let wo=null;I==="In game"&&K!=="cover"&&T.length>1?wo=
a(id,{labels:T.map(Me=>Me.name),onPick:ge,value:T.indexOf(rt)}):I!=="In game"&&Te.length>1&&(wo=a(id,{labels:Te,onPick:s(Me=>ae(Te[Me]),"onPick"),value:Te.indexOf(Ve)}));let Or=I!=="In game"&&F.length>
1?a(id,{className:"cs-v-states",labels:F.map(Me=>Me.name||Xe),onPick:H,value:F.indexOf(ce)}):null,Xk=s(Me=>{let{[A]:wi,...vi}=l;return c(Me?{...vi,[A]:{name:se,text:Me}}:vi),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:f("div",{"aria-label":et,"aria-modal":"true",className:"cs-v",onClick:s(Me=>Me.stopPropagation(),"onClick"),ref:Ye,role:"dialog",tabIndex:-1,children:[f("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Xe}`:o0(K)??Oc[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:et}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(u0,{notes:l,onPick:fn,sections:b,
selected:w,sprite:B&&F.length?{colors:_e,direction:Ve,image:C,info:B,onState:H,stateIndex:F.indexOf(ce),states:F}:null}),f("div",{className:"cs-v-main",children:[P.length>1||wo||Or?f("div",{className:"\
cs-v-views",children:[P.length>1?a(id,{labels:P,onPick:s(Me=>He(P[Me]),"onPick"),value:P.indexOf(I)}):null,Or,a("span",{className:"cs-grow"}),wo]}):null,a(d0,{dark:I===Qn,frameTag:Ge?`Frame ${ne+1} / ${Qe.
length}`:null,onStep:Ke?xi:null,scale:Je,setZoom:L,stageRef:Se,working:qe,zoomable:mt,children:ot}),I===Qn?a(Mw,{backgrounds:M,onPick:s(Me=>V(Me.key),"onPick"),picked:Ie}):null,Ge?a(Rw,{frame:ne,frames:Qe.
length,onFrame:s(Me=>{ee(!1),Q(Me)},"onFrame"),onPlaying:ee,onSpeed:me,onStep:yi,playing:re,speed:te}):null,ue?a(Mf,{action:"Save note",disabled:!Ce,initial:l[A]?.text??"",inputRef:pe,onSubmit:Xk,placeholder:"\
Note on this piece"},A):a(Mf,{action:"Send",disabled:!Ce,inputRef:pe,onSubmit:s(Me=>!!Me&&d(Me,Me,[{path:A,name:v?.name??Rt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(Nw,{hints:[Ke?["↑ ↓",
"Pieces"]:null,Ge?["← →","Frames"]:Ke?["← →","Pieces"]:null,xe?["Space","Play"]:null,mt?["+ −","Zoom"]:null,P.includes(Qn)?["B","Background"]:null,Ce?["N",ue?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(Tw,"AssetPopup");function _w({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:y=!1}){let x=oe(Ys),[S,w]=Jy(e),[A,k]=R(null),[v,C]=R(null),N=Ew({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:E,composerKey:K,discard:B,draftOptions:F,draftPick:T,elsewhere:M,entries:P,fresh:U,game:G,inlinePlayer:{onClosePlayer:I,onFrame:j,onPlay:H,playerOpen:$},library:ae,
opening:Y,pendingItem:Q,refuseWhileUpdating:re,select:ee,selected:te,send:me,setDraftPick:le,shownChat:L,shownStored:Z,startGame:V,startingGame:ye,startOver:ge,stopEditing:Ye,stored:pe,title:Se,unreadable:ie,
waitingForSelection:ce}=N,[Te,Ve]=R(null);_(()=>Ve(null),[Z,G?.id]);let $e=s((Be,Je,mt,He)=>me(Be,mt??[],Je??Be,He),"sendFromTurn"),Qe=a(ex,{entries:P,library:ae,onRequestSeen:s(()=>C(null),"onRequest\
Seen"),request:v,onDiscard:s(Be=>B(Be),"onDiscard"),onOpenChat:qn,onSelect:ee,onStop:Ye,selected:te,title:Se}),ne=E0({chat:L,ctx:e,game:G,hardwareOn:g,onLibraryChanged:m,onPlay:H,pending:Q,playing:$,send:s(
Be=>me(Be),"send")}),xe=oy(e,!M&&b&&!y?G:null,Z,L?.busy),Ge=te==="new"?a("header",{className:"cs-b-head",children:Qe}):f("header",{className:"cs-b-head",children:[Qe,xe.header,ne?ne.track:a(Qb,{builds:E,
chat:L,game:G}),ne?null:a("span",{className:"cs-grow"}),G&&!M?a(Hr,{name:"build.gameActions",props:{ctx:e,game:G,busy:!!(y||L?.busy)}}):null,G&&!M?a(Jb,{builds:E,busy:!!(L?.busy||L?.opening||L?.missing||
L?.failure||ye||y),game:G,stored:Z,onRestore:s((Be,Je,mt)=>!re()&&Vb(G.id,Be,Je,mt,(He,fn)=>me(He,[],fn,{mustLand:!0}),m),"onRestore"),onShow:s(Be=>k({key:Be,stored:Z}),"onShow")},G.id):null,Q&&!L?.busy?
a(q,{onClick:s(()=>{B(Q)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),_e=L?.runtime&&L.busy?L.items?.find(Be=>(Be.kind==="clarify"||Be.kind==="approval")&&!Be.answered):null,Ie=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Ee} what to make or change in ${Se}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),rt=u||(ie?"Could not read the selected game.":null),qe=rt?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:rt},"library-error"):null,ue;ce?ue=rt?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):M?ue=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):L?.missing?ue=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(q,{disabled:ye,
onClick:ge,size:"sm",children:"Start a new conversation"}):null]}):L?.failure?ue=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${L.failure}`}),
a(q,{onClick:s(()=>{ba(Z)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!L?.items?.length||L.unsettled)&&!L?.busy?ue=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[Ie,xe.inline,($||Hn(G))&&!Y?a("div",{className:"cs-b-her",children:$?a(ui,{ctx:e,game:G,onSend:$e,note:null,onClose:I,onFrame:j,stored:Z},`player:${G.id}`):a(os,{game:G,onPlay:H,state:"\
ready"})}):null]})}):ue=a(kw,{chat:L,contributions:xe.inline,ctx:e,empty:Ie,game:G,onClosePlayer:I,onFrame:j,onPlay:H,onSend:$e,focusTurn:A?.stored===Z?A:null,onFocusHandled:k,playerOpen:$,stored:Z},Z??
"none");let St=!!(T.model&&!F.isFetching),Ce=!b||y||ye||M||L?.missing||L?.failure||L?.deleted,se=!ce&&a(gy,{busy:!!L?.busy,game:G,disabled:!!(Ce||L?.opening||!U&&!L?.runtime),awaitingModel:U&&!St,draftOnly:!!(!Ce&&
Z&&Y&&G?.session?.exists!==!1),onSend:me,onStop:s(()=>{Dp(Z)},"onStop"),picker:M||L?.missing?null:U?a(uf,{ctx:e,disabled:ye||y,onPick:le,options:F,pick:T}):Z?a(wy,{chat:L,ctx:e,disabled:!L?.runtime,stored:Z}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":ye?"Starting the conversation…":L?.busy?`Reply to ${Ee}…`:ne?.placeholder??`Tell ${Ee} what to change in ${Se}…`,status:L?
a(ew,{chat:{...L,stored:Z},onStop:s(()=>{Dp(Z)},"onStop")}):null,ask:_e&&Z?a(Z0,{item:_e,stored:Z},_e.requestId??"prompt"):ne?.ask??null,review:ne?.review??null,stored:Z,ctx:e,conversation:pe},`compos\
er:${K}`),Xe=te==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Wr,{id:"platformer"},"level"),Ge,qe,a(_l,{ctx:e,draftFocus:t,onStart:V,modelReady:St,options:F,updating:y,picker:a(uf,{ctx:e,
onPick:le,options:F,pick:T,up:!1})},"new"),a(nx,{entries:P,onAll:s(Be=>C(Je=>({view:Be,seq:(Je?.seq??0)+1})),"onAll"),onSelect:ee,others:ae},"shelf")]}):f("div",{className:"cs-b-chat",children:[Ge,qe,
f("div",{className:"cs-b-body",children:[...ne?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(ii.Provider,{value:ne.view,children:a(Fc.Provider,{value:ne.quiet,
children:ue})},"body"),se]},"main"),ne.sheet]},"plan")]:[ue,se],Te?a(Tw,{...Te,chat:L,game:G,notes:ne?.notes,onClose:s(()=>Ve(null),"onClose"),onNotes:ne?.onNotes,onSend:Z?(...Be)=>Yb(Z,...Be):null},"\
popup"):null]})]}),et=te!=="new"&&L&&x?.stored===Z?a(e0,{chat:L,onWidth:w,picked:x,stored:Z,width:S},`helper:${Z}:${x.key}`):null;return a(ln.Provider,{value:X0(G,L?.items??[]),children:a(ns.Provider,
{value:Ve,children:f("div",{className:"cs-b","data-helper":et?"true":void 0,style:et?Xy(S):void 0,children:[Xe,et]})})})}s(_w,"BuildPage");function Iw({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await xp(t),z.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Sn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(q,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Iw,"StudioNeeded");function Dw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Dw,"blockRetainedControls");function EN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Tu(e)||Dw(e)}s(EN,"blockRetainedKeys");function Ow({shell:e}){if(!e.preparing)return a(CN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Wr,{id:"platformer"}),a(_l,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Ow,"Build");function CN({shell:e}){let t=fe(()=>e.gameList.filter(o=>!jt(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
Iw,{status:e.status},"studio-needed");let n=a(_w,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Dw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?EN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(CN,"ConnectedBuild");var Da=new Map,go=null,KN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Pf(){go=null;let e=[...Da];Da.clear();
for(let[t,n]of e){Fe(t,o=>n.reduce(qb,o));let r=Le.get()[t];r&&!r.busy&&r.heldPick&&yr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&Js(t)}}s(Pf,"flushChat\
Events");function NN(e,t){let n=Da.get(e);if(n?n.push(t):Da.set(e,[t]),!KN.has(t.type)){go&&go.cancel(),Pf();return}if(!go)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(Pf);go={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(Pf,50);go={cancel:s(()=>clearTimeout(o),"cancel")}}}s(NN,"queueChatEvent");var RN=mn();
function Gw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof z.onEvent=="function"?z.onEvent:null;Wb();let n=RN(e,()=>{$b(),go?.cancel(),go=null,Da.clear(),Kb()});if(t)for(let r of Eb)n.add(t(r,
o=>{if(!n.active())return;let i=un.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){ba(i);return}NN(i,o)}}))}s(Gw,"watchBuildChats");var Lw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Fw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var BN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",zw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${J};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${J};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${J};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${ze};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${J};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${J};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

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
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${J};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${J};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{
padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${BN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${J};font-style:normal\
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
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Uw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
10px ${J};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-he\
ight:1.45;
margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;fle\
x-direction:column;
gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${J};height:18px;\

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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,jw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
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
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${J};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${J};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-ma\
rgin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${J}}.cs-pt-question{font-size:14.5px;font-weight:600;\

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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var qw=50,Ww=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${qw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
font:10.5px/20px ${J};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-d\
irection:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${J}}.cs-b-said\
{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${J}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:\
normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${J};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,$w=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${J};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${J};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Hw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
rap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${J};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${J};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Yw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${qw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Vw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Qw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${ze};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${J};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Vw} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${J};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${ze};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Vw}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${J};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${J};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${J};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Jw({game:e,prompt:t}){if(jt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Hs(n?e.session.storedId:"",t)}s(Jw,"coverRequested");var Xw={id:"build",label:"Build",
Page:Ow,pad:"build",css:[Cg,Ww,Qw,Uw,$w,Lw,Hw,Kg,Fw,Ng,Yw,zw,jw,Rg],register:s(e=>{Gw(e),Ig(e),su(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Jw,"games.chatPromptRequested":Jw,"emulator.presented":s(e=>bu(e),"emulator.presented"),"games.removed":s(e=>Nb(e?.deleted),"games.removed")}};var Tf=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function Zw(e,t){let[n,r]=R(()=>({base:3e4,delay:Tf(3e4)})),o=Oe(),i=we({queryKey:[W,"discoverList",e],queryFn:s(async({queryKey:g})=>{let b=o.getQueryData(
g),y=t&&b?.cards?void 0:b?.revision,x=await be(Gt,{action:"discoverList",cards:!t,since:y},12e4);if(x?.ok&&x.unchanged&&y&&y===x.revision)return b;if(!x?.ok||!Array.isArray(x.games))throw new Error(x?.
error||"Could not load Discover.");return t&&b?.batchCovers?{...x,batchCovers:!0}:x},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=D(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function m(g){let b=await i.refetch(g);!b.isError&&b.data===i.data&&
o.invalidateQueries({queryKey:[W,"discoverDetail",e],predicate:s(x=>x.isActive()&&x.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=b.isError||b.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:Tf(y)}),b}s(m,"refetch"),Bl(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[W,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:l}}s(Zw,"useCatalogue");function Oa(e,t,n,r=!0,o){let i=Oe();return we({queryKey:[W,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await be(Gt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>Tf(2e3*2**l),"retryDelay")})}s(Oa,"useImag\
e");function ev(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(ev,"results");function tv(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)MN(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(tv,"coverLoader");async function MN(e){let t=e.map(r=>r.file),n;try{let r=await be(Gt,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(MN,"read");function PN({viaProfile:e,game:t,shot:n,index:r}){let o=Oa(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(PN,"Screenshot");function TN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[m,h]=R(null),[g,b]=R(null),y=D(!1),x=xn(r),S=n[g],w=u||it(S)||!!(g&&!S&&x[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function v(){if(!w){if(A)return t.go("games");p(!0),b(null),h(null);
try{let N=await be(Gt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let E=N.alreadyInstalled?.find(B=>B.sameSource),K=await Ht(r,Gt,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...E?{holder:E.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);b(K.job?.id??K.requestId)}catch(N){h(N.message||"Could not add this game.")}finally{p(!1)}}}s(v,"add");let C=m||S?.error?.error;return f(Ue,
{children:[f(q,{size:"sm",variant:"outline",disabled:w,onClick:v,children:[a(O,{name:w?"loading":A?"check":"add",size:15,spinning:w}),u?"Verifying…":w?"Installing…":k]}),C?a("p",{className:"cs-err\
or",role:"alert",children:C}):null]})}s(TN,"AddGame");function nv({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=we({queryKey:[W,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await be(Gt,{action:"discoverDetail",id:i},3e4).catch(b=>({code:"DISCOVER_UNAVAILABLE",error:b.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,m=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?c:p;return de(()=>{m||d(p)},[m,p]),h?a(_N,{game:h,shell:n,jobs:r,back:o},h.commit):f(Ue,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(O,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(nv,"ListingDetail");function _N({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=Oa(o,e.id,e.cover.sha256),l=D(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),f(Ue,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(zt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(TN,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(PN,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(_N,"GameDetail");var Ga=20;function IN({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=Oo(),l=Oa(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(IN,"Cover");function rv({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=kr(t,n,r),[i,l]=R(""),c=Zw(n,!!i.trim()),d=c.data?.games??[],u=fe(tv,[]),[p,m]=R(""),[h,g]=R("title"),[b,y]=R(Ga),[x,S]=R(null),[w,A]=R(!1),k=D(null),v=D(null),C=[...new Set([...d.map(
P=>P.genre),p].filter(Boolean))].sort(),N=fe(()=>ev(d,i,p,h),[d,i,p,h]),E=c.isPending||c.needsDescriptions&&!c.isError,K=d.find(P=>P.id===x);de(()=>{if(K||!k.current)return;let P=N.findIndex(I=>I.id===
k.current);if(P>=b){y(Math.ceil((P+1)/Ga)*Ga);return}let G=[...v.current?.querySelectorAll("button")||[]].find(I=>I.dataset.game===k.current);G?.focus(),G?.scrollIntoView?.({block:"nearest"}),k.current=
null},[K,b,N]),de(()=>{c.isError||A(!1)},[c.isError]);async function B(){c.retryImages();let P=await c.refetch({cancelRefetch:!1});A(P.isError)}s(B,"refresh");function F(P){k.current=P.id,S(P.id)}s(F,
"open");function T(){k.current=N[b].id,y(b+Ga)}s(T,"more");function M(P){return U=>{P(U.target.value),y(Ga)}}return s(M,"filter"),f("section",{className:"cs-dis",children:[K?a(nv,{entry:K,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,K.id])):f(Ue,{children:[a(Ts,{title:"Discover",children:f(q,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{B()},children:[a(O,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:M(l)})]}),f("select",{"aria-label":"Genre",value:p,onChange:M(m),children:[a("option",{value:"",children:"All genres"}),C.map(P=>a("option",{children:P},P))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:M(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||w||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:E?a(st,{quiet:!0,children:"Loading games…"}):!N.length&&c.needsDescriptions?null:N.length?a("div",{ref:v,className:"cs-dis-grid",children:N.slice(0,b).map(P=>a(IN,{game:P,viaProfile:n,
open:F,batch:c.data.batchCovers?u:void 0},P.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!E&&b<N.length?a(q,{size:"sm",variant:"outline",onClick:T,children:"Show \
more"}):null]}),e.games.data?a(Ca,{ctx:t,jobs:o,games:r}):null]})}s(rv,"DiscoverPage");var ov=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
-dis-tools
label,.cs-dis-tools select{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);color:var(--ui-text-primary);font:12px/1.4 ${J};min-width:0;padding:0 12px;height:38px}.cs-dis-too\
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
.cs-dis-meta{display:flex;justify-content:space-between;gap:8px;font:11px/1.4 ${J};color:var(--ui-text-secondary)}.cs-dis-meta span+span{flex:none;color:var(--ui-accent)}.cs-dis-back{all:unset;align-i\
tems:center;
display:inline-flex;gap:8px;cursor:pointer;color:var(--ui-text-secondary);font:700 12px/1.4 ${J};justify-self:start;scroll-margin-top:85px}.cs-dis-back:hover{color:var(--ui-accent)}.cs-dis-back:focus-\
visible{
outline:2px solid var(--ui-accent);outline-offset:4px}.cs-dis-game{display:grid;align-items:center;grid-template-columns:minmax(160px,min(28%,270px)) minmax(0,1fr);gap:clamp(24px,4cqi,64px)}.cs-dis-ga\
me
.cs-cart{pointer-events:none}.cs-dis-info{display:flex;flex-direction:column;gap:14px;overflow-wrap:anywhere;align-items:start}.cs-dis-author{color:var(--ui-accent);font:13px/1.4 ${J}}.cs-dis .cs-lede\
{
white-space:pre-wrap;overflow-wrap:anywhere}.cs-dis .cs-error{flex-basis:100%}.cs-dis-shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:clamp(12px,2cqi,24px);ma\
x-width:1020px}
.cs-dis-shots .cs-screen{max-width:320px}@container (max-width: 620px){.cs-dis-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-dis-tools label{grid-column:1 / -1}.cs-dis-grid{grid-template-col\
umns:repeat(2,minmax(0,1fr))}
.cs-dis-cover strong{font-size:16px}.cs-dis-meta{flex-wrap:wrap;gap:3px 8px}.cs-dis-game{grid-template-columns:minmax(0,1fr)}.cs-dis-game .cs-cart{width:min(52%,184px);justify-self:center}.cs-dis-shot\
s{
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var sv={id:"discover",label:"Discover",Page:rv,flag:"discover",css:[ov]};function DN({game:e,open:t}){let n=we({queryKey:[W,"captures",e?.id??null],queryFn:s(()=>Lt(th,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a($i,{children:tt(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a($i,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(DN,"Captures");function ad({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Mt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ot,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Hr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,jt(t)?null:a(_s,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ot,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(q,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ot,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(q,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(DN,{game:t,
open:u&&i},"caps")]}s(ad,"EmulatorBar");function ld({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(q,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(ld,"OverPlayer");var cd="",_f=new WeakMap,iv="hermretro-page-style";function av(e){cd=e}s(av,"installPageStyles");function dd(){return de(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=_f.get(e);
if(!t){let n=e.getElementById(iv);n||(n=e.createElement("style"),n.id=iv,e.head.appendChild(n)),t={count:0,node:n},_f.set(e,t)}return t.node.textContent!==cd&&(t.node.textContent=cd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),_f.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:cd}):null}s(dd,"PageStyle");var lv=he(!0),Br=he(0),La=he({}),ud=he({}),mi=new Map,pd=new Set,If=s(e=>`side:${e}`,"sideSurface"),cv=s(e=>`${W}.emulator.${e}`,"sideKey");var fd=s((e,t)=>ud.set({...ud.get(),[e]:t}),"wait");function md(e,t){if(!t||typeof z.openWorkspace!="function")return!1;let n=cv(t.id),r=If(t.id),o=document.documentElement.dataset.shell==="portal";o?
fd(t.id,!0):Ft(r);try{let i=z.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(GN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{mi.delete(t.id),fd(t.id,!1),gn(r)},"onClose")});return mi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return fd(t.id,!1),gn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(md,"openSideEmulator");function ON(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(ON,"useOnScreen");function GN({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Mt,i=If(r),l=oe(qt),c=oe(Br),[d]=R(()=>typeof z.
paneVisibility=="function"?z.paneVisibility(n):lv),u=D(null),p=ON(u),m=oe(d)!==!1&&p,h=!!oe(ud)[r],g=l===i,b=g&&m&&!o;_(()=>{m&&(h||l===null)&&(fd(r,!1),Ft(i))},[l,m,h]),_(()=>()=>gn(i),[]);let y=we({
queryKey:[W,"gameBuildStatus","side",r],queryFn:s(()=>Gi(Lt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=D({checking:b,tick:c}),S=y.data?.code==="NO_GAME";_(()=>xs("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&mi.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let Q=x.current;x.current={checking:b,tick:c},b&&(!Q.checking||
c!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[b,c]);let w=o?vo:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[v,C]=R(null),[N,E]=R(!1),K=oe(La)[r]??null,B=D(K?.seq??
0),[F,T]=R(null);_(()=>{let Q=K?.seq??0;Q!==B.current&&(B.current=Q,C(null),k(re=>re+1))},[K?.seq]);let M=K?.note&&F!==K.seq?K.note:null,{player:P,opened:U}=Fo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Jt(Dn,{id:r},3e4)).data,"queryFn"),enabled:g}),G=D(null),I=D(null),j=y.isError?null:Lo(y.data?.game,P.data),H=!!(g&&j&&v!==j),$=g&&P.data?.url?`${U}:${P.data.url}`:null,
ae=Gn({ctx:e,frameKey:$,frameRef:G,onAnnotate:s(Q=>Li(e,w,Q),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(dd,{},"style"),...g?[a(ad,{capturesOpen:N,ctx:e,focused:ae.focused,game:w,hardwareOn:Y,onAsk:s(()=>Fi(e,w,ae.snap),"onAsk"),onFull:s(()=>{I.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>E(Q=>!Q),"onToggleCaptures"),player:P},"bar"),M?f("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:M}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>T(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(En,{game:w,onRefresh:s(()=>k(Q=>Q+1),"onRefresh"),player:P,refreshing:P.isFetching},"notice"),a(Cn,{ctx:e,frameKey:$,frameRef:G,game:w,player:P,ready:ae.frame.ready,stageRef:I,visible:!0,
over:a(ld,{game:w,onLater:s(()=>C(j),"onLater"),onReload:s(()=>k(Q=>Q+1),"onReload"),rebuilt:H},"over")},"player")]:[a(dr,{onBring:s(()=>Ft(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(GN,
"SideEmulator");function dv({ctx:e,game:t,canMovePlayer:n}){let r=typeof z.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(q,{onClick:s(()=>{n()&&md(e,t)&&document.documentElement.dataset.shell==="portal"&&Ks("page",()=>z.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(dv,"SideEmulatorRow");function LN(e){let t=e?.name==="tool_call"?Pn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ua||e.error)return null;let n=jn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(LN,"presentedGame");function uv(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
pd.has(u))return!1;pd.add(u);let p=La.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return La.set(
{...p,[t]:h}),Xn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Br.set(Br.get()+1),i||Np()===t?!1:md(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(uv,"presentGame");
var FN=mn();function pv(e){let t=FN(e,()=>{pd.clear();for(let l of[...mi.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof z.onEvent=="function"?z.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Pn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(hb.has(u))Br.set(Br.get()+1);else if(u===ua){let p=LN(c);p&&uv(e,p,{fromBuild:p.buildConversation===!0||ma(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Br.set(Br.get()+1);let u,p=o;try{u=(await Jt(sl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||ma(b.sessionId)||ma(b.conversationId);uv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(pv,"watchBuilds");function fv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Ze(ur);return[a(ad,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(En,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(fv,"Emulator");function mv({shell:e}){let{player:t}=e;return a(ld,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(mv,"EmulatorOverPlayer");var hv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${J};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${J};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function zN({shell:e,canMovePlayer:t}){return a(dv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(zN,"BelowPlayer");function UN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(UN,"EmulatorBadge");var gv={id:"emulator",label:"Emulator",Page:fv,Badge:UN,pad:"flush",BelowPlayer:zN,OverPlayer:mv,css:[hv],register:pv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var za={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},bo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function is(e){if(!bo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(is,"d\
uration");var Ua=s(e=>bo(e)?`$${e.toFixed(2)}`:"—","usd"),_t=s(e=>bo(e)?e.toLocaleString("en-US"):"—","count");function hd(e){return bo(e)?e<1e4?_t(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(hd,"compact");function en(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(en,"batchTitle");var Of={gbdk:"GBDK",gbstudio:"GB Studio"},Mr=s(e=>bo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Zt=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:is},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Ua},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:_t},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:_t},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:_t}],Fa=s((e,t)=>bo(e.of(t))?e.of(t):null,"reported"),Df=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),gd=s(e=>Df(e)===0,"isRanked");
function Gf(e,t){let n=t.filter(r=>gd(r)&&Fa(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Gf,"best");function bv(e,t,n){let r=Math.max(0,...n.map(i=>Fa(e,i)??0)),o=Fa(e,t);
return o===null||r===0?0:o/r}s(bv,"share");function xv(e,t,n){let r=s(o=>Fa(t,o),"value");return[...e].sort((o,i)=>Df(o)-Df(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(xv,"boardOrder");
var yv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:bo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function wv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Fa(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Zt[0]),usd:n(Zt[1])}}s(wv,"totals");var jN=[{label:"\
Fastest",metric:Zt[0]},{label:"Cheapest to finish",metric:Zt[1]},{label:"Fewest mistakes",metric:Zt[3]}],vv=s(e=>jN.map(({label:t,metric:n})=>({label:t,run:Gf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function kv(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(bo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(kv,"toolRows");function tn({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(tn,"useStoreChange");function Lf({target:e,store:t,batch:n,folder:r,enabled:o}){let i=we({enabled:o,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Gm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Lf,"useCover");function bd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>vt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(bd,"run\
Labels");function hi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=Lf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(zt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?za[r.state]:"No game"})}s(hi,"RunCart");function gi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(sn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(gi,"RunName");var xd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:za[e.state]??e.state}),"RunState");var qN=5,Av=212,WN=40,$N=6,HN=s(e=>Math.max(0,Math.min($N,Math.floor((e+WN)/Av)-1)),"stacksThatFit");function Sv(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?za.stopped:`${t} of ${e.runs.length} finished`}}s(Sv,"batchState");function Ev({batch:e}){let{state:t,told:n}=Sv(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(Ev,"BatchState");function Cv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=Lf({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=vt(r.model);return a(zt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(Cv,"StripCart");function Kv({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Oo(),d=en(n),u=Mr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(Cv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(Ev,{batch:n})]})}s(Kv,"BatchRow");function YN({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Oo(),l=en(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,qN).map(c=>a(Cv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Mr(n)}, ${Sv(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Ev,{batch:n})]})]})}
s(YN,"BatchStack");function Nv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=D(null),[l,c]=R(5*Av);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Nt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,HN(l)).map(d=>a(YN,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(Nv,"BatchShelf");var VN=8;function Ff({target:e,store:t,reread:n,onDeleted:r}){let o=tn({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(Dm,{batches:u});p&&r(p.deleted)},
"remove"),d=a(xt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(yt,{children:[a(ht,{children:a(gt,{children:`Delete ${i.title}?`})}),a(Dt,{children:[a(q,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(q,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Ff,"useDeleteBatches");function Rv({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(x=>x!==y):[...p,y]),"tick"),h=Ff({target:e,store:t,reread:n,onDeleted:s(y=>{u(x=>x?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(x=>x.id===p[0]):null;h.ask(p,y?en(y):`${p.length} batches`)},"askDelete"),b=d?[a(q,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(q,{disabled:p.length<2||p.length>VN,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(q,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(q,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(q,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(Kv,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(Rv,"AllBatches");var zf="benchmark",QN=2e4,JN=3e3,Bv=s(e=>Ft(zf,e),"takePlayer"),ja=s(({onClick:e})=>f(q,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function Mv({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=oe(qt)===zf,[d,u]=R(0),[p,m]=R(null),h=D(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>gn(zf),[]);
let b=D(c);_(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let E=c;return E&&t.call(jm,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>E&&x({attempt:d,...K})),()=>{E=!1}},[d,c]);let w=c&&S.data?.url?`${d}:${S.data.url}`:null,k=Gn({ctx:e,frameKey:w,
frameRef:h,visible:c}).frame.ready,v=s(()=>u(E=>E+1),"again"),C=D({heard:!1,wait:null});_(()=>{let E=C.current={heard:!1,wait:null},K=s(B=>{h.current&&B.source===h.current.contentWindow&&B.data?.cs===
Wt.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(E.wait)}},[w]);let N=s(()=>{let E=C.current,K=s(()=>{E.heard||
m(w),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?K():E.wait=setTimeout(K,JN)},"onLoad");return _(()=>{if(!w||k)return;let E=setTimeout(()=>m(w),QN);return()=>clearTimeout(E)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(q,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(En,{game:g,onRefresh:v,
player:S,refreshing:S.isFetching}),w&&p===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ja,{onClick:v})]})}):a(Cn,{ctx:e,frameKey:w,frameRef:h,game:g,onLoad:N,player:S,ready:k,visible:!0})]})}s(Mv,"PlayView");var XN=[1,2,3,4,5];function yd({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=tn({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask($m,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:XN.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(yd,"Stars");var Pv=s(e=>e.stopPropagation(),"keep"),ZN={key:"time",down:!1};function e2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(bv(e,t,n)*100)}%`}})})]})}s(e2,"Measure");function t2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Zt.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(t2,"Head");function n2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:Pv,role:"cell",children:!i&&r.result?a(yd,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Pv,role:"cell",children:r.game?.playable?a(ja,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(n2,"After");function Tv({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=ZN,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let b=Zt.
find(w=>w.key===d.key),y=c?r:xv(r,b,d.down),x=new Map(Zt.map(w=>[w.key,c?null:Gf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(t2,{onSort:s(w=>u({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((w,A)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:s(()=>p(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&gd(w)?A+1:""}),a("span",{role:"cell",children:a(hi,{batch:n.id,label:o.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(gi,{catalog:i,label:o.
get(w.folder),marks:l,run:w}),a(xd,{run:w})]}),...Zt.map(k=>a(e2,{metric:k,off:!c&&!gd(w),run:w,runs:r,top:x.get(k.key)===w},k.key)),a(n2,{batch:n,label:o.get(w.folder),onPlay:m,refresh:h,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}s(Tv,"Board");var _v="Other",Iv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],r2=s(e=>Iv.find(([,t])=>t.test(e))?.[0]??_v,"kindOf"),o2=s(e=>e.reduce((t,n)=>t+n,0),"total");function Dv(e){let t=kv(e);return[...Iv.map(([n])=>n),_v].map(n=>({name:n,tools:t.
filter(r=>r2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>o2(n.tools.map(i=>i.counts[o])))}))}s(Dv,"toolKinds");var s2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function i2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:s2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(i2,"kindRows");function Ov({runs:e,labels:t,open:n=[],onOpen:r}){let o=Dv(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>i2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Ov,"ToolTable");function a2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=vv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(hi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(a2,"Verdicts");
function l2({batch:e,runs:t}){let n=wv(t),r=e.effort?or.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",is(n.seconds)],["Cost",
Ua(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(l2,"Asked");function Gv({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:y,again:x}){let S=tn(
{call:t.call,store:n,reread:y}),w=Ff({target:t,store:n,reread:y,onDeleted:m}),A=S.busy||w.busy,k=S.problem||w.problem,v=r.state==="running",C=An(v),{runs:N}=r,E=N.filter(M=>!["waiting","running"].includes(
M.state)).length,K=v?N.map(M=>yv(M,C)):N,B=s(async()=>{await S.ask(Ym,{batch:r.id}),b()},"stop"),F=s(async()=>{let M=await S.ask(Lm,{batch:r.id});M&&await an(e,M.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=s(async()=>{let M=await S.ask(rl,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:P,model:U})=>({provider:P,model:U})),effort:r.effort,turns:r.turns});M?x.started(M.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(q,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:en(
r)}),a("span",{className:"cs-bm-note",children:Mr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(E+1,N.length)}\
 of ${N.length}`:r.state}),v?a(q,{disabled:A,onClick:B,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(q,{disabled:A,onClick:F,size:"sm",variant:"outline",children:"Export"}),v?null:a(q,{disabled:A,
onClick:s(()=>w.ask([r.id],en(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(q,{disabled:A||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(l2,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(a2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(Tv,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(M=>u(
{sort:M}),"onSort"),refresh:b,reread:y,running:v,runs:K,sort:c.sort,store:n,target:t}),v?null:a(Ov,{labels:o,onOpen:s(M=>u({open:M}),"onOpen"),open:c.open,runs:N}),w.dialog]})}s(Gv,"BatchView");var c2="custom";function wd(e){let t=we({..._i(Oe(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return fe(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==c2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(wd,"useCatalog");var Fv=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),zv=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function d2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Zt.map(c=>[c.key,
Fv(l.map(c.of).filter(zv))])),rating:Fv(i.map(c=>c.rating).filter(zv))}})}s(d2,"modelRows");var u2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Uv({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=we({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Om,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=fe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=fe(()=>d2(c??[]),[c]),u=fe(()=>bd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(q,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:en(h)}),a("span",{className:"cs-bm-note",children:Mr(h)}),a("span",{className:"cs-bm-note",children:Of[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Zt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(gi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Of[h.kind]},"kind")]})}),a("td",{children:`${_t(h.finished)} of ${_t(
h.runs)}`}),...Zt.map(g=>a("td",{className:u2(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Uv,"CompareVie\
w");var jv=s((e,t)=>e.map((n,r)=>a(yn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function qv({items:e,running:t}){let n=Nr(e);return n.flatMap((r,o)=>{let i=Ba(r,null),l=t&&
o===n.length-1;return[...jv(i.intro,`i${r.key}`),i.entries.length||l?a(Ia,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...jv(i.outro,`o${r.key}`)]})}s(qv,"SimpleChat");var p2=6,f2=600,m2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Uf=s(e=>e<10?`${e.toFixed(1)} s`:is(e),"stepSeconds");function h2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(h2,"sentCode");function g2(e){let t=jn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(g2,"returnedCode");function b2(e){let t=e.split(m2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(b2,"colored");function Wv({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,p2).join(`
`).slice(0,f2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?b2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(Wv,"Clamped");var $v=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Hv=Gr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),m=u??{args:t,returned:n},h=h2(e,m.args),g=fe(()=>typeof m.returned=="string"&&m.returned?g2(m.returned):null,
[m.returned]),b=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ms,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Uf(d)}`}):null,g?a("span",{children:`returned ${hd(r??n.length)} characters`}):null]}),a($v,
{label:"Sent",children:h?a(Wv,{code:h,held:i&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a($v,{label:"Returned",children:a(Wv,{bad:l==="failed",code:g,more:b})}):null]})});var x2=[];function y2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ss,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(ts,{assets:x2,named:!0,tool:e}),a(Hv,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(y2,"stepView");function w2(e){return a(ss,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Uf(e.took)}`}):null]})},`call${e.number}`)}s(w2,"callView");function v2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>y2(o,n,r)):e.kind==="call"?w2(e):e.kind==="thought"||e.
kind==="assistant"?a(ss,{at:e.at,since:n,children:a(sd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(v2,"itemView");function Yv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>v2(o,i,n,r))})})}s(Yv,"TechnicalChat");var k2=2e3,A2=200,S2=32e3,E2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function C2(e){let{message:t,notLoaded:n}=Ae(e);return n||e?.code===4007||E2.test(t.trim())}s(C2,"ref\
used");function K2(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=D(e.call),d=D({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:A2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=y?.rows??[];u.rows=y?.reset?[...x]:[...u.rows,...x],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,b=!x.length||!y?.next_cursor}}catch(y){
if(p)return;if(C2(y)){l(!0);return}h+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(k2*2**h,S2)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(K2,"useChatRows");var Vv=[["s\
imple","Simple"],["technical","Technical"]],N2=Vv.map(([e])=>e);function Qv({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=K2(e,t,n),d=fe(()=>wr(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=R("simple"),h=D(null),g=D(!0);return de(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Vv.map(([b,y],x)=>a("button",{...ia(N2,p,x,m,!1),"aria-checked":b===p,onClick:s(
()=>m(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(qv,{items:d,running:n}):a(Yv,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(Qv,"LiveChat");async function R2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(Ud,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(R2,"readStored");function Jv({target:e,store:t,batch:n,run:r}){
let o=D(e.call);o.current=e.call;let i=fe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=we({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>R2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=fe(()=>c?wr(c.messages,!1,null,!0,!0):null,[c]),u=Pe(async p=>{let m=await o.current(Ud,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:Pn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(Jv,"useStoredChat");function B2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(B2,"clockAt");var M2=s(e=>Yt({name:e})[1],"words");function Xv({target:e,store:t,batch:n,run:r}){let o=we({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Jm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(Xv,"useTimeline");function Zv({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:B2(t.at)}),a("span",{children:M2(t.tool)}),t.calls>1?a("small",{children:`×${_t(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${_t(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${_t(e.more)} more`}):null]}):null}s(Zv,"Timeline");var P2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],e1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),_t(n)]),"byUse"),as=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function jf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(jf,"List");function T2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(as,{label:"Time",value:is(t)}),a(as,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ua(e.cost?.usd)}),a(as,{label:"Model calls",value:_t(e.calls)}),a(as,{label:"Tool calls",value:_t(e.tool_calls)}),a(as,{bad:e.tool_errors>0,label:"Mistakes",value:_t(e.tool_errors)}),a(as,
{label:"Builds",value:_t(e.builds)}),e.kind?a(as,{label:"Made with",value:Ml[e.kind]}):null]})}s(T2,"Facts");function t1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=Oe(),h=tn({call:e.call,store:t,reread:p}),g=Xv({target:e,store:t,batch:n.id,run:r}),b=Jv({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",S=y??r.live,w=An(x),A=s(
async()=>{await h.ask(Fm,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[W,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=e1(S?.tools),
C=e1(g?.errors),N=a(Zv,{data:g}),E=[r.game?.playable?a(ja,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(q,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(q,{onClick:s(()=>qn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(q,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${en(n)} · ${Mr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(hi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(gi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
xd,{run:r}),y?a(yd,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?a("div",{className:"cs-bm-bar",children:E}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(T2,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Qv,{
fallback:N,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):N,f("aside",{className:"cs-bm-side",children:[S?a(jf,{label:"Tokens",rows:P2.map(([K,B])=>[K,hd(S.tokens?.[B])])}):
null,v.length?a(jf,{label:"Tools",rows:v}):null,C.length?a(jf,{label:"Mistakes",rows:C}):null]})]})]})}s(t1,"RunView");var _2=600,I2=new Set(["STORE_CHANGED","FLAG_OFF"]),qa={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},n1=s(e=>Object.keys(qa).find(t=>qa[t].fields.includes(e)),"groupOf"),D2={prompt:null,text:"",models:[],
effort:"high"},qf=new Map;function O2(e,t){let n=new Set,r=new Set,o={...D2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,b=0,y=0,x=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=s(v=>{let C=JSON.stringify(o.models);for(let[N,{fields:E}]of Object.entries(qa))r.has(N)||(o={...o,...Object.fromEntries(E.filter(K=>K in v).
map(K=>[K,v[K]]))});g+=JSON.stringify(o.models)===C?0:1},"refresh");async function A(){if(p){m=!0;return}if(u||!c||!r.size)return;let v=[...r],C=Object.fromEntries(v.flatMap(K=>qa[K].fields.map(B=>[B,
o[B]]))),N=[];r.clear(),p=!0,m=!1;try{let K=await c(Qm,{store:e,...C});if(K?.ok){i=null,N=v.filter(F=>!qa[F].kept(K.setup,C));let B=g;w(Object.fromEntries(Object.entries(K.setup).filter(([F])=>!v.includes(
n1(F))))),b=g===B?b:Date.now()}else N=v,I2.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";S()}catch{N=v}finally{p=!1,y=Date.now()}let E=r.size>0||m;N.forEach(K=>r.add(K)),E&&A()}
s(A,"send");let k=s(()=>{clearTimeout(x),x=setTimeout(()=>{A()},_2)},"later");return{get:s(()=>l,"get"),listen:s(v=>(n.add(v),()=>n.delete(v)),"listen"),change:s(v=>{h+="prompt"in v?1:0,Object.keys(v).
forEach(C=>r.add(n1(C))),o={...o,...v},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(x),A()},"flush"),reach:s((v,C)=>{c=v,d=C},"reach"),answered:s((v,C)=>{u=!1,!p&&C>y&&(w(v),
S()),r.size&&k()},"answered")}}s(O2,"makeDraft");function r1(e,t){let n=JSON.stringify([e,t.store]);return qf.has(n)||qf.set(n,O2(t.store,t.setup)),qf.get(n)}s(r1,"draftFor");var G2=80;function Wf({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(Wf,"MenuChoice");function o1({effort:e,onChange:t}){let n=cp(),r=or.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:dp,role:"menu",children:or.map(([i,l])=>a(Wf,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(o1,"EffortMenu");function vd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=cp(),[g,b]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,x=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(b(null),m())},[h.open]);let w=s(async N=>{let E=h.opening(),K=await N;E()?K&&h.close():m()},"answered"),A=s((N,E)=>{
w(u(N,E))},"save"),k=s(N=>{h.close(),d(N)},"choose"),v=s((N,E,K)=>f("button",{disabled:E,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),C=g===
null?[n?v("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,v("Save as new",S||!r,()=>b("")),n?v("Delete",S,()=>{w(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:G2,onChange:s(N=>b(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(q,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??x}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(O,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:dp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(N=>a(Wf,{disabled:S,on:N.id===n?.id,onClick:s(()=>k(N.id),"onClick"),children:N.name},N.
id)),a(Wf,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:x},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
vd,"SavedMenu");var s1=24,L2=6,a1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),i1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function F2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Bi(e),d=D(null),{providers:u}=t,
p=fe(()=>Fr(u),[u]),m=fe(()=>new Set(n.map(g=>ar(g.provider,g.model))),[n]),h=Mi(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Pi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Ss(()=>{}):null,onStar:c,picked:s(g=>m.has(ar(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(F2,"ModelPanel");function z2({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=vt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(a1,{}):a(sn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(z2,"ModelChip");function l1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=tn({call:l,store:n.store,reread:c}),[h,g]=R(!1),b=D(null),[y,x]=R(null),S=n.lineups!==null&&n.asked>=o.alone,w=S?u.find(B=>y?B.id===y.id:i1(B.models,
p))??null:null;_(()=>{x(null),n.asked<o.alone&&c()},[o.taken]);let A=fe(()=>Fr(i.providers),[i.providers]),k=s(B=>{let F=p.filter(T=>T.provider!==B.provider||T.model!==B.model);(F.length<p.length||p.length<
s1)&&(x({id:w?.id??null}),r.change({models:F.length<p.length?F:[...p,B]}))},"toggle"),v=s(async(B,F)=>{let T=await m.ask(Um,{id:F,name:B,models:p});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),C=s(async()=>{let B=await m.ask(zm,{id:w.id});return B&&(d({lineups:B.lineups}),x({id:null})),!!B},"remove"),N=s(B=>{let F=u.find(T=>T.id===B);x({id:F?.id??null}),F&&r.change({models:F.models})},
"choose"),E=s(B=>A.get(B.provider)??B.provider.slice(0,1).toUpperCase(),"mark"),K=s(B=>`${B.provider}:${B.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,L2).map(B=>a("i",{children:a(sn,{className:"cs-bm-chip-mark",letters:E(B),slug:B.
provider})},K(B)))},"marks"):null,p.every(i.available)?null:a(a1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(xt,{open:h,onOpenChange:g,children:h?f(yt,{className:"cs-bm-sheet",onCloseAutoFocus:s(B=>{B.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ht,{children:a(gt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(vd,{busy:m.busy,changed:w?!i1(w.models,p):!0,chosen:w,items:u,off:!S,onChoose:N,onClosed:m.forget,onDelete:C,onSave:v,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(q,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(B=>a(z2,{mark:E(B),missing:!i.available(B),onRemove:s(()=>k(B),"onRemove"),pair:B,provider:i.providers.find(F=>F.slug===B.provider)},K(B)))}),a(
F2,{catalog:i,ctx:e,full:p.length>=s1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(l1,"ModelsBox");var U2=8e3;function c1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=tn({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let b=t.choices(),y=await c.
ask(Wm,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(qm,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(vd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:U2,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(c1,"PromptBox");function j2({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(rl,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(q,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(j2,"RunBox");function d1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=r1(t.key,n),c=oe(l),d=wd(t),u=tn({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(c1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(l1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(o1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(j2,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(d1,"Setup");function u1(){let e=ke(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new On;if(ke()!==e)throw new Error(
"The connection changed.");return wt(n,o,i)},"call")}}s(u1,"benchmarkTarget");var p1=2e3,kd="plugin.hermretro.benchmark";function f1({target:e,store:t,open:n}){let r=we({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Vm,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?p1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=we({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(Hm,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?p1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof z.
onEvent=="function"?z.onEvent(kd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(f1,"useWatch");var q2=s(()=>Jn().replaceAll("-","").slice(0,16),"requestId");function W2({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),[b,y]=R({}),x=D(
null),[S]=R(()=>Date.now()),w=wd(t),A=fe(()=>Fr(w.providers),[w.providers]),{history:k,batch:v,refresh:C}=f1({target:t,store:n.store,open:l?.batch??null}),N=k.data?.ok?k.data.batches:null,E=N?.find(Y=>Y.
state==="running")??null,K=!!N&&k.dataUpdatedAt>=S;_(()=>{l===void 0&&K&&c(E?{batch:E.id}:null)},[l,K,E]);let B=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,F=B&&l.run?B.runs.find(Y=>Y.folder===
l.run):null,T={catalog:w,marks:A,store:n.store,target:t},M=s(Y=>(x.current?.asked!==Y&&(x.current={asked:Y,request:q2()}),x.current.request),"requestFor"),P=s(Y=>{x.current=null,C(),c({batch:Y.id})},"\
started"),U=s(Y=>{c(null),m(Y)},"compare"),G=s(Y=>{c(Q=>Q&&Y.includes(Q.batch)?null:Q),u(Q=>Q&&Y.includes(Q.batch)?null:Q),m(Q=>Q?.some(re=>Y.includes(re))?null:Q)},"close"),I=s(Y=>{C(),G(Y)},"left");
_(()=>typeof z.onEvent=="function"?z.onEvent(kd,Y=>Y?.payload?.deleted&&G(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&g(!1)},[N]);let j=fe(()=>bd(B?.runs??[],w),[B,w]),H=h?"\
All batches":"Benchmark",$=d&&B?.id===d.batch?B.runs.find(Y=>Y.folder===d.run):null,ae=s(Y=>{Bv(()=>u(null)),u({batch:B.id,run:Y})},"onPlay");if($)return a(Mv,{...T,back:F?j.get(F.folder):en(B),batch:B,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:$},`play ${$.folder}`);if(F)return a(t1,{...T,batch:B,label:j.get(F.folder),onBack:s(()=>c({batch:B.id}),"onBack"),onPlay:ae,refresh:C,reread:r,run:F},"run");
if(B)return a(Gv,{...T,again:{off:!!E,requestFor:M,started:P},arranged:b.batch===B.id?b:{},back:H,batch:B,ctx:e.ctx,labels:j,onArrange:s(Y=>y(Q=>({...Q.batch===B.id?Q:{},...Y,batch:B.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:I,onPlay:ae,onRun:s(Y=>c({batch:B.id,run:Y}),"onRun"),refresh:C,reread:r},"batch");if(p&&!l)return a(Uv,{...T,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let Y=v.data?.error||v.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(q,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&N?.length?a(Rv,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:U,onDeleted:I,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Wr,{id:"platformer"},"level"),i,a(d1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!E,requestFor:M,started:P,refresh:C}},"setup"),N?.length?a(Nv,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(W2,"Views");var $f=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function m1({shell:e}){let t=Oe(),n=u1(),r=[W,"benchmark",n.key],o=we({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Im),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof z.onEvent=="function"?z.onEvent(kd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return $f(a(W2,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?$f([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):$f([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(m1,"Benchmark");var h1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${J};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${J}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${J};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${J};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var g1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${J};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${J};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${J}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${J};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${J};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var b1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${J};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${J};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${J};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${J};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var $2="96px",H2="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",Y2="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",x1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${H2}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${Y2}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${$2}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${J};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var y1={id:"benchmark",label:"Benchmark",Page:m1,pad:"flush",css:[h1,x1,g1,b1],flag:"benchmark"};var Hf=[Xw,ey,sv,gv,y1];var w1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new \
game is written in C",setting:!0}}),v1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var k1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Ad(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Ad,"rngOf");var At=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Vt=32;function A1(e){let t=Math.ceil(e.W/Vt)+1,n=Math.ceil((e.H+64)/Vt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Vt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Vt)),u=Math.max(0,Math.floor((l.y+64)/Vt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Vt));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(A1,"indexColliders");function ls(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Vt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Vt)),d=Math.max(0,Math.floor((n.y-8+64)/Vt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Vt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(ls,"near");function Qt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ls(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ls(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)At(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)At(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Qt,"physStep");function S1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of ls(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of ls(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(S1,"solidAt");var cs=2,E1=1e3/60,V2=150,Q2=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function J2(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/cs),Math.ceil((i.right-n.left)/cs)])}return r}s(J2,"flatSpans");function C1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,S="",w="",
A="",k=null,v=null,C=null,N=0,E=null,K=null,B=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*cs}px`);let F=s(()=>{k!==null&&l(k),k=null,C=null},"pause"),T=s(H=>{if(k=null,g()||
B()){F();return}N+=Math.min(100,H-(C??H)),C=H;let $=0;for(;N>=E1&&$<4;)x.step(),N-=E1,$++;$&&x.render(),k=i(T)},"frame"),M=s(()=>{if(v=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){F();return}let $=Math.ceil(H.width/cs),ae=Math.ceil(H.height/cs),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=J2(e,t),re=JSON.stringify(Q),ee=Tl(e,p),te=Q2(ee.rgb);if(ee.
css!==A&&e.style.setProperty("--cs-at-bg",ee.css),A=ee.css,!x||x.W!==$||x.H!==ae||S!==re){let me=x;if(x=n(o),x.build($,ae,{flat:Q}),S=re,t.style.width=`${$*cs}px`,t.style.height=`${ae*cs}px`,x.attach(
t,te),B())for(let le=0;le<90;le++)x.step();me&&Object.assign(x,{score:me.score,coinsGot:me.coinsGot}),(Y||me?.arriving)&&(x.arrive(),x.arriving=Y),x.render()}else w!==te&&(x.setPalette(te),x.render());
!!x.arriving!==Y&&(Y&&x.arrive(),x.arriving=Y,x.render()),w=te,!B()&&k===null&&(k=i(T))},"sync"),P=s((H,$=!x)=>{g()||v!==null||E||($?E=u(()=>{E=null,M()}):v=c(M,H))},"schedule"),U=s(()=>{E?.(),E=null,
v!==null&&d(v),v=null},"cancelSync"),G=s(()=>{(g()||B())&&F(),!E&&(U(),P(0))},"motionChanged"),I=s(()=>{if(g())F(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let H=m("data-at-f\
lat",()=>P(V2)),$=y(()=>P(0));K=s(()=>{H(),$()},"unwatchPage")}U(),P(0,!0)},"visibilityChanged"),j=b(I);return h?.addEventListener("change",G),I(),()=>{F(),U(),K?.(),j(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",G)}}s(C1,"runAttract");function N1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of X2(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(N1,"buildSurfaces");function X2(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of ls(e,e.sGrid,d))if(At(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(X2,"standRuns");function Z2(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ls(e,e.sGrid,c))if(At(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(Z2,"trimSpan");function us(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(us,"surfaceAt");function Pr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=Qt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:us(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Pr,"simulate");function R1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Qt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(R1,"trail");function Vf(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Qt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:us(e,r.x+10/2,r.y+28)}return null}s(Vf,"landsFrom");var K1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function B1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of K1)r(Pr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of K1)r(Pr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Pr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Pr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(B1,"edgesFor");function Ed(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Ed,"withoutMovers");function M1(e){Ed(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,B1(e,t))})}s(M1,"buildEdges");function P1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of ps(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,C)=>C.y-v.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,y=s((v,C)=>{if(v>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let N=C;N<C+3;N++)if(!t(N,v)||e.at(N,v)!==0||e.at(N,v-1)!==0||e.at(N,v-2)!==0||e.
at(N,v+1)!==0||N>0&&e.at(N-1,v)!==0&&N===C||e.at(N+1,v)!==0&&N===C+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let C of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+v,C)){b={r:m+v,c:C};
break}if(b)break}if(!b){i.add(p.id);continue}let{r:x,c:S}=b;for(let v=S;v<S+3;v++)e.grid[x*e.cols+v]=5;let w={x:S*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let A=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Vt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Vt));v++)for(let C=Math.max(0,Math.floor(w.x/Vt));C<=Math.min(A-1,Math.floor((w.x+w.w)/Vt));C++)e.oGrid[v*A+C].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!Z2(e,k)){i.add(p.id);continue}e.surfaces.push(k),Ed(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,B1(e,v))}),l++}return l}s(P1,"connect");function ps(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(ps,"shortest");function T1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(T1,"firstEdge");function _1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(b=>{for(let y of e.solids)if(At({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&At({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=s(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=s((b,y)=>{let x=[];for(let S of b){
let w={x:S.x,y:S.y,w:12,h:16};if(i(w)||c(w))return null;x.push(S)}for(let S of x)y&&(S.arc=y),e.coinSpots.push(S);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Ed(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of x){
let w=R1(e,S.tx,y.y,S.lx);if(!w)continue;let A=[],k=null;for(let K of w)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let v=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(v.length<3)continue;let C=Math.floor((v.length-Math.min(4,v.length))/2),N={from:b,to:S.to,tx:S.tx,lx:S.lx,coins:[]},E=d(v.slice(C,C+Math.min(4,v.length)),N);if(E){N.coins=
E,e.arcs.push(N);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(y=>y.length);b++){let y=h[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(S=>S.from===b.id||S.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let S=0;S<y&&e.coinSpots.length<m;S++){let w=b.l+S*x,A=w+x,k=A-w>=90&&t()<.6?3:2,v=30,C=t()<.25?52:0,N=(k-1)*v,E=w+N/2+t()*Math.max(
0,A-w-N);d(Array.from({length:k},(K,B)=>({x:Math.round(E+(B-(k-1)/2)*v)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let A of e.surfaces)
b.x+6>=A.l-1&&b.x+6<=A.r+1&&A.y>=b.y+16&&(!x||A.y<x.y)&&(x=A);if(!x)return!1;let S={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(At(S,y))return!0;let w={...S,vy:-6.6};for(let A=0;A<90;A++){if(Qt(e,w,
!1),At(w,y))return!0;if(w.vy===0&&A>2)break}return!1})}s(_1,"placeCoins");function I1(e,t,n,{flat:r=[]}={}){let o=Ad(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((T,M)=>T<0||T>=i||M<0||M>=l?0:d[M*i+T],"at"),p=s((T,M,P)=>{T>=0&&T<i&&
M>=0&&M<l&&(d[M*i+T]=P)},"set"),m=s(T=>c+T*24,"cellY"),h=s((T,M)=>M>=1,"free"),g=l-2;for(let T=0;T<i;T++)p(T,g,1),p(T,g+1,2);let b=new Uint8Array(i),y=s((T,M)=>{for(let P=Math.max(0,T);P<=Math.min(i-1,
M);P++)b[P]=1},"claim"),x=s((T,M)=>{for(let P=T;P<=M;P++)if(P<2||P>i-3||b[P])return!1;return!0},"open"),S=[],w=s((T,M,P)=>{for(let U=1;U<=P;U++)p(T,g-U,6),p(T+1,g-U,6);S.push({c:T,dir:M,h:P,x:T*24,y:m(
g-P),timer:60+Math.floor(o()*300)}),y(T-1,T+2)},"pipe");for(let[T,M]of r)y(Math.floor(T/24)-1,Math.ceil(M/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let M=0;M<T*3&&S.length<2+T;M++){let P=4+Math.floor(o()*(i-8));x(P-1,P+2)&&w(P,o()<.5?-1:1,2)}}let A=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let M=0;M<T*6&&A.length<
T;M++){let U=3+Math.floor(o()*(i-6-2));if(x(U-2,U+2+1)){for(let G=U;G<U+2;G++)p(G,g,0),p(G,g+1,0);A.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let M=0,P=0;M<T*6&&P<T;M++){
let U=2+Math.floor(o()*2),G=3+Math.floor(o()*(i-6-2*U));if(x(G-1,G+2*U)){for(let I=0;I<U;I++)for(let j=0;j<=I;j++)p(G+I,g-1-j,8),p(G+2*U-1-I,g-1-j,8);y(G-1,G+2*U),P++}}}if(l>=18){let T=Math.floor(i/30);
for(let M=0,P=0;M<T*8&&P<T;M++){let U=4+Math.floor(o()*Math.min(6,l/4)),G=4+Math.floor(o()*(i-9)),I=x(G-1,G+2);for(let j=1;j<=U+2&&I;j++)for(let H=G-1;H<=G+2;H++)(!h(H,g-j)||u(H,g-j)!==0)&&(I=!1);if(I){
for(let j=1;j<=U;j++)p(G,g-j,8),p(G+1,g-j,8);p(G-1,g-U,5),p(G+2,g-U,5),y(G-1,G+2),P++}}}let k=[],v=s((T,M,P=3)=>{for(let U=0;U<=P;U++)if(u(T,M+U)!==0&&U>0)return!1;return u(T,M)===0},"clear");{let T=[];
for(let M=g-3;M>=1;M-=3)T.push(M);T[T.length-1]>1&&T.push(1),T.forEach((M,P)=>{let U=P===T.length-1,G=(P%2?0:3)+Math.floor(o()*2),I="";for(;G<i;){let j=U?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let te=G;te<
Math.min(i,G+j);te++)H.push(te);let $=s(te=>u(te,M-1)===0&&(M<2||u(te,M-2)===0),"head"),ae=H.filter(te=>h(te,M)&&u(te,M)===0&&$(te)&&v(te,M,2)),Y=H.filter(te=>h(te,M)&&u(te,M)===0&&$(te)&&v(te,M,2)),Q=o();
(U||P===0)&&(Q=0);let re=Q<.52?"ledge":Q<.84?"brick":"qline";re===I&&re!=="ledge"&&(re="ledge"),re==="island"&&(M>g-4||Y.length<3||Y.some(te=>!h(te,M+1)||u(te,M+1)!==0))&&(re="ledge"),(re==="brick"||re===
"qline")&&Y.length<3&&(re="ledge");let ee=!1;if(re==="ledge")for(let te of ae)p(te,M,5),ee=!0;else if(re==="brick"){for(let me of Y)p(me,M,3);let te=Y[1+Math.floor(o()*(Y.length-2))];p(te,M,4),ee=!0}else if(re===
"island"){for(let te of Y)p(te,M,1),p(te,M+1,2);ee=!0}else{for(let te=0;te<Y.length;te+=2)p(Y[te],M,4);ee=!0}ee&&(I=re),G+=j+(ee?2+Math.floor(o()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let T of[1,-1]){
let M=Math.max(4,Math.floor(i/4)),P=[];for(let I=3;I<g-3;I++)for(let j=0;j<M;j++){let H=T>0?i-1-j:j;(u(H,I)===5||u(H,I)===3)&&u(H,I-1)===0&&u(H-T,I-1)===0&&h(H,I-1)&&P.push([H,I])}if(!P.length)continue;
let[U,G]=P[Math.floor(o()*P.length)];p(U,G-1,7),C.push({c:U,r:G-1,x:U*24,y:m(G-1),timer:100+Math.floor(o()*200),dir:-T})}let N=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(u(T,g)===1&&u(T,g-1)===0&&u(T+
1,g-1)===0){N={x:T*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let T of A){let M=g-3,P=T.c0*24-40,U=(T.c1+1)*24-8+48;for(let G=Math.floor(P/24)-1;G<=Math.ceil(U/24);G++)for(let I of[M,M-1])u(G,I)===
5&&p(G,I,0);for(let G=Math.floor(P/24)-2;G<=Math.ceil(U/24)+1;G++)for(let I of[M-2,M-3])(u(G,I)===3||u(G,I)===4)&&p(G,I,5)}let E=[],K=[];for(let T=0;T<l;T++){let M=0;for(;M<i;){let P=u(M,T);if(P===1||
P===2||P===3||P===6||P===7||P===8){let U=M;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,T));)U++;E.push({x:M*24,y:m(T),w:(U-M+1)*24,h:24,kind:"tile"}),M=U+1}else if(P===4){let U={c:M,r:T,x:M*24,y:m(T),active:!0,
bump:0,reset:0};k.push(U),E.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),M++}else if(P===5){let U=M;for(;U+1<i&&u(U+1,T)===5;)U++;K.push({x:M*24,y:m(T),w:(U-M+1)*24,h:8,kind:"ledge"}),M=U+1}else M++}}
let B=[];for(let T of A){let M=m(g-3);if(M<48)continue;let P=T.c0*24-40,U=(T.c1+1)*24-8,G={x:P,y:M,w:48,h:8,x0:P,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};B.push(G),K.push(G)}let F={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:E,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:B,cannons:C,flag:N,rng:o,groundY:m(g)};A1(F),N1(F),M1(F),F.steps=P1(F,h),_1(F,o),F.decos=[];for(let T=0;T<
i;T++){if(u(T,g)!==1||u(T,g-1)!==0)continue;let M=o();M<.22?F.decos.push({type:"bush",x:T*24,y:F.groundY}):M<.36?F.decos.push({type:"flower",x:T*24+4,y:F.groundY,ph:Math.floor(o()*60)}):M<.42&&F.decos.
push({type:"tree",x:T*24,y:F.groundY})}return F}s(I1,"buildLevel");var D1={pickGoal(e){let t=this.L,n=this.girl,r=ps(t,e.id),o=[],i=s((m,h,g)=>{let b=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Qt(i,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&At(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,y=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!At(l,y))&&!!us(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Vf(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Vf(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:us(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?us(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Pr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=ps(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:us(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Pr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=ps(t,c.id),e.pathsFrom=c.id);let m=T1(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let y=Pr(t,r,o,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let y=Pr(t,r,o,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Qt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&At(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)At(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var eR=[-1,1],tR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],nR={bug:[20,15],spiny:[20,14],blob:[18,13]},O1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Qt(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Qt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=nR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Qt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;S1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),At(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!At(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};At(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,At(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of eR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of tR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var G1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Cd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:G1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:G1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var rR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Qf=rR.map(e=>[...e].reverse().join("")),oR=22,Kd=12,Nd=15,Jf=s(([e,t])=>[oR-1-e,t],"ngM"),Xf={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Jf),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Jf),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Jf)},L1=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],sR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function U1(){return Array.from({length:40},()=>Array(30).fill("."))}s(U1,"ngGrid");function Tr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Tr,"ngPut");function $a(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Tr(e,n+l,r+i,o[l])})}s($a,"ngStamp");function Zf(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Tr(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(Zf,"ngLine");function Ha(e,t,n,r,o,i){
Zf(e,t,n,r,o,i),Zf(e,t+1,n,r+1,o,i)}s(Ha,"ngThick");var Rd=s(e=>e*Math.PI/180,"ngRad");function F1(e,t,n,r,o,i){let l=e+Math.sin(Rd(n))*o,c=t+Math.cos(Rd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Rd(
d))*i,ey:c+Math.cos(Rd(d))*i}}s(F1,"ngLimb");function j1(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(j1,"ngOutline");function Bd(e,t,n=()=>!0){let r=U1();t(r),j1(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Bd,"n\
gLayer");var fs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function z1(e){let t=U1(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(E=>{let[K,B]=e.legs[E];return{k:E,...F1(n+(E==="f"?1:-2),i,K,-B,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(E=>E.ey)):-e.lift;i+=c;for(let E of l)E.ky+=c,E.ey+=c;let d=e.lean||0,u=i-2,p=u-L1.length,m=p+1,h=n-Kd+d,g=p-Qf.length+1+(e.lag||0),b=s(E=>{let K=n+d+(E==="\
f"?fs.dx:-fs.dx),[B,F]=e.arms[E];return{sx:K,...F1(K,m+1,B,F,fs.upper,fs.fore)}},"arm"),y=s((E,K)=>{let B=fs.thick?Ha:Zf,F=fs.ink||"W";B(E,K.sx,m+1,K.kx,K.ky,F),B(E,K.kx,K.ky,K.ex,K.ey,F),fs.hand&&Tr(
E,K.ex,K.ey+1,"W")},"drawArm"),x=s((E,K,B)=>{let F=Math.round(K.ex),T=Math.round(K.ey)+1;for(let M=-1;M<=(B?2:1);M++)Tr(E,F+M,T,"K");Tr(E,F,T-1,"K"),Tr(E,F+1,T-1,"K")},"shoe"),S=Qf.slice(Nd),w=S.map(E=>E.
slice(0,Kd-1)),A=S.map(E=>".".repeat(Kd-1)+E.slice(Kd-1));$a(t,w,h,g+Nd);let k=b("b");Bd(t,E=>y(E,k));let v=l[0];Bd(t,E=>{Ha(E,n-2,i,v.kx,v.ky,"W"),Ha(E,v.kx,v.ky,v.ex,v.ey,"W")}),x(t,v,!1),$a(t,sR[e.
skirt||"still"],n-6,u),$a(t,L1,n-5+d,p);let C=l[1];if(Bd(t,E=>{Ha(E,n+1,i+1,C.kx,C.ky,"W"),Ha(E,C.kx,C.ky,C.ex,C.ey,"W")},(E,K,B)=>!(B==="K"&&K<i+1)),x(t,C,!0),$a(t,Qf.slice(0,Nd),h,g),$a(t,A,h,g+Nd),
e.blink)for(let[E,K]of Xf.open)Tr(t,h+E,g+K,"W");if(e.eyes==="x"){for(let[E,K]of Xf.hurtW)Tr(t,h+E,g+K,"W");for(let[E,K]of Xf.hurtK)Tr(t,h+E,g+K,"K")}let N=b("f");return Bd(t,E=>y(E,N)),j1(t),t.map(E=>E.
join(""))}s(z1,"ngDraw");var iR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function q1(){let e={};for(let[t,n]of Object.entries(iR))e[t]=Array.isArray(n)?n.
map(z1):z1(n);return e}s(q1,"ngFrames");var W1=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],$1=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],H1=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],em=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Y1=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],V1=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],tm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Q1=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var J1=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],X1=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Z1=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],ek=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],tk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],nk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Dr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Dr,"canvas");function Ir(e,t){let n=Dr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Ir,"sprite");function aR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(aR,"outlined");function _r(e,t){let n=Ir(e,t);return[n,rk(n)]}s(_r,"pair");function rk(e){let t=Dr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(rk,"flipped");var lR=q1();function ok(e){let t=Cd[e],n=s((i,l)=>{let c=i[0].length+2,d=Ir([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
aR(d,t.girlLine),[d,rk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(lR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:J1.map(i=>_r(i,t.bug)),bugFlat:_r(X1,t.bug),spiny:Z1.map(i=>_r(i,t.spiny)),blob:ek.map(i=>_r(i,t.blob)),blobFlat:_r(tk,t.blob),bat:nk.map(i=>_r(i,t.bat)),bullet:_r($1,t.bullet),cannon:_r(
Y1,t.cannon),coin:W1.map(i=>Ir(i,t.coin)),coinHud:Ir(V1,t.coin),wing:_r(H1,t.wing),heart:Ir(tm,{K:t.hud[0],R:t.hud[2]}),heartOff:Ir(tm,{K:t.hud[0],R:t.hud[4]}),spark:Q1.map(i=>Ir(i,{W:t.spark})),q:Ir(
em,{K:t.block[3]}),qHi:Ir(em,{K:t.block[2]})}}s(ok,"makeSprites");var cR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},dR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Ya=new Map;function sk(e,t){return Ya.has(e)||(Ya.size>300&&Ya.clear(),Ya.set(e,t())),
Ya.get(e)}s(sk,"remember");function Md(e,t){return sk(`t|${e}|${t}`,()=>{let n=Dr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(cR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Md,"pixelText");function ik(e,t){return sk(`s|${e}|${t}`,()=>{let n=Dr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=dR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(ik,"smal\
lText");function ak(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Md("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Md("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Md("DEMO PLAY",n.hud[3]),p=Md("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(ak,"drawHud");var uR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),pR=[[3,3],[20,3],[3,20],[20,20]],fR=[[4,4],[19,4],[4,19],[19,19]],mR=[0,0,1,2,3],hR=[-6,-2,2,6],gR=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],lk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Cd[e],this.spr=ok(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Dr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Dr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(uR);for(let y=0;y<r;y++){let x=y/r*h,S=Math.min(
h-1,Math.floor(x)),w=x-S;for(let A=0;A<n;A++){let k=S;S<h-1&&w>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&w>.9&&(k=S+1-((A+y*3)%4===0?1:0));let v=(y*n+A)*4,C=b[k];g.data[v]=C[0],g.data[v+1]=C[1],g.data[v+2]=C[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let x=y/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,y,1,1);if(t.moon){let y=Math.round(n*.84),x=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let w=-9;w<=9;w++)w*w+S*S<=81&&(w+4)**2+(S-2)**2>40&&i.fillRect(y+w,x+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let b=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,b,y,x,S)=>{i.fillStyle=S;for(let w=0;w<n;w++){let A=Math.round(g+h*(.5+.5*Math.sin(w*b+x))+h*.35*Math.sin(w*y+x*2));i.fillRect(w,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Dr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let b=e.at(g,h),y=g*24,x=e.oy+h*24;b===1?this.drawGround(p,y,x,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):b===2?this.drawDirt(p,y,x,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):b===3?this.drawBrick(p,y,x):b===5?this.drawLedge(p,y,x,e.at(g-1,h)!==5,e.at(g+1,h)!==5):b===8&&this.drawStone(p,y,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of pR)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of fR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=mR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(ik(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of hR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||ak(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of gR)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var Va=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ad(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=I1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=ps(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Qt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(Va.prototype,D1,O1,lk);var ck={id:"platformer",css:[k1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=C1({host:e,canvasEl:r,
makeWorld:s(i=>new Va(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Pd=[ck];var dk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var uk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var pk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${J};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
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
b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${J};letter-spacing:.12em;margin-top:4px;white-space:normal}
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${ze};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${J};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${ze};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${J};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${ze};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1 ${J};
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var fk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:\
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
font:700 10.5px/1 ${J};gap:7px;letter-spacing:.12em;padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg butto\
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
.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:inline-flex;font:400 11px/1 ${J};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:\
var(--ui-text-quaternary);
display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{background:var(--ui-green)}.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background\
:var(--ui-accent)}
.cs-tag{font:700 9.5px/1 ${J};letter-spacing:.1em;padding:4px 6px;text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui-\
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
solid transparent;color:var(--ui-text-tertiary);cursor:pointer;font:700 10.5px/1 ${J};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}\

.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function mk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Ql,fk,rp,pk,uk,...Pd.flatMap(n=>n.css??[]),...e.flatMap(t),dk].join("")}s(mk,"composeStyles");var bR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),xR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),hk=/^[a-z][a-z0-9-]*$/,yR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,bi=s(e=>typeof e=="function","isFunction");function wR(e,t=w1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!hk.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!bi(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...gk(l,d,
bR,n,t,p).map(h=>({...h,owner:l.id}))),!bi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!hk.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),bi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...gk(h??{},g,xR,n,t,p||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!yR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!bi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(bi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(wR,"pageProblems");function gk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!bi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(gk,"describe");function vR(e,{events:t,slots:n}){let r=wR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(vR,"wirePages");var nm=vR(Hf,{events:Ai,slots:Ou});av(mk(Hf));var bk=nm.pages,rm=s(e=>bk.find(t=>t.id===e)??null,"pageById");function xk(e,t=bk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(xk,"visiblePages");var kR=mn();function yk(e){let t=kR(e);for(let n of nm.
registers)n(e);for(let{name:n,fn:r}of nm.listeners)t.add(Ai.on(n,o=>{t.active()&&r(o,e)}))}s(yk,"startPages");var Td=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var ms=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],AR=["games","benchmark"],_d=Object.fromEntries(ms.map(e=>[e.id,AR.includes(e.id)?"keep":"delete"])),am=s(
e=>ms.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Ja(e){return e?.route?.connectionId||z.activeConnectionId?.()||"local"}s(Ja,"connectionOf");function lm(){try{return z.
state.profile?.get?.()??null}catch{return null}}s(lm,"appProfile");var Qa="resetDone",sm=["history","logs","games","benchmark","chats","settings","toolchain"],SR=6e5,im=s(e=>ms.find(t=>t.id===e)?.label??
e,"label");function wk(e,t={},n=ms){let r={...e},o={};for(let{id:c}of ms)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(wk,"settleChoices");function cm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...sm.filter(t).map(n=>({id:n,label:im(n)})),...t("profile")?[{id:"profile",label:im("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(cm,"resetSteps");
async function ER(e,t){if(typeof z.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await z.deleteProfile(e.route??Ne),hh(
t,e.route)}s(ER,"deleteStudioProfile");async function om(e,t,n={}){let r=await Nn(e,dh,{part:t,...n},SR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${im(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(om,"backendPart");function vk(e){let t=je(e,Qa);return t&&typeof t=="object"?t:null}s(vk,"pendingReset");function dm(e){Re(
e,Qa,null)}s(dm,"forgetReset");function CR(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Ja(t)}s(CR,"sameInstall");async function kk({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,
install:l,version:c,parts:d,onStep:u=s(()=>{},"onStep")}){let p=ke(),m=cm(t),h=new Set,g=s(()=>am(d).filter(x=>!h.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,S]of m.entries()){u(x);try{if(S.id!=="update"&&!h.has("profile")){let w=await zn(i);if(w.length)throw new Error(Uo(w,"reset hermretro"))}if(S.
id==="stop")await om(o,"stop",{parts:m.map(w=>w.id).filter(w=>sm.includes(w))});else if(sm.includes(S.id))b.deleted+=await om(o,S.id);else if(S.id==="profile")await ER(i,p),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ne&&(b.ambient="default"),l&&await om(l,"links");else if(l){let w=je(e,Kt);if(w&&!CR(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let A=s(k=>Re(e,Kt,{at:Date.now(),...k,connectionId:Ja(l),profile:l.profile}),"mark");Re(e,Qa,b),b.update=await Zi({install:l,pending:w,version:c,studio:y?null:
i,busy:s(()=>zn(y?null:i),"busy"),confirmInstallIdle:s(async()=>null,"confirmInstallIdle"),mark:A,refused:s(()=>Re(e,Kt,null),"refused"),remember:s(k=>{Re(e,Kt,null),Re(e,Fn,{...k,from:c,profile:l.profile,
connectionId:n}),Re(e,Qa,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&A({...je(e,Kt),error:b.update.error??null})}}catch(w){b.failed={step:S.label,error:String(
w?.message??w)},b.deleted+=w?.removed??0,w?.partly&&(h.add(S.id),b.kept=g());break}S.id!=="stop"&&S.id!=="update"&&(h.add(S.id),b.kept=g())}return b.update&&Re(e,Qa,b),b}s(kk,"runReset");var um=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Sk="reset",Id=s(e=>e.typed.trim().toLowerCase()===Sk,"typedReset");function KR(e,t){let n=t[e]??{},r=n.bytes>0?Et(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(KR,"detail");function NR({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[KR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Sm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:um,sizing:"equal",value:e.choices[n]})})]},n))})}s(NR,"Choose");function Ak({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ms.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Et(r[i].bytes):
"")})]},i))})]})}s(Ak,"Column");function RR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(Ak,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Ak,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:Sk})]}),a(tl,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(RR,"Confirm");function BR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(BR,"Steps");function MR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
s(MR,"versionLine");function PR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Et(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",MR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(PR,"Done");function TR(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(NR,{reset:e});case"confirm":return a(RR,{reset:e});case"running":return a(BR,{
reset:e});default:return a(PR,{reset:e})}}s(TR,"body");function _R(e){let t=a(q,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(q,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(q,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(q,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(q,{disabled:!Id(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(q,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}s(_R,"footer");var IR={running:"Resetting hermretro",done:"hermretro is reset"};function Dd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(xt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(yt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ht,{children:a(
gt,{children:n?"The reset stopped":IR[e.phase]??"Factory reset hermretro"})}),TR(e),a(Dt,{className:"cs-rst-foot",children:_R(e)})]})})}s(Dd,"ResetDialog");var DR="No studio profile",OR="Not made by hermretro";async function pm(e,t){let r=(typeof z.profileRoutes=="function"?await z.profileRoutes()??[]:[]).find(o=>ct(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(pm,"profileOn");async function Ek(e,t,n=[]){let o=(typeof z.profileRoutes=="function"?await z.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(ct),
i=[...new Set([Ne,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await pm(l,e);if(c)try{let d=await Nn(c,Pt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(Ek,"\
statusOn");async function Ck(e){let t;try{t=await Nn(e,$d,{},12e4)}catch(n){throw Ae(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(Ck,"readPlan");async function GR(){let e=Ja({route:null}),t=lm(),n=await Ek(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Ne?o:await pm(Ne,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await Ck(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let S=await Ek(e,t,[Ne]);if(!S)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=S,d=o,u=await Ck(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await pm(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Nn(g,$d,{},12e4).then(S=>!!S?.ok,()=>!1):!1,y=c?null:p?OR:DR,x=!!m?.linked||m?.profile===
Ne;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof z.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(GR,"readContext");
function Od(e){let t=Oe(),[n,r]=R(()=>{let S=vk(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(_d),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,m=am(p?.parts),h=wk(o,p?.locked,m);_(()=>{
if(n.phase!=="loading")return;let S=!0;return GR().then(w=>S&&r({phase:"choose",context:w}),w=>S&&r({phase:"failed",error:String(w?.message??w)})),()=>{S=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";_(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&Nn(S,Pt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(A=>({...A,version:w.plugin.version})),()=>{})},[g]);let b=s(async()=>{
let S=cm(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),fr(!0);let w;try{w=await kk({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{fr(!1),h.choices.toolchain===
"delete"&&(ul(),t.resetQueries({queryKey:No}))}r(A=>({...A,phase:"done",summary:w}))},"run"),y=s(()=>{n.phase!=="running"&&(dm(e),i(_d),u(""),r({phase:"closed"}))},"close"),x=s(async()=>{c(!0);try{let S=n.
summary?.here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(S&&Ja({route:null})!==S||w&&lm()!==w)throw new Error("Hermes is on another connection now.");await z.restartGateway()!==!1&&(dm(
e),await Xi())}catch(S){z.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.
notes,typed:d,type:u,choose:s((S,w)=>{u(""),i(A=>({...A,[S]:w}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(_d).map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loadin\
g"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(()=>{b()},"run"),canRestart:typeof z.restartGateway=="functi\
on",restarting:l,restart:s(()=>{x()},"restart")}}s(Od,"useReset");function Kk({ctx:e}){let t=Od(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Td}),a(hp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(ym,{title:"Factory reset",action:a(q,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Dd,{reset:t})]})}s(Kk,"SettingsPage");var Nk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Rk={hermes:Nk};var Mk="background",Gd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Bk=he(null);function LR(e){let t=je(e,Mk);return Gd.some(n=>n.id===t)?t:Gd[0].id}s(LR,"storedLook");function Ld(e){
let t=oe(Bk)??LR(e),n=Pe(r=>{e.storage.set(Mk,r),Bk.set(r)},[]);return[t,n]}s(Ld,"useLook");var Fd=new Map(Pd.map(e=>[e.id,e]));function FR(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(FR,"browserEnv");function Pk({background:e,shown:t}){let n=D(null);return de(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:FR(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(Pk,"BackgroundSlot");var zR=1230;function Tk({id:e}){let t=D(null),[n,r]=R(0);return de(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/zR),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Pk,{background:Fd.get(e),shown:!0})})})}s(Tk,"BackgroundPreview");function _k({ctx:e}){let[t]=Ld(e),[n,r]=R(Du),o=t==="blank"?null:n,[i,l]=R([]);de(
()=>{let d=s(()=>r(Du()),"update");return d(),Mg(d)},[]),o&&!Fd.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Fd.has(o)&&!i.includes(o)?[...i,
o]:i;return de(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Pk,{background:Fd.get(d),shown:d===o},d))}s(_k,"BackgroundLayer");var UR=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Xa({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(Xa,"row");function pn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Xa({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(pn,"choiceR\
ow");function Za({on:e,set:t,...n}){return pn({...n,choices:UR,current:e,choose:t})}s(Za,"toggleRow");function It({run:e,...t}){return{...Xa(t),open:e??null}}s(It,"actionRow");function yo({screen:e,...t}){
return{...Xa(t),screen:e}}s(yo,"screenRow");function wn(e){return Xa(e)}s(wn,"infoRow");function Ik({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?pn(
{...c,choices:o,current:i,choose:l}):{};return{...Xa(c),title:n,picked:e,pick:t,verb:r,change:d}}s(Ik,"itemRow");function hs({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=Oe(),d=i?.[t],u=s(async p=>{let m=await be(ol,{key:t,value:p}).catch(h=>({ok:!1,error:tt(h,"change this sett\
ing")}));if(!m?.ok){z.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:on})},"set");return r?
Za({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?wn({id:t,label:n,gap:o}):Za({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(hs,"useHermesSetting");var jR=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function qR(e){let t=sr(e)?[]:ir(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Bo("")},...t]}s(qR,"efforts");function WR({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=Al(e),l=r.flatMap(c=>c.models.map(d=>Ik({id:`${c.slug}:${d}`,label:As(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(WR,"useModelRows");var $R={title:"Model",useRows:WR};function HR({ctx:e,studio:t}){let[n,r]=hu(),o=Al(e),i=hs({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[pn({id:"start",label:"Start with",choices:jR,current:n,choose:r}),yo({id:"model",label:"Model",value:o.pick.model?As(o.pick.
model):"",screen:$R}),o.effortOpen?pn({id:"effort",label:"Effort",choices:qR(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):wn({id:"effort",label:"Effort"}),o.fastOffered&&Za({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(HR,"useGameRows");var Dk={id:"game",label:"Game",useRows:HR};var mm="HermRetro Recorder",YR="https://github.com/HermRetro/hermretro-recorder",Ok={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},fm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Gk(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=D(null),
c=D(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await at(m,lh,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&z.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&nt(m)&&(u==="status"&&t({state:"unreleased"}),z.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:ke(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Gk,"useRecorder");function VR({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Gk(),[l,c]=R(!1),d=t?.release&&fm[t.state],u=t?.installed?.version??t?.release?.version,p=s(b=>{c(b),o("prepare")},"ask"),m=l?"Uninstall":r&&fm[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
qo,{title:`${m} ${mm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&wn({id:"\
version",label:"Version",value:u}),wn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),wn({id:"status",label:"Status",value:Ok[t?.state]??"…"}),d&&It({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&It({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&It({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),It({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(YR)},"run")})],dialog:g}}s(VR,"useRecorderRows");var QR={title:mm,useRows:VR};function JR(){let{plan:e}=Gk(),t=e?.release&&fm[e.state]||
Ok[e?.state]||"…";return{rows:[yo({id:"recorder",label:mm,value:t,screen:QR})]}}s(JR,"useRows");var Lk={id:"external",label:"External",useRows:JR};var XR=["loading","choose","confirm"];function hm(e){_(()=>{e&&z.notify({kind:"error",message:e})},[e])}s(hm,"useNotifyError");function ZR(){let e=$o({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=la(n?t:null);hm(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>wn({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let m=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(wn({id:"providers",label:"Connected providers",value:m}))}return{start:u.length,
rows:[...u,It({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),It({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(ZR,"useProvidersRows");var eB={title:"Provider\
s",useRows:ZR};function tB(){let e=$o({checks:!1});return hm(e.error),{rows:[],below:a(sa,{binding:e.binding.current})}}s(tB,"useImageRows");var nB={title:"Image generation",useRows:tB};function rB({reset:e}){
let t=s(()=>Id(e)&&e.run(),"go");return a(qo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Id(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(rB,"TypeReset");function oB({studio:e,back:t}){let{reset:n}=e,r=D(n),o=D(!1);
return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>XR.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>pn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:um,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),It({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),It({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(rB,{reset:n})}}s(oB,"useResetRows");var sB={title:"Re\
set",useRows:oB};function iB({removal:e}){return a(qo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:Yl})})}s(iB,"RemoveDialog");function aB({studio:e}){let t=$o({checks:!1}),n=D(null),r=Vl({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return hm(t.error),{rows:[wn({id:"version",label:"Version",value:e.
status?.plugin?.version??""}),i&&yo({id:"providers",label:"Model providers",gap:!0,screen:eB}),i&&yo({id:"images",label:"Image generation",screen:nB}),It({id:"tools",label:"Game tools",value:l?"Repair":
o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),mr(o)&&It({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),
i&&It({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),yo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:sB})],dialog:r.state===
"confirm"&&a(iB,{removal:r})}}s(aB,"useStudioRows");var Fk={id:"studio",label:"Studio",useRows:aB};var lB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],cB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],dB=jr.map(e=>({id:e,label:Nl(e)}));async function uB(e){let t=await Lt(uh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){z.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await an(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(uB,"openSkinsFolder");function pB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(pB,"SkinArt");function fB({ctx:e,studio:t}){let[n,r]=ji(e),o=we({queryKey:[W,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(Dn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=kn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[pn({id:"view",label:"View",choices:lB,current:n.view,choose:s(d=>r({view:d}),"choose")}),pn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),pn({id:"scale",label:"Scale",choices:dB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),pn({id:"panel",label:"Playtest panel",choices:cB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),It({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{uB(e)},"run")})],beside:a(pB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(fB,"usePlayerRows");var mB={id:"player",label:"Player",useRows:fB};function hB({ctx:e}){let[t,n]=Ld(e);return{rows:[pn({id:"background",label:"Background",choices:Gd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(Tk,{id:t},t)})}}s(hB,"useLookRows");var gB={id:"look",label:"Look",useRows:hB};function bB({ctx:e,studio:t}){
let n=t.deviceSetup,r=oa(t.status?.deps?.device_cli);return{rows:[hs({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),It({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),It({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(bn.quickstart)},"run")})],dialog:n.dialog}}s(bB,"useChromaticRows");var xB={id:"chromat\
ic",label:"Chromatic",useRows:bB};function yB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[hs({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),hs({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),hs({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(yB,"useLabsR\
ows");var wB={id:"labs",label:"Labs",useRows:yB},zk=[Dk,mB,gB,xB,Lk,Fk,wB];var vB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function jk(e,t=!1,n=!1){return vB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(jk,"footHints");function kB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(kB,"Value");var Uk=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function qk({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=D(
null);return de(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Uk(["Enter"," "]),onKeyUp:c===
t?void 0:Uk([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(kB,{row:l})]},l.id)])})}s(qk,"OptionRows");var zd=-1;function AB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(AB,"nextTab");function SB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:y,beside:x,below:S,dialog:w,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((B,F)=>{let T=B.screen?()=>m(B.screen):B.open,M=B.change&&
(P=>{N(F),B.change(P)});return{...B,change:M,open:T&&(()=>{N(F),T(),h()})}}),v=u?o:o==null?A:Math.max(0,k.findIndex(B=>B.id===o)),C=k[v],N=s(B=>{i(u?B:k[B]?.id),c(!0)},"point"),E=s(B=>Math.max(u?zd:0,
Math.min(k.length-1,v+B)),"next"),K=s(B=>E(B)!==v&&N(E(B)),"move");return d.current=(B,F)=>{if(B==="Escape")p();else if(l)if(B==="ArrowUp")K(-1);else if(B==="ArrowDown")K(1);else if(B==="ArrowLeft"||B===
"ArrowRight"){let T=B==="ArrowLeft"?-1:1;v===zd?u(T):C?.change?.(T)}else if(B==="Enter"&&F)(C?.pick??C?.open)?.();else return!1;else return B==="ArrowUp"||B==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(qk,{at:l?v:null,onHover:s((B,F)=>{N(B),g(F)},"onHover"),onLeave:s(
B=>{c(!1),b(B)},"onLeave"),onPoint:N,rows:k}),x&&a("div",{className:"cs-opt-aside",children:x}),S]}),a("div",{className:"cs-opt-foot",children:jk(k,!!u,!l).map(([B,F])=>f("span",{children:[a("kbd",{children:B}),
F]},F))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(B=>B.stopPropagation(),"onKeyDown"),children:w},"dialog")]}s(SB,"OptionsBody");function EB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(EB,"Title");function Wk({ctx:e,studio:t,
onClose:n,tabs:r=zk}){let[o,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),m=D(null),h=D(null),g=D(!1),b=D(!1),y=D(null),x=r.find(E=>E.id===o),S=d.at(-1);_(()=>{let E=m.current,
K=E.ownerDocument,B=K.activeElement,F=new K.defaultView.MutationObserver(()=>{let T=K.activeElement;(T===K.body||E.contains(T)&&T.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return F.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{F.disconnect(),B?.focus?.({preventScroll:!0})}},[]),_(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let w=s((E,K)=>{i(E),c(K),A(!1),m.current?.focus?.({preventScroll:!0})},"pick"),A=s(E=>p(K=>({...K,lit:E})),"setLit"),k=s(E=>p(K=>({...K,screens:E(K.screens)})),"setScreens"),v=s(E=>{let K=!g.
current;p(B=>{let F=E(B.screens);return F===B.screens?B:{screens:F,lit:K}})},"turn"),C=S?{at:S.at,onBack:s(()=>v(E=>E.at(-1)?.key===S.key?E.slice(0,-1):E),"onBack"),setAt:s(E=>k(K=>[...K.slice(0,-1),{
...K.at(-1),at:E}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(E=>w(AB(r,o,E),zd),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",onClick:s(E=>{E.target===E.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:s(E=>{y.current=b.current?E.target:null},"onFocus"),onKeyDown:s(E=>{E.stopPropagation(),
g.current=!1,b.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(A(!0),E.preventDefault(),E.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(E=>{E.target.closest(".cs-opt-dlg-slot")||ip(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(EB,{screens:d}),a(SB,{...C,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===zd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",
{"aria-selected":E.id===o,onClick:s(()=>w(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,keys:h,lit:u,onHover:s(E=>{let K=m.current?.querySelector("button:focus");K&&!E.contains(
K)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:s(E=>{let K=E.ownerDocument.activeElement;K===y.current&&E.contains(K)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(E=>v(K=>[...K,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(E=>E.title).join("/"):o)]})})}s(Wk,"OptionsMenu");function $k({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s($k,"SettingsButton");function gm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=D(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ot,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&c?a(Hu,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a($k,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(gm,"StudioNav");function Hk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(q,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Sn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ae(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ae(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Sn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(q,{onClick:s(()=>z.navigate(bs),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(ng,{command:Rm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(Hk,"NotRunning");function CB(e,t){let n=je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(CB,"storedTab");function KB({page:e,shell:t}){let[n,r]=R(()=>CB(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Re(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(KB,"TabbedPage");function bm({page:e,shell:t}){return Array.isArray(e.tabs)?a(KB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(bm,"PageView");var NB=["failed","running","done"];function Yk({reset:e}){return NB.includes(e.phase)&&[a("style",{children:Td},"style"),a(Dd,{reset:e},"dialog")]}s(Yk,"ResetRun");var Vk=s(e=>[on[1],No[1]].includes(e.queryKey[1]),"backendQuery");async function Qk(e,t,n){if(!n())return;let r=ke(),o=mh({rescan:!0}),i=s(()=>ut()===o,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:Vk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&rn(r,c.route,
d)&&fl(r,c),"routeCurrent");e.prefetchQuery(Jd(l.data)),Bu(e,c,u)}e.invalidateQueries({queryKey:[W],predicate:s(c=>!Vk(c)&&c.queryKey[1]!=="player","predicate")})}}s(Qk,"refreshStudio");function xm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?xu():null}}s(xm,"pageVisit");function Jk({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=gp(e),o=r.workspace,i=cu(o,r.awaiting),l=fe(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Kh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Os.Provider,{value:c.backend==="ok",children:a(hl.Provider,{value:c.canOpenPlayer,children:a(RB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(Jk,"StudioPage");function RB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=Oe(),[l,c]=R(()=>{let Ke=je(e,"page","build");return xm(rm(Ke)?Ke:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:b,statusKey:y}=n,x=b.isFetching||m.isFetching,S=u==="ok",w=yp({backend:u,doctor:m,status:b}),A=ut(),k=S?b.data.via_profile??null:null,v=S?!k&&
!!b.data.profile?.is_studio:null;de(()=>{v!==null&&gh(A,v)},[A,v]);let C=D(null);(C.current===null||b.data&&!b.isFetching)&&(C.current=v1(b.data));let N=xk(C.current),E=N.find(Ke=>Ke.id===d)??N[0],K=E.
id,B=fe(()=>K===d&&l.workspace===t.workspace?l:xm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);de(()=>{S&&B!==l&&c(Ke=>Ke===l?B:Ke)},[S,B,l]);let{buildSelection:F,buildPending:T,buildPlayer:M,visit:P}=B,
U=Pe(Ke=>{c(ot=>ot.page==="build"&&ot.visit===P?Ke(ot):ot)},[P]),G=Pe(Ke=>{U(ot=>ot.buildSelection===Ke?ot:{...ot,buildSelection:Ke})},[U]),I=s(Ke=>{U(ot=>({...ot,buildPending:Ke(ot.buildPending)}))},
"changeBuildPending"),j=!!b.data?.hardware_enabled,H=S&&(!!(m.data||m.verified)||m.isError),[$,ae]=R(null),Y=D(null),Q=!!$&&$.session===o.data?.session&&$.installation===o.data.installation&&$.owner===
o.binding?.owner&&$.revision===o.binding.revision,re=Ho(o.data)&&(!o.buildReady||Q)||Q&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{$&&(!Q||!re)&&ae(null)},[$,Q,re]);
let ee=re||o.state!=="ready"&&!o.buildReady&&!o.reconciling,te=Q?"emulator":"build",me=w.find(Ke=>Ke.id==="toolchain"),le=S&&me?.state==="todo",L=o.state==="ready"&&S,Z=fp({ctx:e,enabled:L,polling:L&&
le}),V=sp({ctx:e,installing:Z.starting||Z.busy,installError:Z.updateBlock,confirmInstallIdle:Z.confirmIdle,running:L,status:b}),ye=Mo(S?Lt:null);vp({doctor:m,install:Z,setPolling:r,studioActive:L,toolchainStep:me});
let ge=s((Ke,ot=null)=>{if(!N.some(Or=>Or.id===Ke))return;let wo=s(()=>{c(Or=>Ke===Or.page&&ot===null?Or:xm(Ke,Or.visit+1,t.workspace,ot)),Re(e,"page",Ke)},"visitPage");M&&(Ke!==d||ot!==null)?M.leave(
wo):wo()},"go"),Ye=D(ge);Ye.current=ge,_(()=>Nh((Ke,ot)=>Ye.current(Ke,ot)),[]);let pe=D(null);de(()=>{if(!o.arrived)return;let Ke="buildHandoff:"+o.data.installation,ot=o.data.session;pe.current===Ke+
ot||je(e,Ke)===ot||(pe.current=Ke+ot,Re(e,$r(t,"buildSelected"),"new"),Re(e,Ke,ot),Ye.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let Se=s(()=>Qk(i,b,g),"refresh"),ie=gu(
{backend:u,canOpenPlayer:p,status:b,statusKey:y,page:K,buildPlayer:M}),{pageLive:ce,frameRef:Te,readMetadata:Ve,retainingBuild:$e,actionsReady:Qe,canUseBackend:ne,canHandoff:xe,canMovePlayer:Ge}=ie,[_e,
Ie]=R(!1),rt=String(oe(hn).id),qe=!ee&&_e,ue=Od(e),St=Zr(e,{options:!0,softwareOnly:!0,visible:qe}),Ce=_u({...ie,returning:o.returning,canOpenPlayer:p,ctx:e,gated:ee,go:ge,isCurrentGateway:g,optionsOpen:_e,
page:K,running:S}),se=$e||!S&&Ce.playerVisible,Xe={ambientStudio:!!v,draftFocus:Y,preparing:re?o.data:null,setupModel:o.setupModel,ctx:re||K==="build"?t:e,page:K,go:ge,refresh:Se,refreshing:x,backend:u,
doctor:m,gateway:h,status:b,viaProfile:k,install:Z,pluginUpdate:V,hardwareOn:j,buildSelection:F,buildPending:T,buildPlayer:M,retainingBuild:$e,changeBuildPending:I,selectBuild:G,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(Ke=>({id:Ce.game.id,reload:Ke.reload+1})),"reload"),refresh:s(()=>{Se(),Ce.setEmu(Ke=>({id:Ke.id,reload:Ke.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
Ke=>!Ke),"toggleCaptures")}},et=!ee&&(S||se),Be=fe(()=>({key:ie.playerTarget,actionsReady:Qe,canUseBackend:ne}),[ie.playerTarget,Qe,ne]),Je=S?null:a(Hk,{backend:u,gateway:h,onRefresh:Se,refreshing:x,status:b},
"off"),mt=et?a(ur.Provider,{value:Be,children:a(bm,{page:E,shell:Xe},K==="build"?K+t.workspace:K)},"page"):re?Q?a(ap,{flow:o,ctx:e},o.data.session):a(bm,{page:rm("build"),shell:Xe},"draft"):ee?a(mp,{flow:o,
ctx:e},"first-run"):Je,He=re?Q?"flush":"build":ee?"cs-fr-pad":et?E.pad??null:null,fn=L&&H&&!ee?w.find(Ke=>!Ke.complete):null,xi=et&&E.OverPlayer?a(E.OverPlayer,{shell:Xe},"over"):null,yi=Ce.showPlayerStage||
Ce.frameKey?ce?a(Cn,{ctx:e,frameKey:Ce.frameKey,frameRef:Te,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:xi},"player"):Ce.onEmulator?a(dr,{onBring:s(()=>Ft("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Am,{className:`h-full cs-studio-scroll${qe?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":re?te:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${Rk.hermes}")`,"--cs-cart":ye?`url("${ye.cart}")`:void 0},children:[a(dd,{},"style"),!ee&&a(np,{update:V},"update-dialog"),a(Yk,{reset:ue},"reset-run"),re?a(gm,{pages:N.filter(Ke=>["build","\
games","emulator"].includes(Ke.id)),nav:{page:te},progress:a(ql,{flow:o,onBuild:Q?()=>ae(null):null},o.data.operation),onGo:s(Ke=>ae(Ke==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(gm,{nav:{page:K,playing:!!(yi&&Ce.game&&Ce.player.data?.url)},onGo:s(Ke=>{Ie(!1),ge(Ke)},"onGo"),onRefresh:Se,progress:o.
buildReady?a(ql,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!_e&&m.verified&&m.refetch(),Ie(Ke=>!Ke)},"toggle"),menu:_e?a(Wk,{ctx:t,onClose:s(()=>Ie(!1),"onClose"),studio:{games:Ce.gameList,
read:Ve,ready:Qe,scope:ie.metadataScope,status:b.data,statusKey:y,reset:ue,deviceSetup:St}},rt):null},pages:N,update:V,viaProfile:k},"nav"),f("div",{className:He?`cs-pad ${He}`:"cs-pad",inert:qe||void 0,
children:[a(_k,{ctx:e},"background"),fn?a(wp,{step:fn},"repair"):null,a(zp.Provider,{value:C.current,children:mt}),ee?null:yi,!ee&&He&&xe&&Ce.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Xe,canMovePlayer:Ge},
"side"):null,!ee&&se?Je:null,He?null:a(rg,{ctx:e},"foot")]},"pad")]})})}s(RB,"StudioContents");var xie={id:W,name:"hermretro",register(e){Ch(e),yk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(Kk,{ctx:e}),"render")}),e.registerMany([{id:"page",area:vm,data:{
path:gs},render:s(()=>a(Jk,{ctx:e}),"render")},{id:"nav",area:Em,order:60,data:{codicon:"game",label:"HermRetro",path:gs}},{id:"open",area:wm,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>z.navigate(gs),"run")}}])}};export{xie as default};
