/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 9cf2f36552d1f7e4bd3441c186301658ce1b91fd4f30f857ae16feae264749ba
 * body: sha256 ee9416c8e3967b0ed98218e4db4ac200ba8e3d316e5079afa204ccc070236d8b
 */
var Fk=Object.defineProperty;var s=(e,t)=>Fk(e,"name",{value:t,configurable:!0});import{atom as ge,Button as j,Codicon as O,CopyButton as Va,Dialog as ht,DialogContent as gt,DialogFooter as Mt,DialogHeader as pt,DialogTitle as ft,host as F,Input as Qa,ListRow as am,MessageTextContent as bi,
PALETTE_AREA as lm,randomUuid as Xn,ROUTES_AREA as cm,SandboxedFrame as dm,ScrollArea as um,SegmentedControl as pm,SIDEBAR_NAV_AREA as fm,Tip as Tt,ToolsetConfigPanel as mm,useQuery as ve,useQueryClient as De,
useTheme as hm,useValue as se}from"@hermes/plugin-sdk";import{createContext as Gt,createElement as hB,memo as Lr,useCallback as Me,useContext as Ve,useEffect as I,useId as Ja,useLayoutEffect as pe,useMemo as ce,
useRef as D,useState as K,useSyncExternalStore as gm}from"react";import{Fragment as je,jsx as a,jsxs as f}from"react/jsx-runtime";var W="hermretro",fs="/hermretro",Nt="demo",vo={id:Nt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ne="hermretro",bm=`hermes plugins enable ${W}`,xm=`/settings?tab=plugins&agent=${W}&profi\
le=${Ne}`,ms=`/capabilities?tab=plugins&plugin=${W}`,Se="HermRetro";function Fr(e="accounts",t=Ne,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Fr,"providerSettings");function zk(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(zk,"createEv\
ents");var xi=zk(),hs=s((e,t)=>xi.on(e,t),"on"),Zn=s((e,t)=>xi.emit(e,t),"emit");function mn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(mn,"createRegistration");var xe=Object.freeze({asset:`plugin.${W}.asset`,asset_info:`plugin.${W}.asset_info`,asset_restore:`plugin.${W}.asset_restore`,assets:`plugin.${W}.assets`,benchmark:`plugin.${W}.benchmark`,benchmark_batch_delete:`\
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
ugin.${W}.status`,studio_profile:`plugin.${W}.studio_profile`}),ym=xe.asset,wm=xe.asset_info,vm=xe.asset_restore,km=xe.assets,Am=xe.benchmark,Sm=xe.benchmark_batch_delete,Em=xe.benchmark_compare,Cm=xe.
benchmark_cover,Km=xe.benchmark_export,Nm=xe.benchmark_keep,Rm=xe.benchmark_lineup_delete,Bm=xe.benchmark_lineup_save,Pm=xe.benchmark_play,Mm=xe.benchmark_prompt_delete,Tm=xe.benchmark_prompt_save,_m=xe.
benchmark_rate,Im=xe.benchmark_run,Xa=xe.benchmark_run_start,Dm=xe.benchmark_run_stop,Om=xe.benchmark_runs,Gm=xe.benchmark_setup_save,Lm=xe.benchmark_timeline,_d=xe.benchmark_transcript,Id=xe.build,Fm=xe.
build_restore,zm=xe.builds,Um=xe.capture_image,jm=xe.captures,gs=xe.device_install,Dd=xe.device_software,yi=xe.doctor,On=xe.first_run,qm=xe.game_build_status,Wm=xe.game_check_updates,ko=xe.game_contributions,
wi=xe.game_delete,Za=xe.game_go_back,$m=xe.game_image,er=xe.game_inspect,Zt=xe.game_install,Od=xe.game_jobs,Ao=xe.game_share,tr=xe.game_share_setup,Hm=xe.game_thumb,vi=xe.game_update,kB=xe.game_updates,
Ym=xe.games,nr=xe.install,Vm=xe.page_art,Gn=xe.player,el=xe.plugin_setting,tl=xe.presentations,Qm=xe.recorder,Jm=xe.releases,ki=xe.remove_tools,Xm=xe.reset,Gd=xe.reset_plan,Zm=xe.skins_folder,Ht=xe.status,
nl=xe.studio_profile;var Uk=mn(),So,jk=0,rl,lt=ge(0),Eo=ge(0),bs=new Map,rr=new Map;function eh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(eh,"newDiscovery");function xs(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(xs,"activeProfile");var en=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function Ee(){let e=en(),t=xs();
if(So?.connectionId!==e||So?.profile!==t){let n=So,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?bs.set(n.key,o):bs.delete(n.key)}So=
{connectionId:e,profile:t,key:r,id:++jk,stamp:Symbol(),discovery:eh(bs.get(r))},n&&rl?.(n)}return So}s(Ee,"routingVisit");var hn={get:Ee,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function th(e,t){rl=t;let n=Uk(e,()=>{let r=So;So=void 0,rl=void 0,bs.clear();for(let{pending:o}of rr.values())for(let i of o)i();rr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(Ee)),n.add(F.state.profile?.listen?.(Ee))}s(th,"watchRouting");var ct=s(()=>Ee().discovery,"currentRouting");function nh({owner:e=Ee(),rescan:t=!1}={}){if(e!==Ee())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=eh(null,t?0:r,n),rl?.(e),e.discovery}s(nh,"forgetRoute");var Ld=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),ol=s((e,t)=>Ld(t?.connectionId??
e.connectionId,at(t)??e.profile),"targetRouteKey"),sl=s((e,t)=>(rr.get(e)?.deletedAt??0)>t,"deletedAfter"),tn=s((e,t,n=0)=>!sl(ol(e,t),n),"routeStillPresent");async function Ai(e,t,n={},r,o=lt.get()){
let i=ol(e,t),l=s(()=>!sl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=rr.get(i)??{deletedAt:0,pending:new Set};rr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=At(t,Ht,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&rr.get(i)===c&&rr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Ai,"readRouteStatus");function At(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(At,"requestRoute");function rh(e,t){let n=Ee(),r=Ld(t?.connectionId??e.connectionId,at(t)??Ne),o=rr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=lt.get()+1,rr.set(r,o);let i=s(
(c,d)=>c?.route&&Ld(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of bs)i(d)&&bs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();lt.set(o.deletedAt)}s(rh,"forgetDeletedStudio");var Ln=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function oh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Eo.set(Eo.get()+1))}s(oh,"setAmbientStudio");function dt(){let{selection:e,ambientStudio:t}=ct();
return e?.profile===Ne?e:t||xs()===Ne?{route:null,profile:null}:null}s(dt,"studioTarget");var or=s(()=>dt()?.route?.connectionId??en(),"studioConnection"),sh=3e4;function at(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(at,"routeProfile");async function qk(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(at(o)===Ne)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(qk,"profileRoutes");async function*ih(e,t,n){
let r=lt.get(),o=new Set;for(;t();){let i=lt.get(),l=await qk(e,t),c=n?l.filter(d=>at(d)===Ne):l.filter(d=>(d?.profile??at(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=ol(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Ai(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:at(d),stillPresent:m,revision:r})}catch{}if(n&&!sl(u,r))return}}if(!c.some(d=>sl(ol(e,d),i)))return}}s(ih,"probeRoutes");async function Fd(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=Fd(e),"resume")}}s(Fd,"nextCandidate");function ah(e,t){return Fd(ih(e,t,!1))}s(ah,"findRoute");function lh(e,t){return Fd(ih(e,t,!0))}s(lh,"readStudioRoute");var il=ge(0),al=s(()=>il.set(il.get()+1),"toolsChanged"),Co=15e4;function Ko(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||at(e.route)===Ne))}s(Ko,"verifiedStudio");function ch(e){if(!Ko(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Ne:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===Ee()&&r===lt.get()&&d===ct(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>At(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Ai(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(ch,"returningStudio");var ul=Gt(()=>!0);function Ae(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ae,"describeRequestError");var dh=ge(
null);function ph(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:xs(),connectionId:en()}}s(ph,"backendTarget");async function zd(e,t,n,r,o=null,i=null){let l=ph(
o,i);return t===Ht?{...await Ai(e,o,n,r),profile:i,target:l}:{data:await At(o,t,n,r),profile:i,target:l}}s(zd,"requestBackend");function Yt(e,t={},n){let r=Ee(),o=r.discovery;return fh(r,o,()=>ct()===
o,e,t,n)}s(Yt,"callBackend");function uh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(uh,"keepFallbackProbe");async function Wk(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<sh)return;t.scannedAt=Date.now(),uh(t,ah(e,()=>ct()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){uh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(Wk,"discoverFallback");async function fh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Ne)try{return await zd(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ae(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await zd(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Ht&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ae(d).notLoaded||!n()||!t.selection?.route&&(await Wk(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await zd(e,r,o,i,u.route,u.profile)}catch(p){throw Ae(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(fh,"callDiscoveredBackend");async function $k(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await fh(e,t,n,Ht,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ne){let u=t.adoption??=
{first:lh(e,()=>ct()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Ne&&(t.scan=null,t.selection={route:p.route,profile:Ne}),t.selection.route===p.route))return{data:{...p.data,via_profile:Ne,doctorTarget:ph(p.route,Ne)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s($k,"fetchStatus");var nn=[W,"status"],No=[W,"doctor"],Hk=mn(),ll;
function Ud(e,t){return!t?.doctorTarget||tn(e,t.doctorTarget.route,t.routeRevision)}s(Ud,"statusTargetPresent");function cl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(cl,"statusMatchesSelection");function mh(e){th(e,n=>{ll?.cancelQueries(
{queryKey:nn,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Hk(e,()=>{ll=void 0}).add(lt.listen(()=>{ll?.invalidateQueries({queryKey:nn,predicate:s(({queryKey:n,state:r})=>!Ud(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(mh,"startBackend");function dl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(dl,"\
cancelQuery");async function Yk(e,t,n,r){let o=Ee();if(o.profile!==t||o.connectionId!==n)return dl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ct()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await $k(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(Yk,"fetchStatusForQuery");async function Ro(e,t,n){
if(!t())return dl(e),null;try{let r=await n();return t()?r:null}finally{t()||dl(e)}}s(Ro,"fetchWhileCurrent");async function Vk(e,t){if(e?.route)return F.requestProfile(e.route,yi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Ro(t,()=>e.profile===xs()&&e.connectionId===en(),()=>F.request(yi,{},6e4))}s(Vk,"fetchDoctor");function jd(e,t=xs()){let n=e?.doctorTarget;return{queryKey:[
...No,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>Vk(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(jd,"doctorQueryOptions");function Qk(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:nn}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(Qk,"lastStatus");function hh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=De();I(()=>{ll=l},[l]);let c=se(F.state.gateway);se(F.state.connectionId??dh),se(F.state.
profile??dh),se(lt);let d=Ee(),{connectionId:u,profile:p}=d,m=se(F.state.focusedSessionId),h=c==="open",g=s(()=>d===Ee(),"isCurrentGateway"),b=[...nn,m??null,p,u];o&&b.push(o.key);let y=ve({queryKey:b,
queryFn:s(M=>Yk(M,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(M=>e?4e3:o&&M.state?.data?.ok&&!M.state.error?Co:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>Qk(l,p,u,o),"placeholderD\
ata"),retry:!1}),x=y.data,S=!!x?.ok,v=x?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&Ud(d,x)&&(!v||cl(d,v)&&(x.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&Ud(d,x)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&S&&!y.isError&&!x.restart_needed&&x.engine?.present&&x.engine.verified&&x.engine.identity?o.operation:null,E=jd(y.data,p),R=l.getQueryState?.(E.queryKey),C=R?.status==="erro\
r"||R?.data&&(!R.data.ok||R.data.missing_required?.length!==0),B={...ve({...E,enabled:n&&r&&(!w||t||!!C)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
U="checking";return h?i?U="checking":y.isError?U=Ae(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?U="error":S&&(!o||k&&cl(d,v))&&(U="ok"):U="offline",{backend:U,canOpenPlayer:A,connected:h,
doctor:B,gateway:c,isCurrentGateway:g,status:y,statusKey:b}}s(hh,"useBackend");async function _t(e,t={},n){let r=ct().selection?.route;return At(r,e,t,n)}s(_t,"callStudio");function pl(e,t){let n=Ee();
return r=>n!==Ee()||!t()?(dl(r),null):_t(Gn,{id:e},3e4)}s(pl,"studioPlayerRequest");async function qd(e=_t,{catalog:t=!1}={}){let n=await e(Ym,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(qd,"readGamesShelf");async function ye(e,t={},n,r){let o=dt();if(!o)throw new Ln;return At(o.route,e,t,n,r)}s(
ye,"callStudioOnly");function Qe(e,t){let{message:n,notLoaded:r}=Ae(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(Qe,"studioEr\
ror");function Je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Je,"stored");function Be(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Be,"remember");var Si=null;function gh(e){return Si=e,()=>{Si===e&&(Si=null)}}s(gh,"lendGo");async function $d(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s($d,"insertText");
async function Jk(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await $d(t,n))return!0}return!1}s(Jk,"insertWhenMount\
ed");var Wd=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Xk(e,t,{fresh:n=!1,target:r=dt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await $d(null,t)){Wd();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await $d(c,t)){Wd();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await Jk(e,"new",t,o)){Wd();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(Xk,"\
sendPromptToChat");var Lt=s(e=>!!e&&e.id!==Nt&&e.source!==!0,"chatless");function Vt(e,t,n=null,r=()=>!0){if(r()){if(t.id===Nt)return n?Xk(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Lt(t)){if(n&&Zn("g\
ames.chatPromptRequested",{game:t,prompt:n}),Si){Si("build",t.id);return}Be(e,"page","build")&&Be(e,"buildSelected",t.id),F.navigate(fs)}}}s(Vt,"openGameChat");var sr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ir=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function ar(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...sr,["ultra","Ultra","Maximum reasoning"]]:sr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(ar,"effort\
Levels");var Bo=s(e=>sr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function xt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(xt,"modelName");
var ys=s(e=>{let{name:t,tags:n}=xt(e);return[t,...n].join(" ")},"modelTitle"),Hd=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function zr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(zr,
"providerMarks");var Zk={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},eA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},tA=new Map(Object.entries(eA).flatMap(([e,t])=>t.map(n=>[n,e]))),bh=s(e=>Zk[tA.get(String(e??"").toLowerCase())]??null,"providerBrand");var nA=[`${W}-session`,"page-art"];function Po(e=null){let{data:t}=ve({queryKey:nA,queryFn:s(()=>e(Vm,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Po,"usePageArt");function xh(e){let t=Po()?.logos,n=bh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(xh,"useProvider\
Logo");function rn({slug:e,letters:t,className:n,fallback:r}){let o=xh(e),i=hm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(rn,"ProviderMark");var Mo="*starred",lr=s((e,t)=>`${e}:${t}`,"starKey");function yh(e,t,n,r){return ce(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||xt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Mo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(lr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(yh,"useModelRows");function wh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Mo,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(rn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(wh,"ProviderRail");function rA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=xt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(rn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(rA,"ModelRow");function vh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(x=>i(x.target.value),"onChange"),onKeyDown:s(x=>{x.key==="Ente\
r"&&y&&!(u&&!c(y))&&(x.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(S=>a(rA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:m,onStar:h,row:S,starred:p.has(lr(S.provider,S.model)),withProvider:b},lr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(vh,"ModelList");
var ws=s(e=>()=>{e(),F.navigate?.(Fr("accounts",void 0,or()))},"connectProvider");function Ei(e){let[t,n]=K(()=>{let o=Je(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Be(e,"buildModelStars",[...i])},
"toggle")]}s(Ei,"useModelStars");function Ci(e,t,n=null){let[r,o]=K(null),[i,l]=K(""),c=r===Mo||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=yh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(Ci,"useModelBrowse");function oA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Mo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(oA,"listHead");function sA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Mo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(sA,"\
listEmpty");function Ki({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:S,needle:v,openTab:A,query:k,setQuery:w}=e,E=t.find(R=>R.slug===x)??null;return[a(wh,{marks:n,onConnect:d,onTab:A,providers:t,tab:v?null:x},"rail"),a(vh,{empty:sA(e,p,m,h),full:y,groups:S,
head:oA(e,E,g,u),many:b,marks:n,onChoose:c,onStar:s(R=>o(lr(R.provider,R.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&x===Mo},"list")]}s(
Ki,"ModelBrowser");var kh=5e3,Ah="modelCatalogs",iA=4,Yd=new Map,Vd=null,Ni=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),fl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Qd=s((e,t)=>fl(e).find(n=>n?.slug===
t.slug),"rowOf");function Jd(e){Vd=e??null,Yd.clear()}s(Jd,"keepCatalogs");function Sh(){let e=Je(Vd,Ah);return Array.isArray(e)?e.filter(Array.isArray):[]}s(Sh,"saved");var Eh=s(e=>Yd.get(e)??{providers:Sh().
find(([t])=>t===e)?.[1]},"settledOn");function Ch(e,t){let n=Ni(e),r=Ni(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Ch,"keepListed");function aA(e,t){let n=Eh(e),r=fl(t).map(o=>o.total_models>Ni(o).length?Ch(Qd(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));Yd.set(e,{providers:r}),Be(Vd,Ah,[...Sh().filter(([o])=>o!==e).slice(1-iA),[e,r]])}s(aA,"settle");var lA=s((e,t)=>fl(
t).length?{...t,providers:t.providers.map(n=>Ch(Qd(e,n),n))}:t,"keepModels"),cA=s((e,t)=>fl(t).some(n=>Ni(Qd(e,n)).some(r=>!Ni(n).includes(r))),"leavesOut");function Ri(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:Eh(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<kh;return h&&!g&&!cA(p.first,m)?(i?.promise===l&&o()&&aA(c,m),{answer:m,source:c,since:null}):{answer:lA(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?kh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Ri,"catalogRead");var ml=new Set(["openai-codex","openai-api"]),Ur=s((e,t)=>ml.has(e)&&t?.fast===!0,"hasFastMode"),vs=s((e,t)=>({model:t.model,provider:t.provider,...e&&!Ur(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function hl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(hl,"confirmedProvider");function Xd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=hl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(Xd,"allowedDraft");function Zd(e,t){if(!dt()||!e?.latest()||e.owner!==Ee()||e.source!==or()||e.revision!==lt.get()||e.studio!==Eo.get()||!Xd(e,t))throw new Error("Choose \
an available studio model.")}s(Zd,"requireDraftRoute");function Bi(e,t){let n=D(t);n.current=t,I(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Bi,"useModelReturn");var eu=0,Kh=ge(0);function tu(e,t){let n=ce(()=>ge(++eu),
[e,t]);return Bi(!0,()=>n.set(++eu)),pe(()=>()=>n.set(++eu),[n]),n}s(tu,"useDraftCatalogVisit");function To(e,t=!0,n=Kh){let r=se(hn),o=se(F.state.gateway),i=se(lt),l=se(Eo),c=dt(),d=or(),u=De(),p=se(
n),m=[W,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&or()===d&&Ee()===r&&lt.get()===i&&Eo.get()===l,"current"),b=Ri(u,m,()=>d,()=>ye("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>Ro(A,g,b.queryFn),"queryFn"),x=ve({...b,select:e?b.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Bi(h&&
n===Kh,()=>x.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(m)?.dataUpdateCount,v=ce(()=>{if(e)return x.data;if(x.isError||x.isPending||!x.data||!c)return null;let A=s((w,E)=>({...w,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let R=u.getQueryState?.(m);return!u.getQueryState||R?.status==="success"&&R.fetchStatus==="idle"&&!R.isInvalidated&&R.dataUpdateCount===E},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(m);return!g()||!w?.
data?null:A(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...A(x.data,S),afterInstall:k}},[e,x.data,x.isError,x.isPending,c,r,i,l,d,S,n,p]);return{...x,data:v}}s(To,"useModel\
Options");var Rh="buildModel",nu=ge({saves:0,unsaved:null});function gl(e){let t=Je(e,Rh);return t&&typeof t=="object"?t:{}}s(gl,"savedDraftModel");function bl(e,t){nu.set({saves:nu.get().saves+1,unsaved:Be(e,Rh,
t)?null:t})}s(bl,"saveDraftModel");var dA=s((e,t)=>!e||!ir(e)&&ar(e).some(([n])=>n===t),"effortAllowed");function Nh({effort:e,...t},n){return e&&dA(n,e)?{...t,effort:e}:t}s(Nh,"withEffort");var _o=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Pi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),ru=s((e,t,n)=>Pi(e,t)?.capabilities?.[n]??null,"modelCaps"),Mi=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function xl(e,t){let{unsaved:n}=se(nu),r=To(null,t,e.modelVisit),o=n??gl(e),i=o.provider||o.model?o:r.data,l=Xd(r.data,i)?i:null,c=_o(r.data),d=ru(c,l?.provider,
l?.model),u=Nh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Mi(m,r)||bl(e,Nh(m,ru(c,m.provider,m.model)))},"update"),r]}s(xl,"useDraftPick");
function yl(e){let[t,n,r]=xl(e,!0),o=ce(()=>_o(r.data),[r.data]),i=Pi(o,t.provider)?.slug??t.provider,l=ru(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:Ur(i,l),effortOpen:Mi(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...vs(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(yl,"useNewChatModel");var Bh="buildStartWith",jr=ge(!1),ou=null,Ph=null;function su(e){Ph=e}s(su,"setStartPlanListener");function iu(e){ou=e??null;try{jr.set(ou?.storage?.get(Bh,null)==="plan")}catch{}}s(iu,"restoreStartPl\
an");function au(){let e=s(t=>{jr.set(t),Be(ou,Bh,t?"plan":"build"),Ph?.(t)},"choose");return[se(jr),e]}s(au,"useStartPlan");async function Ti(e,t){let n=await e(qm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Ti,"readGameBuildStatus");async function cr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await _t(Um,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Qe(n,"save screenshots")}}}s(cr,"saveCapture");function uA(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(uA,"annotationText");async function _i(e,t,n,r=()=>!0){if(!t||Lt(t)||!r())return;let{path:o,failure:i}=await cr(t,typeof n.image=="string"?n.image:"");r()&&(await Vt(e,t,uA(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(_i,"annotateGame");async function Ii(e,t,n,r=()=>!0){if(!t||Lt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await cr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Vt(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Ii,"askAboutGame");var Ft=ge(null),ks=new Set,Di=new Map;function wl(e,t=()=>{}){let n=[...ks].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(wl,"afterSaves");var It=s((e,t=()=>{})=>{if(Ft.get()!==e&&!Di.has(e)){let n=s(o=>()=>{Di.delete(e),o()},
"settled"),r=wl(n(()=>Ft.set(e)),n(t));r&&Di.set(e,r)}},"claimLive"),gn=s(e=>{Di.get(e)?.(),Di.delete(e),Ft.get()===e&&Ft.set(null)},"releaseLive"),As=s((e,t)=>Ft.get()===e?wl(t):t(),"leaveLive");var pA=ge(null),kl="emulatorGame";function Mh(e){let t=Je(e,kl);return typeof t=="string"&&t?t:null}s(Mh,"pickedGame");function Th({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=D(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return pe(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(Th,"useMountedGame");function Oi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Oi,"playerBackend");var vl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function lu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=De(),c=D(null),d=D(!1),u=D(null),p=Ee(),m=ct().selection,h=Oi(p,m),g=n.data?.routeRevision??0,b=e==="ok",y=b&&t()&&tn(p,h.route,g),x=b||e==="checking",S=c.current,v=S&&tn(S.owner,S.route,S.revision),
A=v&&S.key===h.key,k=A||v&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,w=v&&(x&&S.owner===p||(m?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
E=y?{...h,owner:p,revision:g,frameKey:k?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(x||e==="failed")&&w?S:null,R=y;pe(()=>(c.current=E,d.current=R,()=>{d.current=!1}),[E,R]);let C=se(Ft),
N=C==="page",B=D(null),U=se(i?.mountedGame??pA),M=!R&&!!(E&&N&&B.current),P=!R&&!!(E&&o==="build"&&i&&(U||u.current===i));pe(()=>{u.current=P?i:null},[P,i]);let T=s(()=>!!(E&&p===Ee()&&c.current?.token===
E.token&&tn(E.owner,E.route,E.revision)),"stillCurrent"),z=s(()=>Oi(p,ct().selection).key===E.key,"onServingBackend"),L=D(null);pe(()=>{L.current=()=>d.current&&T()&&t()&&z()});let G=E?.token,q=Me(()=>!!(G&&
p===Ee()&&G===c.current?.token&&L.current?.()),[p,G]),Y=s(()=>{if(!T()||!vl(E,c.current))return!1;let V=F.state.focusedSessionId.get()??null,Q=l.getQueryData([...nn,V,p.profile,p.connectionId,...r.slice(
5)]);return Q?.routeVisit!==p.stamp||vl(E,Oi(p,Q.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:N,frameRef:B,buildFrame:U,retainingEmulator:M,retainingBuild:P,canUseBackend:q,actionsReady:R,
canMovePlayer:s(()=>Y()&&vl(E,Oi(p,ct().selection)),"canMovePlayer"),readMetadata:s((V,Q)=>Ro(V,Y,()=>Q((te,re)=>{let oe=Oi(p,ct().selection),de=vl(E,oe)?oe.route:E.route;return At(de,te,re)})),"readM\
etadata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}s(lu,"usePlayerContinuity");var Io=ge({});function cu({gameId:e,...t}){Io.set({...Io.get(),[e]:t})}s(cu,"notePresented");function _h(e=null,t=void 0){let n=ge(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ye(
tl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ae(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Io.get(),since:n,
capture:o,startedChat:e}}s(_h,"selectionState");async function Al(e,t){let n=_h(e,t);return await n.capture(),n}s(Al,"playerSelection");function du(){let e=ge(_h()),t=ge(null),n=null,r=s(i=>As(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Al():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(du,"createBuildPlayerVisit");var wt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),zt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),IM=Object.freeze(["full","screen","device"]),DM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Do=160,Sn=144,Ih=850/1440,Dh=.621177;var qr=Object.freeze(["fit",2,3,4]),Sl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),fA=s(e=>({width:Do*e,height:Sn*e}),"screenAt"),mA=s(e=>{let t=Do*e/Dh;return{width:t,height:t/Ih}},"deviceAt");function hA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(hA,"largestStep");function Oh(e,t,n){let r=e==="device"?mA:fA,o=hA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:qr.filter(l=>l==="fit"||l<=o)}}s(Oh,"playerSize");var Fh="inlinePlayer",Gh={view:"screen",scale:"fit",finish:"",panel:!1},uu=ge(null);function zh(e){let t={...Gh,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:qr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Gh.finish,panel:t.panel===!0}}s(zh,"clean");var Lh=s(e=>uu.get()??zh(e.storage.get(Fh,null)),"current");function Gi(e){
let t=se(uu)??Lh(e),n=Me(r=>{let o=zh({...Lh(e),...r});e.storage.set(Fh,o),uu.set(o)},[]);return[t,n]}s(Gi,"usePlayerPrefs");var El=new Map,Li;function gA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Li??=new IntersectionObserver(n=>{for(let r of n)El.get(r.target)?.(r.isIntersecting)}),El.set(e,t),Li.
observe(e),()=>{El.delete(e),Li.unobserve(e),El.size||(Li.disconnect(),Li=null)}}s(gA,"observe");function Oo(e=!0){let t=D(null),[n,r]=K(!1);return I(()=>e&&t.current?gA(t.current,r):void 0,[e]),[t,n]}
s(Oo,"useOnScreen");var bA={get:s(()=>null,"get")};function Uh(e,t){let n=se(F.state.profile??bA),r=ct().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ve({queryKey:[W,"gameImage",r,i,o],queryFn:s(async()=>{let c=await _t(
$m,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(Uh,"useGameImageQuery");function on(e,t){return Uh(e,t).image}s(on,"useGameImage");function dr(e){let[t,n]=Oo(!!e?.imageVersion),{image:r,pending:o}=Uh(
e,n);return[t,r,o]}s(dr,"useVisibleGameImage");function Go({game:e,...t}){let[n,r,o]=dr(e);return a(Dt,{...t,image:r,imageRef:n,pending:o})}s(Go,"Cartridge");function Dt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=D(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(Dt,"CartridgeButton");var pu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ss(e){return`Build ${pu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ss,"buildPrompt");function fu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[W,"games",t.profile,t.scope,t.key]:[W,"games",o,i],u=ct(),p=s((R,C)=>t?
Ro(R,()=>t.current(u),()=>C(t.request)):l(R,C),"read"),m=JSON.stringify(d),[h,g]=K(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let b=s(R=>({enabled:(e||!!t)&&R,refetchInterval:R?C=>t&&C.state?.data&&
!C.state.error?Co:3e4:!1,refetchOnWindowFocus:R,staleTime:2e3,retry:!1}),"rules"),y=ve({...b(n),queryKey:[...d,"catalog"],queryFn:s(R=>p(R,C=>qd(C,{catalog:!0})),"queryFn")}),x=ve({...b(r&&!n),queryKey:d,
queryFn:s(R=>p(R,qd),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&x.data?{...y,data:x.data}:y,v=Array.isArray(x.data?.games)?x.data.games:[],A=(x.data??y.data)?.demo,k={...vo,
...A&&typeof A=="object"?A:{},id:Nt},w=h?.scope===m&&h.id===c?y.data?.games.find(R=>R.id===c):null;return{games:x,demo:k,gameList:v,shelf:n?S:x,catalogPick:w,seedPlay:s(R=>g({id:R,scope:m}),"seedPlay")}}
s(fu,"useGamesShelf");function St(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(St,"formatBytes");function jh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(jh,"ago");function mu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=D(n);i.current=n,I(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(mu,"useVisibleInterval");function En(e,t=1e3){let[n,r]=K(()=>Date.now());return mu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(En,"useNow");function Es(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Es,"spanWords");function Fi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Fi,"clock");function Cs(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Cs,"timeOfDay");function Ks({since:e}){let t=En(!!e);return e?Fi(t-e):""}s(Ks,"Elapsed");var Cl={gbstudio:"GB Studio",gbdk:"GBDK"},Ns={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function hu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Cl[e.kind]??e.kind??null:null,e.rom?.size?St(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${jh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(hu,"gameMeta");function gu(e){return`The last build of ${pu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(gu,"fixPrompt");function bu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=De();I(()=>hs("games.removed",l=>{let c={queryKey:[W,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[W,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(bu,"useRemovedGames");var xu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Le="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var bn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ot({ctx:e,href:t,children:n,variant:r="link"}){return f(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(Ot,"ExternalLink");function qh({command:e}){return f("div",{style:{...xu.row,gap:4},children:[a("code",{className:"font-mono",style:xu.code,children:e}),a(Va,{appearance:"icon",label:"Copy command",
text:e})]})}s(qh,"CommandLine");async function sn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(sn,
"revealOrCopy");function Wh({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ot,{ctx:e,href:bn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Wh,"Footer");function Rs({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Rs,"PageHead");function Bs({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=K(!1);return a(Tt,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Bs,"AsyncButton");function Cn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Cn,"Lede");function zi({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(zi,
"Small");var $h="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function ot({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:$h,pathLength:100}),a("path",{className:"run",d:$h,pathLength:100})]}),a("span",{children:e})]})}
s(ot,"Working");function Kl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Kl,"playableSha");function xA(e){return e?.web?.buildId??Kl(e)}s(xA,"playableIdentity");function Lo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=xA(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Lo,"playableUpdate");function Yh(e,t){return t?.isError?Ae(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Qe(t.error,"run the player"):e?.
id===Nt&&t?.data?.error?String(t.data.error):null}s(Yh,"playerFailure");function Kn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Yh(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Kn,"PlayerNotice");function Hh({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(ot,{children:`Starting the player for ${e.title}…`})})}s(Hh,"Starting");
var yA=8e3;function wA(e,t){let[n,r]=K(null);return I(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),yA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(wA,"useFrameShown");function Nn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=wA(c??null,o),g=null;if(e){let b=n?.data;Yh(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Cn,{children:b.error}),Lt(e)?null:a(Bs,{icon:"comme\
nt-discussion",run:s(()=>Vt(u,e,Ss(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(Hh,{game:e},"starting"),a(dm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Hh,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(ot,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Nn,"PlayerStage");function ur({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Cn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(j,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(ur,"PlayerAway");var Ms=ge(new Map),Ps=null;function Vh(e){return se(Ms).get(e)??{}}s(Vh,"useInstallation");function Qh(e,t){pe(()=>{if(t)return Ps=e,()=>{Ps===e&&(Ps=null)}},[e,t])}s(Qh,"usePlayingRequest");function yu(e,t){
Ms.set(new Map(Ms.get()).set(e,t))}s(yu,"update");function wu(e,t){return Ms.get().get(e)?.pending?!1:(yu(e,{pending:t,held:null,saving:[]}),!0)}s(wu,"restoreSwap");async function vu(e,t){let n=Ms.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Ps?.id===e?Ps:null,o=r?[...ks].map(l=>l()).filter(Boolean):[];if(yu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Ui(e,t,!1),"Could not save the game. Try again."}s(vu,"holdForSwap");function Ui(e,t,n){let r=Ms.get().get(e);if(r?.pending===t){if(!n&&r.held===Ps)for(let o of r.
saving)o.resume();yu(e,{revision:n?t:r.revision})}}s(Ui,"finishSwap");var Jh=0,Ts=Gt(!0),pr=Gt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Xh=ge(null),eg=ge(null),tg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function vA(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||tg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>At(i.route,Gn,c,d),"queryFn")}).catch(()=>{})}s(vA,"recoverOpen");function ku(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[W,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:tg(l)+ +(l.state.fetchStatus!=="idle")}]));eg.set({target:t,isCurrent:n,attempts:i})}s(ku,"recoverPlayerOpens");function Zh(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Zh,"unavailable");function Fo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=Ve(Ts),{revision:p,
pending:m,held:h}=Vh(t),g=u&&d&&!m,b=De(),y=se(eg);se(F.state.connectionId??Xh),se(F.state.profile??Xh);let x=Ee(),[S,v]=K(null),[A,k]=K(()=>({target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:Zh(
o,null),key:++Jh})),[w,E]=K(null),R=S?.key===A.key?S:null,C=Zh(o,R),N=l&&g?Lo(o,R):null,B=A.visit!==x&&(!R||c===null&&A.visit.connectionId!==x.connectionId),U=A.id===t&&A.revision!==p,M=U||B||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==C||N&&N!==A.build,P=M&&!U&&r&&!!R&&w!==A.key,T=M&&!P?{target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:C,build:N,key:++Jh}:A;T!==A&&k(T),I(
()=>{P&&wl(()=>E(A.key))},[P,A.key,c,t,n,N]);let z=ce(()=>[W,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),L=ve({queryKey:z,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),G=m&&T!==h?{isPending:!0}:L,{url:q,buildId:Y,romSha256:H,builtAt:ae}=G.data??{};return Qh(T,r&&!!q),I(()=>{if(!r||!g||!y)return;let V=b.getQueryCache().find({queryKey:z,exact:!0}),Q=y.attempts.
get(V);Q&&(y.attempts.delete(V),vA(b,V,T.id,Q,y))},[r,g,y,b,z,T.id]),I(()=>{r&&q&&v({key:T.key,url:q,buildId:Y,romSha256:H,builtAt:ae})},[T.key,r,q,Y,H,ae]),{player:G,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(Fo,"usePlayerQuery");function Nl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Nl,"backgroundOf");var kA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,AA=/^#[0-9a-f]{6}$/i;var Wr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ji=s(e=>typeof e=="string"&&e.length<=4e6&&kA.test(e)?e:"","cleanImage"),ng=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&AA.test(t)):null,"cleanColors");function rg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Wr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Wr(
n,600)]))}s(rg,"cleanMetadata");function SA(e,t){let n=ng(e?.colors),r=ng(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Wr(e?.id,200),name:Wr(e?.name,120),role:Wr(e?.role,40),
metadata:rg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ji(e?.image)}}s(SA,"cleanMark");var Au=s(e=>Array.isArray(e)?e.slice(0,20).map(SA).filter(t=>t.id):[],"cleanMarks");function og(e){
return{target:{name:Wr(e?.target?.name,120),role:Wr(e?.target?.role,40),metadata:rg(e?.target?.metadata)},note:Wr(e?.note,2e3),image:ji(e?.image)}}s(og,"cleanNote");var sg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},ig={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},ag=s(e=>Object.hasOwn(ig,e)?ig[e]:e.length===1?e.toUpperCase():e,"cap"),EA=new Set(["shift","control","alt","meta","tab","escape"]);function Su(e){
let t=new Map;for(let[r,o]of Object.entries(sg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!EA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(sg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(ag(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Su,"bindingsFor");var lg=Su(),qi=lg.buttons;function cg(e,t=lg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?ag(n):null}
s(cg,"gameKey");var KA="input, textarea, select, [contenteditable]",NA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",RA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",dg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),BA=2500;function PA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Nl(e.parentElement,getComputedStyle).css,ink:t.color}}s(PA,"appColours");function MA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(MA,"themeCss");function Eu(e,t){let n=e.target;return!cg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(KA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(NA):!e.key.startsWith("Arrow")||!n?.closest?.(RA)}s(Eu,"forwardsGameKey");function Fn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=K(!1),[
d,u]=K(dg),[p,m]=K([]),h=D(new Map),g=D(0),b=D({}),y=D(),x=D(!o),S=D(!1),v=D(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let A=Me(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=Me((T,z={})=>A({cs:"cmd",...z,type:T}),[]),w=Me(()=>k(b.current.visible?wt.RELEASE:wt.HOLD),[]),E=D(""),R=Me(T=>{let z=t.current?MA(PA(t.current)):"";z&&!(T&&z===E.current)&&(E.current=z,k(wt.THEME,
{css:z}))},[]),C=Me(()=>{for(let{key:T,code:z}of v.current.values())k(wt.KEY,{key:T,code:z,down:!1});v.current.clear()},[]),N=Me(()=>{y.current=void 0,u(dg),m([]),v.current.clear(),S.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);I(N,[i,N]),I(()=>{if(!o)return;let T=s(z=>{x.current=!!(o.current&&z.target&&o.current.contains(z.target)),x.current||C()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let B=Me((T,z,L=BA)=>new Promise(G=>{let q=++g.
current;h.current.set(q,(Y=z)=>G(Y)),k(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),G(z))},L)}),[]);I(()=>{let T=s((G,q)=>{let Y=h.current.get(G);Y&&(h.current.delete(G),Y(q))},"\
answer"),z={[zt.LISTENING]:G=>{N(),S.current=G.saves===!0,w(),R(!1)},[zt.FOCUS]:G=>c(!!G.value),[zt.SNAP]:G=>T(G.id,ji(G.url)),[zt.STATE]:G=>{R(!1),y.current=Su(G.controls),u({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!G.paused,muted:!!G.muted,annotating:!!G.annotating,recording:!!G.recording})},[zt.MARKS]:G=>m(Au(G.marks)),[zt.TAKEN]:G=>T(G.id,{image:ji(G.image),marks:Au(G.marks)}),
[zt.FLUSHED]:G=>T(G.id,G.kept===!0),[zt.NOTE]:G=>{b.current.onAnnotate?.(og(G))},[zt.LOG]:G=>G.level==="error"&&console.warn("[Chromatic player]",String(G.text??"").slice(0,500))},L=s(G=>{let q=t.current,
Y=G.data;q&&G.source===q.contentWindow&&Y&&typeof Y=="object"&&z[Y.cs]?.(Y)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),I(()=>{if(!n)return;
let T=s(z=>{let L=z.type==="keydown",G=z.code||z.key,q=v.current.get(G);if(!L&&q){v.current.delete(G),k(wt.KEY,{...q,down:!1});return}!t.current||!x.current||!Eu(z,y.current)||(z.preventDefault(),z.repeat||
(L&&v.current.set(G,{key:z.key,code:z.code}),k(wt.KEY,{key:z.key,code:z.code,down:L})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",C),C()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
R(!0);let T=new MutationObserver(()=>R(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
I(w,[n,i]),I(()=>{let T=s(()=>S.current?{kept:B(wt.FLUSH,!1),resume:s(()=>k(wt.RESUME),"resume")}:null,"save");return ks.add(T),()=>ks.delete(T)},[]);let U=Me(T=>k(wt.PRESS,{action:T}),[]),M=Me(()=>B(
wt.SNAP,""),[]),P=Me(()=>B(wt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:U},marks:p,snap:M,send:k,press:U,takeMarks:P}}s(Fn,"usePlayerBridge");function ug(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(ug,"shrinkFrame");function pg({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=K(null),u=D(null),p=D(new Set),m=De();return pe(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,b,y=s(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=s(async v=>{
if(!y(v))return;let A=await i(),k=y(v)?await ug(A):"";if(y(v)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await _t(Hm,{id:r,png:k}),m.invalidateQueries({queryKey:[W,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ae(w).message)}}},"capture"),S=s(()=>{let v=++g;b?.(),y(v)&&h.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(v)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",S),S(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,m,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}s(
pg,"useTitleScreen");function Cu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:y,
readMetadata:x,returning:S,retainingBuild:v,retainingEmulator:A,running:k}){let w=g==="emulator",[E,R]=K(()=>({id:Mh(o),reload:0})),[C,N]=K(!1),[B,U]=K(null),[M,P]=K(!1),T=!!(E.id&&E.id!==Nt),z=e&&T,L=ve(
{queryKey:[W,"gameBuildStatus",c,E.id,m],queryFn:s(Ie=>x(Ie,Ze=>Ti(Ze,E.id)),"queryFn"),enabled:z,refetchInterval:z&&w&&b?5e3:!1,refetchOnWindowFocus:w&&b,retry:!1}),G=L.data?.game,{games:q,shelf:Y,demo:H,
gameList:ae,catalogPick:V,seedPlay:Q}=fu({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:E.
id});bu({emulator:A?E.id:null,inline:v?t:null,refetchBuild:L.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let te=Y.isError?Qe(Y.error,"list your games"):null,re=ae.find(Ie=>Ie.id===E.id),oe=L.data?.
code==="NO_GAME"&&!L.isFetching&&!L.isError,de=T&&(k||A)&&oe,ie=de||E.id===Nt||!E.id?H:G?{...V??re,...G}:V??re??null,_=Th({frameRef:b?i:null,target:y,profile:c,selection:E,game:ie}),X=_?null:L.isError?
Qe(L.error,"read the game build"):te;I(()=>{de&&(R(Ie=>({id:null,reload:Ie.reload})),Be(o,kl,null))},[de,E.id]),I(()=>{w&&_&&N(!0)},[w,_?.id]),I(()=>{w&&k&&p===null&&It("page")},[w,k,p]),I(()=>()=>gn(
"page"),[]);let{player:ee,opened:ke}=Fo({id:_?.id??null,reload:E.reload,game:G,queryFn:pl(_?.id,()=>!!ie&&n()),enabled:(k||A)&&C&&!!_&&b,canRequest:e&&!!ie,target:y}),fe=D(null),Fe=Lo(L.isError?null:G,
ee.data),he=!!(b&&Fe&&B!==Fe),Re=k&&!l&&(C||w),le=(Re||A)&&b&&_&&ee.data?.url&&!ee.isError&&!ee.data.error?`${ke}:${ee.data.url}`:null,ue=!!(Re||le)&&b&&w,ze=Fn({ctx:o,frameKey:le,frameRef:i,onAnnotate:s(
Ie=>_i(o,_,Ie,r),"onAnnotate"),visible:ue&&!h}),$e=s(()=>Ii(o,_,ze.snap,r),"ask"),He=L.isError?null:G,Ye=on(He,e&&w&&b),ne=e&&w&&b&&He?.id===_?.id&&Ye&&!Ye.thumb?He?.id:null,be=ue&&ze.frame.ready&&!ze.
frame.paused,_e=pg({ctx:o,frameKey:le,frameRef:i,gameId:ne,playing:be,snap:ze.snap,canUseBackend:r});return{ask:$e,bridge:ze,capturesOpen:M,currentBuild:Fe,frameKey:le,game:_,gameError:X,gameList:ae,games:q,
libraryError:te,onEmulator:w,onFrameLoad:_e,play:s(Ie=>{As("page",()=>{Q(Ie),R(Ze=>({id:Ie,reload:Ze.reload+1})),Be(o,kl,Ie)}),d("emulator")},"play"),player:ee,playerVisible:ue,rebuilt:he,selected:ie,
setCapturesOpen:P,setDismissed:U,setEmu:R,shelf:Y,showPlayerStage:Re,stageRef:fe}}s(Cu,"useStudioEmulator");var fg="96px",mg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${Le};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${J};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${Le};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${Le};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
-ui-yellow)}`,hg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,gg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${fg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${fg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,bg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var _s=[],Ku=new Set,xg=s(()=>{for(let e of Ku)e()},"changed");function Nu(){return _s.length?_s[_s.length-1].id:null}s(Nu,"wantedBackground");function yg(e){return Ku.add(e),()=>Ku.delete(e)}s(yg,"on\
BackgroundChange");function $r({id:e}){return pe(()=>{let t={id:e};return _s.push(t),xg(),()=>{_s.splice(_s.indexOf(t),1),xg()}},[e]),null}s($r,"Background");function TA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(TA,"noProviderReady");function wg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!TA(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ne} profile yet.`}),` ${Se} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ne}\
.`]}),f(j,{onClick:s(()=>F.navigate?.(Fr("accounts",void 0,or())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(wg,"ProviderNoti\
ce");function vg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ne,t.installation,t.session])}s(vg,"studioWorkspace");function Hr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Hr,"workspaceKey");function kg(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Je(e,t);if(n==null)continue;let r=Hr(e,t);Be(e,r,n)&&Be(e,
t,null)}}s(kg,"restoreWorkspace");var Wi=new Map;function Ag(e){Wi.clear(),iu(e),su(t=>{for(let n of Wi.values())n.value.get().idea||n.edit({plan:t})})}s(Ag,"registerDrafts");function Sg(e){let t=Hr(e,"buildNewGame");if(!Wi.has(t)){let n=Je(
e,t),r=ge({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:jr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Be(e,t,c.idea||c.plan!==jr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:jr.get()})},"clear");Wi.set(t,{value:r,starting:ge(!1),edit:o,clear:i})}return Wi.get(t)}s(Sg,"newGameDraft");var _A=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Rl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Sg(e),m=se(c),h=m.idea,g=m.plan?"plan":"build",b=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),x=se(d),S=D(null);pe(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),pe(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:w,end:E,direction:R}=t.current;t.current=null,k.focus(),k.setSelectionRange(
w,E,R)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g===
"build"?"plan":"build";y(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:s(k=>b(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||x||l||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a(wg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:_A.map(k=>f("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Rl,"BuildNewGame");function IA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(IA,"createSlots");var Ru=IA();
function Yr({name:e,props:t={},slots:n=Ru}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Yr,"Slot");var an=Gt(null),Iu=Gt(!1),fr=new Map,zn=new Map,Pl=new Set,Vr=new Set,Mu=ge(0),Eg=200,Bu=32*1024*1024,DA=15e3,$i={state:"loading"},Cg={state:"none"},Bl=0,Pu=0,Tu=!1,Kg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),_u=s(e=>fr.get(e)??zn.get(e),"findAsset"),Ng=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>DA,"expired");function Du(e){let t=zn.get(e);t&&(Bl-=t.bytes,zn.delete(e),Pl.delete(e))}s(Du,"dropCac\
hedAsset");function OA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=zn.size<Eg&&Bl+r<=Bu;if(!(r>Bu||!e.listeners.size&&!o))for(e.bytes=r,zn.set(e.
key,e),e.listeners.size||Pl.add(e.key),Bl+=r;zn.size>Eg||Bl>Bu;)Du(Pl.values().next().value??zn.keys().next().value)}s(OA,"keepCachedAsset");async function GA(e){let{path:t,version:n,root:r}=e,o=Cg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ye(ym,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(fr.get(e.key)===e&&!(!e.listeners.size&&(fr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),OA(e);for(let i of e.listeners)i(o)}}s(GA,"loadAsset");
function LA(){for(Tu=!1;Pu<4&&Vr.size;){let e=Vr.values().next().value;if(Vr.delete(e),!e.listeners.size){fr.delete(e.key);continue}Pu+=1,GA(e).finally(()=>{Pu-=1,Rg()})}}s(LA,"pumpAssets");function Rg(){
!Tu&&Vr.size&&(Tu=!0,queueMicrotask(LA))}s(Rg,"scheduleAssetPump");function Ou(e,t,n,r){let o=Kg(e,t,n),i=_u(o),l=Ng(i);if(i?l?(Du(o),i.result=$i,i.failedAt=0,Vr.add(i)):zn.delete(o)&&(zn.set(o,i),Pl.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:$i,failedAt:0},Vr.add(i)),fr.set(o,i),i.listeners.add(r),Rg(),l)for(let c of i.listeners)c(i.result);else i.result!==$i&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||fr.get(o)!==i||(Vr.delete(i)||i.result!==$i)&&fr.delete(o)})}}s(Ou,"subscribeAsset");function Ml(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of zn)n(o)&&Du(r);for(let[r,o]of fr)n(o)&&(fr.delete(r),Vr.delete(o));Mu.set(Mu.get()+1)}s(Ml,"forgetAsset");
function Gu(){return se(Mu)}s(Gu,"usePutBack");function Ut(e,t){let n=Gu(),r=Ve(an),o=Ve(Iu),i=e?Kg(e,t,r):null,l=i&&!o?Ng(_u(i)):!1,c=Me(d=>e&&!o?Ou(e,t,r,d):()=>{},[e,t,r,n,l,o]);return gm(c,()=>i?_u(
i)?.result??$i:Cg)}s(Ut,"useAsset");function Qr(e,t){let n=Ve(an),r=Ut(e,t),{state:o,asset:i}=r,l=D(null);pe(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Qr,"useAssetPreview");var Bg={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function Lu({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=Bg[n]??Bg.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(Lu,"UpdateChip");var Tl=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],mr="update",xn="updatePending",FA=3e5;function ln(e,t,n,r){return At(e.route,t,n,r)}s(
ln,"requestOn");async function Fu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=F.state.profile?.get?.()??null}catch{n=null}if(t===n)return{route:null,profile:t};if(typeof F.
profileRoutes!="function"||typeof F.requestProfile!="function")return null;let o=(await F.profileRoutes().catch(()=>[])??[]).find(i=>at(i)===t);return o?{route:o,profile:t}:null}s(Fu,"installTarget");
async function _l(e=!1){let t=Ee(),n=dt();if(n)return{route:n.route,profile:Ne,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function"){if(e)throw new Error("this Hermes ca\
nnot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>at(i)===Ne&&(i.connectionId??"local")===(t.connectionId??"local"));if(o)return{route:o,profile:Ne,owner:t};
if(e)throw new Error("the hermretro profile is not reachable right now");return null}s(_l,"studioReloadTarget");var zA=new Set(["starting","working","waiting","streaming"]);async function yn(e){if(!e)
return[];let t=await ln(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>zA.has(n?.status)).map(
n=>String(n.title||n.preview||"a chat").trim())}s(yn,"busyChats");function zo(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You ca\
n ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}s(zo,"busySentence");function Pg(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===W||n?.key===W)??null}s(Pg,"pluginRow");async function Hi(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}s(Hi,"refreshDesktopHalf");async function UA(e){if(e.owner&&e.owner!==Ee())return!1;let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!="function")return!1;
let i=at(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&at(c)===i),!t||o!==Ee())return!1}let n=s(o=>F.requestProfile(t,"plugins.manage",{action:"\
toggle",name:W,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}s(UA,"reloadStudio");async function Mg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ne&&e.profile!==Ne){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await ln(e,nl,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}o(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await UA(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(Mg,"loadIntoStudio");async function Yi({install:e,studio:t,options:n={},resume:r=!1,busy:o=s(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=s(()=>{},"onStep"),onWaiting:c=s(()=>{},"onWaiting"),installed:d=s(()=>{},"installed"),refused:u=s(()=>{},"refused"),remember:p=s(()=>{},"remember"),waitMs:m=2e3,checkTries:h=5}){
let g;try{g=await o()}catch(v){return{kind:"failed",error:`Could not check whether a game is being built (${String(v?.message??v)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let y=s(v=>(r||u(),v),"refuse"),x;try{x=await ln(e,"plugins.manage",{action:"update",name:W,...n},FA)}catch(v){let A=String(v?.message??v??"The update did not finish.");
return typeof v?.code=="number"?y({kind:"failed",error:A}):{kind:"partial",error:`Hermes's answer was lost (${A}), so the update may not have finished`}}if(x?.scan_blocked){let v=Array.isArray(x.scan_findings)?
x.scan_findings:[];return y(x.scan_verdict==="caution"&&!n.force?{kind:"review",findings:v,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${x.scan_verdict??
"blocked"}).`})}if(x?.consent_required)return y(n.accept_capabilities?{kind:"failed",error:x.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(x.delta_lines)?x.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!x?.ok)return y({kind:"failed",error:x?.error??"The update did not finish."});if(x.unchanged&&!r)return y({kind:"current"});let S=!!x.restart_required;
if(l(1),t&&t.profile!==e.profile){let v=await Mg({install:e,studio:t,busy:o,confirmInstallIdle:i,onWaiting:c,waitMs:m,checkTries:h});if(!v.ok)return{kind:"partial",error:v.error};S=!v.reloaded||S}return l(
2),p({result:"updated",restart:S,at:Date.now()}),{kind:"updated",restart:S,pageRefreshed:await Hi()}}s(Yi,"runUpdate");async function Vi({install:e,studio:t,busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:o=s(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await Mg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.ok?u.reloaded?(o(),{kind:"reloaded",pageRefreshed:await Hi()}):
{kind:"restart"}:{kind:"failed",error:u.error}}s(Vi,"runReload");var zu=ge(!1);function Rt(){return!!zu.get()}s(Rt,"isUpdating");function Qi(){return!!se(zu)}s(Qi,"useUpdating");function wn(e){zu.set(!!e)}s(wn,"setUpdating");var cn="hermretro is updating. You can s\
tart again in a moment.";var Uu={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Il(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Uu[e.key]&&r.length?r[(o+Uu[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Il,"moveFocus");function Ji(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Uu[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(Ji,"radioProps");var Is="[role^=menuitem]";function Rn(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=D({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},I(()=>{if(!e)return;let m=i??window,h=s(b=>{t.current&&!t.current.contains(b.target)&&p.current.onClose()},"away"),g=s(b=>{b.key==="Escape"&&(c&&b.stopPropagation(),d&&b.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(Rn,"useDismiss");function ju(){let[e,t]=K(!1),n=D(null),r=D(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return Rn(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
I(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Is))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(ju,
"usePop");var qu=s(e=>e.target.matches(Is)?Il(e,e.currentTarget,Is):null,"menuKeys");var jA=[["new","New"],["fixed","Fixed"]];function qA({release:e,dated:t}){let n=jA.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(qA,
"Release");function Xi({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(qA,{dated:t.length>1,release:n},n.version))}):null}s(
Xi,"ReleaseNotes");function Un({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(O,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,o?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(Un,"UpdateHead");var jn=s(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),hr=s(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Zi({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(O,{name:"clock",size:13}),e]}):null}s(Zi,"WaitLine");function Dl({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
s(Dl,"UpdateButton");function Wu({update:e}){let t=D(null),{card:n,later:r}=e;return Rn(!!n,t,r),n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dial\
og",children:[a(Un,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.latest},"h"),a(Xi,{releases:e.notes},"n"),a(Zi,{text:e.blocked},"w"),a(jn,{children:[a(j,{onClick:r,size:"sm",variant:"g\
host",children:"Later"},"later"),a(hr,{},"fill"),a(Dl,{update:e},"go")]},"f")]})}):null}s(Wu,"UpdateCard");function WA({step:e,waiting:t}){let n=t?.length?Tl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Tl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(WA,"Steps");function $A({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s($A,"Findings");var Ol=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function HA(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Un,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Tl.length*100}%`}})},"bar"),a(WA,{step:e.step,waiting:e.waiting},"s"),a(jn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Un,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[Ol(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a($A,{review:e.review},"f"):null]},"b"),a(jn,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(hr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Un,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ol(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
jn,{children:[r,a(hr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Un,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:Ol(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Zi,{text:e.blocked},"w"),a(jn,{children:[r,a(hr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Un,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:Ol(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(jn,{children:[a(hr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Un,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Xi,{releases:e.
installedNotes},"n"),a(jn,{children:[f("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),"Ready to use"]},"ok"),a(hr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Un,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Xi,{releases:e.notes},"n"),e.notes.length?null:f(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(Zi,{text:e.blocked},"w"),a(jn,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(hr,{},"fill"),a(Dl,{update:e},"go")]},"f")]}}s(HA,"content");var YA='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function $u({
update:e}){let{open:t,phase:n,setOpen:r}=e,o=n!=="updating",i=s(()=>r(!1),"close"),l=D(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,u=s(()=>[...l.current?.
querySelectorAll(YA)??[]],"inside");(u()[0]??l.current)?.focus();let p=s(m=>{if(m.key!=="Tab")return;let h=u();if(!h.length){m.preventDefault();return}let g=h.indexOf(document.activeElement),b=m.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;m.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!o)return;let d=s(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,o]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:s(d=>{o&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:HA(e,o?i:null)})}):null}s($u,"UpdateDialog");var Hu=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${J};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${J};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${J}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${J};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${J};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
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
${J};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;function Tg({maintain:e,running:t,ready:n,revision:r,enabled:o,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let m=D(null),[h,g]=K(0);return I(()=>{!e||!t||!n||!r||!o||i||l.
current||c!=="idle"||m.current===r||(m.current=r,l.current=!0,wn(!0),(async()=>{let b=null;try{if(await u()){m.current=null;return}b=[W,"status"];let y=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(y.result)?[W]:null}catch{m.current=null}finally{l.current=!1,wn(!1),g(y=>y+1),b&&p.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,o]),h}s(Tg,"useMaintenance");function _g(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(_g,"parts");function Ig(e,t){let[n,r]=[_g(e),_g(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(Ig,"isNewer");function Yu(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Ig(r.version,t)&&(!n||!Ig(r.version,n)))}s(Yu,"releasesBetween");var Gl=30*6e4,VA=15*6e4,QA=5e3,JA=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Dg="updateLater";function Vu(e){let t=Je(e,xn);return t&&typeof t=="\
object"?t:null}s(Vu,"pendingUpdate");function XA(e){let t=Je(e,mr);return t&&Be(e,mr,null),t&&Date.now()-Number(t.at??0)<VA?t:null}s(XA,"takeMarker");function ZA(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}s(ZA,"queuedSentence");var Qu={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Ju({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i,
maintain:l}){let c=De(),d=t.data?.plugin?.installed_in??null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,m=ve({queryKey:[W,"plugin-update",u],queryFn:s(async()=>{let _=await Fu(
d);return _?{target:_,row:Pg(await ln(_,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:Gl,staleTime:Gl/2,refetchOnWindowFocus:!1,retry:!1}),h=ve(
{queryKey:[W,"releases"],queryFn:s(async()=>(await Yt(Jm,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:Gl,staleTime:Gl/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=K(()=>{let _=XA(e);if(_)return{
phase:_.restart?"restart":"done",step:0,announce:!!_.restart,restartFor:"hermes",from:_.from??null};let X=Vu(e);return X?{phase:"partial",step:0,error:X.error??null}:{phase:"idle",step:0}}),[y,x]=K(()=>g.
phase==="done"),[S,v]=K(()=>Je(e,Dg)),A=!!t.data?.restart_needed,k=D(!1),w=D({tried:!1,after:-1}),E=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&F.notify({kind:"w\
arning",message:`hermretro was updated. ${Qu.hermes} to finish loading it.`})},[]);let R=m.data?.row??null,C=m.data?.target??null,N=h.data?.ok?h.data.releases:[],B=Yu(N,p),U=B[0]?.version??null,M=!!C&&
(R?.update_available===!0||B.length>0&&!!R&&!R.pinned_sha),P=R?.update_target??null,T=!!(S&&(U&&S.version===U||P&&S.target===P||!U&&!P&&S.version===null)),z=n&&A&&!!d&&!d.linked,L=M&&g.phase==="idle"&&
(!T||y||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||z,G=ve({queryKey:[W,"update-busy"],queryFn:s(async()=>yn(await _l(E)),"queryFn"),enabled:n&&L,refetchInterval:QA,retry:!1}),q=g.raced&&
(G.dataUpdatedAt??0)>g.racedAt,Y=!q&&g.raced||(Array.isArray(G.data)?G.data:[]);I(()=>{q&&b(_=>({..._,raced:void 0,racedAt:void 0}))},[q]);let H=s(_=>r?JA(_):o||(Y.length?zo(Y,_):null),"blockedFor"),ae=H(
"update"),V=Tg({maintain:l,running:n,ready:M,revision:P??U,blocked:ae,busy:k,phase:g.phase,enabled:!A&&t.data?.auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(G.data),sampledAt:G.dataUpdatedAt,
confirmInstallIdle:i,queryClient:c}),Q=s(()=>{let _={version:U,target:P};v(_),Be(e,Dg,_)},"later"),te=s(async(_={})=>{if(k.current||!C)return;if(x(!0),ae){o||b(fe=>({...fe,queued:_}));return}k.current=
!0,wn(!0),b({phase:"updating",step:0});let X=!!Vu(e),ee;try{let fe=null;try{fe=await _l(E)}catch(Fe){ee={kind:"failed",error:`Could not reach the hermretro profile (${String(Fe?.message??Fe)})`}}ee??=
await Yi({install:C,studio:fe,options:_,resume:X,busy:s(()=>yn(fe),"busy"),confirmInstallIdle:i,onStep:s(Fe=>b(he=>({...he,step:Fe})),"onStep"),onWaiting:s(Fe=>b(he=>({...he,waiting:Fe})),"onWaiting"),
installed:s(()=>Be(e,xn,{at:Date.now(),error:null}),"installed"),refused:s(()=>Be(e,xn,null),"refused"),remember:s(Fe=>{Be(e,xn,null),Be(e,mr,{...Fe,from:p})},"remember")})}finally{k.current=!1,wn(!1)}
c.invalidateQueries({queryKey:[W]}),ee.kind==="partial"||Vu(e)&&["failed","blocked"].includes(ee.kind)?(Be(e,xn,{at:Date.now(),error:ee.error??null}),b({phase:"partial",step:0,error:ee.error??null})):
ee.kind==="updated"?b({phase:ee.restart||!ee.pageRefreshed?"restart":"done",step:2,restartFor:ee.restart?"hermes":"app",from:p}):ee.kind==="current"?(b({phase:"idle",step:0}),x(!1),Q(),F.notify({kind:"\
success",message:"hermretro is already up to date."})):ee.kind==="busy"?b(fe=>({phase:X?"partial":"idle",step:0,error:X?fe.error??null:null,queued:X?!1:_,raced:ee.chats,racedAt:G.dataUpdatedAt??0})):ee.
kind==="review"?b({phase:"review",step:0,review:ee}):b({phase:"failed",step:0,error:ee.error})},"start"),re=s(async()=>{if(k.current)return;k.current=!0,wn(!0),b({phase:"updating",step:1});let _;try{let X=null;
try{let ke=Ee();X=await _l(E)??{...ke.discovery.selection,owner:ke}}catch(ke){_={kind:"failed",error:`Could not reach the hermretro profile (${String(ke?.message??ke)})`}}let ee=await Fu(d);!_&&!ee&&u&&
u!==Ne&&(_={kind:"failed",error:`Could not reach the ${u} profile, where hermretro is installed`}),_??=await Vi({install:ee,studio:X,busy:s(()=>yn(X),"busy"),confirmInstallIdle:i,loadedNow:s(()=>Be(e,
mr,{result:"updated",restart:!1,at:Date.now(),from:p}),"loadedNow")})}finally{k.current=!1,wn(!1)}(_.kind!=="reloaded"||!_.pageRefreshed)&&Be(e,mr,null),_.kind==="busy"?(w.current={tried:!1,after:Date.
now()},b({phase:"idle",step:0})):_.kind==="failed"?b({phase:"partial",step:0,error:_.error,reloadOnly:!0}):b({phase:_.kind==="reloaded"&&_.pageRefreshed?"done":"restart",step:2,restartFor:_.kind==="re\
start"?"hermes":"app",from:p}),c.invalidateQueries({queryKey:[W]})},"reload"),oe=z&&["idle","failed"].includes(g.phase)&&Array.isArray(G.data)&&(G.dataUpdatedAt??0)>w.current.after&&!H("reload");I(()=>{
A||(w.current={tried:!1,after:-1})},[A]),I(()=>{oe&&!w.current.tried&&!k.current&&(w.current={...w.current,tried:!0},re())},[oe,V]),I(()=>{g.queued&&g.phase==="idle"&&!ae&&!k.current&&te(g.queued)},[g.
queued,g.phase,ae]);let de=g.phase,ie=s(()=>b(_=>_.phase==="done"?{phase:"idle",step:0}:_),"finished");return{visible:de!=="idle"||M,ready:M,card:M&&de==="idle"&&!g.queued&&!y&&!T,checked:!!R,linked:!!d?.
linked,phase:de,step:g.step,blocked:g.queued&&ae&&!o?ZA(Y,r):ae,queued:!!g.queued,queueable:!o,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:p,latest:U,notes:B,installedNotes:g.
from?Yu(N,g.from,p):N.filter(_=>_.version===p),restartAdvice:Qu[g.restartFor]??Qu.hermes,open:y,setOpen:s(_=>{x(_),_||ie()},"setOpen"),start:s(()=>{te()},"start"),finish:s(()=>{g.reloadOnly?re():te()},
"finish"),agree:s(()=>{te(g.review?.retry??{})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),x(!1)},"cancel"),later:Q,whatsNew:s(()=>{e.os?.openExternal?.(bn.releases)},"whatsNew"),openPlugins:s(()=>F.
navigate(ms),"openPlugins")}}s(Ju,"usePluginUpdate");function Xu(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Xu,"containTab");function Uo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=D(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),Xu(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Uo,"Opt\
ionsDialog");var Jr="Restart Hermes to load the updated plugin.";function eS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(eS,"requireAnswer");function Xe({owner:e,route:t,revision:n}){return e===Ee()&&tn(e,t,n)}s(Xe,"bindingCurrent");function gr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(gr,"repairable");async function Og(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>Xe(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await At(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(Og,"readAt");async function st(e,t,n,r){return eS(await Og(
e,t,n,r))}s(st,"requestAt");async function Ds(e){return!!(await st(e,Ht,{sync:!1,restart_only:!0})).restart_needed}s(Ds,"restartNeeded");function tS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ct();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Ko(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return st(l,On,{},5e3).then(c=>!Xe(
l)||i!==ct()||i.selection?.route!==o||r!==lt.get()||!Ko({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(tS,"returningProbe");async function ea(e,t){let n=lt.get(),r={owner:e,revision:n,route:null},
o=tS(r,t),i;try{if(i=await st(r,On),i.studio_route||["welcome","conflict"].includes(i.state))return{...r,data:i}}catch(u){if(!Ae(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state===
"owned"){let u=await o;if(u&&Xe(u)&&ct().selection?.route===u.route&&["installation","session","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes==
"function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===(e.connectionId??"local")).sort((u,p)=>+(at(p)===Ne)-+(at(u)===Ne)),d=!1;for(let u of c){if(i&&at(u)!==Ne)continue;
let p={owner:e,revision:n,route:u},m;try{m=await st(p,On)}catch(h){if(Ae(h).notLoaded)continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&
at(u)===Ne};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[...c.filter(p=>at(p)===Ne),null,...c.filter(p=>at(p)!==Ne)]){let p={owner:e,revision:n,route:u};try{let m=await st(
p,Ht,{sync:!1});if(m.plugin?.id==="hermretro"){let h=at(u)??m.profile?.name??e.profile,g=c.find(b=>b.connectionId===(e.connectionId??"local")&&b.targetProfile===h&&b.profile===(u?.profile??e.profile));
return{...p,activationRoute:g,data:{state:"legacy",status:m}}}}catch(m){if(!Ae(m).notLoaded)throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(ea,"readFirstRun");async function Gg(e,t=!1){
let n=await ea(Ee());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Og(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r}s(Gg,"studioModels");function ta(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(ta,"deviceSoftware");function nS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=K(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",St(n.bytes)]}),n&&a(Ot,{ctx:e,href:bn.terms,children:"ModRetro’s terms"}),!t&&a(Ot,{ctx:e,href:bn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Uo,{title:u,
onCancel:i,actions:m,children:h}):a(ht,{open:!0,onOpenChange:g=>{g||i()},children:f(gt,{children:[a(pt,{children:a(ft,{children:u})}),h,a(Mt,{children:m.map(({label:g,run:b,disabled:y},x)=>a(j,{size:"\
sm",variant:x?"default":"outline",disabled:y,onClick:b,children:g},x))})]})})}s(nS,"SetupDialog");function Xr(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=De(),c=D(null),
[d,u]=K(null),[p,m]=K(!1),h=se(hn);I(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(w=>{c.current===w&&(c.current=null,u(null),m(!1))},"finish");I(()=>{let w=c.current;!i&&w&&!w.submitted&&g(w)},
[i]);let b=s(w=>{if(c.current!==w||!Xe(w.target)||(n?n.current!==w.target:dt()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,E)=>{c.current===w&&(g(w),w.submitted&&
l.invalidateQueries({queryKey:nn}),F.notify({kind:"error",message:Qe(E,"set up your Chromatic")}))},"failed"),x=s(w=>{b(w),g(w),l.invalidateQueries({queryKey:nn}),r?.(),w.ready?.(w.target)},"done"),S=s(
async(w,E)=>{if(c.current)return;let R=n?n.current:{owner:Ee(),revision:lt.get(),route:dt()?.route},C={target:R,ready:E};c.current=C,m(!0);try{if(!R||!n&&R.route===void 0)throw new Error("Check the st\
udio connection.");b(C);let N=w?await st(R,gs,{action:"prepare",game:w.id}):await st(R,Dd,{action:"prepare"});b(C);let{download:B,hardware_enabled:U}=N;if(typeof U!="boolean"||B!==null&&B?.terms!==bn.
terms)throw new Error("Could not verify the Chromatic setup.");let M=!o&&!U;if(!B&&!M)return x(C);m(!1),u({task:C,download:B,enable:M})}catch(N){y(C,N)}},"start"),k=d&&a(nS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:E,enable:R}=d;if(!w.submitted){w.submitted=!0,m(!0);try{if(b(w),E){let C=await st(w.target,Dd,{action:"install",reviewed:E,acceptVendorTerms:!0},24e4);if(b(w),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(R&&(await st(w.target,el,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");x(w)}catch(C){y(w,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(Xr,"u\
seDeviceSetup");function Zu({ctx:e,flow:t}){let n=se(Ft),r=n==="setup",o=D(null);I(()=>{n===null&&It("setup")},[n]),I(()=>()=>gn("setup"),[]);let i=ve({queryKey:[W,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(Gn,{id:Nt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Fn({ctx:e,frameRef:o,frameKey:l,visible:r});
return r?i.isError?a(Kn,{game:vo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Nn,{ctx:e,game:vo,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(ur,{onBring:s(()=>It("setu\
p"),"onBring"),where:"Playing beside the chat"})}s(Zu,"SetupDemo");function na({binding:e}){let t=e?.route?.connectionId??en(),n=ce(()=>({profile:Ne,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!Xe(e)?null:a(mm,{toolset:"image_gen",profile:n},
t)}s(na,"ImageSettings");var jo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},rS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Lg(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(Lg,"componentState");var Fg={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function ep(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>jo[u.id]).join(" + "),detail:St(l)+(c?" / "+St(c):"")+(d?" · "+St(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Fg[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+jo[r.id]}}s(ep,"instal\
lActivity");function oS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(oS,"statusLabel");function Ll({flow:e,onBuild:t}){
let[n,r]=K(!1),[o,i]=K(!1),[l,c]=K(""),d=D(null),{data:u,progress:p,retry:m}=e,h=Object.keys(jo).find(E=>Lg(p,E)==="failed"),g=ep(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",x=oS(e,h,b,g);Rn(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async E=>{i(!0),c("");try{await E(),e.reload()}catch(R){c(R.
message)}finally{i(!1)}},"act"),v=s((E,R,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{S(R)},"onClick"),children:E},E),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
w=l||e.error||m&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(E=>{E.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(jo).map(([E,R])=>{let C=Lg(p,E);return f(
"div",{children:[R,a("span",{"data-state":C,children:C==="running"&&Fg[p.run?.components?.[E]?.activity?.stage]||rS[C]})]},E)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?v(h&&!A?"Retry "+jo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),gr(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Ll,"InstallStatus");var zg=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Ug=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var zl=[W,"install"],ra="installStartPending",jg="start_admitted",sS=6e4,iS=new Set(["idle","running","done","failed","cancelled","interrupted"]),Pn="The install status could not be confirmed.",aS="Th\
e game tools are being installed.";function Os(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&iS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(Os,"confirmedInstall");function Bn(e){return e.storage.get(ra,null)}s(Bn,"pendingStart");function Wg(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Wg,"validAdmission");function Zr(e,t){return Wg(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(Zr,"sameAdmission");function tp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}s(tp,"installBusy");async function qg(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);
let{data:i}=await Yt(nr,o,3e4);if(Os(i))return i;n=i}catch(o){let{message:i,notLoaded:l}=Ae(o);n={error:i,unsupported:l}}let r=e.getQueryData(zl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||Pn}}s(qg,"fetchInstall");function Fl(e,t){return e&&t?.ok===!0&&Zr(e.admission,t.expired_admission)}s(Fl,"expired");function np({ctx:e,
enabled:t,polling:n}){let r=De(),o=D(!1),[i,l]=K(null),c=Bn(e),d=ve({queryKey:zl,queryFn:s(()=>qg(r,Bn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let A=v?.state?v.state.data:v;return Bn(e)||A?.ok===
!1||tp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&Os(d.data),p=tp(d.data),m=c&&!Fl(c,d.data),h=i===!0||!!m&&Zr(i,c.admission),g=d.isError?Ae(d.error).message:d.data?.error,b=m&&(c.error||
Pn)||!u&&(g||d.data&&Pn)||null,y=!m&&!p&&u;return I(()=>{Fl(c,d.data)&&Zr(c.admission,Bn(e)?.admission)&&e.storage.set(ra,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||
Bn(e)||Rt())return null;o.current=!0,l(!0);let v=null;try{let{data:A}=await Yt(nr,{action:"prepare_start"},3e4);if(A?.ok!==!0||!Wg(A.admission))return{ok:!1,error:A?.error||Pn};if(Bn(e)||Rt())return null;
if(e.storage.set(ra,{admission:A.admission}),!Zr(A.admission,Bn(e)?.admission))return{ok:!1,error:Pn};v=A.admission}catch(A){return{ok:!1,error:Ae(A).message||Pn}}finally{o.current=!1,l(v)}try{let A;try{
A=(await Yt(nr,{action:jg,admission:v},sS)).data}catch(E){A={error:Ae(E).message}}let k=Zr(v,A?.admission)&&Os(A,!0),w=A?.ok===!1&&(Zr(v,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAV\
AILABLE"||A.error===`Unknown action '${jg}'.`);if(!Zr(v,Bn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:zl}),!Zr(v,Bn(e)?.admission))return null;r.setQueryData(zl,A)}if(k||w)e.storage.
set(ra,null);else{let E=A?.error||Pn;e.storage.set(ra,{admission:v,error:E}),A={...A,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),A}finally{l(A=>A===v?null:A)}},"start"),starting:h,unavailable:b,
confirmIdle:s(async()=>{let v=Bn(e),A=await qg(r,v),k=Bn(e);return o.current||tp(A)?aS:v&&!Fl(v,A)||k&&!Fl(k,A)?k?.error||v?.error||Pn:Os(A)?null:A.error},"confirmIdle"),updateBlock:b||(u?null:Pn)}}s(
np,"useInstall");async function lS(e){let{status:t}=e.data,n=at(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ne)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Jr);let o={profile:n,route:r},i=await Vi({install:null,studio:o,busy:s(()=>yn(o),"busy"),loadedNow:s(()=>{if(!Xe(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await st({...e,route:r},nr,{action:"status"});return Os(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:Pn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(zo(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Jr)}s(lS,"activate");function $g({binding:e,reload:t}){let[n,r]=K(!1),[o,i]=K(""),l=s(async()=>{r(!0);try{await lS(e),Xe(e)&&t()}catch(c){Xe(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a("p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(ms),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s($g,"LegacyGateway");function oa(e,{paused:t,beforeLoad:n}={}){let[r,o]=K(null),[i,l]=K(!1),[c,d]=K(""),u=De(),p=D(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??en(),b=s(()=>u.invalidateQueries(
{queryKey:[W,"models",g]}),"invalidate"),y=s(()=>F.navigate(Fr("accounts",void 0,g)),"manage"),x=s(async S=>{let v={again:!1};p.current=v;let A=s(()=>p.current===v,"current");l(!0),d("");try{if(n&&!await n(
A)){v.again=!1;return}if(!h&&!S)return;let k=await Gg(m,S);if(!A()||!Xe(e))return;v.again||o(k),S&&b()}catch(k){A()&&!v.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,v.again&&Xe(e)?x(!1):
l(!1))}},"load");return Bi(!t&&h,()=>{p.current?p.current.again=!0:x(!1)}),pe(()=>(o(null),e&&x(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:b,refresh:s(()=>x(!0),"re\
fresh")}}s(oa,"useProviderCatalog");function Hg({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=K(d?.provider?d:null),m=hl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],b=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":b,x=g?.capabilities?.[y],S=!y||ir(x)?[]:ar(x),v=u?.effort??"",A=y&&(!v||S.some(([E])=>E===v)),k=s(
()=>{if(!A)return;let E={provider:g.slug,model:y,...v?{effort:v}:{}};p(E),n(E)},"submit"),w=s(E=>{let R=e.find(C=>C.slug===E);p({provider:E,model:R.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(je,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:E=>w(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:E=>p(
{provider:g.slug,model:E.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:ys(E)},E))]})]}),!!y&&(!!S.length||!A)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([E,R])=>a("button",{"ari\
a-pressed":E===v,onClick:()=>p({provider:g.slug,model:y,effort:E}),children:R},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(Hg,"ProviderDefaults");function Ul({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=K(!1),[c,d]=K(!1),[u,p]=K(""),m=!n,h=s(async w=>n&&await Ds(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:b,error:y,manage:x,
invalidate:S,refresh:v}=oa(t,{paused:c,beforeLoad:h}),A=D(0);I(()=>()=>{A.current++},[t.data.session]);let k=s(async w=>{if(!Xe(t))return;let E=++A.current,R=s(()=>E===A.current,"current");l(!0),p("");
try{if(r?.(w),w&&(bl(e,w),m&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!R()||!Xe(t))return;o()}catch(C){R()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{R()&&l(!1)}},"save");return c?a("p",{role:"alert",children:Jr}):f("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),b&&a("p",{role:"status",children:"Checking models…"}),a(Hg,{saved:gl(e),saving:i,options:_o(g),catalog:g,busy:b,
save:k,settings:m,refresh:()=>{p(""),v()},manage:x})]})}s(Ul,"ProviderPicker");var sa=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var cS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Yg={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function dS({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...cS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${St(e.bytes,
{approx:!0})} download · ${St(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(dS,"Welcome");function rp({flow:e,
ctx:t}){let[n,r]=K(!1),[o,i]=K(""),l=s(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=ep(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:sa}),a(ot,{quiet:!0,children:Yg.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:sa}),a($r,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Ug}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:zg,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(dS,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a($g,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Ul,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Yg[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),gr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(b=>jo[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(rp,
"FirstRunScreen");var jl="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function ql({status:e,removeTools:t}){let n=De(),[r,o]=K("idle"),i=Qi(),l=s(async()=>{if(Rt()){
F.notify({kind:"error",message:cn}),o("idle");return}o("working");try{let c=t?await t():(await Yt(ki,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${St(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ae(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),al(),n.resetQueries({queryKey:No})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(ql,"useRemoveTools");function Vg({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=ql(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:jl}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Vg,"RemoveTools");function Qg(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return st(e,On,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Qg,"sender");function qo({checks:e=!0}={}){let[t,n]=K(
null),[r,o]=K(""),[i,l]=K(!1),c=se(F.state.connectionId),d=se(F.state.profile),u=D(null),p=D(0),m=Me(async()=>{let v=++p.current;try{let A=await ea(Ee()),k,w;e&&A.data.completed&&A.data.studio_route&&
(k=await st(A,Ht,{sync:!1}),w=await st(A,yi)),v===p.current&&(u.current=A,n({first:A.data,data:k,report:w}),o(""))}catch(A){v===p.current&&o(A.message)}},[e]);I(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=Me((...v)=>Qg(u.current)(...v),[]),g=s(async v=>{l(!0);try{await v(),await m()}catch(A){o(A.message)}finally{l(!1)}},"act"),b=Me(()=>Ds(u.current),[]),y=Me(()=>st(u.current,
ki,{},12e4),[]),x=Me((v,A,k)=>st(u.current,v,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:x,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:Qg(
v),removeTools:s(()=>st(v,ki,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}s(qo,"useStudioSetup");var Jg=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Wl=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Jg}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${Le};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function op({ctx:e}){let[t,n]=K(!1),[r,o]=K(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:b}=qo({ctx:e});I(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
x=Xr(e,{softwareOnly:!0,binding:d,refresh:m}),S=i?.data?.deps?.device_cli,v=ta(S),A={data:i?.data,refetch:m},k=(i?.report?.components??[]).filter(w=>w.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:Wl+sa}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),gr(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Ul,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(na,{binding:y}),
a(Vg,{status:A,removeTools:b}),f("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a(zi,{tone:"warn",children:S.detail}):a(j,{disabled:c||!v.missing||x.pending,onClick:s(
()=>{x.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Ot,{ctx:e,href:bn.quickstart,children:"Firmware & activation"}),x.dialog]})]})]})}s(op,"Setu\
pSettings");var uS=new Set(["failed","cancelled","interrupted"]),Xg="Restart Hermes to finish.",Gs=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),pS={state:"checking"},br=null;function Wo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Wo,"canDraft");function $l(e,t){let n=!!(Wo(
e)&&e.studio_route&&e.build_ready&&!Gs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s($l,"buildAccess");function Hl(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(Hl,"sameOperation");function fS(e,t,n){if(Gs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(fS,"nextDelay");function sp(e){let t=se(F.state.gateway),n=se(lt),r=se(hn),o=se(il),i=D(null),[l,c]=K(null),d=D(null),[u,p]=K(null),[m,h]=K(0),g=Me(()=>h(M=>M+1),[]),b=Me(async(M,P={},T)=>{let z=i.
current;if(!z||z.owner!==r)throw new Error("Reconnect to the current studio.");let{session:L,operation:G,snapshot:q}=z.data;if(M==="maintain"&&(!z.data.studio_route||!z.data.completed||(await yn(z)).length))
throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return st(z,On,{session:L,operation:G,snapshot:q,...P,action:M},T)},[r]),y=Me(async()=>{if(i.current?.owner!==r)throw new Error(
"Reconnect to the current studio.");return Ds(i.current)},[r]),x=D(null),S=D(null),v=D(null),A=D({}),k=D(null),w=D(null);I(()=>{let M=s(()=>{k.current=w.current},"online"),P=s(()=>{k.current=null},"of\
fline");return window.addEventListener("online",M),window.addEventListener("offline",P),()=>{window.removeEventListener("online",M),window.removeEventListener("offline",P)}},[]),I(()=>{let M=!0,P,T,z=!1,
L=!1,G="",q=s(re=>{if(M){if(re.state==="ready"){let oe=JSON.stringify([r,n,re.arrived??!1,re.data]);if(oe===G)return;G=oe}else G="";p({owner:r,revision:n,tools:o,...re})}},"publish"),Y=s(re=>{M&&(clearTimeout(
P),L=re===3e4||re===Co,P=setTimeout(te,re))},"later"),H=s(()=>{if(M){if(document.visibilityState==="hidden"){L&&(clearTimeout(P),z=!0);return}z&&(z=!1,Y(0))}},"onVisibility");typeof document<"u"&&document.
addEventListener("visibilitychange",H);function ae(re){br={owner:r,revision:n,route:i.current.route,data:re,workspace:d.current};let oe=!!(re.session&&x.current===re.session);q({data:re,state:"ready",
returning:oe?null:ch(i.current),arrived:oe}),typeof document<"u"&&document.visibilityState==="hidden"?z=!0:Y(Ko(i.current)?Co:3e4)}s(ae,"ready");async function V(re,oe){let ie=await b(oe?"verify_build":
"verify");if(M){if(ie?.studio_route&&Xe(re)&&Hl(re.data,ie)&&re.data.snapshot===ie.snapshot&&!Gs(ie)){if(!oe&&ie.completed&&ie.state==="ready"){i.current={...re,data:ie},ae(ie);return}if(oe?.state==="\
running"&&ie.build_ready&&ie.state==="installing"){i.current={...re,data:ie},q({data:ie,state:ie.state,progress:oe,...$l(ie)}),Y(500);return}}Y(0)}}s(V,"verify");let Q=!u&&!w.current?br:null;async function te(){
L=!1;let re=Q;Q=null;let oe=!1,de=!1;try{let ie=T?{...T,data:await st(T,On)}:await ea(r,re);if(!M)return;i.current=ie,d.current=vg(ie),kg({storage:e.storage,workspace:d.current});let _=ie.data;if(w.current=
{installation:_.installation,session:_.session,operation:_.operation},Hl(k.current,_)||(k.current=null),T){let ue=T.data;if(ie.data.installation===ue.installation&&ie.data.state===ue.state&&ie.data.snapshot===
ue.snapshot&&ie.data.studio_route===ue.studio_route&&ie.data.session===ue.session&&ie.data.operation===ue.operation){q({state:"error",data:_,...$l(_),error:T.problem||"Studio verification could not be\
 confirmed."}),Y(4e3);return}T=null}let X=_.state;if((X!=="ready"||!_.studio_route)&&(br=null),X==="ready"&&_.studio_route){ae(_);return}if(["welcome","conflict","legacy","repair_profile"].includes(X)){
q({data:_,state:X,shown:ie}),Y(4e3);return}if(!_.completed&&_.session&&_.provider_decision!=="legacy"&&(x.current=_.session),X==="recover"||X==="installing"&&_.profile_state==="missing"){q({data:_,state:"\
profile"}),await b("profile"),Y(0);return}if(X==="verify"||X==="connect"){if(ie.stale){q({data:_,state:"error",error:Xg}),Y(1800);return}q({data:_,state:"connect"}),_.studio_route?(oe=!0,await V(ie)):
Y(1800);return}if(!["installing","repair"].includes(X))throw new Error("Reconnect to the updated HermRetro plugin.");X==="installing"&&_.profile_state==="owned"&&!_.completed&&!_.build_ready&&(_.provider_decision===
"pending"||Wo(_))&&p(ue=>ue?.owner===r&&ue.revision===n&&ue.state===X&&Hl(ue.data,_)&&ue.data.snapshot===_.snapshot&&ue.data.studio_route===_.studio_route&&ue.data.provider_decision===_.provider_decision&&
ue.data.image_decision===_.image_decision&&!ue.buildReady?ue:{owner:r,revision:n,state:X,data:_});let ee=(await st(ie,nr,{action:"status",progress_only:!0})).install;if(!M)return;if(!ee||typeof ee.state!=
"string")throw new Error("The installer could not be reached.");let ke=ee.state==="running"||ee.elsewhere||ee.worker_left,fe=ee.state==="interrupted"&&ee.resumable,Fe=ee.state==="failed"&&ee.code==="N\
ETWORK"&&ee.retry_network&&Hl(k.current,_)&&window.navigator.onLine!==!1,he=_.admitted&&ee.run_id===_.operation&&(fe||Fe),Re=X==="repair"&&!["cancelled","interrupted"].includes(ee.state);if(!ke&&(Re||
he)&&!ee.cancel_requested_at&&!_.repair_paused&&S.current!==_.operation){k.current=null,S.current=_.operation;let ue=await b("retry_install",{automatic:!0});S.current=ue.operation??_.operation,Y(0);return}
if(!ke&&X==="installing"&&(!_.admitted||ee.run_id!==_.operation)&&(ee=(await b("install")).install,!M))return;let le=!ke&&(uS.has(ee.state)||X==="repair");if(ie.stale&&ee.state==="done"&&!ke&&!le&&!Gs(
_)){q({data:_,state:"error",error:Xg}),Y(1500);return}if(q({data:_,state:"installing",progress:ee,retry:le,...$l(_)}),Wo(_)&&_.image_decision==="pending"){de=!0,await b("skip_image"),Y(0);return}if(Wo(
_)&&_.studio_route&&_.build_ready===!1&&!Gs(_)&&ee.state!=="done"&&ee.run_id===_.operation&&!ee.worker_left&&v.current!==_.operation&&["gbdk","cli"].every(ue=>ee.run?.components?.[ue]?.state==="done")){
await V(ie,ee),M&&(v.current=_.operation);return}if(le){Y(4e3);return}ee.state==="done"&&_.studio_route&&!Gs(_)&&!ke?(oe=!0,await V(ie)):Y(fS(_,ee,A.current))}catch(ie){if(ie.code==="SETUP_CHANGED"||ie.
code==="INSTALL_IN_PROGRESS")Y(1500);else if(M){br=null,G="";let _=i.current,X=_?.owner===r&&_.revision===n?_.data:null,ee=$l(X,ie.code),ke=!oe&&!de&&X?.state==="installing"&&X.profile_state==="owned"&&
X.provider_decision==="pending";q({state:ke?"installing":"error",error:ie.message,data:X,...ee}),oe&&(!ie.answered||ee.buildReady)&&(T={..._,problem:ie.message}),(!oe||T)&&Y(4e3)}}}return s(te,"tick"),
t==="open"?te():(i.current=null,p(null)),()=>{M=!1,clearTimeout(P),typeof document<"u"&&document.removeEventListener("visibilitychange",H)}},[t,r,n,o,m,b]);let E=u?.owner===r&&u.revision===n&&(!u.returning||
u.tools===o),R=!u&&br?.owner===r&&br.revision===n,C=E?u:R?{data:br.data,state:"ready"}:pS,N=!E&&u?.state==="ready",B=E?i.current:null,U=R?Ko({data:br.data}):N&&!!u.returning;return{...C,workspace:R?br.
workspace:d.current,awaiting:U,reconciling:N,state:t==="open"||C.state==="ready"?C.state:"offline",request:b,reload:g,restartNeeded:y,binding:B,selectModel:s(M=>c({owner:r,session:C.data.session,pick:M}),
"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:B?(M,P,T)=>st(B,M,P,T):null,adopt:s(()=>st(C.shown,On,{action:"adopt",session:C.data.session,snapshot:C.data.snapshot,
adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let M=i.current;if(!M||C.progress?.run_id!==M.data.operation)throw new Error("This install changed.");await st(M,nr,{action:"cancel",run_id:M.data.
operation}),g()},"cancel")}}s(sp,"useFirstRun");async function mS(e){if(Rt())throw new Error(cn);let{data:t}=await Yt(nl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(mS,"createStudioProf\
ile");var ip=null;function ap(e){return ip??=mS(e).finally(()=>{ip=null}),ip}s(ap,"createStudioProfileOnce");function hS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(hS,"nodeState");var Zg={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function gS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(gS,"toolchainState");function lp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?hS(r.node).ok?gS(r,n):"blocked":"waiting"};return Object.keys(
Zg).map(i=>({id:i,title:Zg[i],state:o[i],complete:o[i]==="done"}))}s(lp,"computeSteps");var eb={profile:"Studio profile",toolchain:"Game toolchain"};function cp({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${eb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(xm),"onClick"),children:"Repair"})]})}s(cp,"RepairBanner");function dp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=D(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=D(null),m=D(!1),h=D({fetching:!1,at:0,answerAt:0});I(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),I(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,b=h.current,y=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?b.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!S&&(!g||!x)&&e.refetch?.()},[u,i,e.isFetching]),I(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===b.fast&&y.pollDoctor===b.pollDoctor?y:
b)},[o?.state,l])}s(dp,"useInstallVerification");var ia=new WeakMap;async function tb(e){if(!e)return null;let{owner:t}=e;try{if(!await bS()&&!ia.has(t))return e;let r=Symbol();ia.set(t,r);let o=await e.afterInstall();return o?.latest()&&ia.get(t)===
r&&ia.delete(t),o}catch(n){throw ia.set(t,Symbol()),n}}s(tb,"prepareBuildChat");async function bS(){let e=await ye(Id,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(Jr):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(bS,"waitForPlugins");async function qn(e){let t=await ye(Id,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(qn,"buildRpc");var eo=s(e=>e.key??e.path,"attachmentKey");function up(e,t){let n=new Set(e.map(eo));return[...e,...t.filter(r=>!n.has(eo(r)))]}s(up,"mergeAttachments");var nb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var aa="chromatic_present_game",$o="chromatic_rom_build",rb=new Set([$o,"chromatic_web_preview"]),Yl="chromatic_build_report",to="delegate_task";var Vl=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],fp="async_delegation_complete",xS=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var it=s(e=>typeof e=="string"?e:"","text"),Mn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),xr=s((e,t=220)=>{let n=it(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function la(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(la,"helperStatus");var sb=s(e=>e.status!=="working","settled");function yS(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(yS,"withTail");
function wS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(wS,"activityOf");function ib(e={},t,n=Date.now()){let r=t.payload??{},o=it(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&sb(i))return e;let c=t.type==="subagent.complete",d=c?la(it(r.status),!0):
"working",u=t.type==="subagent.tool"&&it(r.tool_name)?{name:r.tool_name,text:xr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&xr(r.text)?{text:xr(r.
text)}:null,m=Mn(r.duration_seconds),h={id:o,parentId:it(r.parent_id)||i?.parentId||null,depth:Mn(r.depth)??i?.depth??1,goal:it(r.goal)||i?.goal||"",model:it(r.model)||i?.model||null,delegationId:it(r.
delegation_id)||i?.delegationId||null,childSession:it(r.child_session_id)||i?.childSession||null,taskIndex:Mn(r.task_index)??i?.taskIndex??0,taskCount:Mn(r.task_count)??i?.taskCount??1,status:d,activity:wS(
i?.activity??null,t.type,u,p),tail:u?yS(i?.tail??[],u):i?.tail??[],summary:c&&xr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}s(ib,"reduceHelpers");function ab(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=it(o?.subagent_id),l=r[i];
if(!i||l&&sb(l))continue;let c=la(it(o.status)),d=Mn(o.started_at),u=it(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:it(o.parent_id)||l?.parentId||null,depth:Mn(o.depth)??l?.depth??1,goal:it(o.goal)||l?.goal||"",model:it(o.model)||l?.model||null,delegationId:it(o.delegation_id)||l?.delegationId||null,childSession:it(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(ab,"rosterHelpers");function ob(e,t){return{
index:Mn(e.task_index)??t,status:la(it(e.status)||(e.error?"failed":"completed"),!0),summary:xr(e.summary||e.error,400)||null,duration:Mn(e.duration_seconds),subagentId:it(e.subagent_id)||null,model:it(
e.model)||null}}s(ob,"outcomeOf");var pp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function lb(e){if(!e||typeof e!="object")return null;let t=pp(e.results),n=it(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>xr(d,400)):[],o=pp(e.refused).map(ob),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>it(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:pp(e.units).
map(d=>({delegationId:it(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Mn(u)!=null):[]})),results:t.map(ob)}}s(lb,"delegationOf");var vS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},kS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,AS=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function SS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(SS,"metadataOf");function ES(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(AS)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:la(l[2],!0),summary:xr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:la(t,!0),summary:xr(
r,400)||null,duration:o?Number(o):null}]:[]}s(ES,"noticeTasks");function Ql(e){return e?.display_kind?e.display_kind===fp:xS.test(it(e?.text??e?.content))}s(Ql,"isHelperNotice");function Jl(e,t=it(e?.
text)||it(e?.content)){let n=SS(e),r=it(e?.display_text)||it(n.display_text),o=kS.exec(r.trim()),i=ES(t),l=Mn(n.task_count)??(i.length||1),d=(Mn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?vS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:it(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:xr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(Jl,"helperNotice");function Xl(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(Xl,"noticesOf");function Zl(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(Zl,"noticedTask");var CS=new Set(["added","changed","removed"]),KS=new Set(["passed","failed","not run","blocked","needs review"]),NS=100,RS=9,BS=160,dn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Ls=s((e,t,n)=>Array.isArray(e)?e.map(r=>dn(r,n)).filter(Boolean).slice(0,t):[],"lines");function mp(e,t,n=null){let r=dn(e,BS);return r?{reason:r,notVerified:Ls(t,8,300),notCurrent:dn(n,300)}:null}
s(mp,"normalizeUnfinished");function hp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(hp,"mergeUnfinished");function gp(e){if(!e||typeof e!="object")return null;let t=dn(e.title,60),n=dn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:dn(o?.id,RS),text:dn(o?.text,100),result:KS.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,NS);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:CS.has(o?.kind)?o.kind:"changed",text:dn(o?.text,140),asset:dn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:dn(o?.
check,80),question:dn(o?.question,140),works:dn(o?.works,32),issues:Ls(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:Ls(e.tested,6,100),untested:Ls(e.untested,6,100),
checks:r,difficulty:dn(e.difficulty,240),notes:Ls(e.notes,3,200),suggestions:Ls(e.suggestions,4,60),unfinished:mp(e.unfinished,e.notVerified)}}s(gp,"normalizeReport");var ca=s(e=>`${e.id} · ${e.text}`,
"checkLine");function cb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ca)],failed:t.filter(r=>r.result==="failed").map(
ca),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ca(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(cb,"reportLines");var Fs=s((e,t)=>String(e??"")===Yl?gp(t):null,"rep\
ortOf");function Wn(e){if(e&&typeof e=="object")return e._multimodal?Wn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Wn,"toolResultObject");function ub(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(ub,"toolBuildRef");function pb(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(pb,"jsonValue");function db(e){let t=pb(e);return t&&typeof t=="object"?t:null}s(db,"callArgs");function Tn(e,t,n){let r=db(n);if(t==="to\
ol_call"){let o=pb(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:db(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Tn,"unwrapCalls");function ec(e){let t=Wn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(ec,"toolFailed");function PS(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(PS,
"engineError");var MS=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],TS=16;function Ho(e){
if(!e||typeof e!="object")return null;let t={};for(let n of MS){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,TS).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
s(Ho,"stepArgs");function tc(e,t,n=!0){let r=Wn(t),o=n&&e===$o?ub(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=s(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Yl&&i.ok===!0?gp(i.report):null,
p=String(e??"")===aa&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===to?lb(i):null;return{error:(c(i.error)??PS(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,unfinished:p?mp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(tc,"stepInfo");function yr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}s(yr,"withInfo");var nc=ge(null),bp=s(()=>nc.get(),"buildShowing"),no=ge({});function Us(e,t){let n=no.get();no.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Us,"injectBuildDraft");var Oe=ge({}),rc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),ro=ge(new Set),un=new Map,da=s(e=>un.has(e),"isBuildSession"),zs=new Map,fb=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Vl],js=ge(null),xp=s((e,{key:t,id:n,origin:r})=>js.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),oc=s(()=>js.set(null),
"closeHelperPanel"),mb=s(()=>typeof Xn=="function"?Xn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function yp(){let e=dt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??en(),at(e)??"default"]),n=zs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{zs.get(t)===r&&zs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ae(o).message)});zs.set(t,r),await r}s(yp,"retainChatRoute");function sc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(sc,"detachedChat");function hb(){for(let n of zs.values())n.then(r=>r?.()).catch(
()=>{});zs.clear(),un.clear();let e=Oe.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=sc(o);Oe.set(n)}}s(hb,"releaseBuildChats");async function ut(e,t={},n){
let r=dt();if(!r)throw new Ln;return At(r.route,e,t,n,{spawnPriority:"foreground"})}s(ut,"chatRequest");function gb(e=[]){let t=new Set(e);for(let[n,r]of un)t.has(r)&&un.delete(n);for(let n of t)Oe.get()[n]&&
Ge(n,r=>({...sc(r),busy:!1,missing:!0,deleted:!0}))}s(gb,"forgetDeletedChats");function Ge(e,t){let n=Oe.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Oe.set({...n,[e]:o})}s(Ge,"\
patchChat");function bb(e,t){return Zd(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&ml.has(e?.provider)?{fast:e.fast}:
{}}}s(bb,"newChatChoice");var xb=new Map;async function ic(e,t){let n=Oe.get()[e];return n?.runtime?(Ge(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:wr(e)):{ok:!1}}s(ic,"pic\
kBuildModel");async function wr(e,{confirmed:t=!1}={}){let n=Oe.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ge(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ut(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ge(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ge(e,c=>yr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ut("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Ge(e,l=>yr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ut("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Ge(e,l=>yr(l,{fast:o}))),Ge(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=Oe.get()[e];return i?.
heldPick&&!i.busy&&wr(e),{ok:!0}}catch(o){let{message:i}=Ae(o);return xb.set(e,Date.now()),Ge(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(wr,"applyBuildPick");async function yb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Oe.get()[e];if((xb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await wr(e)}return{ok:!0}}s(yb,"settleBuildPick");function wb(e){Ge(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(wb,"cancelBuildPick");var _S=200;function IS(e){let t=Xl(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===to&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!Zl(t,
o,i)))}))}s(IS,"helpersMayRun");async function vb(e){let t=Oe.get()[e];if(!(!t?.runtime||!IS(t.items??[])))try{let n=await ut("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ge(e,
r=>({...r,helpers:ab(r.helpers,n.subagents)}))}catch{}}s(vb,"refreshHelpers");async function ac(e,t){let n=Oe.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ut("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ae(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(ac,"stopHelpers");async function kb(e,t,n=null){let r=Oe.get()[e]?.runtime;return r?ut("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:_S,...n?{cursor:n}:{}}):
null}s(kb,"readHelperTranscript");var DS=new Set(["signature","projection","data","type"]);function wp(e,t){if(Array.isArray(e))e.forEach(n=>wp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))DS.has(n)||wp(r,t)}}s(wp,"nestedReasoning");function OS(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),wp(o,r);return n.join(`

`)}s(OS,"detailsText");function Ab(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Ab,"displayRows");function Sb(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??OS(n?.reasoning_details)}s(Sb,"storedThough\
t");function vp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(vp,"settledThoughts");function Eb({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Eb,"thoughtBeforeWords");function GS(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(GS,"messageText");function LS(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(LS,"matchingStep");function vr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Ab(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,b=s(()=>{if(d){let x=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((x,S,v,A,k)=>{let w={id:`history-${p++}`,gatewayId:x.
id,name:x.name,args:Ho(x.args),report:Fs(x.name,x.args),state:x.name===$o?"unknown":"done",startedAt:S},E=i[i.length-1];return r&&Object.assign(w,{sent:x.args,call:`${A}:${v}`,member:k}),E?.kind==="to\
ols"?E.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let S=GS(x),v=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,A=v===null?null:v*1e3;if(x.role==="user"){if(!S.trim())continue;if(Ql({...x,text:S})){let w=Jl(x,S);b(),i.push({kind:"user",text:w.title,at:A,notice:w});continue}let k=x.display_kind===
"steer";k||b(),i.push({kind:"user",text:S,at:A,followup:k})}else if(x.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:A,took:A&&h?(A-h)/1e3:null});let k=Sb(x,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:A}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:A});for(let w of Array.isArray(x.tool_calls)?x.tool_calls:[]){let E=w?.id??null,R=w?.function?.name??w?.name,C=g?.get(
E)??0,N=Tn(E,R,w?.function?.arguments??w?.args).map((B,U)=>y(B,A,E,C,U));g?.set(E,C+1),E&&c.set(E,{name:R,steps:N,finished:new Set})}}else if(x.role==="tool"){d=!0;let k=x.tool_call_id??null,w=x.name??
x.tool_name,E=c.get(k),R=Tn(k,w,x.args),C=S||x.content,N=Wn(C),B=ec({result:N}),U=R.length===1&&(!E||E.steps.length===1),M=E?.name==="tool_call"&&R.length===1&&["tool_call","tool"].includes(R[0].name),
P;M&&(U||B)?P=E.steps.filter(T=>!E.finished.has(T)):P=R.map((T,z)=>{let L=LS(E,T,z,R.length)??y(T,A,k,(g?.get(k)??0)-1);return L.args=L.args??Ho(T.args),r&&(L.sent=L.sent??T.args),L});for(let T of P)T.
finishedAt=A,A&&T.startedAt&&(T.duration=Math.max(0,(A-T.startedAt)/1e3)),U&&typeof k=="string"&&v!==null&&(T.resultCall={id:k,timestamp:v}),C&&(r&&(T.returned=C),T.info=tc(T.name,C,U)??T.info,B?T.state=
"failed":T.state==="unknown"&&(T.info?.buildRef||N?.ok===!0||N?.structuredContent?.success===!0)&&(T.state="done")),E?.steps.includes(T)&&E.finished.add(T);E&&(M||E.finished.size===E.steps.length)&&c.
delete(k)}A&&(u=A),o&&(h=A)}if(t)for(let[x,{steps:S,finished:v}]of c)for(let A of S.filter(k=>!v.has(k)))Object.assign(A,{state:"running",callId:x,turn:null});else b();return i}s(vr,"historyItems");async function lc(e,t){let n=await ye(zm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(lc,"requestBuildSnapshots");function cc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(cc,"snapshotFor");var FS=400;async function Cb(e){let t=(await ut("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Cb,"thoughtsShown");async function zS(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===$o&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await lc(t,e).catch(()=>!1);return new Set(
r.filter(i=>cc(i,o)))}s(zS,"confirmedBuilds");function Kb(e,t,n,r){return[r.some(o=>o.held)?Cb(n).then(o=>({shown:o,confirmed:new Set})):null,zS(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Kb,"historyAnswers");function Nb(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Oe.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,FS);Promise.all(t).then(r)})}s(Nb,"answersSo\
on");function Rb(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:vp(r,t)}s(
Rb,"answered");async function Bb(e,t){if(!Oe.get()[e]?.items.some(r=>r.held))return;let n=await Cb(t);n!==null&&Ge(e,r=>({...r,items:vp(r.items,n)}))}s(Bb,"settleThoughts");var qs=s(e=>e.items[e.items.length-1],"lastItem");function dc(e){let t=qs(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(dc,"closeThought");function mt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:dc(e)}s(mt,"sealText");function US(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...dc(
e),reply:{text:t,at:n}}}s(US,"holdWords");function jS(e,t,n){let r=qs(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=mt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(jS,"appendThought");function kp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(kp,"updateTool");function Yo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Yo,"touched");function qS(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===to&&r.state==="running"))return!0}return!1}s(qS,"waitsOnHelpers");function ua(e,t){
return e.activity===t?e:{...e,activity:t}}s(ua,"withActivity");function Ws(e,t,n=Date.now()){let r=mt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Ws,"endTurn");function uc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(uc,"lostTurns");function Pb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ql(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(Pb,"queuedTurns");var Ap=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Mb(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&qs(e)?.kind==="end"&&!e.reply))return e;if(Vl.includes(t.type)){let i=ib(e.helpers,t,o);return i===e.helpers?e:qS(e)?Yo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||qs(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===fp){let d=Jl(n);e={...mt(e),items:[...mt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...mt(e),items:[...mt(e).items,d],queued:c}}return{...mt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return mt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Yo(ua({...US(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Yo(ua(i?jS(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Yo({...e,items:Eb(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Yo(ua(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?ua(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?mt(e):{...mt(e),items:[...mt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Yo(ua(mt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&kp(e,n.tool_id,u=>u)!==
e)return e;let i=mt(e),l=Tn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Ho(u.args),report:Fs(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=qs(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Yo(kp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Tn(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??Ho(n.args),report:u.report??Fs(u.name,i[0]?.args),state:ec(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:tc(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=kp(e,n.tool_id,l);return{...c!==e?c:{...mt(e),items:[...mt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:Ho(u.args),report:Fs(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&qs(e)?.kind==="end"&&!e.reply)return e;let i=mt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Ws(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...mt(e),waiting:!0,lastEventAt:o,items:[...mt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=yr(e,n);if(!Array.
isArray(n.pending))return i;let l=uc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...mt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...mt(e),items:[...mt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Ws(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(Mb,"reduceChat");var kr=null;function Tb(){kr??=new Map}s(Tb,"startPromptChecks");function _b(){for(let e of kr.values())clearTimeout(e);kr=null}s(_b,"stopPromptChecks");function WS(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(WS,"toolRunning");function $S(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?mt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s($S,"mergeOpenRequests");async function HS(e,t){
if(kr!==t)return;t.delete(e);let n=Oe.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ut("session.resume",{session_id:e,omit_messages:!0});if(kr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ge(e,i=>{let l=$S(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Ws(l,"complete"):l}),kr===t&&!Oe.get()[e]?.busy&&Oe.get()[e]?.heldPick&&wr(e)}catch{if(kr!==t)return;Ge(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}kr===t&&Oe.get()[e]?.busy&&$s(e,WS(Oe.get()[e])?
2500:4e3)}}s(HS,"checkOpenRequests");function $s(e,t=1200){let n=kr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{HS(e,n)},t))}s($s,"schedulePromptCheck");var pa={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function pc(e,t){let n=Oe.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>Oe.get()[e]?.openId===r,"active");Ge(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await yp(),!o())return;let i=await ut("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&un.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Oe.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=vr(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if(Ge(e,g=>({...yr(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:Pb(d,u),lost:uc(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&$s(e),vb(e);let h=Kb(e,t,l,p);for(let g of h)g.then(b=>{o()&&Ge(e,y=>({...y,items:Rb(y.items,b)}))});if(m){if(await Nb(e,h),!o())return;Ge(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=Ae(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Ge(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(pc,"openBuildChat");async function fa(e){if(!Oe.get()[e]?.opening){for(let[n,r]of un)r===e&&un.delete(n);Ge(e,sc),await pc(e)}}s(fa,"reopenBuildChat");async function Sp(e,t,n){await yp();let r=await tb(
n);if(Rt())throw new Error(cn);let o=bb(t,r),i=await ut("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==
o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return un.set(c,l),Ge(l,u=>({...yr(u,d),runtime:c,title:e,items:[]})),
l}s(Sp,"createBuildChat");async function Vo(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Rt())return F.notify({kind:"warning",message:cn}),!1;if(!Oe.get()[e]?.
runtime&&(await pc(e),Rt()))return F.notify({kind:"warning",message:cn}),!1;let d=Oe.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await yb(e):{ok:!0},p=Oe.get()[e];if(i&&(p?.assetChange!==i||!rc(p)))return!1;
let m=Date.now(),h=!!p?.runtime,g=!!p?.lost?.length,b=!!p?.busy||g,y=mb(),x={kind:"user",text:n,at:m,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};Ge(e,v=>({...v,busy:h&&!g,activity:h&&!g?"thinking":v.activity,turnStartedAt:h&&!g?v.busy&&v.turnStartedAt?v.turnStartedAt:m:v.turnStartedAt,lastEventAt:m,
failedTurn:null,items:[...dc(v).items,x]})),c?.();function S(v){let A={kind:"error",text:v};l||(A.resend={text:t,shown:n,attachments:r}),Ge(e,k=>{let w=Ws({...k,items:[...k.items,A]},"error");return{...w,
failedTurn:[{...x,followup:!1},A,w.items.at(-1)]}})}if(s(S,"failed"),!p?.runtime)return S("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return S("The model change \
did not go through, so the message was not sent."),!o;$s(e);try{let v=r.length?`${r.map(nb).join(`
`)}
${t}`:t,A=await ut("prompt.submit",{session_id:p.runtime,submission_id:y,text:v});b&&(A?.status==="queued"||A?.status==="streaming")&&Ge(e,k=>{let w=k.items.findIndex(B=>B.submission===y);if(w===-1)return k;
let E={...k.items[w],followup:!1},R=k.items.filter(B=>B.submission!==y);if(A.status==="queued")return{...k,items:R,queued:[...k.queued??[],E]};let C=R.findIndex((B,U)=>U>=w&&B.kind==="end"),N=C===-1?w:
C+1;return{...k,items:[...R.slice(0,N),E,...R.slice(N)]}})}catch(v){let{message:A}=Ae(v);return S(A),/not.?found|4007|unknown session/i.test(A)&&fa(e),!o}return!0}s(Vo,"sendBuildChat");async function Ep(e){
let t=Oe.get()[e];t?.runtime&&await ut("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(Ep,"stopBuildChat");async function Ib(e){let t=Oe.get()[e];if(!(!t?.runtime||t.resuming)){if(Rt()){F.
notify({kind:"warning",message:cn});return}Ge(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ut("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of uc(o)){if(Rt()){Ge(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:cn});return}await ut("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Ge(e,l=>({...l,lost:[],resuming:!1})),i||await Vo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Ge(e,r=>({...r,resuming:!1,lostFailure:Ae(n).message}))}}}s(Ib,"resumeBuildChat");async function Cp(e,t,n){let r=Oe.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ut("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ae(l).notLoaded)throw l;if((await ut(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ut("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ut("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[pa[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Ge(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${Ae(l).message}`})}}s(Cp,"answerBuildPrompt");function $n(e){let t=dt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${Ae(n).message}`}))}s($n,"openInFullChat");var Kp=s(e=>rc(e)&&!e.assetChange,"canSendAssetChange");async function Db(e,t,n,r){if(!Kp(Oe.get()[e]))return!1;let o={path:r[0].path,text:n};Ge(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Oe.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Ml(o.path),Ge(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Oe.
listen(d);try{return c=await Vo(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(Db,"sendAssetChange");async function Ob(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ye(Fm,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ae(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ae(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Ob,"restoreProjectBuild");function Gb({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ks,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(Gb,"BuildPill");var YS=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Lb({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=K(!1),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),b=D(null);Rn(l,
b,()=>c(!1),{event:"mousedown",capture:!1}),I(()=>{if(!l){m(null);return}let k=!0;return u(null),lc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,x=[
...e].reverse().map(k=>({build:k,snapshot:cc(k,d),key:k.key})),S=x.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(x.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,R=k.reason==="before-restore"||Number.isFinite(k.backup?.at),C=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,N=new Date(C);(R||E&&!v.has(w))&&Number.isFinite(C)&&Number.isFinite(N.getTime())&&A.push({key:`snapshot:${w}`,snapshot:{id:w},at:C,savedAt:YS.format(N),backup:R})}return x.push(...A.sort((k,w)=>w.
at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:k,snapshot:w,key:E,savedAt:R,backup:C})=>{let N=k===
y,B=k===S,U=!k||k.state!=="failed"&&!(B&&N&&n.state!=="changed"),M=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,P=k?.title??(C?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${P.toLowerCase()} from ${R}`,z=k?[k.endAt?Cs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":B?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${R} · ${w.id}`:R;return f("div",{className:N?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":N?"":" old"}`,children:`#${k.n}`}):a(O,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:z})]}),p?.key===E?f("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!M||!U,onClick:s(async()=>{g(!0);try{await i(w,T,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,U?a(Tt,{label:t?`Wait until ${Se} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!w,onClick:s(()=>m({key:E,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Lb,"BuildsMenu");function Ct(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Ct,"watchSize");function Fb({game:e}){let[t,n]=dr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(Fb,"SwitcherThumb");function zb(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Ns[i.state]??Ns.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(zb,"switcherEntries");var Np=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),VS=s(e=>(Ns[e.state]??Ns.unbuilt)[1],"libraryWhen");function Ub({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=K(!1),[h,g]=K("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,y]=K(""),[x,S]=K(null),v=D(null),A=D(null),k=e.filter(H=>H.key!==n),w=k.filter(H=>H.state?.waiting).length,E=k.filter(H=>H.state?.busy&&!H.
state?.waiting).length,R=k.some(H=>H.state?.unread),C=b.trim().toLowerCase(),N=C?t.filter(H=>H.title.toLowerCase().includes(C)):t,B=s(()=>{m(!1),g("menu"),y(""),S(null)},"close");I(()=>{if(!p)return;let H=s(
()=>[...v.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=s(Q=>{v.current&&!v.current.contains(Q.target)?B():x&&!Q.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),V=s(Q=>{if(Q.key==="Escape")Q.preventDefault(),x?S(null):h==="library"?(g("menu"),y("")):(B(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let te=H(),re=te.indexOf(document.activeElement);Q.preventDefault(),te[(re+(Q.key==="ArrowDown"?1:-1)+te.length)%te.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",V)}},[p,h,!!x]),I(()=>{if(p)if(x)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let H=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(H.find(ae=>ae.
getAttribute("aria-current")==="true")??H[0])?.focus?.()}},[p,h,x?.key]);let U=s(H=>{B(),o(H)},"pick"),M=s((H,ae,V)=>{if(!H.stored)return;let Q=A.current?.getBoundingClientRect?.();S({key:H.key,x:Q?ae-
Q.left:16,y:Q?V-Q.top:16})},"openMenuAt"),P=x?e.find(H=>H.key===x.key):null,T=P?f("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:s(()=>{B(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!P.
state?.busy,onClick:s(()=>{B(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,L=e.filter(H=>H.game).map(H=>H.title),G=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,q=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>U("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((H,ae)=>f("button",{"aria-current":n===H.key?"true":void 0,className:`cs-b-game${H.
state?.waiting?" wait":""}`,onClick:s(()=>U(H.key),"onClick"),onContextMenu:s(V=>{H.stored&&(V.preventDefault(),M(H,V.clientX,V.clientY))},"onContextMenu"),onKeyDown:s(V=>{if(H.stored&&(V.key==="Conte\
xtMenu"||V.shiftKey&&V.key==="F10")){V.preventDefault();let Q=V.currentTarget.getBoundingClientRect();M(H,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Fb,{game:H.game}),
f("span",{className:"nm",children:[a("b",{children:H.title}),a("small",{children:H.sub})]}),Np(H.state),ae<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},H.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Y=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(H=>y(H.target.value),"onChange"),onKeyDown:s(H=>{H.key==="Enter"&&N[0]&&(H.preventDefault(),U(N[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:N.map(H=>f("button",{className:"cs-b-game",onClick:s(()=>U(H.id),"onClick"),role:"menuitem",type:"button",children:[a(Fb,{game:H}),f("span",{className:"nm",children:[a("b",{children:H.
title}),a("small",{children:VS(H)})]}),a("span",{className:"go",children:"Start editing"})]},H.id))},"shelf"),N.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),G?a("p",{className:"cs-b-sw-foot",children:G},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?B():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:k.filter(H=>H.state?.waiting).map(H=>H.title).join(", "),type:"button",children:`${w} needs you`}):E?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?Y:q,T]}):null]})}s(Ub,"BuildSwitcher");var Rp=126,jb=560;function QS(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(QS,"shelfOrder");function JS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(JS,"labelNote");function XS(e,t,n){let r=Math.max(1,Math.floor((e+26)/Rp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(XS,"shelfFit");function qb({entries:e,others:t,onSelect:n,onAll:r}){let o=D(
null),[i,l]=K({width:5*Rp,height:jb});I(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*Rp),height:p.clientHeight}),
"measure");return m(),Ct(m,p)},[]);let c=QS(e);if(!c.length||i.height<jb)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,XS(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Go,{game:p.game,label:`${p.title}, ${p.sub}`,note:JS(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Np(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(qb,"CartShelf");var fc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Wb(e,t,n){try{let r=await ye(Ao,{action:e,game:t,...n},12e4);return r?.ok?r:{error:r?.
error||"Discover is unavailable. Try again."}}catch(r){return{error:Qe(r,"reach Discover")}}}s(Wb,"discover");function $b(e,t,n,r){let[o,i]=K(!1),[l,c]=K(!1),[d,u]=K({}),[p,m]=K(null),h=e.rom?.sha256,
g=p?.build===h?p?.answer:null,[b,y]=K(0);I(()=>{if(!o)return;let E=!0;return Wb("discoverCheck",e.id).then(R=>{E&&m({build:h,answer:R})}),()=>{E=!1}},[o,b,e.id,h]);function x(E){r(),u(R=>({...R,...E}))}
s(x,"edit");function S(E){i(E),m(null),x({rights:!1})}s(S,"toggle");function v(){r(),m(null),y(E=>E+1)}s(v,"recheck");let A=[...new Set(g?.screenshots||[])],k={title:d.title??(n?.title||t?.title||e.displayTitle||
e.title||g?.title||""),description:d.description??(n?.description||t?.description||g?.description||t?.tagline||""),genre:d.genre??(n?.genre||t?.genres?.find(E=>fc.includes(E))||"Other"),screenshots:d.
screenshots??A.slice(0,1),rights:d.rights||!1},w=!l&&g?.ok&&!g.checks.some(E=>E.status==="failed")&&k.title.trim()&&k.title.length<=64&&k.description.trim()&&k.description.length<=500&&fc.includes(k.genre)&&
k.screenshots.length&&k.screenshots.length<=3&&k.rights;return{enabled:o,toggle:S,reading:l,setReading:c,edit:x,captured:A,local:g,recheck:v,listing:k,ready:w}}s($b,"useListing");function mc(e,t,n,r){
let[o,i]=K(()=>r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=D(0);async function d(p,m){let h=++c.current;i(b=>p==="discoverSubmit"?{busy:p,listing:m.commit===n?b.listing:null}:{...b,busy:p,error:null});
let g=await Wb(p,e,{account:t,...m});h===c.current&&i(b=>g.error?{...b,busy:null,error:g.error,failed:p}:{...g,listing:g.listing||b.listing})}s(d,"run");let u=s(()=>d("discoverStatus"),"refresh");return I(
()=>(l||(i({}),t&&n&&u()),()=>{c.current+=1}),[e,t,n,l]),{...o,refresh:u,submit:s(p=>d("discoverSubmit",{rights:!0,...p?{commit:p}:{}}),"submit"),withdraw:s(()=>d("discoverWithdraw",{number:o.number}),
"withdraw")}}s(mc,"useSubmission");var ZS={checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",rejected:"Rejected",withdrawn:"Withdrawn",publishing:"Publishing",live:"Live",none:"Not sub\
mitted"};function Bp({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("input",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share t\
his game and its artwork."]})}s(Bp,"Rights");function hc({ctx:e,submission:t,version:n,editing:r,justPublished:o,commit:i}){let[l,c]=K(null),[d,u]=K(!1),{status:p,error:m,busy:h,number:g,feedback:b,url:y,
listing:x,failed:S}=t,v=!!g&&["checking","inReview","changesRequested","failed","none"].includes(p),A=S==="discoverSubmit",k=!r&&(x||o)&&["none","withdrawn","changesRequested","failed","rejected"].includes(
p),w=p==="none"?"Submit":"Resubmit",E={discoverSubmit:"Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function R(C){u(!1),c(C)}return s(R,"choose"),!o&&!m&&!h&&(!p||p===
"none"&&!x)?null:f("section",{className:"cs-share-status","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",E[h]||
ZS[p]||(A?"Submission failed":"Status unavailable")]}),y&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(y)?f(Ot,{ctx:e,href:y,children:["#",g]}):null,f("button",{type:"button",disabled:!!h,
onClick:()=>{R(null),t.refresh()},children:[a(O,{name:"refresh",size:13}),"Refresh"]})]}),b?a("div",{className:"cs-share-feedback",children:b}):null,m?a("div",{role:"alert",children:m}):null,!h&&l==="\
withdraw"?f("div",{className:"cs-share-bar",children:[f("strong",{children:["Withdraw submission #",g,"?"]}),a("button",{type:"button",onClick:()=>R(null),children:"Keep submission"}),a("button",{type:"\
button",onClick:()=>{R(null),t.withdraw()},children:"Confirm withdrawal"})]}):!h&&k&&l==="submit"?f(je,{children:[f("strong",{children:[x?.title&&x.title+" · ","v",n]}),a(Bp,{checked:d,onChange:u}),f(
"div",{className:"cs-share-bar",children:[a("button",{type:"button",onClick:()=>R(null),children:"Back"}),a("button",{type:"button",disabled:!d,onClick:()=>{R(null),t.submit(i)},children:"Confirm subm\
ission"})]})]}):!h&&(A||k||v)?f("div",{className:"cs-share-bar",children:[A?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):k?f("button",{type:"button",onClick:()=>R(
"submit"),children:[w," v",n]}):null,v?a("button",{type:"button",onClick:()=>R("withdraw"),children:"Withdraw"}):null]}):null]})}s(hc,"DiscoverStatus");function Hb({ctx:e,result:t,close:n,game:r}){let o=mc(r,t.account,t.commit,t.submission),i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Upl\
oad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(hc,{ctx:e,submission:o,version:i.version,commit:i.commit,justPublished:!0}):null,
f("div",{className:"cs-share-actions",children:[i.url?a(Ot,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{sn(e,i.path,"Export path copied.")},children:"Show in folde\
r"}),i.url?a(j,{variant:"outline",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(Hb,"ShareResult");var Mp="gameJobs",ma=ge(null),bc=new Set,oo=ge({}),gc=new Map,Pp=0,Qo=ge(0),eE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},ao=s(e=>eE[e?.kind]??"Working…","jobLabel"),tt=s(e=>e?.state==="running","running");function Yb(e){for(let[n,r]of Object.entries(e.storage.get(Mp,{})??{})){let o=oo.get()[n];if(o&&!tt(o))continue;
let i=Vb(r?.method,r?.params??{});i&&wu(i,n)&&Qb(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&xc(e,n.
payload)}),t("plugin.hermretro.updates",()=>Qo.set(Qo.get()+1)))}s(Yb,"watchJobs");function xc(e,t){let n=oo.get()[t.id];n&&!tt(n)||(oo.set({...oo.get(),[t.id]:t}),!tt(t)&&n?.state!==t.state&&(Qo.set(
Qo.get()+1),_p(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),tE(t),nE(e,t)))}s(xc,"record");function tE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Zn("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Zn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(tE,"removed");function nE(e,t){so(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&io(e,t.id))}s(nE,"settle");function so(e){return ma.get()===null&&ma.set(e.storage.get(Mp,{})??{}),ma.get()}s(so,"started");function Tp(e,t){e.storage.set(Mp,t),ma.set(
t)}s(Tp,"keep");function io(e,t){let{[t]:n,...r}=so(e);_p(t,!1),Tp(e,r)}s(io,"forget");function vn(e){return so(e),se(ma)}s(vn,"useStarted");function Vb(e,t){if(e===vi)return t.updateId;if(e===Za)return t.
id;if(e===Zt)return t.holder}s(Vb,"swapTarget");function Qb(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(Pp||r||bc.has(n))){r=!0;try{let i=await ye(Od,{ids:[n]});if(!gc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?xc(e,l):Jb(e,n)}catch{}finally{r=!1}}},2e3);gc.set(n,{id:t,stop:o})}s(Qb,"followSwap");function _p(e,t){let n=gc.get(e);n&&(gc.delete(e),n.stop(),Ui(n.id,
e,t))}s(_p,"endSwap");function Jb(e,t){_p(t,!0),io(e,t)}s(Jb,"lostSwap");async function jt(e,t,n){let r=Xn(),o=Vb(t,n);if(o){let l=Ee(),c=await vu(o,r);if(c)return{error:c};if(l!==Ee())return Ui(o,r,!1),
{error:"The connection changed. Try again."};Qb(e,o,r)}Tp(e,{...so(e),[r]:{method:t,params:n}}),bc.add(r);let i;try{i=await ye(t,{...n,requestId:r})}catch(l){return l instanceof Ln||Ae(l).notLoaded?(io(
e,r),{error:Qe(l,"install games")}):{requestId:r}}finally{rE(e,r)}return i?.ok===!0&&i.job?(xc(e,i.job),{job:i.job}):(io(e,r),{error:i?.error||"The change could not start."})}s(jt,"startJob");function rE(e,t){
bc.delete(t);let n=so(e)[t];n&&Tp(e,{...so(e),[t]:{...n,sentAt:Date.now()}})}s(rE,"sent");function oE(e,t,n){return!bc.has(t)&&(so(e)[t]?.sentAt??0)<n}s(oE,"couldSee");function Ar(e,t,n){let r=De(),o=se(
oo),i=se(Qo),l=vn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(tt)||(n??[]).some(p=>tt(p.job));I(()=>(Pp++,()=>{Pp--}),[]);let u=ve({queryKey:[W,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await ye(Od,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(b=>b.id)),m=u.data.askedAt??0,h=s(b=>!p.has(b)&&oE(e,b,m),"gone");for(let b of u.data.jobs)xc(e,b);for(let b of Object.keys(so(e)))h(b)&&Jb(e,b);let g=Object.values(
oo.get()).filter(b=>tt(b)&&h(b.id));g.length&&(oo.set(Object.fromEntries(Object.entries(oo.get()).filter(([b])=>!g.some(y=>y.id===b)))),Qo.set(Qo.get()+1))},[u.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[
W,"games"]}),r.invalidateQueries({queryKey:[W,"gameBuildStatus"]}))},[i]),o}s(Ar,"useJobs");function lo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&tt(r))??
n}s(lo,"jobFor");var Ip=s(e=>"data:image/png;base64,"+e,"png");async function sE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Ip(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(sE,"readScr\
eenshot");function iE({editor:e}){let t=D(null),[n,r]=K(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(sE));if(!t.current)return;let b=[...i,...g];if(new Set(
b).size!==b.length)throw new Error("Choose different screenshots.");l({screenshots:b})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),f("div",{role:"group","aria-label":"Screenshots",children:[f("div",{className:"cs-share-bar",children:[f("strong",{children:["Screenshots · ",i.length,"/3"]}),
a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.current.click(),children:[a(O,{name:"add",size:13}),
c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||!g&&i.length===3,"aria-label":"Screenshot "+
(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:Ip(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"alert",children:n}):null,!n&&e.local?.ok&&
!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(iE,"Screenshots");function aE({local:e,recheck:t}){if(!e)return a("strong",{role:"status",children:"Ch\
ecking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===1?" warning":" warnings")].filter(Boolean).join(" \
· ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[a("summary",{"data-status":r?"failed":o?"warni\
ng":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(O,{name:c==="passed"?"check":c==="warning"?"warning":"error",size:14}),
f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Recheck"]})]})}s(aE,"Checks");function Xb({editor:e}){
let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=D(null);return I(()=>{t&&c.current?.scrollIntoView?.({block:"start"})},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("\
label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[
f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",
{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.target.value}),children:fc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("tex\
tarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o({description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the t\
itle to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the description to 500 characters."}):null,a(iE,{editor:e}),a(aE,{local:i,recheck:l}),a(Bp,{checked:r.rights,
onChange:d=>o({rights:d})})]}):null]})}s(Xb,"DiscoverListing");function Zb({game:e,listing:t,report:n}){let r=on(e,!0),o=D(null);return I(()=>{o.current?.scrollIntoView?.({block:"nearest"})},[]),f("se\
ction",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{children:[a("h3",{
children:t.title}),f("code",{children:["@",n.github.login," · ",t.genre," · v",n.version]})]})]}),a("div",{className:"cs-share-feedback",children:t.description}),a("div",{className:"cs-share-shots",
children:t.screenshots.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Ip(i)},l))})]})}s(Zb,"DiscoverPreview");function ha({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(je,{children:[a("cod\
e",{children:o}),a(Va,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):f(je,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ot,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(je,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ot,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(ha,"GithubSetup");function yc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=K(!1),l=D(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(je,{children:[a(O,{name:"\
link-external",size:r?14:13}),"Share"]});return f(je,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(ht,{open:o,onOpenChange:i,children:a(uE,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(yc,"ShareButton");function ex(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(ex,"size");function Dp({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(Dp,"Choices");function Sr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Sr,"Row");function lE({game:e,report:t,github:n}){let r=on(e,!0),o=Po(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&ex(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(Dt,{disabled:!0,
image:r,title:l}):a(O,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(O,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(lE,"GameSummary");function Op(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(Op,"setupProblem");function cE({files:e,changed:t,warnings:n}){let[r,o]=K(null),i=D(null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Sr,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",ex(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(cE,"ReviewDetails");var dE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function uE({ctx:e,game:t,close:n,
opener:r}){let o=Ar(e,"share",[t]),i=vn(e),[l,c]=K(()=>Object.keys(i||{}).find($=>i[$].params.id===t.id&&[Ao,tr].includes(i[$].method))),d=o[l],[u,p]=K(()=>i?.[l]?.params.kind||(i?.[l]?.method===tr?"p\
ublish":"export")),m=u==="publish",[h,g]=K(()=>["ready","unchecked"].includes(t.state)),[b,y]=K(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[x,S]=K(null),[v,A]=K(!1),[k,w]=K(null),
[E,R]=K(!1),[C,N]=K(""),[B,U]=K(!1),[M,P]=K(0),[T,z]=K(null),L=D(0),G=s(()=>P($=>$+1),"refresh"),q=!!(l&&(!d||tt(d))),Y=["installCli","installGit"].includes(d?.kind),H=d?.result&&!Y?d.result:x?.settled?
x:null,ae=m&&x?.github?.signedIn?x.github.login:null,V=mc(t.id,ae,x?.published?.commit),Q=$b(t,x?.card||t.card,V.listing,oe),te=ae&&Q.enabled?Q.listing:null;I(()=>{d?.state==="failed"?(z(null),N(d.error?.
error||"Try again."),c(null),A(!1),S($=>T&&$?{...$,review:null}:null)):Y&&d?.state==="succeeded"?(c(null),G()):l&&!d&&!i?.[l]&&(z(null),c(null),A(!1),S(null),N("Connection lost. Check the destination \
before retrying."))},[l,d,i,Y]);async function re($){let Ue=++L.current;U(!0),N("");try{if(m&&!$){let we=await ye(tr,{action:"status"});if(Ue!==L.current)return;if(!we?.ok)throw new Error(we?.error||"\
Could not check GitHub setup.");if(w(we),!we.git||!we.gh){S(null);return}}let me=$&&te?{...te,title:te.title.trim(),description:te.description.trim()}:null,nt=await ye(Ao,{...b,id:t.id,kind:u,action:"\
review",...me?{account:ae,discover:me}:{}},me?12e4:void 0);if(Ue!==L.current)return;if(!nt||nt.error){N(nt?.error||"Could not review the game."),S(we=>we&&{...we,review:null});return}let yt=nt.warnings?.
some(we=>we.code==="ROM_OMITTED"),bt=nt.blocking?.some(we=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(we.code));if(nt.rom?g(!0):(yt||bt)&&g(!1),!m&&!M&&!$&&b.mode==="source"){let we=nt.
blocking?.some(rt=>rt.code==="NO_SOURCE");if(we||b.format==="zip"&&yt){y(we?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),G();return}}m&&nt.blocking?.some(Op)?R(!0):m&&nt.github?.signedIn&&
R(!1),S(nt),z($&&nt.review?me:null),A(!!($&&nt.review&&(!Q.enabled||me)))}catch(me){Ue===L.current&&N(Qe(me,"review the game"))}finally{Ue===L.current&&U(!1)}}s(re,"review"),I(()=>(l||re(!1),()=>{L.current+=
1}),[u,M]);function oe(){L.current+=1,z(null),U(!1),N(""),A(!1),S($=>$&&{...$,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}s(oe,"invalidate");function de($,Ue){$==="account"?(Q.toggle(
!1),S(null)):oe(),y(me=>({...me,[$]:Ue,...$==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes($)&&G()}s(de,"change");function ie(){R(!1),S($=>$&&{...$,blocking:$.
blocking?.filter(Ue=>!Op(Ue))}),G()}s(ie,"signedIn");function _($){$!==u&&(Q.enabled&&Q.toggle(!1),z(null),S(null),w(null),R(!1),A(!1),p($))}s(_,"tab");async function X($){U(!0),N("");let Ue=$!=="conf\
irm",me=await jt(e,Ue?tr:Ao,Ue?{action:$,id:t.id}:{action:$,id:t.id,kind:u,review:x.review,...T?{submit:!0}:{}});U(!1),me.error?(z(null),N(me.error),A(!1),S(nt=>T&&nt?{...nt,review:null}:null)):c(me.job?.
id||me.requestId)}s(X,"begin");async function ee(){try{let $=await ye(Ao,{action:"cancel",id:t.id,requestId:l});$?.ok||N($?.error)}catch($){N(Qe($,"cancel sharing"))}}s(ee,"cancel");async function ke(){
let $=await e.os.pickOpenPath({directories:!0,title:"Export destination"});$&&de("destination",$)}s(ke,"browse");function fe($,Ue,me,nt){let yt=(v&&Ue!=="bump"?me:b[Ue])??me??"",bt=Ue==="changes"&&Pe;
return a(Sr,{name:bt?$+" *":$,children:Ue==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":$,value:yt,onChange:we=>de(Ue,we.target.value)}),f("b\
utton",{type:"button",onClick:()=>{ke()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):v?a("strong",{children:yt}):nt?a("select",{"aria-label":$,value:yt,onChange:we=>de(Ue,we.target.value),children:nt.
map(we=>a("option",{value:we,children:we},we))}):a("input",{"aria-label":$,value:yt,required:bt,maxLength:Ue==="changes"?300:void 0,onChange:we=>de(Ue,we.target.value)})})}s(fe,"field");let Fe=x?.manifest,
he=h?"Game + Source":"Source only",Re=[...new Set([x?.github?.login,...k?.accounts||[]].filter(Boolean))],le=x?.blocking||[],ue=m&&k&&(!k.gh||!k.git||E),ze=ue?le.filter($=>!Op($)):le,$e=x?.warnings?.find(
$=>$.code==="PUBLIC_HISTORY"),He=(x?.warnings||[]).filter($=>$.code!=="PUBLIC_HISTORY"),Ye=x?.repo?.state==="missing"?"Create & publish":x?.published?"Publish update":"Publish",ne=b.format==="zip"?"Ex\
port ZIP":"Export folder",be=x?.review&&(!m||v),_e=m&&ae&&!v,Pe=!!_e&&(!te||!!x.published),Ie=B||Pe&&!b.changes?.trim()||_e&&te&&!Q.ready||m&&["discoverSubmit","discoverWithdraw"].includes(V.busy),Ze=q||
B&&be;function We($){r.current?.isConnected&&($.preventDefault(),r.current.focus({preventScroll:!0}))}return s(We,"restoreFocus"),f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:We,children:[f(pt,{children:[a(ft,{children:"Share game"}),!H&&!Ze?f(je,{children:[a(Dp,{label:"Destination",value:u,change:_,choices:[["export","Export","desktop-do\
wnload"],["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
H?a(Hb,{ctx:e,result:H,close:n,game:t.id}):Ze?f("div",{className:"cs-share-result",role:"status",children:[dE[d?.step]||"Connecting…",d&&!Y&&["starting","checking"].includes(d.step)?a(j,{variant:"ou\
tline",onClick:()=>{ee()},children:"Cancel"}):null,C]}):f(je,{children:[f("div",{className:"cs-share-body",children:[a(lE,{game:t,report:x,github:m}),a(Sr,{name:"Contents",children:v?a("strong",{children:b.
mode==="source"?he:"Game only"}):a(Dp,{label:"Contents",value:b.mode,change:$=>de("mode",$),choices:[["source",he],["game","Game only"]]})}),Fe?a(Sr,{name:"ROM",children:a("code",{children:x.rom||"Not\
 included"})}):null,m?ue?f(je,{children:[k.git&&k.gh&&Re.length?a(Sr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:$=>de("account",$.target.value),children:[a("option",
{value:"",disabled:!0,children:"Choose account"}),Re.map($=>a("option",{value:$,children:$},$))]})}):null,a(ha,{ctx:e,setup:k,install:X,refresh:ie})]}):x?.github?.signedIn?f(je,{children:[Re.length>1&&
!v?fe("Account","account",x.github.login,Re):f(Sr,{name:"Account",children:["@",x.github.login]}),x.published||v?a(Sr,{name:"Repository",children:a("code",{children:x.repo.name})}):fe("Repository","re\
po",x.repo.name),fe("License","license",x.licence,x.licenses),fe("Copyright","copyright",x.copyright),x.published?fe("Version bump","bump","patch",["patch","minor","major"]):null,fe("Changelog","chang\
es",x.changes||b.changes),!v&&x.published?a(hc,{ctx:e,submission:V,version:x.published.version,commit:x.published.commit,editing:Q.enabled},ae):null,v?T&&a(Zb,{game:t,listing:T,report:x}):a(Xb,{editor:Q}),
x.published?f("details",{children:[a("summary",{children:"Publish history"}),[x.published,...x.published.history||[]].map($=>a(Sr,{name:"v"+$.version,children:f("code",{children:[$.commit.slice(0,8),"\
 · ",$.source?"Source":"Game only"]})},$.commit))]}):null]}):null:f(je,{children:[a(Sr,{name:"Format",children:a(Dp,{label:"Format",value:b.format,change:$=>de("format",$),choices:[["folder","Folder"],
["zip","ZIP"]]})}),fe("Destination","destination",x?.destination),fe("Name","name",x?.name)]}),C?a("div",{role:"alert",children:C}):null,ze.map(($,Ue)=>a("div",{role:"alert",children:$.message},Ue)),$e?
a("div",{className:"cs-share-warn",children:$e.message}):null,x?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",x.removed.length,")"]}),x.removed.map(
$=>a("div",{children:$},$))]}):null,Fe||He.length?a(cE,{files:Fe,changed:m&&x.changed,warnings:He}):null]},u+v),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:v?()=>A(
!1):n,children:v?"Back":"Cancel"}),ue?a("button",{type:"button",disabled:B,onClick:G,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:!!Ie,onClick:()=>be?void X(
"confirm"):void re(!0),children:[a(O,{name:m?"cloud-upload":"desktop-download",size:15}),B?"Checking…":be?T?"Publish & submit":m?Ye:ne:te?"Preview listing":m?"Review upload":"Review export"]})]})]})]})}
s(uE,"SharePanel");var tx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${Le};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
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
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${Le};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var nx=tx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root [data-slot=dialog-overlay].cs-share-overlay{backdrop-filter:bl\
ur(2px);background:color-mix(in
srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto \
50%;
translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in\

srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0\
}
.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share [da\
ta-slot=dialog-header]
h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${Le};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;
margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-strok\
e-secondary)}
.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11\
px/1.3
${J};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options butt\
on:not([aria-pressed=true]):hover,
.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share [data-slot=dialog-header] .cs-share-opt\
ions{
gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Le};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share [data-slot=dialog\
-header]
.cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:n\
one}
.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${J};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var\
(--ui-green)}
.cs-share code{font:12px/1.6 ${J};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;
justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700\

17px/1.2 ${Le};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}\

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

16px/1 ${Le};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-actions .cs-share-primary:hover{background:color-mix(in srgb,var(--ui-accent)\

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
.cs-share-row input,.cs-share-path{width:100%}}`;var rx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
font:700 20px/1 ${Le};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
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
text-overflow:ellipsis;white-space:nowrap}`;var ox=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var ba=new Map,pE=mn();function ga(e){clearTimeout(ba.get(e)?.timer),ba.delete(e)}s(ga,"forget");function sx(e){let t=pE(e,()=>ba.forEach((r,o)=>ga(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of ba)
tn(o.owner,null,o.revision)?Ee().key===o.owner.key&&(ga(r),Hn("cancel",{session:r},o)):ga(r)},"resume");t.add(hn.listen(n)),t.add(lt.listen(n))}s(sx,"watchDeviceCleanup");async function Hn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ye(gs,o,r);if(!tn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!Xe(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,gs,o,r);
if(e==="cancel"&&Ee().key!==n.owner.key){let{session:i}=t;return ga(i),ba.set(i,{target:n,timer:setTimeout(()=>ga(i),12e4)}),{ok:!1}}return await F.request(gs,o,r)}catch(o){return{ok:!1,error:Qe(o,"in\
stall on your Chromatic")}}}s(Hn,"askDevice");var Gp=ge(0),Lp=ge(0),xa=new Map,fE=["scanning","dispatching","flashing"],mE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},hE=s(
()=>Gp.set(Gp.get()+1),"followFlashes"),ix=s(()=>Lp.set(Lp.get()+1),"forgetDeviceStatus");function ax(e){e?.requestId&&xa.set(e.requestId,_n(e)?"following":"told"),hE()}s(ax,"followFlash");var _n=s(e=>!!e&&
e.phase!=="settled","writing");function wc(e){return _n(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":mE[e?.outcome]??null}s(wc,"flashLabel");function lx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(lx,"tell");function gE(e){for(let t of e){let n=xa.get(t.requestId);_n(t)?n!=="told"&&xa.set(t.requestId,"following"):n==="following"&&(xa.set(t.requestId,"told"),lx(t))}}s(gE,
"observe");function Fp(e){let t=De(),n=se(Gp),r=se(Lp),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ve({queryKey:[W,"deviceInstall",r],queryFn:s(()=>Hn("status"),"queryFn"),enabled:n>
0||o.some(_n),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(_n)||fE.includes(p?.session?.state)||o.some(_n)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{gE(l),l.some(u=>u.phase==="\
settled"&&xa.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[W,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Hn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&lx(p.record),t.invalidateQueries({queryKey:[
W,"games"]}),i.refetch?.()},"check")}}s(Fp,"useDeviceOps");function cx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(cx,"Art");function dx({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(j,{onClick:s(()=>{sn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(dx,"GamesFolder");var Er=ge(null);function ux(){let e=se(Er),t=se(hn),n=se(lt);return I(()=>{e&&e===Er.get()&&!Xe(e.target)&&wa()},[e,t,n]),e&&Xe(e.target)?e:null}s(ux,"useFlash");var bE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function kc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?bE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(kc,"installBlocked");var vc=s(e=>Er.get()===e&&Xe(e.target),"current");function Hs(e,t){let n={...e,...t};return Er.set(n),
n}s(Hs,"show");async function ya(e,t,n){if(!Xe(n))return;let r=Hs({surface:t,game:e,target:n},{step:"finding"}),o=await Hn("devices",{game:e.id},n,12e4);if(!vc(r)){o.session&&Hn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?Hs(r,{step:"none",diagnostics:o.diagnostics??[]}):(Er.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=Hs(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await zp(l,i[0].choice)}s(ya,"startFlash");
async function zp(e,t){if(!vc(e))return;let n=Hs(e,{step:"reading"}),r=await Hn("confirm",{session:e.session,choice:t},e.target);if(vc(n)){if(r.ok!==!0){wa(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}Hs(n,{step:"confirm",facts:r})}}s(zp,"chooseDevice");async function px(e){if(!vc(e))return;let t=Hs(e,{step:"sending"}),n=await Hn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Er.get()===t&&Er.set(null),Xe(e.target)&&(ax(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(px,"confirmFlash");function wa(){let e=Er.get();
!e||e.step==="sending"||(Er.set(null),e.session&&Hn("cancel",{session:e.session},e.target))}s(wa,"closeFlash");var xE=36e5;function fx(e){let t=De();ve({queryKey:[W,"gameUpdates",e],queryFn:s(async()=>{let n=await ye(Wm,{});return n&&t.invalidateQueries({queryKey:[W,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:xE,refetchOnWindowFocus:!1,retry:!1})}s(fx,"useUpdateCheck");function mx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}s(mx,"updateLabel");var gx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",hx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function yE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:Lt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>Vt(e,t,gu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>Vt(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>Vt(e,t,Ss(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se}\
 shows it beside the chat when it is built.`,run:s(()=>Vt(e,t,Ss(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(yE,"prim\
aryAction");function wE(e,t,n,r){let o=t.install,i=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!o&&t.source&&i)return[r("tools","Build ROM",()=>n.build(t))];if(!o||!n)return[];let l=o.
previous,c=l?.mode&&l.mode!==o.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),u=o.origin?.startsWith("https://github.com/")?
o.origin.replace(/\.git$/,""):null;return[o.mode==="game+source"&&i?r("tools","Build ROM",()=>n.build(t)):null,o.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,u||o.local?r("\
cloud-download",o.local?"Import another version":o.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(u&&o.mode==="game"))):null,u?r("github","View on GitHub",()=>e.os.openExternal(u)):
null,u?r("history","Version history",()=>e.os.openExternal(u+"/commits/"+encodeURIComponent(o.branch||"HEAD"))):null,o.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",
d?`Go back to ${d}`:"Go back",()=>n.goBack(t)):null,o.repair?r("refresh","Reinstall",()=>u||o.local?n.preview(t):n.reinstall(t)):null]}s(wE,"changeRows");function vE({title:e,children:t}){let n=D(null);
return pe(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-Math.
max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,h)-12)+
"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(vE,"GameMenu");function kE({ctx:e,game:t,image:n,busy:r,changes:o,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:u,onPlay:p,onMakeCover:m}){let[h,g]=K(!1),[b,y]=K(!1),x=D(null),S=D(null),v=t.
displayTitle||t.title,A=yE(e,t,p),k=!["failed","unbuilt","romChanged"].includes(t.state),w=t.card??null,E=n?.cover??t.cover,R=w?.complete&&(t.imageVersion?E:!0),C=!Lt(t),N=C&&t.section!=="downloaded",
B=kc(t,{busy:r});I(()=>{if(!h)return;if(r){g(!1);return}let z=s(()=>[...S.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),L=s(q=>{S.current&&!S.current.contains(q.target)&&
g(!1)},"onDown"),G=s(q=>{if(q.key==="Escape")g(!1),x.current?.focus();else if(q.key==="ArrowDown"||q.key==="ArrowUp"){let Y=z(),H=Y.indexOf(document.activeElement);q.preventDefault(),Y[(H+(q.key==="Ar\
rowDown"?1:Y.length-1))%Y.length]?.focus?.()}},"onKey");return z()[0]?.focus?.(),window.addEventListener("mousedown",L),window.addEventListener("keydown",G),()=>{window.removeEventListener("mousedown",
L),window.removeEventListener("keydown",G)}},[h,r]);let U=s(async z=>{g(!1),y(!0);try{await z()}finally{y(!1)}},"run"),M=s((z,L,G,{disabled:q=!1,why:Y,danger:H}={})=>f("button",{className:H?"danger":void 0,
disabled:q,onClick:s(()=>{U(G)},"onClick"),role:"menuitem",title:Y,type:"button",children:[a(O,{name:z,size:13}),a("span",{children:L}),Y&&q?a("em",{children:Y}):null]},L),"item"),P=[...wE(e,t,o,M),t.
state==="changed"&&t.webExport?M("play","Play last build",()=>p(t.id)):null,k?M("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!B,why:B??void 0}):null,i?.outcome==="unknown"&&d?M("quest\
ion","Check",()=>d(t)):null,C&&!N?M("comment-discussion","Open its chat",()=>Vt(e,t)):null,C&&!R&&m?M("sparkle",E?"Finish card":"Make cover art",()=>m(t)):null,t.projectRoot?M("folder-opened","Show in\
 folder",()=>sn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,u?M("trash","Delete",()=>u(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Yr,{name:"\
games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:M}},"more")].filter(Boolean),T=A.tone??"solid";return f("div",{className:"cs-split",children:[f("div",{className:"cs-gprimary",ref:S,onBlur:s(z=>{
z.relatedTarget&&!z.currentTarget.contains(z.relatedTarget)&&g(!1)},"onBlur"),children:[a(Tt,{label:A.title,children:f("button",{className:`main ${T}`,disabled:r||b||A.disabled===!0,onClick:s(()=>{U(A.
run)},"onClick"),type:"button",children:[!N||k?a(O,{name:A.icon,size:14}):null,A.label]})}),a("button",{ref:x,"aria-expanded":h,"aria-haspopup":"menu","aria-label":`More for ${v}`,className:`caret ${T}`,
disabled:r,onClick:s(()=>g(!h),"onClick"),type:"button",children:a(O,{name:h?"chevron-up":"chevron-down",size:16})}),h&&!r&&a(vE,{title:v,children:P})]}),N&&!A.opensProject&&f("button",{className:"sec\
ondary",disabled:r||b,onClick:s(()=>Vt(e,t),"onClick"),type:"button",children:[a(O,{name:"edit",size:14}),"Edit"]}),a(yc,{ctx:e,game:t,busy:r||b,shelf:!0})]})}s(kE,"GameActions");function AE({layout:e}){
let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(AE,"LayoutTag");function SE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(SE,"DuplicateTag");var EE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function CE({game:e,job:t,deviceOp:n}){if(tt(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),ao(t)]});let r=wc(n),o=s((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return _n(n)?o("warn",r):n?.outcome==="unknown"?o("bad",
r):e.install?.update?.available?o("good",mx(e.install.update)):r?o(EE[n.outcome]??"bad",r):null}s(CE,"ChangeTag");function bx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let[m,h,g]=dr(t),b=t.displayTitle||t.title,y=t.card??null,x=y?.tagline||y?.description,S=tt(n)||_n(o),v=!["unbuilt","failed","romChanged"].includes(t.state),
A=v&&!S,[k,w]=hx[t.state]??(t.state==="unchecked"?[]:hx.unbuilt),E=w?hu(t,{kind:!1}):[],R=E[E.length-1];return f("article",{className:"cs-gcard",children:[a(Dt,{disabled:!A,image:h,imageRef:m,pending:g,
label:A?`Play ${b}`:b,note:v?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:A,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state===
"failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):x?a("p",{className:"cs-gtag",title:[y.description||y.tagline,y.genres?.length?y.genres.join(" · "):null].filter(Boolean).
join(`
`),children:x}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:E.join(" · "),children:[w?f("span",{className:`cs-gst ${k}`,children:[a("i",{}),w]}):
null,a("span",{children:R}),a(CE,{deviceOp:o,game:t,job:n}),a(AE,{layout:t.layout}),a(SE,{folders:t.duplicateId})]})]}),a(kE,{ctx:e,game:t,image:h,busy:S,changes:r,deviceOp:o,hardwareOn:i,onCheck:c,onDelete:d,
onInstall:l,onMakeCover:p,onPlay:u})]})}s(bx,"GameCard");var co=ge(null),KE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function yx(e){let t={
game:e,plan:null};co.set(t);let n;try{n=await ye(wi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Qe(r,"delete games")}}if(co.get()===t){if(n?.ok!==!0){co.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}co.set({game:e,plan:n})}}s(yx,"askDelete");var xx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function NE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:KE[e.code]??"Not now"}s(NE,"why");function wx({ctx:e}){let t=se(co),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{co.
set(null);let c=await jt(e,wi,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=NE(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[xx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):xx(l.part,
n.choices.length===1)},l.part)}):[];return a(ht,{open:!!t,onOpenChange:s(l=>{l||co.set(null)},"onOpenChange"),children:t?f(gt,{className:"cs-delete",children:[a(pt,{children:a(ft,{children:`Delete ${r}\
?`})}),n?null:a(ot,{quiet:!0,children:"Reading the game…"}),a(Mt,{children:[...i,a(j,{onClick:s(()=>co.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(wx,
"DeleteDialog");var vx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function RE(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(RE,"lastFlashedLine");function Ac({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Ac,"Fact");function Sc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Sc,"Notes");function BE(e){if(e.step==="finding")return a(ot,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Sc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{zp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:vx(t)},t.choice))}),a(Sc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Ac,{label:"Version",value:t.version??"—"}),a(Ac,{label:"Device",value:vx(t.device)}),
a(Ac,{label:"ROM size",value:St(t.sizeBytes,{unit:"KB"})}),a(Ac,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:RE(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Sc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(ot,{children:"Re\
ading the game…"}),a(Sc,{diagnostics:e.diagnostics})]})}s(BE,"body");function PE(e){let t=a(j,{disabled:e.step==="sending",onClick:wa,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{ya(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{px(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(PE,"actions");function Up({surface:e}){let t=ux(),n=!!(t&&t.surface===e);return a(ht,{open:n,
onOpenChange:s(r=>{r||wa()},"onOpenChange"),children:n?f(gt,{className:"cs-flash",children:[a(pt,{children:a(ft,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),BE(t),a(Mt,{children:PE(
t)})]}):null})}s(Up,"FlashDialog");var ME=64*1024*1024,jp=192*1024;function kx(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(kx,"selected");function qp(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>TE(t);let n=kx(e.files);return()=>n}s(qp,"gameDrop");async function TE(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(TE,"folderFiles");async function _E(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(_E,"encode");async function Ax(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>ME||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await ye(er,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let b=0;b<h.size||b===0;b+=jp){if(!n())return null;let y=h.slice(b,b+jp);(u+y.size>jp||
d.length>=64)&&await m(),d.push({path:g,offset:b,data:await _E(y)}),u+=y.size}return d.length&&await m(),n()?await ye(er,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ye(er,{action:"discard",requestId:t}).catch(()=>{})}}s(Ax,"transferFiles");function Sx({select:e,compact:t=!1}){let n=D(null),r=D(null),o=s(i=>{i.target.files.length&&e(kx(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(qp(i.dataTransfer)())},children:[!t&&a(O,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(je,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(O,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(O,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(Sx,"Import");function IE(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(IE,"blocker");var DE=60,Ex=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function OE(e,t){return[...e].length>DE?"Too long":t.some(n=>Ex(n)===Ex(e))?"Taken":null}s(OE,"titleBlocker");var GE=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Wp({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Wp,"List");function LE({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(Wp,{items:[...e.deleted,...n?[GE(n,"chat")]:[]],title:"Deleted"}),a(Wp,{items:e.replaced,title:"Replaced"}),a(Wp,{items:e.added,title:"Added"})]})}
s(LE,"Changes");function Cx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=K(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=K(()=>new Set);I(()=>m(new Set),[e]),I(()=>hs("game\
s.removed",A=>{A?.left&&m(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),b=s(async()=>{let A={plan:null};i(A);let k;try{k=await ye(wi,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:Qe(w,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===A?{plan:k}:w)},"overwrite"),y=s(()=>[
a(pt,{children:a(ft,{children:`You already have ${l.title}`})},"head"),a(Mt,{children:[a(j,{onClick:s(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=s(()=>{let A=u?IE(
u):null;return[a(pt,{children:a(ft,{children:`Overwrite ${l.title}?`})},"head"),u?a(LE,{changes:d,plan:u},"changes"):a(ot,{quiet:!0,children:"Reading the game…"},"reading"),a(Mt,{children:[a(j,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=OE(A,c.taken.filter(R=>!p.
has(R.id)).map(R=>R.title)),w=!!A&&!k,E=s(()=>{w&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(pt,{children:a(ft,{children:"Rename"})},"head"),a(Qa,{"aria-label":"Title",autoFocus:!0,onChange:s(
R=>i({title:R.target.value}),"onChange"),onFocus:s(R=>R.target.select(),"onFocus"),onKeyDown:s(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),E())},"onKeyDown"),value:o.title},"\
title"),a(Mt,{children:[a(j,{disabled:!w,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ht,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(gt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():x(),"shown")()}):null})}s(Cx,"ConflictDialog");var Cr="game+source",Kx=s(e=>e.version&&"v"+e.version,"version"),Hp=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Nx=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),$p=s(e=>e.filter(Boolean).join(" · "),"join"),Ec=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Rx({game:e,library:t}){let n=Po(),
r=on(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Dt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Rx,"Cart");function Jo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(Jo,"Row");function Bx({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Rx,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:$p([e.author,Kx(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:$p([Nx(e),Hp(e),e.licence])})]})]})}s(Bx,"Hero");function FE({report:e}){let[t,n]=K(!1);if(!e?.ok)return null;let r=e.files??[];return f(je,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Ec(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Ec(o.size)})]},o.path))}):
null]})}s(FE,"Files");function Px({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Cr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Cr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],b=l.url.startsWith("https://github.com/");return f(je,{children:[f("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":b?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(Bx,{game:e}),m.length?a(Jo,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(Jo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Ec(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Cr&&e.project?a(Jo,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(Jo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(O,{name:"shield",size:15}),b?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Cr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(FE,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(Px,"PackageDetails");function Mx({answer:e,mode:t,
result:n}){let r=t===Cr;return f("div",{className:"dl-hero",children:[a(Rx,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:$p([Kx(e),r?Hp(e):Nx(e),Ec(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(Mx,"Ready");function Tx({game:e,approval:t}){return f(je,
{children:[a(Bx,{game:{...e,...t},library:e}),a(Jo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Jo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Jo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Hp(t)})}),f("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(Tx,"BuildDetails");function zE(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(zE,"origin");var _x=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Ix=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function va({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(va,"Primary");function Dx({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=K(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=K(()=>zE(t.game)),[h,g]=K(null),[b,y]=K(null),[x,S]=K(null),[v,A]=K(
"game"),[k,w]=K(!1),[E,R]=K(null),[C,N]=K(null),[B,U]=K(!1),[M,P]=K(!1),[T,z]=K(null),[L,G]=K(t.build?t.game:null),[q,Y]=K(null),H=D(0),ae=vn(e),V=r[T],Q=V?.state==="succeeded"&&V.result?.id?V.result:
null,te=_x(x),re=o.find($=>$.id===(te?.id??x?.conflict?.holder.id)),oe=Object.values(r).find($=>$.kind==="install"&&$.game===x?.id&&tt($)),de=M||tt(V)||!!(T&&!V&&ae[T]),ie=de||!!oe||re&&tt(lo(r,re)),_=[
"SOURCE_MOVED","PREVIEW_EXPIRED"].includes(V?.error?.code),X=te&&te.commit===x.commit&&(x.local||te.ref===x.source.ref)&&te.mode===v,ee=X&&(te.repair??re?.install?.repair),ke=X&&!ee,fe=u?"Import":"Dow\
nload",Fe=v==="game"?"game":x?.rom?"game + source":"source",he=ee?"Restore ROM":ke?"Installed":te?.mode===v?"Update":fe+" "+Fe,Re=Q&&!L,le=Q?.playable===!0,ue=L?"Allow build?":Re?(le?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function ze(){H.current++,w(!1),R(null),S(null),g(null),y(null),N(null),z(null),l(null)}s(ze,"reset");async function $e({selection:$,access:Ue=null,
build:me,chooseAccount:nt=!1}={}){ze();let yt=H.current,bt=s(()=>yt===H.current,"active");w(!0),g(Ue);try{if(nt){let kt=await ye(er,{action:"accounts"});if(!bt())return;kt?.accounts?.length?y(kt.accounts):
N({message:kt?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let we=me?{action:"buildPreview",id:me.id}:{previewLink:p.trim(),...Ue?{account:Ue}:{}},rt=$?await Ax($,Xn(),bt,
R):await ye(er,we,66e4);if(!bt())return;if(rt?.ok)if(me)Y(rt.approval);else{let kt=_x(rt),Dn=t.source&&kt&&kt.id===t.game.id&&!rt.local?Cr:kt?.mode??Cr;A(rt.modes[Dn]?.ok?Dn:rt.modes.game?.ok?"game":Cr),
S(rt),l(rt.id)}else{let kt=we.previewLink&&we.previewLink.length<=2048&&rt?.code==="BAD_PARAMS";N({message:kt?"Reload HermRetro to preview this game.":Ix(rt),code:rt?.code})}}catch(we){bt()&&N({message:$?
we.message:Qe(we,"read game links")})}finally{bt()&&w(!1)}}s($e,"preview"),I(()=>(t.build?$e({build:t.game}):t.drop?$e({selection:t.drop()}):p&&$e(),()=>{H.current++}),[]),I(()=>{(V?.state==="needsCho\
ice"||V?.state==="succeeded"&&(!Q||L))&&n()},[V?.state]);async function He($){if(de)return;if(!L&&x.conflict&&!$){U(!0);return}U(!1),P(!0),N(null);let Ue=L?{action:"build",id:L.id,approval:q}:{reviewedSource:x.
source,commit:x.commit,mode:v,title:x.title,identity:x.id,...te?{holder:te.id,reviewedMode:!0}:{},...$?{conflict:$}:{}},me=await jt(e,Zt,Ue);P(!1),me.error?N({message:me.error}):z(me.job?.id??me.requestId)}
s(He,"start");async function Ye(){if(!de||L)return n();if(tt(V))try{let $=await ye(Zt,{action:"cancel",requestId:V.id,game:V.game});$?.ok?n():N({message:Ix($)})}catch($){N({message:Qe($,"cancel downlo\
ad")})}}s(Ye,"cancel");function ne($){ze(),d($)}s(ne,"tab");function be($){ze(),m($)}s(be,"change");function _e(){n(),le?i(Q.id):Vt(e,{id:Q.id,source:!0})}s(_e,"finish");function Pe(){let $=o.find(Ue=>Ue.
id===Q.id)??{...x,id:Q.id};G($),$e({build:$})}s(Pe,"build");let Ie=C?.message||V?.error?.error,Ze=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),We=k&&E!==null&&E<100?"Importing "+E+"%":"Reading…";return a(ht,
{open:!0,onOpenChange:$=>{$||n()},children:f(gt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:$=>{t.opener?.isConnected&&($.preventDefault(),
t.opener.focus())},children:[a(pt,{children:a(ft,{children:ue})}),f("div",{className:"cs-share-body",children:[!Re&&!L&&f("div",{className:"dl-sources",children:[f("button",{disabled:de,"aria-pressed":u,
onClick:()=>ne("local"),children:[a(O,{name:"folder-opened",size:16}),"Import from computer"]}),f("button",{disabled:de,"aria-pressed":c==="github",onClick:()=>ne("github"),children:[a(O,{name:"github",
size:16}),"Download from GitHub"]})]}),L?q?a(Tx,{game:L,approval:q}):null:Re?a(Mx,{answer:x,mode:v,result:Q}):x?a(Px,{answer:x,mode:v,setMode:A,edit:ze,account:h,busy:de}):c!=="github"?k?null:a(Sx,{compact:!c,
select:$=>{d("local"),$e({selection:$})}}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(O,{name:"link",size:15}),a("input",{"a\
ria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:$=>be($.target.value),onKeyDown:$=>{$.key==="Enter"&&p.trim()&&!k&&$e()}}),p?a("button",{"aria-label":"\
Clear link",onClick:()=>be(""),children:a(O,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),Ze?"SSH":h?"@"+h:"No GitHub account access"]}),
b?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:b.map($=>f("button",{className:"dl-browse",onClick:()=>$e({access:$}),children:[
"@",$]},$))})]}):null]}),k&&(u||L)?a("p",{role:"status",children:We}):null,oe&&!de?a("p",{role:"status",children:ao(oe)}):null,Ie?a("p",{role:"alert",children:Ie}):null]}),f("div",{className:"cs-share\
-actions",children:[a("button",{disabled:de&&!tt(V),onClick:Ye,children:Re?"Done":L?de?"Close":"Not now":"Cancel"}),de&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(va,{icon:"tools",disabled:!q||
de,onClick:()=>He(),children:de?"Building…":"Allow build"}):Re?f("div",{className:"dl-buttons",children:[le?null:f("button",{onClick:Pe,children:[a(O,{name:"tools",size:15}),"Build ROM"]}),a(va,{icon:le?
"play":"folder-opened",onClick:_e,children:le?"Play":"Open project"})]}):_?a(va,{icon:"refresh",onClick:()=>u?ze():$e(),children:u?"Choose again":"Preview again"}):x?a(va,{icon:"cloud-download",disabled:ie||
ke||!x.modes[v]?.ok,onClick:()=>He(),children:de?ao(V):he}):c==="github"?f("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>$e({chooseAccount:!0}),children:"Us\
e GitHub account"}):null,a(va,{icon:"arrow-right",disabled:k||!p.trim(),onClick:()=>$e(),children:k?We:"Preview"})]}):null]}),x?.conflict?a(Cx,{conflict:x.conflict,mode:B?v:null,onChoose:He,onClose:()=>U(
!1)}):null]})})}s(Dx,"DownloadDialog");var UE=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function jE(e,t,n){let r=t.expect?.baseline??{},o=e?lo(n,e):null;return!e||tt(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(jE,"changedSince");var qE={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function WE(e){if(!e?.saveWarning)return UE;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(WE,"choices");function $E(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${qE[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s($E,"choiceTitle");function ka({ctx:e,jobs:t,games:n}){let r=vn(e),o=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=o?n.find(d=>d.id===o.game)??
null:null,l=o?jE(i,o,t):!1;I(()=>{o&&l&&io(e,o.id)},[o?.id,l]);let c=s(async d=>{let u=r[o.id];if(io(e,o.id),d==="keep_mine"||!u)return;let p=await jt(e,u.method,{...u.params,choice:d,expect:o.expect});
p.error&&F.notify({kind:"error",message:p.error})},"choose");return a(ht,{open:!!(o&&!l),onOpenChange:s(d=>{!d&&o&&io(e,o.id)},"onOpenChange"),children:f(gt,{className:"cs-dl-choice",children:[a(pt,{children:a(
ft,{children:$E(o?.expect,i)})}),a(Mt,{children:WE(o?.expect).map(([d,u])=>a(j,{onClick:s(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:u},d))})]})})}s(ka,"Choic\
eDialog");async function Cc(e,t,n){let r=await jt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Cc,"changeGame");var Ox=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Cc(e,Zt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Cc(e,vi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Cc(e,Za,{id:n.id}),"goBack"),reinstall:s(n=>Cc(e,vi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function HE({job:e}){return f("article",{className:"cs-gcard",children:[
a(Go,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),ao(e)]})})]})]})}s(HE,"Installing");function YE({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>lo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(tt).map(o=>`${n[o.game]??o.title}: ${ao(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(YE,"Announcer");function Gx({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&tt(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(HE,{job:l},l.id))]}):null,a(ka,{ctx:e,games:n,jobs:r}),
a(YE,{games:n,jobs:r})]})}s(Gx,"Downloaded");function VE({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(VE,"DeviceStrip");function Lx({ctx:e,game:t,label:n="Install"}){let r=Xr(e),{ops:o}=Fp([t]),i=kc(t,{busy:tt(t.job)||_n(o[t.id]??t.deviceOp)});return[a(Bs,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>ya(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(Up,{surface:"bar"},"dialog"),r.dialog]}s(Lx,"InstallButton");function QE({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(QE,"DeviceChip");function JE({games:e,ops:t}){let n=e.map(r=>[r,wc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(JE,"FlashAnnouncer");function XE({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(XE,"NewGameCard");function ZE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=Xr(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(dx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,b]=K(null),[y,x]=K(null),S=Ox(e,b),v=f(j,{onClick:s(N=>b({opener:N.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Add game"]},"add"),A=f(j,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),k=[g?a(Dx,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:x,close:s(()=>{b(null),x(null)},"close")},"download"):null,a(Up,{surface:"shelf"},"flash"),u.dialog,a(wx,{ctx:e},"delete"),a(JE,{games:m??[],ops:r.ops},"\
announce")],w=s(N=>a(bx,{ctx:e,game:N,job:lo(n,N),changes:S,deviceOp:r.ops[N.id]??N.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:yx,onInstall:s(B=>u.start(B,U=>ya(B,"shelf",U)),"onInstall"),onMakeCover:d,
onPlay:l},N.id),"card"),E=a(Gx,{ctx:e,reviewing:y,cards:(m??[]).filter(N=>N.section==="downloaded").map(w),games:m??[],jobs:n},"downloaded"),R=o?a(Cn,{children:o}):null;if(o&&!m?.length)return[a(Rs,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:R}),a("div",{children:A})]},"err")];if(!m)return[a(Rs,{title:"Your games"},"hea\
d"),a(ot,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(N=>a("div",{className:"cs-library",onDragOver:s(B=>{B.dataTransfer.types.includes("Files")&&B.preventDefault()},"onDragOver"),onDrop:s(
B=>{B.dataTransfer.types.includes("Files")&&(B.preventDefault(),!g&&B.currentTarget.contains(B.target)&&b({drop:qp(B.dataTransfer),opener:B.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:N}),
"library");return m.length?C([a(Rs,{title:"Your games",children:[a(QE,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:A},"new")]},"head"),R?a("div",{role:"alert",children:R},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(N=>N.section!==
"downloaded").map(w),a(XE,{onNewGame:c},"new")]})]},"mine"),E,h,...k]):C([a(VE,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Cn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(cx,{})]},"empty"),E,...k])}s(ZE,"GamesPage");function Fx({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Ar(
e.ctx,e.viaProfile,e.games.data?.games),o=Fp(e.games.data?.games);return fx(e.viaProfile),a(ZE,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{Zn("games.coverRequested",{game:i,prompt:gx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Fx,"Games");var zx=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Ux={id:"games",label:"Games",Page:Fx,css:[rx,zx,ox,nx],register(e){Yb(e),sx(e)},listens:{"games.removed":ix},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[yc],"emulator.barActions":[Lx]}};var eC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),qx=s(e=>new Date(e).toLocaleString(),"date"),Yp=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),tC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function Wx({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?Yp(t,"commit")+" · ":"",Yp(e.length,"file"),e.some(r=>r.added||r.removed)?f(je,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(Wx,"Files");function nC({ctx:e,game:t,pull:n}){let r=on(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ot,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:qx(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(Wx,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(je,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(nC,"PullCard");function rC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(je,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(Wx,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",Yp(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:tC[r.kind]})]})]})}s(rC,"Review");function oC({ctx:e,act:t}){let n=ve(
{queryKey:[W,"contributionSetup"],queryFn:s(()=>ye(tr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(ha,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(oC,"Connect");function sC({game:e,local:t}){let[n,r]=K([]),[o,i]=K(null),[l,c]=K(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await ye(ko,{id:e.id,local:!0,account:m}));else{let h=await ye(er,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:Qe(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(je,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(sC,"Comparison");function jx({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Ar(e,"contributions",[t]),u=vn(e),[p,m]=K(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[ko,tr].includes(u[C].method))),[h,g]=K(""),
[b,y]=K(!1),x=d[p],S=b||!!(p&&(!x||tt(x)));I(()=>{!p||tt(x)||!x&&u?.[p]||(x||g("Connection interrupted. Check the latest status."),x?.state==="failed"&&g(x.error?.error||"Try again."),m(null),r())},[p,
x,u]);async function v(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let N=C==="installCli",B=await jt(e,N?tr:ko,N?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
B.error?g(B.error):m(B.job?.id||B.requestId)}else{let N=await ye(ko,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});N?.ok||g(N?.error||"Try again."),r()}}catch(N){g(Qe(N,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let A=n.pulls.filter(C=>C.state==="open"),k=n.pulls.filter(C=>C.state==="merged").sort((C,N)=>String(N.mergedAt).localeCompare(String(C.mergedAt))),w=n.pulls.filter(
C=>C.state==="closed"),E=s(C=>a(nC,{ctx:e,game:t,pull:C},C.number),"card"),R=f(je,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let C=o.filter(P=>A.some(T=>T.number===P.number)&&(P.kind!=="offline"||n.error)),N=C.filter(P=>["opened","updated"].includes(P.kind)).at(-1),B=C.filter(P=>!["opened","updated","retired",
"adopted"].includes(P.kind)),U=o.filter(P=>["synced","patch","build","retired","adopted"].includes(P.kind)),M=N&&A.find(P=>P.number===N.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!M&&!B.length&&
!U.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[R,M?E(M):null,B.slice(-4).map(P=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",P.number]})," ",P.text]},
P.id)),U.map(P=>P.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{sn(e,P.text,"Patch path copied.")},children:"Show patch in folder"},P.id):a("span",{children:P.text},P.id)),o.length&&(C.length||
U.length)?a(j,{size:"inline",variant:"link",disabled:S,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(oC,{ctx:e,act:v}):null,n.draft?a(rC,{draft:n.draft,act:v,waiting:S||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,R,!A.length&&w.length?a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?f(je,{children:[f("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+qx(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{v("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",A.length,")"]}),A.map(E)]}):null,a(sC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
sn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?f("details",{children:[f("summary",{children:["History (",k.length,")"]}),k.map(E)]},"merged"):null,w.length?f(
"details",{children:[f("summary",{children:["Closed (",w.length,")"]}),w.map(E)]},"closed"):null]})}s(jx,"Contributions");function $x(e,t,n,r){let o=De(),i=s(()=>{o.invalidateQueries({queryKey:[W,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[W,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[W,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=K(null),u=l&&c===t.id,p=ve({queryKey:[W,"contributions",t?.id,n],queryFn:s(()=>ye(ko,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=ve({queryKey:[
W,"contributionFiles",t?.id,n],queryFn:s(()=>ye(ko,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});I(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),b=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=b.some(v=>v.kind==="comment"&&g.some(A=>A.number===v.number)),x={game:t,ctx:e,data:h,unread:b,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?f(je,{children:[f(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(eC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(ht,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(pt,{children:a(ft,{children:"Contributions"})}),a(jx,
{...x,modal:!0,local:m},S)]}):null})]}):null,inline:a(jx,{...x},S)}}s($x,"useContributions");var Hx="buildDrafts",Ys=new Map;function Vp(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Vp,"key");function Yx(e){let t=Je(e,Hx);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(Yx,"history");function Vx(e,t,n){if(!e.workspace||!t.persistent)return;let r=Yx(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Be(e,Hx,r.slice(0,20))}s(Vx,"save");function Qx(e,t,n,r){let o=Vp(e,t,n),i=Ys.get(o);i&&(Ys.delete(o),i.key=Vp(e,r),i.persistent=!0,Ys.set(
i.key,i),Vx(e,i,o))}s(Qx,"bindDraft");function iC(e,t,n){let r=Vp(e,t,n);if(!Ys.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&Yx(e).find(l=>l.key===r);Ys.set(r,{key:r,persistent:o,value:ge({text:i?.
text??"",attachments:[]})})}return Ys.get(r)}s(iC,"messageDraft");function aC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Vx(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(aC,"editMessage");
function Jx(e,t,n){let r=iC(e,t,n);return aC(e,r,se(r.value))}s(Jx,"useMessageDraft");var Kt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Vs=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Qs=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Kc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Kt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(Kc,"AttachmentCh\
ip");var Js=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Xx=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Zx=new WeakMap;function uo(e,t){let n=t?t.join(","):"plain",r=Zx.get(e);if(r||(r=new Map,Zx.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Xx.has(p)){let m=d[Xx.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(uo,"paintSheet");function Qp(e){return e<16?0:e/2-8}s(Qp,"spriteOriginX");function Kr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=Qp(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Kr,"drawSpriteFrame");function Nc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Nc,"spriteAnimations");function Xs(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(Xs,"spriteFrameMs");function Aa({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Qr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(po,{animate:n==="lg",loaded:i})})}s(Aa,"AssetThumb");function Xp(e,t){let[n,r]=K(0);return mu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Xp,"useSpriteTick");function lC({loaded:e,
animate:t=!1}){let n=D(null),r=Xo(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Xp(!!l,Xs(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return pe(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let b=4,y=p*b,x=m*b;h.width!==y&&(h.width=y),
h.height!==x&&(h.height=x),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=uo(r,o.palette??null);d?.length?Kr(g,S,d,{flip:u,height:m,left:0,scale:b,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*b,m*b)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(lC,"SpriteImage");function po({
loaded:e,animate:t=!1}){return e.sprite?a(lC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(po,"SheetFrame");function Zs({asset:e}){let{state:t,asset:n}=Ut(e.path,e.version);return t===
"ok"?a(po,{loaded:n}):null}s(Zs,"AssetImage");function ey({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Aa,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
ey,"AssetStrip");var Jp=new WeakMap;function Xo(e,t=null){let[n,r]=K(()=>(t&&Jp.get(t))??null);return I(()=>{let o=(t&&Jp.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&Jp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(Xo,"useImage");function ty({image:e,frame:t,scale:n}){let r=D(null);return pe(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(ty,"FrameCanvas");var Rc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var ny=/(^|\s)@([^\s@]{0,40})$/;function ry({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(cC,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Rc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}s(ry,"MentionPicker");function ei(e,t){let[n,r]=K(null);return I(()=>{if(!e){r(!1);
return}let o=!0;return ye(km,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(ei,"useProjectAssets");function cC({asset:e}){let{state:t,
asset:n}=Ut(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(po,{loaded:n}):null})}s(cC,"AssetTile");function Bc(e,t,n=""){let r=no.get(),o=r[e];no.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Bc,"attachToBuild");function oy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:b}){let{text:y,setText:x,attachments:S,setAttachments:v,submit:A}=Jx(g,b,p),[k,w]=K(
null),[E,R]=K(0),C=se(no)[c??""]??null,N=D(null),B=ei(k&&p?p.id:null,k?"open":"closed"),U=(k?.query??"").toLowerCase(),M=Array.isArray(B)?B.filter(G=>!U||String(G.name).toLowerCase().includes(U)||String(
G.file??"").toLowerCase().includes(U)).slice(0,8):B===!1?[]:null;I(()=>{C&&!C.used&&(no.set({...no.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&v(G=>up(G,C.attach)),C.text&&x(G=>G.trim()?`${G.trimEnd()}\

${C.text}`:C.text),Js(()=>N.current?.focus?.()))},[C?.seq,c]),pe(()=>{let G=N.current;G&&(G.style.height="auto",G.style.height=`${Math.min(G.scrollHeight,200)}px`)},[y]),pe(()=>{n&&w(null)},[n]);let P=s(
(G,q)=>{let Y=p?ny.exec(G.slice(0,q??G.length)):null;Y?(w({start:(q??G.length)-Y[2].length-1,query:Y[2]}),R(0)):w(null)},"track"),T=s(G=>{if(!G||!k||t)return;let q=N.current,Y=q?.selectionStart??y.length,
H=`${y.slice(0,k.start)}${y.slice(Y)}`.replace(/^\s+$/,"");x(H),v(ae=>up(ae,[{path:G.path,name:G.name}])),w(null),Js(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),z=s(()=>{let G=N.
current,q=G?.selectionStart??y.length,Y=y.slice(0,q),H=Y&&!/\s$/.test(Y)?" @":"@",ae=`${Y}${H}${y.slice(q)}`;x(ae),w({start:q+H.length-1,query:""}),R(0),Js(()=>{G?.focus?.(),G?.setSelectionRange?.(q+H.
length,q+H.length)})},"openPicker"),L=s(async()=>{!y.trim()&&!S.length||t||r||(w(null),await A(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Tt,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(ry,{index:E,items:M,onHover:R,onPick:T,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(G=>a(Kc,{item:G,disabled:t,onRemove:s(q=>v(Y=>Y.filter(H=>eo(H)!==eo(q))),"onRemove")},eo(G)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(G=>{x(G.target.value),t||P(G.target.value,G.target.selectionStart)},"onChange"),onKeyDown:s(G=>{if(!t&&k&&p){let q=M?.length??0;if(G.key==="Escape"){G.preventDefault(),w(null);return}
if(q&&(G.key==="ArrowDown"||G.key==="ArrowUp")){G.preventDefault(),R(Y=>(Y+(G.key==="ArrowDown"?1:q-1))%q);return}if(q&&(G.key==="Enter"||G.key==="Tab")&&!G.shiftKey){G.preventDefault(),T(M[Math.min(E,
q-1)]);return}}G.key==="Enter"&&!G.shiftKey&&!G.nativeEvent?.isComposing&&(G.preventDefault(),L())},"onKeyDown"),placeholder:o,ref:N,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Tt,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Mention an asset",disabled:t,onClick:z,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Tt,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:L,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(oy,"BuildComposer");var dC="Quicker replies. Uses more of your plan";function sy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ir(e),l=ar(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:xt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...Ji(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(sy,"EffortColumn");function iy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],dC]].map(([c,d,u,p],m)=>a("button",{...Ji(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s(iy,"SpeedBar");var uC=560,pC=500,fC=440;function mC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(mC,"panelArea");function ay({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[y,x]=K(!1),[S,v]=Ei(e),A=D(null),k=D(null),w=i?.data,E=ce(()=>_o(w),[w]),R=b?null:w,
C={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},N=ce(()=>zr(E),[E]),B=Pi(E,C.provider),U=B?.
slug??C.provider,M=!!(w&&C.provider&&!B&&Array.isArray(w.providers)),P=b&&!i?.isError&&!i?.isPending&&!C.model&&E.length>0,T=B?.capabilities?.[C.model]??null,z=Ci(E,S,B?.slug),L=!z.needle&&z.activeTab===
U&&Ur(U,T),G=C.model?xt(C.model).name:"Default model",[q,Y]=K(null),H=!!(q&&q.width<pC),ae=!!(q&&q.width<fC);pe(()=>{if(!y||!A.current?.getBoundingClientRect){Y(null);return}let te=s(()=>{if(!A.current)
return null;let de=A.current.getBoundingClientRect().left,{start:ie,end:_,clip:X}=mC(A.current),ee=Math.min(uC,_-ie-24),ke=Math.max(ie+12-de,Math.min(0,_-12-de-ee));return Y(fe=>fe&&fe.left===ke&&fe.width===
ee?fe:{left:ke,width:ee}),X},"measure"),re=te(),oe=re?Ct(te,re):null;return window.addEventListener("resize",te),()=>{oe?.(),window.removeEventListener("resize",te)}},[y]),Rn(y,A,()=>x(!1),{event:"mou\
sedown",capture:!1,target:document,preventEscape:!0}),I(()=>{y&&(z.openTab(null),Js(()=>k.current?.focus?.()))},[y]),I(()=>{o&&x(!0)},[o?.message]);let V=s(te=>{x(!1),!m&&(b||te.model!==C.model||te.provider!==
U)&&l(vs(C.fast,te),te)},"choose"),Q=s(()=>x(!1),"close");return f("div",{className:P?"cs-b-mp recover":"cs-b-mp",ref:A,children:[P&&f("span",{className:"cs-b-model-warning",children:[a(O,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${M?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),x(!y)},"onClick"),title:C.model?`${C.model} · ${B?.name??C.provider??""}`:"Model and effort",type:"button",children:P?["Choose model"]:[M?a(O,{name:"war\
ning",size:12}):a(rn,{className:"cs-b-mp-mark",letters:N.get(B?.slug)??Hd(U),slug:U}),a("span",{className:"cs-b-mp-name",children:M?`${C.provider} is signed out`:G}),M?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),M?null:a("span",{className:"cs-b-mp-effortname",children:Bo(C.effort)}),!M&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${H?" narrow":""}${ae?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(Ki,{browse:z,failed:i?.isError,known:!!w,marks:N,narrow:H,onChoose:V,onConnect:ws(Q),onStar:v,picked:s(te=>te.model===C.model&&te.provider===U,"picked"),providers:E,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(sy,{caps:T,disabled:m||h,narrow:H,onEffort:c,shown:C})]}),a(iy,{disabled:m||!!o,fast:C.fast,held:r,narrow:H,
onFast:s(te=>d(te,{model:C.model,provider:C.provider}),"onFast"),onManage:ws(Q),speed:L})]}):null]})}s(ay,"ModelPicker");function ly({ctx:e,stored:t,chat:n,disabled:r}){let o=To(n?.runtime??null,!!n?.
runtime);return a(ay,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>wb(t),"onCancelConfirm"),onConfirm:s(
()=>{wr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{ic(t,{effort:i})},"onEffort"),onFast:s(i=>{ic(t,{fast:i})},"onFast"),onPick:s((i,l)=>{ic(t,{...i,fastOk:Ur(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(ly,"ChatModelPicker");function Zp({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(ay,{ctx:e,draft:!0,disabled:i,effortLocked:!Mi(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Zp,"DraftModelPicker");var ef={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var cy=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),tf=s((e,t,n="a file")=>r=>{let o=Kt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
hC={music:"music",sound:"sound","music sound":"music and sound"},gC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?hC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),bC={...ef,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:gC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${cy(e)} guide`,`Read the ${cy(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:tf("Writing","Wro\
te"),patch:tf("Editing","Edited"),read_file:tf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Kt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Sa=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(ef))t===null&&Sa.add(e);var nf=new Set(["rom_build","web_build","web_preview","present_game"]),rf=/\.(png|gif|jpe?g|webp)$/i,
Et=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function qt(e){let t=Et(e.name),n=bC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(qt,"stepWords");function dy(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(Et(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(dy,"stepDetail");function uy(e,t){return typeof e!="string"||!rf.test(e)?null:Vs(e)?e.replace(/^file:\/\//,""):Qs(t,e)}s(uy,"image\
Path");function py(e,t){return e.state!=="done"||!Et(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>uy(n,t)).filter(n=>n&&Nr(n)==="Playtest frame")}s(py,"capturedFrames");function fy(e,t){
let n=[],r=s(o=>{let i=uy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(fy,"stepImages");function Nr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Nr,"assetKind");var xC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function my(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(xC)){let i=o[2].trim().replace(/^file:\/\//,""),l=Vs(i)?
i:Qs(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(my,"replySegments");function Ea(e,t){return e.flatMap(n=>my(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Nr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ea,"replyAssets");function yC({asset:e,line:t,onOpen:n,featured:r}){let o=Ja(),{state:i,code:l,asset:c}=Qr(e.path,e.version);if(i==="none")return bi?a(bi,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(po,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(yC,"ReplyImage");var kn=Lr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=my(e.text,t),i=Ea(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(yC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(bi?a(bi,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Mc=Gt(!1),ti=Gt({aside:null,tail:null}),Pc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],fo=Object.fromEntries(Pc),ni=["style","title","cover"],Tc="Approved: ",wC=new RegExp(`^${Tc}(${Pc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),hy=s(e=>wC.test(e),"isApproval");function vC(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(vC,"planStep");var kC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function gy({plan:e,work:t,onWork:n}){let r=Pc.findIndex(([o])=>o===vC(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Pc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(gy,"PlanTrack");function AC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(AC,"sections");function by({plan:e}){let t=ni.map(
n=>[n,e.approved.includes(n)?kC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...AC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:fo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Se}`})]})]})}s(by,"PlanSheet");function Rr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Rr,"deriveTurns");function Ca(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.
kind==="tools")for(let R of E.tools){let C=Et(R.name),N=C==="build_report"&&R.state!=="failed"?R.info?.report??R.report:null;N&&(l=N,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!Sa.has(C)&&
!(C==="clarify"&&d)&&n.push({type:"step",tool:R})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&(i=E);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(E=>E.type!=="text"),m=p===-1||p>=u?u:p,h=Math.max(m,n.slice(0,u).findLastIndex(E=>E.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,u),y=[
...n.slice(m,h),...n.slice(u)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),x=y.filter(E=>E.type==="step").map(E=>E.tool),S=[],v=[];for(let E of x){let R=py(E,t),C=new Map;for(let N of fy(E,t)){
let B=S.findIndex(P=>P.path===N),U=EC.test(Et(E.name))&&(B===-1||S[B].looked);B!==-1&&S.splice(B,1);let M={path:N,version:E.id,kind:Nr(N),step:qt(E)[1],at:E.startedAt??null,looked:U};S.push(M),C.set(N,
M),!R.length&&!U&&M.kind==="Playtest frame"&&v.push(M)}for(let N of R)v.push(C.get(N))}let A=x.filter(E=>nf.has(Et(E.name))),k=A[A.length-1]??null,w=[...x].reverse().find(E=>Et(E.name)==="present_game"&&
E.state==="done")??null;return{intro:g.map(E=>E.item),outro:b.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:y,steps:x,prompts:r,errors:o,end:i,assets:S,frames:v,built:A.some(
E=>E.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??"The build failed.":null,buildState:sf(of(e)),report:l,reportAt:c,note:w?.info?.note??null,unfinished:hp(l?.unfinished,w?.info?.unfinished),
running:x.find(E=>E.state==="running")??null}}s(Ca,"turnParts");var SC=new Set(["rom_build","web_build"]);function of(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)SC.has(
Et(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(of,"lastCompile");function sf(e){return e?e.state==="done"?"built":e.state:null}s(sf,"compileState");function xy(e){return Et(
e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(xy,"isGameBuild");function _c(e){let t=[];return e.forEach((n,r)=>{let o=of(n),i=sf(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.
items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Et(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Et(g.name)==="present_game"&&g.state==="d\
one"&&(c=g.info?.unfinished??null);for(let b of g.state==="failed"?[]:g.info?.images??[])Nr(b)==="Playtest frame"&&(u={path:b,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),
m=hy(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!hp(l?.unfinished,c),buildRef:xy(o)?o.info?.buildRef??
null:null,resultCall:xy(o)?o.resultCall??null:null,thumb:u})}),t}s(_c,"buildHistory");function yy(e){let t=sf(of(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&nf.has(Et(r.name))))}s(yy,"turnBuilt");var EC=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Ic(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ea(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(Ic,"madeAssets");var CC={failed:"error",stopped:"debug-stop",unknown:"question"},KC=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Zo=Lr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=qt(t),d=t.state==="running",u=dy(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:CC[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Et(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(ey,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Es(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),KC);var NC=[];function wy(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Zo,{assets:NC,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(kn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Sa.has(Et(l.name))));return o(),n}s(wy,"workBlo\
cks");var RC=s(e=>e.name===to&&(!e.args?.action||e.args.action==="spawn"),"spawns"),ky=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(RC):[]),"spawnSteps"),Dc=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),vy=s((e,t)=>!!Dc(e)&&Dc(e).slice(0,400)===Dc(t).slice(0,400),"sameGoal");function Ay(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Dc(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Ay,"helperOf");function BC(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(E=>E.index===g)??null,y=i?.results.find(E=>E.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",v=s(E=>x?E.id===x:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?vy(E.goal,S):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&vy(E.goal,S)),"matc\
hes"),A=b?null:t.find(E=>!n.has(E.id)&&v(E))??null;A&&n.add(A.id);let k=i?Zl(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:S};m.push(Ay(`${e.id}:${g}`,g,S,{found:A,task:k,result:y,id:x,origin:w,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(BC,"spawnHelpers");function PC(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(PC,"noticedHelper");function MC(e){let t=e.flatMap(ky).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(MC,"namedIds");function Oc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:MC(e),notices:Xl(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=ky(d).reverse().map(p=>BC(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Ay(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:PC(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
Oc,"helperGroups");var TC=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Gc(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&TC(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(Gc,"findHelper");function Sy(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(Sy,
"withoutHelperSteps");var _C=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function IC(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return _C.find(([l])=>l.test(i))?.[1]??null}s(IC,"helperProvider");var DC=s(()=>null,"NO\
NE"),Ka=Gt(DC);function Lc(e){let n=To(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return ce(()=>{let i={model:r,provider:o};return l=>IC(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Lc,"useHelperProviders");var Ey=s(e=>Ve(Ka)(e),"useHelperProvider");var Fc={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Cy({name:e,text:t},n){let r=qt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Kt(t))?`${r} · ${t}`:r}s(Cy,"toolLine");function Ky(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Cy(t,!t.done):t?.text??""}s(Ky,"helperLine");function Ny(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Cy(n,t&&r===e.tail.length-1))}s(Ny,"helperTail");function mo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(mo,"helperElapsed");function Ry(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>mo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&mo(l,t)!=null?l.startedAt+mo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(Ry,"groupElapsed");var ri=s(e=>e==null?"":Es(e),"elapsedWords");function Na({status:e,model:t=null}){let n=Ey(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(rn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Na,"HelperAvatar");function OC({helper:e,now:t}){let n=mo(e,t),r=Ny(e),o=[e.model?["Model",xt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",ri(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(OC,"HelperCard");function By({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=Ky(e),time:c=null}){let[d,u]=K(!1),p=Fc[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Na,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??ri(mo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(OC,{helper:e,now:t}):null]})}s(By,"HelperRow");function GC({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(GC,"Summary");function Py({helpers:e,stored:t,picked:n=null}){let[r,o]=K(!1),i=e.some(d=>d.status==="working"),l=En(i),c=e.
map(d=>a(By,{helper:d,now:l,onOpen:s(()=>xp(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Na,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(GC,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:ri(Ry(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(Py,"HelperGroup");function My({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(By,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>xp(n,e.helper):null,time:Cs(t),title:o})})}s(My,"HelperNotice");function Ty({helpers:e,stored:t}){let[n,r]=K(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await ac(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(Ty,"HelperWaiting");var _y="buildHelperWidth",zc=320,Gy=420,Iy=16,Dy=s(e=>Number.isInteger(e)&&e>=zc?e:null,"saved"),Oy=s((e,t)=>Math.round(Math.max(zc,Math.min(e,t-Gy))),"fitWidth");function Ly(e){let[t,n]=K(()=>Dy(Je(e,
_y))),r=Me((o,i=!0)=>{let l=Dy(o);n(l),i&&Be(e,_y,l)},[]);return[t,r]}s(Ly,"useHelperWidth");var Fy=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function LC(e){let[t,n]=K({now:null,max:null});return pe(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(zc,i.clientWidth-Gy);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Ct(l,o,i)},[]),t}s(LC,"useBounds");function zy({width:e,onWidth:t}){let n=D(null),r=D(null),[o,i]=K(!1),l=LC(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":zc,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?Iy:u.key==="ArrowRight"?-Iy:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=Oy(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=Oy(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(zy,"PanelEdge");var FC=2500,zC=10;function UC(e,t,n,r){let[o,i]=K([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<zC;h++){let g=await kb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Ae(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
FC))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(UC,"useHelperTranscript");function Uy({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=Ve(an),l=e?.items,c=e?.helpers,d=ce(()=>Rr(
l??[]),[l]),u=ce(()=>Gc(Oc(d,c),n),[d,c,n]),p=u?.status==="working",m=En(p),h=Lc(e),g=UC(t,e?.runtime??null,u?.id??null,p),b=ce(()=>vr(g,p).filter(A=>A.kind!=="user"),[g,p]),y=D(null),x=D(!0);if(pe(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),I(()=>{u||oc()},[u]),!u)return null;let S=Fc[u.status],v=ri(mo(u,m));return a(Ka.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(zy,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Na,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${xt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:oc,type:"button",children:a(O,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;x.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...wy(b,i),!p&&u.summary&&!b.some(A=>A.kind==="assistant")?a(kn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Na,{model:u.model,status:u.status}),a("span",{children:[S,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{ac(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:oc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(Uy,"HelperPanel");function Uc(e,t){let n=Ve(an),[r,o]=K(null);return I(()=>{if(!e){o(null);return}let i=!0;return ye(wm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(Uc,"useAssetInfo");function jy(e,t){let n=Ve(an),r=Gu(),[o,i]=K({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(u=>Ou(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(jy,"useImages");var af=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],jC=["Right","Left","Up","Down"],qC=/^(.*?)\s*\b(right|left|up|down)$/i,jc=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function qy(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>af.some(([u])=>u===d.kind)).map(d=>i(jc(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...af.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(qy,"pieceSections");function qc(e){let t=[];for(let n of e){let r=n.name.match(qC),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(qc,"spriteStates");var Wc=s(e=>jC.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),oi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Wy(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(Wy,"livelyState");var $y=s(e=>af.find(([t])=>t===e)?.[1]??null,"sectionName");function Hy(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(Hy,"isCurrent");var es=Gt(()=>{}),Yy=[1,2,3,4,6,8,12,16],$c=s(e=>Yy.find(t=>t>e)??16,"zoomIn"),Hc=s(e=>[...Yy].reverse().find(t=>t<e)??1,"zoomOut");function Vy(e){let[t,n]=K({width:0,height:0});return pe(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Ct(o,r)},[]),t}s(Vy,"useBoxSize");function Qy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(Qy,"fitScale");function Jy({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(ty,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(Jy,"ImageStage");function si({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=D(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return pe(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let b=uo(e,i);l&&(m.globalAlpha=.28,Kr(m,b,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Kr(m,b,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(si,"SpriteFrameCanvas");function WC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(Hc(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t($c(e)),"onClick"),type:"button",children:"+"})]})}s(WC,
"ZoomControl");function Xy({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=D(null);return I(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?$c(o):Hc(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(WC,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}s(Xy,"StageViewport");function ts(e=t=>t.parentElement){let t=D(null),[n,r]=K(typeof IntersectionObserver!="function");return I(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(ts,"useInList");function $C({piece:e}){let{asset:t}=Ut(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Kt(e.path)})}s($C,"PieceName");function lf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Zs,{asset:e}):null})}s(lf,"PieceThumb");function HC({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=ts();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(lf,{near:l||
t,piece:e}),l||t?a($C,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Kt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(HC,"P\
ieceRow");function YC({sprite:e,state:t,position:n}){let r=oi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(si,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(YC,"StateRow");function Zy({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
HC,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(YC,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(Zy,"PieceList");var cf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],VC=["all","new","noted"],QC=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],e0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),t0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function JC(e,t,n){let r=(e||[]).filter(o=>cf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(cf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(JC,"artFilters");function n0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(n0,"artMarks");function XC({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:QC.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(XC,"ArtRail");function r0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=ts(),l=Ve(es),c=jc(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(Zs,{asset:c}):null,...n0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(r0,"ArtTile");function ZC({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=oi(e,Wc(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(si,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(ZC,"StateTile");function eK({asset:e,awake:t}){let n=Ve(es),r=jc(e),
[o,i]=K(t);t&&!o&&i(!0);let l=Uc(o?e.path:null,e.modifiedAt),{asset:c}=Ut(t?r.path:null,r.version),d=Xo(c?.dataUrl,c),u=l?.sprite??null,p=ce(()=>qc(Nc(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(b=>b.frames.length>1)),h=Xp(m,Xs(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>a(ZC,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},b)):a(r0,{asset:e,awake:t})})}s(eK,"SpriteSet");function tK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=ts();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...n0({fresh:n,noted:r})]},"name"),i?a(eK,{asset:e,awake:t},"states"):null]})}s(tK,"SpriteRow");function o0({game:e,notes:t,
since:n}){let r=ei(e?.id,e?.sourceDigest),[o,i]=K("all"),[l,c]=ts(()=>null),d=D(null),u=JC(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(XC,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:cf.
flatMap(([h,g])=>{let b=u[o].filter(y=>y.kind===h);return b.length?[VC.includes(o)?a("small",{children:g},`h:${h}`):null,...b.map(y=>a(h==="sprite"?tK:r0,m(y),y.path))]:[]})})]}):null]})}s(o0,"ArtCard");function s0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(s0,"Screen");function Yn(e,t=!1){return!!(e?.webExport&&Kl(e)||t&&e?.rom)}s(Yn,"canPlayInBuild");function nK({game:e}){let[t,n]=dr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(s0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(nK,"PlayScreen");function ns({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(nK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(ns,"PlayCard");var rK={done:"Done",now:"Building",next:"Next"};function oK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?qt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(oK,"doing");function sK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Go,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Yn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Yr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(sK,"Ready");function i0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(sK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:oK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:rK[u.state]})]},p))})]})}s(i0,"BuildProgress");var iK={...qi,"D-pad":["←","↑","↓","→"]},aK="ABCDEFGHIJKL",a0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),l0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function lK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:a0(iK[t.button]??[])}),a("td",{children:a0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(lK,"Controls");function cK({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),l0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?l0("Controls",a(lK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(cK,"BriefCard");function dK({stage:e,option:t}){return e==="cover"?a(Dt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(dK,"Picture");function uK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:fo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(dK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:aK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(uK,"OptionsCard");function pK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${fo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),fo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(pK,"SkipDialog");function c0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=K(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:fo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(pK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(c0,"ReviewBar");function df({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(df,"LevelCard");function d0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(cK,{brief:c}):null:l==="art"?a(o0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(df,{tuning:c.tuning}):null:c.options?.length?a(uK,{onPick:ni.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(d0,"StageCard");function u0({children:e}){let t=D(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(u0,"PlanTail");var fK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function p0({questions:e,onSend:t}){let[n,r]=K(0),[o,i]=K(()=>e.map(()=>"")),l=D(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(fK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(p0,"QuestionForm");function mK(e,t,n){let r=ni.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${fo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Tc}${o}. Skip the rest of the reviews and build the\
 game.`:`${Tc}${o}.`}s(mK,"approvalMessage");var hK=150;function gK(e,t,n){let[r,o]=K(null),i=e?JSON.stringify(e):null,l=ce(()=>({key:i,seq:0}),[i]),c=D(null);pe(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=D(""),u=D({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?qn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return I(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},hK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(gK,"usePlan");function f0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=gK(u,p,u&&p?r?.items?.length??0:0),[g,b]=K(!1),[y,x]=K(
null),[S,v]=K({}),A=m?.shown??null;I(()=>{x(null),v({})},[A]),I(()=>{u&&!p&&c()},[p]);let k=m,w=k&&ni.includes(A)?k.cards[A]?.options??[]:[],E=!!(k&&A)&&!p,R=Object.keys(S).length,C=E&&A==="art",N=E&&
A==="level"?k.cards.level?.tuning??[]:null,B=ce(()=>N?.length?a(df,{tuning:N}):null,[N]),U=k&&E&&!k.building?t0(r?.items):null,M=ce(()=>{if(!k)return null;let z=null;return k.building?z=a(i0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&N?.length)&&(z=a(d0,{game:t,notes:S,onPick:x,pick:y,plan:k,since:U})),z?a(u0,{children:z},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,E,l,N,S,y,U,A]),P=ce(()=>({aside:B,tail:M}),[B,M]);if(!k)return null;let T=s(async z=>{let L=await qn({action:"approve",...u,pick:y,rest:z,review:k.review,stage:A}).catch(()=>null);L?.ok?o(mK(k,y,z)):
F.notify({kind:"error",message:L?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(p0,{onSend:s(z=>{o(z)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:C?S:null,onNotes:C?v:null,placeholder:E?"Or say what to change…":null,review:E?a(c0,{notes:R,onApprove:s(z=>{T(z)},"onApprove"),onNotes:s(()=>{o(e0(S)),v({})},"onNotes"),plan:k,ready:!w.
length||y!=null}):null,sheet:a(by,{plan:k}),track:a(gy,{onWork:s(()=>b(!g),"onWork"),plan:k,work:g}),quiet:!g,view:P}}s(f0,"usePlanSession");var bK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function uf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(uf,"targetKind");function Yc(e,t){let n=uf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":bK[n]??"Part of the screen"}s(Yc,"targetLabel");function m0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(m0,"targetRect");function h0(e){let[t,n]=K({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(wt.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(wt.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(wt.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(wt.MARK_REMOVE,{id:o}),"remove")}}s(h0,"useA\
nnotate");function g0(e){let t=m0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(g0,"markPosition");function xK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${uf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(xK,"markDetail");async function b0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await cr(t,d.image)),!!l())){if(!i()){c(p);return}yK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(b0,"sendMarks");function yK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${Yc(p.
name,p.role)}`,image:p.image,detail:xK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Bc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(yK,"attachMarks");function pf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=K(!1),d=D(null),u=D(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return Rn(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),I(()=>{l&&d.current?.querySelector(Is)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):Il(m,m.currentTarget,Is),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(O,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(O,{name:"check",size:12}):null]},m.id))}):null]})}s(pf,"BarMenu");function Vn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Vn,"BarButton");function x0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:g,onClose:b}){let y=o.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
pf,{icon:"symbol-color",items:o.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:s(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Vn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Vn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:p}),a(Vn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Vn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Vn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(pf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:qr.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:Sl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(x=>{qr.includes(x)?r({scale:x}):x==="ask"?u():h(x)},"onPick")}),a(Vn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Vn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}s(x0,"ControlBar");function y0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Vn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Vn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(y0,"AnnotateBar");function wK({mark:e,onColor:t}){let n=D(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(wK,"Colors");function vK({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Yc(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:g0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(wK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(vK,"MarkCard");function w0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(vK,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}s(
w0,"AnnotatePanel");var kK=12,v0=s(e=>String(e).trim().toLowerCase(),"keyOf"),AK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},k0={failed:0,untested:1,review:1,todo:2};function SK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:v0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${v0(o.id)}`,text:ca(o),state:AK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>k0[o.state]-k0[i.state])}s(SK,"reportChecks");var ff=s(()=>({ticks:{},reported:{}}),"emptyBuild");function A0(e,t,n={}){
let r=n[t]??ff(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of SK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(A0,"checklist");function S0(e,t,n,r){let o=e[t]??ff(),i={...o.ticks};return r?i[n]=!0:delete i[n],C0(
{...e,[t]:{...o,ticks:i}})}s(S0,"withTick");function E0(e,t,n,r){let o=e[t]??ff(),i={...o.ticks};return delete i[n],C0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(E0,"withReport");function C0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,kK).map(n=>[n,e[n]]))}s(C0,"trim");function K0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(K0,"promptFor");function N0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(N0,"messageFor");var R0="playtest",EK=40,B0=s(e=>{let t=e.storage.get(R0,null);return t&&typeof t=="object"?t:{}},"readAll"),Br=new Map,mf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function P0(e,t,n){for(let[
r,o]of[...Br]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Br.delete(r),Br.set(mf(e,t,n,d,u),o))}}s(P0,"bindPlaytest");function CK(e){let t=Br.get(e)??ge({entries:[],sending:!1});return Br.delete(
e),Br.set(e,t),Br.size>6&&Br.delete(Br.keys().next().value),t}s(CK,"sessionFor");function KK(e,t,n,r){let o=B0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?S0(i,n,c.key,!0):E0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(R0,Object.fromEntries([...l.slice(-(EK-1)),[t,i]]))}s(KK,"remember");function M0({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=K(()=>CK(o)),{entries:u,sending:p}=se(d),m=D(!1);I(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=B0(e)[t.id],
b=ce(()=>A0(r,n,n?g:{}),[r,n,g]),y=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),x=s((v,A)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);A?w.set(v,A):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let v=c.current,A=s(()=>m.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[R,C]of h.entries()){if(!C.image)continue;if(!A())return!1;let{path:N,failure:B}=await cr(t,C.image);if(!N)return F.notify({kind:"warning",message:"Could not attach frame: "+B}),!1;let U="F\
rame "+(R+1);k.push({path:N,name:U,image:C.image,detail:U+" for item "+(R+1)+": "+N})}if(!A())return!1;let w=N0(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&KK(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:b,pending:y,update:x,drafts:new Map(u),sending:p,send:S}}s(M0,"usePlaytest");var Ra=s((e,t)=>({x:Math.max(0,Math.min(Do-1,Math.floor(e))),y:Math.max(0,Math.min(Sn-1,Math.floor(t)))}),"position");function hf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Do*100+"%",top:(e.y+.5)/Sn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(hf,"Pin");function T0({capture:e,cancel:t}){let[n,r]=K(e.pin),o=D(null);return I(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??Ra(80,72);r(Ra(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ra(80,72):Ra(Do*(c.clientX-d.left)/d.width,Sn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(hf,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ra(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(T0,"PinEditor");var Qn={key:null,text:"Report issue"},_0={text:"",image:"",pin:null},NK=s(e=>e.state!=="done"&&e.state!=="reported","available");function I0({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(hf,{point:e.pin})]}):null}s(I0,"Thumbnail");function RK({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(je,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(I0,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Qn),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s(RK,"Review");function BK({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(NK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(BK,"CheckList");function D0(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:b,update:y,send:x,sending:S}=M0(e),[v,A]=K("question"),[k,w]=K(null),[E,R]=K(!1),C=D(null),[N,B]=K(!1),U=D(null),M=D(null),P=b.filter(le=>!h.get(le.key)?.text.trim()),T=k??P[0]??
b[0]??Qn,z=T===Qn,L=h.get(T.key)??_0,G=z?{text:Qn.text,replies:[]}:K0(T,o),q=v==="review"&&m.length>0,Y=v==="list"||!q&&!k&&!b.length&&g.length>0,H=b.findIndex(le=>le.key===T.key),ae=!E&&!z&&b.slice(H+
1).find(le=>!h.get(le.key)?.text.trim()),V=m.length,Q=S||N,te=c&&z&&!Y&&!q;pe(()=>{te&&(C.current=h.get(null))},[te]);let re=s((le,ue=!1)=>{w(le),R(ue),A("question"),d(!0)},"select"),oe=s(()=>{A("revi\
ew"),d(!0)},"showReview"),de=s(le=>{w(T);let ue={item:z?null:T,question:G.text,...L,...le},ze=ue.choice==="Other"?"":ue.choice;ue.text=[ze,ue.note?.trim()].filter(Boolean).join(" · "),y(T.key,ue)},"c\
hange"),ie=s(()=>{ae?re(ae):V?oe():(w(null),d(!1))},"next"),_=s(async(le,ue=T)=>{let ze=u.current,$e=h.get(ue.key);B(!0);try{let He=le&&$e?.image||await t.snap();if(!ze||u.current!==ze)return;if(!He){
F.notify({kind:"warning",message:"The game frame could not be captured."});return}let Ye=s(ne=>y(ue.key,{..._0,item:ue===Qn?null:ue,question:ue===Qn?Qn.text:G.text,...$e,image:He,pin:ne}),"apply");w(ue),
le?l({image:He,pin:$e?.pin,apply:Ye}):Ye(null)}finally{B(!1)}},"capture"),X=s(()=>{re(Qn),n&&!h.get(null)?.image&&_(!1,Qn)},"reportIssue"),ee=s(()=>{y(null,C.current),w(null),E?oe():d(!1)},"cancelIssu\
e"),ke=s(async()=>{await x()&&(w(null),A("question"),d(!1))},"submit");I(()=>{if(!c||!M.current)return;let le=M.current,ue=le.closest(".cs-ip"),ze=le.closest(".cs-b-tx"),$e=ue.offsetHeight;return Ct(He=>{
let Ye=ue.offsetHeight-$e;if($e=ue.offsetHeight,!He.some(ne=>ne.target===le)){if(Ye<=0)return;let ne=le.getBoundingClientRect(),be=ze.getBoundingClientRect();if(ne.top-Ye>=be.bottom||ne.bottom-Ye<=be.
top)return}le.scrollIntoView?.({block:"nearest"})},le,ue)},[c]);let fe=z||L.choice==="Other"||L.addNote||L.image||E;I(()=>{c&&fe&&!Q&&!q&&!Y&&U.current?.focus()},[c,fe,Q,q,Y,T.key]);let Fe=V?f("button",
{type:"button",className:"cs-b-link",onClick:oe,children:[a(O,{name:"note",size:14})," Review (",V,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>re(null),children:[a(O,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Fe,f("button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:X,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let he=s(()=>{P.length?re(P[0]):g.length?A("list"):d(!1)},"back"),Re=s(le=>{y(le.item?.key??null,null),V===1&&re(le.item??Qn)},"remove");return f("fieldset",{ref:M,className:"cs-pt-panel",disabled:Q,"\
aria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":Y?"All checks":z?"Report issue":"Playtest"}),q&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!Y&&!q&&H>=0?f("span",{className:"cs-pt-progress",children:[H+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!q&&!Y&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,q?null:Fe,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),q?a(RK,{answers:m,edit:le=>re(le,!0),remove:Re,send:ke,enabled:p,back:he}):Y?a(BK,{items:g,choose:le=>re(le)}):f(je,{children:[z?null:f(je,{children:[a("div",{className:"c\
s-pt-question",children:G.text}),a("div",{className:"cs-pt-row",children:[...G.replies,"Other"].map((le,ue)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===le,onClick:()=>de(
{choice:le,outcome:le==="Other"?null:ue===0?"works":"issue"}),children:le},le))})]}),fe?f("div",{className:"cs-pt-entry",children:[a(I0,{answer:L}),a("textarea",{ref:U,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:le=>de({note:le.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>de({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
_(!0)},children:[a(O,{name:"location",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{_(!1)},
children:a(O,{name:"device-camera",size:14})}),!fe&&L.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>de({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),z?a("button",{type:"button",className:"cs-ip-btn",onClick:ee,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:ie,children:"Skip"}),L.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:ie,children:[ae?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}s(D0,"PlaytestPanel");var PK=["Left","Up","Down","Right"],MK=["A","B","Start","Select"];function TK(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of PK){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===qi[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...MK.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(TK,"rows");function O0({controls:e,bindings:t=qi,frameRef:n,active:r,stacked:o}){
let[i,l]=K([]);return I(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===zt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
zt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),TK(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(O0,"PcControls");async function _K({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await cr(e,n);o()&&(i?Bc(t,[{key:i,path:i,name:"this frame"}],r):(Us(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(_K,"attachFrame");async function G0({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await _K({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(G0,"askAboutMoment");var IK=300,DK=220,L0=176,gf=16,OK=40,GK=760,LK=.74;function FK(e,t,n){let[r,o]=K({width:0,height:Sn});return pe(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:LK));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*gf-OK,y=Math.min(m,3*Sn);m=Math.max(y,Math.min(b,4*Sn))}o({width:i.clientWidth,height:m})},"measure"),p=Ct(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(FK,"useRoom");function zK(e){let[t,n]=K(!1);return I(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(zK,"useFullScreen");function ii({ctx:e,game:t,stored:n,note:r,report:o,build:i,onSend:l,onClose:c,
onFrame:d}){let u=`build:${t.id}`,p=se(Ft),m=p===u,h=Ve(ul);I(()=>{(p===null||p==="page")&&It(u)},[p,u]),I(()=>()=>gn(u),[u]);let[g,b]=K(0),[y,x]=Gi(e),S=h(),v=Ve(Ts)&&S,{key:A,canUseBackend:k}=Ve(pr),
{player:w,opened:E}=Fo({scope:"build",id:t.id,reload:g,game:t,queryFn:pl(t.id,h),enabled:m,canRequest:S,followBuild:!0,target:A}),R=D(null),C=D(null),N=Me(We=>{C.current=We,d(We)},[d]),B=D(null),U=`${E}\
:${w.data?.buildId??w.data?.romSha256}`,M=m&&w.data?.url?`${U}:${w.data.url}`:null,P=D([]);I(()=>{let We=P.current.filter($=>$.frame===C.current);if(P.current=v?[]:We,v)for(let $ of We)$.submit()},[M,
v]);let[T,z]=K(null),L=T&&T.frame===M&&m?T:null,G=Fn({ctx:e,frameKey:M,frameRef:C,scopeRef:R,visible:m&&!L}),q=h0(G),{aside:Y}=Ve(ti),[H,ae]=K(()=>!Y&&y.panel),[V,Q]=K(!1),te=H&&!L&&!q.active,re=FK(R,
te,y.view),oe=zK(B),de=!!Y&&!q.active&&!H,ie=re.width<(q.active?GK:L0+320+2*gf),_=mf(A,t.id,n,i?.n,w.data?.buildId??w.data?.romSha256),X=D(y.panel);I(()=>{X.current!==y.panel&&(X.current=y.panel,ae(y.
panel))},[y.panel]),I(()=>z(null),[M,_]),I(()=>{if(!q.active)return;let We=s($=>{$.key==="Escape"&&!$.target?.closest?.("textarea, input")&&q.cancel()},"escape");return window.addEventListener("keydow\
n",We),()=>window.removeEventListener("keydown",We)},[q.active]);let ee=w.data?.skins??[],ke=D(null),fe=s(We=>ee.some($=>$.id===We),"has"),Fe=ke.current?.frame===M?ke.current.id:null,he=fe(y.finish)?y.
finish:Fe??w.data?.skin??"";fe(he)&&(ke.current={frame:M,id:he});let Re=ce(()=>`view=${y.view}&color=${he}`,[M]),le=!!w.data?.url&&G.frame.ready,ue=s(()=>{G.send(wt.VIEW,{view:y.view}),G.send(wt.FINISH,
{id:he})},"sync");I(()=>{le&&ue()},[le,y.view,he]);let ze=ie?0:de?DK:q.active?IK:L0,$e=oe?{width:screen.width,height:screen.height}:{width:Math.max(160,re.width-ze-2*gf),height:Math.max(Sn,re.height)},
He=Oh(y.view,y.scale,$e);I(()=>{de&&R.current?.scrollIntoView?.({block:"end"})},[de,He.height]);let Ye={onAsk:s(()=>{G0({bridge:G,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:q.start,onShot:s(
()=>G.press("screenshot"),"onShot")},ne=s(async()=>{let We=C.current;if(We){Q(!0);try{await b0({bridge:G,build:i?.n??null,game:t,notes:q.notes,stored:n,canUseBackend:k,sameFrame:s(()=>C.current===We,"\
sameFrame"),defer:s($=>P.current.push({frame:We,submit:$}),"defer")})}finally{Q(!1)}}},"done"),be=a(O0,{controls:t.card?.controls,bindings:G.frame.buttons,frameRef:C,active:le&&!L&&!G.frame.paused,stacked:te&&
!ie},U),_e=q.active?a(w0,{annotate:q,layout:ie?"tabs":"side"}):de?f("div",{className:"cs-ip-aside",children:[be,Y]}):be,Pe=w.data?.url&&a(D0,{bridge:G,build:i?.n,canUseBackend:k,ctx:e,enabled:v&&le,frameRef:C,
game:t,note:r,onSend:l,open:H,ready:le,report:o,sessionKey:_,setOpen:ae,onPin:s(We=>z({...We,frame:M}),"onPin")},_),Ie=q.active?a(y0,{busy:V,count:q.marks.length,onCancel:q.cancel,onDone:s(()=>{ne()},
"onDone"),title:t.title}):a(x0,{...Ye,fits:He.fits,finish:he,frame:G.frame,build:i?.n,onClose:c,onFull:s(()=>{B.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(We=>We==="restart"?G.
press("restart"):G.press("record-video"),"onMore"),prefs:y,ready:le,setPrefs:x,skins:ee,title:t.title}),Ze=m?f("div",{className:L?"cs-ip-stage marking":"cs-ip-stage",children:[a(Kn,{game:t,onRefresh:s(
()=>b(We=>We+1),"onRefresh"),player:w,refreshing:w.isFetching}),a("div",{className:"cs-ip-screen","data-view":y.view,inert:L?!0:void 0,ref:B,children:a("div",{className:"cs-ip-fit",style:{width:`${He.
width}px`,height:`${He.height}px`},children:a(Nn,{ctx:e,frameKey:U,frameRef:N,game:t,player:w,query:Re,ready:le,visible:!0})})}),L?a(T0,{capture:L,cancel:s(()=>z(null),"cancel")}):null]}):a(ur,{onBring:s(
()=>It(u),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ie?" narrow":""}${te?" testing":""}`,ref:R,children:[L?null:Ie,f("div",{className:"\
cs-ip-body",children:[Ze,ie?null:_e]}),ie?_e:null,a("div",{hidden:!!(L||q.active||!m),children:Pe})]})}s(ii,"InlinePlayer");var UK=new Set(["project_create","project_create_blank","project_select"]);function F0(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(UK.has(Et(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(F0,"rootOf");var Vc=/\s*\((recommended|suggested)\)\s*$/i;function jK({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=K({}),[l,c]=K({}),[d,u]=K(!1),p=r.every(b=>o[b.qid]),m=s((b,y)=>i(x=>({...x,[b]:y})),"pick"),h=D(null);I(()=>{let b=s(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let S=Number(y.key),v=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(v?.choices)?v.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),m(v.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[o]);let g=s(async()=>{u(!0);try{await Cp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,S)=>{let v=Vc.test(x),A=x.replace(Vc,"");return f("button",{"aria-pressed":o[b.qid]===x,className:"\
cs-b-choice",onClick:s(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(x=>{let S=x.target.value;c(v=>({...v,[b.qid]:S})),m(b.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(j,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(jK,"BuildQuestions");function z0({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>pa[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{Cp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:pa[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(jK,{item:t,stored:e})]})}s(z0,"BuildPromptCard");function U0({chat:e,onStop:t}){let n=En(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Se} is ${qt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Fi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>$n(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(U0,"BuildStatus");var qK=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function j0(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(j0,"firstVisibleTurn");function q0(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(qK)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(q0,"placeFromTurns");function W0(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return q0(r,j0(r,t),t,n)}s(W0,"readingPlace");var Ba=new Map;function $0(e,t,n){if(n)return Ba.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=j0(i,r);return e&&l?Ba.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Ba.delete(e),q0(i,l,r,o)}s($0,"trackScrollPlace");function bf(e,t,n){let r=t.findIndex(o=>o.key===Ba.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(bf,"placeLimit");function H0(e,t){let n=Ba.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(H0,"returnToPlace");function Y0(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(Y0,"firstSend");function V0(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(V0,"settleEntries");var WK={added:"+",changed:"~",removed:"−"};function Q0(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(Vs(r)?r:Qs(t,r));return o?{path:o,version:n,kind:Nr(o),step:e.text}:null}s(Q0,"changeImage");
function J0(e,t){let n=Ic(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Q0(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&rf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Kt(p),unlisted:!0,image:Q0({asset:p,text:Kt(p)},t,c)}))],edited:l,primary:i}}s(J0,"buildCardArt");function $K({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Qr(t?e:null,c),p=Qr(e,d),m=Ve(an),[h,g]=K(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
x=s(async()=>{g("busy");try{let A=await ye(vm,{path:e,root:m,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");Ml(e,A.path),g("undone")}catch(A){g(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${Ae(A).message}`})}},"undo"),S=s((A,k,w)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(E=>i?.({path:e,version:w?d:c,kind:Nr(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(po,{loaded:A})}),"side"),v=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?S(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),v&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{x()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),v&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Kt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s($K,"BeforeAfter");function X0({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:WK[e.kind]??"~"}),e.image?a(Aa,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(X0,"ChangeRow");function HK({change:e,onOpen:t}){let{state:n}=Qr(e.image.path,
e.image.version);return n==="none"?null:a(X0,{change:e,onOpen:t})}s(HK,"UnlistedRow");function YK({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?HK:
X0,{change:n,onOpen:t},r))})}s(YK,"ChangeList");function Z0({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(Z0,"Mark");function xf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(Z0,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(xf,"Lines");function ai({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(ai,"Section");function ew({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:g}){let[b,y]=K(!1),x=o?.state==="failed",{changes:S,edited:v}=e,{tested:A,failed:k,untested:w}=cb(l),E=l?.notes??
[],R=l?.difficulty,C=i.unfinished,N=x?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Kt(t):"Done"),B=l?.summary,U=[...new Set([t,...v])].filter(Boolean),M=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([L])=>L),P=B||S.length||M.length||R||C||n,T=U.map(L=>a($K,
{actions:d&&!p,alone:!o&&L===t,from:i.startedAt,onOpen:m,onSend:h,path:L,to:i.endedAt},L)),z=u&&!x;return f("div",{className:x?"cs-b-bc bad":z?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
x?null:r,...z?T:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:z?N:void 0,children:N}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Cs(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...z?[]:T,M.length?a("ul",{className:"cs-b-bc-counts",
children:M.map(([L,G,q,Y])=>f("li",{children:[a(Z0,{icon:G,tone:q}),a("b",{children:L}),a("span",{children:Y})]},Y))}):null,x&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,P?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!b),"onClick"),type:"button",children:["Details",a(O,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[B?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:B}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((L,G)=>a("p",{children:L},G))]}):null,S.length?a(ai,{heading:S.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(YK,{changes:S,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(ai,{heading:"Play-tested",wide:!0,children:a(xf,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(ai,{heading:"Failed",wide:!0,children:a(xf,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(ai,{heading:"Not tested",children:a(xf,{icon:"circle-large",lines:w,one:!0})}):null,E.length?a(ai,{heading:"You might notice",children:E.map((L,G)=>a("p",{children:L},
G))}):null,R?a(ai,{heading:"Difficulty",children:a("p",{children:R})}):null]}):null]})}s(ew,"BuildCard");function tw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Us(e,n),"onClick"),type:"button",children:n},n))})}s(tw,"NextSteps");function nw({frames:e,onOpen:t}){let[n,r]=K(0),[o,i]=K(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Ut(c.path,c.version),u=l===e.length-1;return I(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Aa,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(nw,"FrameReplay");var VK="800px 0px",rw=new WeakMap;function QK(e,t){let n=e.closest(".cs-b-tx"),r=rw.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:VK})},rw.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(QK,"whenNear");function ow(){let e=D(null),[t,n]=K(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:QK(e.current,()=>n(!0)),[t]),[e,t]}s(ow,"useNearView");var yf=new Map;function sw(e,t){let[n,r]=K(()=>e!=null&&yf.has(e)?yf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&yf.set(e,c),c}),"set")]}s(sw,"useKeptState");var JK=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function iw(e){let[t,n]=K({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
JK()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(iw,"useFoldBody");var Qc="cs-b-fold";function XK({text:e}){let t=D(null),[n,r]=K(!1),[o,i]=K(!1),l=D(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");pe(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),pe(()=>Ct(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(Qc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(XK,"Thought");function Jc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(XK,{text:e.text.trim()}):
a(kn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(Jc,"Said");function ZK({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Vc,"")},r))}):null]})}s(ZK,"Answered");function rs({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Fi(e-t):""}),n]})}s(rs,
"TraceRow");function eN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Zs,{asset:n})},`${n.path}\
#${n.version}`))})}s(eN,"AssetStack");function Pa({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=Ja(),[p,m]=sw(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=iw(h&&e.entries.length>0),b=D(null),y=D(!1);pe(()=>{let N=b.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,b.current.focus()),N&&(N.inert=!h)},[h]);let x=e.steps.
length,S=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?Es(r-n):null,k=t?e.running?qt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,w=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(N=>N.type==="thought")?"Thought":"Activity",E=new Map;for(let N of e.assets){let B=E.get(N.version)??
[];B.push(N),E.set(N.version,B)}let R=Ic(e,i),C=g.drawn?e.entries.map((N,B)=>N.type==="step"?a(rs,{at:N.tool.startedAt,since:n,children:a(Zo,{assets:E.get(N.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:N.tool})},N.tool.id??`step${B}`):a(rs,{at:N.item.at,since:n,children:N.type==="asked"?a(ZK,{item:N.item}):a(Jc,{item:N.item,onOpenAsset:l,root:i,thought:N.type==="thought"})},`${N.type}${B}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:v}),k?a("b",{children:k}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(Ks,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(O,{name:h?"chevron-down":"chevron-right",size:12})]}),R.length&&!h?f("button",{"aria-la\
bel":`See the ${R.length===1?"picture":`${R.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(N=>l?.(R[0],N.currentTarget),"onClick"),type:"button",children:[a(eN,{assets:R}),a("\
span",{children:`${R.length} ${R.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(Pa,"Worked");function aw({user:e,notice:t=null,stored:n}){return e.notice?a(My,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Kc,{item:r},eo(r)))}):null,a("span",{children:e.text})]})}s(aw,"UserMessage");function tN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:S,helpers:v=null,pickedHelper:A=null}){let k=v?.helpers??[],w=Sy(Ca(e,d),v?.stepIds??
[]),E=k.filter(he=>he.status==="working"&&(he.waited||!t)),R=e.user,C=w.end,N=C?.at??null,B=t||e.items.length>0,U=R?.at??C?.startedAt??null,M=Ve(Mc),P=t||!M&&w.entries.length>0,T=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,z=w.report,L=!t&&(l||z),G=t?null:J0(w,d),q=l?.state==="failed"?null:G?.primary,Y=w.frames,H=Y.at(-1)??null,ae=[...w.assets];for(let he of[...Y,...Ea(w.replies,
d),...G?.changes.map(Re=>Re.image)??[]])he&&!ae.some(Re=>Re.path===he.path&&Re.version===he.version)&&ae.push(he);let V=D(null);V.current=ae;let Q=Me((he,Re)=>{let le=V.current,ue=le.findIndex(ze=>ze.
path===he.path&&ze.version===he.version);ue===-1?y([...le,he],le.length,Re):y(le,ue,Re)},[y]),te=m&&!o,[re,oe]=ow(),de=!t&&l?.state!=="failed"&&!q&&H?a(nw,{frames:Y,onOpen:Q}):null,ie=q?l?[]:[q]:de?Y.
map(he=>he.path):[],_=null,X=null;i&&c&&(o?X=L?a("span",{children:`Playable again when ${Se} finishes`}):null:te?_=a(ii,{onSend:x,build:l,ctx:u,game:c,note:w.note,onClose:g,onFrame:b,report:z,stored:p},
`player:${c.id}`):Yn(c)?_=a(ns,{game:c,onPlay:h,state:"ready"}):_=a(ns,{game:c,state:"unplayable"}));let ee=te||L||q?null:_,ke=L||q?a(ew,{art:G,primary:q,replay:de,play:te?null:_,at:N,build:l,chatBusy:o,
isLast:S,line:!!l&&!i,onOpenAsset:Q,onSend:x,parts:{...w,startedAt:U??null,endedAt:C?.at??null},playLabel:X,report:z}):de,fe=w.outro.map((he,Re)=>a(kn,{item:he,featuredPaths:ie,onOpenAsset:Q,root:d},`\
o${Re}`)),Fe=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:re,children:[R?a(aw,{notice:v?.notice,stored:p,user:R}):null,...e.items.filter(he=>he.kind==="user"&&he.followup).
map((he,Re)=>a(aw,{user:he},he.submission??`followup${Re}`)),B?f("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${xt(
R.model).name}${R.effort?` · ${Bo(R.effort)}`:""}`}):null,...w.intro.map((he,Re)=>a(kn,{item:he,featuredPaths:ie,onOpenAsset:Q,root:d},`i${Re}`)),P?a(Pa,{endedAt:C?.at??null,folded:M,foldKey:p&&`${p}\
:${e.key}`,live:t,onOpenAsset:Q,parts:w,root:d,startedAt:U??n??(t?Date.now():null),status:T},"worked"):null,k.length?a(Py,{helpers:k,picked:A,stored:p},"helpers"):null,E.length?a(Ty,{helpers:E,stored:p},
"waiting"):null,...fe,ke,te?_:null,ee&&w.note?f("div",{className:"cs-b-bc",children:[ee,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.note})})]}):ee,...w.errors.
map((he,Re)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:he.
text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(he.text)&&a(j,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Fr(/api key/i.
test(he.text)?"keys":"accounts",void 0,en())),"onClick"),children:"Reconnect provider"}),S&&!o&&he.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>x(he.resend.text,he.resend.shown,he.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Re}`)),w.buildFailed&&!t&&!L?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[
a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>x("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,C?.status==="interrupted"&&S&&!o?f("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>x("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,S&&!o&&!t?a(tw,{stored:p,suggestions:z?.suggestions}):null]}):null]});return a(Iu.Provider,{value:!oe,children:Fe})}s(tN,"TurnView");var nN=s((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),lw=Lr(tN,(e,t)=>nN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var li=40,cw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function dw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=Ve(ti),b=t?.items??[],y=!!t?.busy,x=ce(()=>Rr(b,y),[b,y]),S=D(new Map),v=ce(()=>{let _=new Map;for(let X of _c(x)){let ee=JSON.stringify(X),ke=S.current.get(X.key),fe=ke&&ke.sig===
ee?ke.build:X;S.current.set(X.key,{sig:ee,build:fe}),_.set(X.index,fe)}return _},[x]),A=D(new Map),k=ce(()=>{let _=new Map;for(let[X,ee]of Oc(x,t?.helpers)){let ke=JSON.stringify(ee),fe=A.current.get(
X);A.current.set(X,fe&&fe.sig===ke?fe:{sig:ke,bundle:ee}),_.set(X,A.current.get(X).bundle)}return _},[x,t?.helpers]),w=se(js),E=ce(()=>w?.stored===r?Gc(k,w):null,[k,w,r]),R=Ve(an),C=D(null),N=D(!0),[B,
U]=K(!1),[M,P]=K(()=>bf(r,x,li)??li),T=D(!1);pe(()=>{let _=bf(r,x,li);T.current=_!==null,N.current=_===null,P(_??li),U(_!==null)},[r]),pe(()=>{Y0(b)||V0(C.current)},[r,M]);let z=D(null);pe(()=>{let _=C.
current;_&&(T.current?(T.current=!1,H0(r,_),G()):z.current!=null?(_.scrollTop=_.scrollHeight-z.current,z.current=null):N.current?_.scrollTop=_.scrollHeight:U(!0))},[b,t?.queued,M]);let L=D(null),G=s(()=>{
L.current=W0(C.current)},"noteReading");I(()=>{let _=C.current,X=_?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let ee=new ResizeObserver(()=>{let fe=L.current;z.current==null&&(N.
current?_.scrollTop=_.scrollHeight:fe?.node.isConnected&&(_.scrollTop+=fe.node.getBoundingClientRect().top-_.getBoundingClientRect().top-fe.offset,N.current=!!fe.closing&&cw(_),U(Fe=>Fe&&!N.current)))}),
ke=s(fe=>{N.current=!1,L.current={...fe.detail,node:fe.target,offset:fe.target.getBoundingClientRect().top-_.getBoundingClientRect().top}},"hold");return ee.observe(X),_.addEventListener(Qc,ke),()=>{ee.
disconnect(),_.removeEventListener(Qc,ke)}},[r]);let q=s(()=>{let _=C.current;_&&(N.current=cw(_),L.current=$0(r,_,N.current),N.current&&B&&U(!1))},"onScroll"),Y=s(()=>{let _=C.current;N.current=!0,U(
!1),_?.scrollTo?.({behavior:"smooth",top:_.scrollHeight})},"jump"),[H,ae]=K(null);I(()=>{if(!m)return;let _=x.findIndex(ee=>ee.key===m.key);if(_===-1)return;if(_<x.length-M){P(x.length-_);return}let X=C.
current?.querySelector?.(`[data-turn="${m.key}"]`);X&&(h(null),N.current=!1,X.scrollIntoView?.({block:"start"}),G(),ae({node:X}))},[m,M,x,h]),I(()=>{if(!H)return;let{node:_}=H;_.setAttribute("data-fla\
sh","true");let X=setTimeout(()=>_.removeAttribute("data-flash"),1600);return()=>{clearTimeout(X),_.removeAttribute("data-flash")}},[H]);let V=Ve(es),Q=Me((_,X,ee)=>V({assets:_,index:X,opener:ee}),[V]),
te=ce(()=>{for(let _=x.length-1;_>=0;_-=1)if(yy(x[_]))return _;return-1},[x]),re=Math.max(0,x.length-M),oe=x.length-1,de=ce(()=>{let _=[],X=null;return x.forEach((ee,ke)=>{_[ke]=X,ee.user?.model&&(X={
model:ee.user.model,effort:ee.user.effort??""})}),_},[x]),ie=Lc(t);return a(Ka.Provider,{value:ie,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:C,children:f(
"div",{className:"cs-b-col",children:[re>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let _=C.current;z.current=_?_.scrollHeight-_.scrollTop:null,P(X=>X+li)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(re,li)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(re).map((_,X)=>{let ee=re+X;return a(lw,{build:v.get(ee)??null,chatBusy:y,ctx:e,game:ee===te?o:
null,isLast:ee===oe,helpers:k.get(_.key)??null,pickedHelper:k.get(_.key)?.helpers.includes(E)?E:null,latestBuild:ee===te,live:y&&ee===oe,turnStartedAt:y&&ee===oe?t?.turnStartedAt??null:null,previousModel:de[ee]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:Q,onPlay:l,onSend:u,playerOpen:ee===te&&i,root:R,stored:r,turn:_},_.key)}),n,...Ap(t).map((_,X)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:_.text})]},`q${X}`)),t?.lost?.length&&!y?a(rN,{chat:t,stored:r},
"lost"):null,te===-1&&(i||Yn(o))&&x.length&&!y?a("div",{className:"cs-b-her",children:i?a(ii,{onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(ns,{game:o,onPlay:l,state:"\
ready"})}):null,g.tail]})}),B?f("button",{className:"cs-b-jump",onClick:Y,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(dw,"Transcript");function rN({chat:e,stored:t}){
let n=Ap(e).length,r=Qi();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Se} stopped partway through`})]}),
a("p",{className:"cs-small",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.
resuming||r),onClick:s(()=>{Ib(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(rN,"LostTurnCard");function uw({state:e,mountedGame:t,leave:n},r,o,i){let l=r?.id,{key:c}=Ve(pr),d=se(t),u=Me(k=>t.set(k?l:null),[t,l]),{openFor:p,since:m,capture:h}=se(e),g=se(m),b=se(Io),y=b[l],x=y?.fromHistory?y:null;
I(()=>{h()},[h,x]),I(()=>{if(!l||o?.busy||o?.opening)return;let k=e.get(),w=y&&y.seq>(k.seen[l]?.seq??0),E=k.startedChat&&[y?.sessionId,y?.conversationId].some(C=>C===k.startedChat||un.get(C)===k.startedChat),
R=Number.isFinite(y?.t)?typeof g=="number"&&y.t>g:!x&&g!==void 0;k.since===m&&w&&(E||R)&&e.set({...k,openFor:l,seen:b})},[e,l,b,y,x,m,g,o?.busy,o?.opening]);let S=g!==void 0,v=i&&!o?.busy&&!o?.opening&&
!o?.missing&&!o?.failure;return{playerOpen:!!(S&&v&&l&&p===l&&Yn(r,d===l)),onBound:s(k=>P0(c,l,k),"onBound"),onFrame:u,onPlay:Me(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:s(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Io.get()})),"onClosePlayer")}}s(uw,"useInlinePlayer");function pw(e,t,n){let[r]=K(()=>t!==null?t:Je(e,Hr(e,"buildSelected"),"new")||"new"),o=t??r;return I(()=>{if(t===null){n(o);return}Be(e,Hr(e,"buildSelected"),t)},[e,n,o,t]),o}s(pw,"useBuildSelection");function fw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=se(Oe),g=se(ro),[b,y]=K({
bound:{},released:{}}),x=pw(n,p,c),S=ce(()=>r.map(ne=>{let be=ne.session&&b.released[ne.id]!==ne.session.storedId?ne.session:null,_e=b.bound[ne.id],Pe=be?.storedId,Ie=(!Pe||Pe===_e?.replaces?_e?.stored:
null)??Pe??null;return{...ne,session:be,title:ne.displayTitle||ne.title,buildSession:Ie}}),[r,b.bound,b.released]),v=ce(()=>[...Array.isArray(d)?d:[],...i.filter(ne=>!(d??[]).some(be=>be.storedId===ne.
storedId))].filter(ne=>!S.some(be=>be.buildSession===ne.storedId)),[d,i,S]),A=x.startsWith("pending:")?x.slice(8):null,k=A?S.find(ne=>ne.buildSession===A):null;I(()=>{k&&c(k.id)},[k?.id]),I(()=>{v.some(
ne=>h[ne.storedId]?.busy===!1)&&l()},[v.map(ne=>h[ne.storedId]?.busy).join(",")]);let w=k??S.find(ne=>ne.id===x)??null,E=v.find(ne=>ne.storedId===A)??null,R=x!=="new"&&!w&&!E,C=o&&R&&!A&&m.includes(x),
N=o&&R&&(A?!h[A]?.busy:!C),B=R&&(!o||!A),U=s(ne=>{e&&u.choose(ne===x?null:()=>c(ne))},"select");I(()=>{N&&U("new")},[N,x]),I(()=>(nc.set(w?.id??null),()=>nc.set(null)),[w?.id]);let M=!!(w?.session&&w.
session.thisProfile===!1),P=M?null:w?.buildSession??E?.storedId??null,T=P?h[P]:null,[z,L]=K({}),G=w&&P&&z[w.id]===P?P:null,q=!!(w&&!M&&(!P||G));I(()=>{L(ne=>{let be=Object.entries(ne).filter(([_e,Pe])=>S.
some(Ie=>Ie.id===_e&&Ie.buildSession===Pe));return be.length===Object.keys(ne).length?ne:Object.fromEntries(be)})},[S]);let[Y,H,ae]=xl(n,x==="new"||q),V=g.has(w?.id),Q=!!(T?.opening||P&&!q&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted);I(()=>{P&&T?.runtime&&Bb(P,T.runtime)},[P]),I(()=>{!P||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===P&&w.session.exists===!1?Ge(P,ne=>ne.
missing?ne:{...ne,missing:!0}):pc(P,w?.id))},[P,T?.runtime]),I(()=>{P&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&Ge(P,ne=>({...ne,seenAt:Date.now()}))},[P,T?.lastCompleteAt,T?.busy]);let te=uw(
u,w,T,!B&&!M),re=s(()=>Rt()?(F.notify({kind:"warning",message:cn}),!0):!1,"refuseWhileUpdating"),oe=s(async({idea:ne,name:be,plan:_e})=>{if(re())return!1;let Pe=null;try{Pe=await Sp(be.trim()||"New ga\
me",Y,ae.data);let Ie=await qn({action:"start",stored:Pe,name:be.trim()||null,plan:_e}),Ze=await Al(Pe,Ie?.pending?.createdAt);if(!await Vo(Pe,ne.trim(),ne.trim(),[],{mustLand:!0}))return qn({action:"\
cancel",stored:Pe}).catch(()=>{}),Rt()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let We={storedId:Pe,name:be.trim()||null,createdAt:Date.
now()/1e3};return t($=>[...$,We]),u.accept(Ze,()=>c(`pending:${Pe}`)),l(),!0}catch(Ie){return F.notify({kind:"error",message:`Could not start the conversation: ${Ae(Ie).message}`}),Pe&&qn({action:"can\
cel",stored:Pe}).catch(()=>{}),!1}},"startGame"),de=s(async ne=>{try{await qn({action:"cancel",stored:ne.storedId})}catch(be){F.notify({kind:"error",message:`Could not discard it: ${Ae(be).message}`});
return}t(be=>be.filter(_e=>_e.storedId!==ne.storedId)),U("new"),l()},"discard"),ie=q?null:P,_=ie?T:null,X=_?.unsettled?null:_?.items??null,ee=b.bound[w?.id],ke=ee&&ee.stored===P?ee.replaces??w.id:P??w?.
id??"",fe=D(null);(!_?.busy||fe.current===null)&&(fe.current=X);let Fe=ce(()=>_c(Rr(fe.current??[])),[fe.current]),he=s(async(ne,be=[],_e=ne,Pe)=>{if(re())return!1;let Ie=u.state.get().capture();if(!q)
return Ie&&await Ie,P?Vo(P,ne,_e,be,Pe):!1;let{id:Ze,title:We}=w;if(ro.get().has(Ze))return!1;ro.set(new Set([...ro.get(),Ze]));try{let $=await Sp(We,Y,ae.data);return re()?!1:(await Promise.all([qn({
action:"bind",game:Ze,stored:$,...G?{replace:G}:{}}),Ie]),te.onBound($),Qx(n,P,w,$),y(Ue=>({...Ue,bound:{...Ue.bound,[Ze]:{stored:$,replaces:P}}})),l(),await Vo($,ne,_e,be,Pe))}catch($){return F.notify(
{kind:"error",message:`Could not start the conversation: ${Ae($).message}`}),!1}finally{ro.set(new Set([...ro.get()].filter($=>$!==Ze)))}},"send"),Re=s(()=>{w&&P&&T?.missing&&!ro.get().has(w.id)&&L(ne=>({
...ne,[w.id]:P}))},"startOver"),le=s(async ne=>{let be=ne?.buildSession;if(be){try{await qn({action:"unbind",game:ne.id,stored:be})}catch(_e){F.notify({kind:"error",message:`Could not stop editing ${ne.
title}: ${Ae(_e).message}`});return}ut("session.set_hidden",{session_id:be,hidden:!1}).catch(_e=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ae(_e).message)),y(_e=>{
let Pe={..._e.bound};return delete Pe[ne.id],{..._e,bound:Pe,released:{..._e.released,[ne.id]:be}}}),x===ne.id&&U("new"),l()}},"stopEditing"),ue=D({key:"",value:{}}),ze=ce(()=>{let ne={};for(let[_e,Pe]of Object.
entries(h))ne[_e]={busy:!!Pe?.busy,waiting:!!Pe?.items?.some(Ie=>(Ie.kind==="clarify"||Ie.kind==="approval")&&!Ie.answered),unread:_e!==P&&(Pe?.lastCompleteAt??0)>(Pe?.seenAt??0)};let be=JSON.stringify(
ne);return be!==ue.current.key&&(ue.current={key:be,value:ne}),ue.current.value},[h,P]),$e=w?.title??E?.name??(B?"Build":"New game"),He=ce(()=>zb(S,v,ze,x),[S,v,ze,x]),Ye=ce(()=>S.filter(ne=>!ne.buildSession&&
ne.id!==x),[S,x]);return I(()=>{if(!e)return;let ne=s(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let _e=He[Number(be.key)-1];_e&&(be.preventDefault(),U(_e.
key))},"onKey");return window.addEventListener("keydown",ne),()=>window.removeEventListener("keydown",ne)},[He,e]),{builds:Fe,composerKey:ke,discard:de,draftOptions:ae,draftPick:Y,elsewhere:M,entries:He,
fresh:q,game:w,inlinePlayer:te,library:Ye,opening:Q,pendingItem:E,refuseWhileUpdating:re,select:U,selected:x,send:he,setDraftPick:H,shownChat:_,shownStored:ie,startGame:oe,startingGame:V,startOver:Re,
stopEditing:le,stored:P,title:$e,unreadable:C,waitingForSelection:B}}s(fw,"useBuildConversation");function mw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=jy(o,`scene:${r}`),l=D(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return pe(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-Qp(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Kr(p,uo(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(mw,"SceneCanvas");function hw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(hw,"CoverInGame");var oN=[["½×",.5],["1×",1],["2×",2]];function gw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(gw,"HintBar");function wf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=K(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(wf,"NoteBar");function sN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(sN,"Scrubber");function bw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(sN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:oN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(bw,"PlaybackBar");var In={width:160,height:144};function xw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=D(null),{asset:d}=Ut(e.path,e.version),u=Xo(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return pe(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=In.width*l,h.height=In.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,In.width,In.height,
0,0,In.width*l,In.height*l),n&&i)){let b=Math.floor((In.width-p)/2),y=Math.floor((In.height-m)/2);Kr(g,uo(n,r),i,{flip:o?.flip,height:m,left:b*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(xw,"OnBackground");function iN({background:e,on:t,onPick:n}){let[r,o]=ts();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(lf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(iN,"BackgroundChoice");function yw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(iN,{background:r,on:r===t,onPick:n},r.key))]})}s(yw,"BackgroundStrip");var aN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function ww(e,t){let n=D(e);n.current=e,I(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=aN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(ww,"usePopupKeys");var Jn="On a background";function Xc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(Xc,"Segment");function vw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=ei(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=K(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=ce(()=>qy(e,e[t],p,h.paths),[e,t,p,h.paths]),y=b.flatMap(
([,Ke])=>Ke),[x,S]=K(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=y.find(Ke=>Ke.key===x.key)??y.find(Ke=>Ke.path===x.path)??null,A=x.path,{state:k,asset:w}=Ut(A,h.paths.
has(A)?null:x.version),E=Xo(w?.dataUrl,w),R=o?.lastCompleteAt??0,C=Uc(A,R),N=C?.kind??(w?.sprite?"sprite":w?.kind)??"image",B=N==="sprite"?C?.sprite??null:null,U=ce(()=>qc(Nc(B)),[B]),M=C?.scenes??[],
P=y.filter(Ke=>Ke.kind==="background"),T=N==="sprite"?["Alone",...B&&P.length?[Jn]:[],...M.length?["In game"]:[]]:N==="cover"?["Image","In game"]:N==="background"?["Image",...M.length?["In game"]:[]]:
[],[z,L]=K(null),G=T.includes(z)?z:T[0]??"Image",[q,Y]=K(null),[H,ae]=K(null),[V,Q]=K(0),[te,re]=K(!0),[oe,de]=K(1),[ie,_]=K("fit"),[X,ee]=K(null),[ke,fe]=K(0),Fe=D(null),he=D(null),Re=D(null),le=Vy(Re),
ue=U[q]??U.find(Ke=>Ke.name===x.state)??U[Wy(U)]??null,ze=Wc(ue),$e=ze.includes(H)?H:ze[0]??"",He=oi(ue,$e),Ye=He?.frames??[],ne=Ye.length?V%Ye.length:0,be=(G==="Alone"||G===Jn)&&Ye.length>1,_e=G==="A\
lone"&&Ye.length>1,Pe=C?.palette?.colors??null,Ie=P.find(Ke=>Ke.key===X)??P[0]??null,Ze=M[ke]??M[0]??null,We=o?.assetChange?.path===A,$=!!c,me=Hy(w,C)&&($||!!(d&&Kp(o))),nt=v?.name??w?.name??Kt(A),yt=B?.
name||nt,bt=N==="sprite"?[yt,U.length>1?ue?.name:""].filter(Boolean).join(" "):nt;I(()=>{L(null),_("fit"),Q(0),Y(null),fe(0),re(!0)},[A,x.version]),I(()=>Q(0),[q,$e]),I(()=>{if(!be||!te)return;let Ke=setInterval(
()=>Q(hi=>(hi+1)%Ye.length),Xs(B?.animSpeed)/oe);return()=>clearInterval(Ke)},[be,te,Ye.length,B?.animSpeed,oe]),pe(()=>{let Ke=r??document.activeElement,hi=Fe.current;return hi?.focus({preventScroll:!0}),
()=>{let gi=document.activeElement;Ke?.isConnected&&(hi?.contains(gi)||gi===document.body)&&Ke.focus({preventScroll:!0})}},[r]);let we=[E?.naturalWidth??0,E?.naturalHeight??0,48];G===Jn?we=[In.width,In.
height,48]:G==="In game"&&Ze?we=[(Number(Ze.width)||20)*8,(Number(Ze.height)||18)*8,48]:He&&(we=[B.canvasWidth,B.canvasHeight,140]);let rt=ie==="fit"?Qy(le,...we):ie,kt=G!=="In game"||N!=="cover",fn=s(
Ke=>{L(Ke),_("fit")},"showView"),Dn=s(Ke=>S({key:Ke.key,path:Ke.path,version:Ke.version}),"pick"),fi=s(Ke=>Dn(y[(y.indexOf(v)+Ke+y.length)%y.length]),"stepPiece"),mi=s(Ke=>{re(!1),Q((ne+Ke+Ye.length)%
Ye.length)},"stepFrame"),Ce=y.length>1&&v;ww({background:T.includes(Jn)?()=>fn(G===Jn?"Alone":Jn):null,close:u,note:me?()=>he.current?.focus():null,piece:Ce?fi:null,play:be?()=>re(Ke=>!Ke):null,side:_e?
mi:Ce?fi:null,zoom:kt?Ke=>_(Ke>0?$c(rt):Hc(rt)):null},he);let et;k==="loading"||!E&&k!=="none"?et=a("span",{className:"cs-b-th lg loading"}):E?G===Jn?et=a(xw,{animation:He,background:Ie,colors:Pe,image:E,
scale:rt,sprite:B,tiles:Ye[ne]}):G==="In game"&&N==="cover"?et=a(hw,{game:i,image:E}):G==="In game"&&Ze?et=a(mw,{highlight:B?.id??null,refresh:R,scale:rt,scene:Ze}):He?et=a(si,{colors:Pe,flip:He.flip,
image:E,scale:rt,sprite:B,tiles:Ye[ne]}):et=a(Jy,{image:E,scale:rt}):et=a("p",{className:"cs-small",children:"This picture could not be loaded."});let wo=null;G==="In game"&&N!=="cover"&&M.length>1?wo=
a(Xc,{labels:M.map(Ke=>Ke.name),onPick:fe,value:M.indexOf(Ze)}):G!=="In game"&&ze.length>1&&(wo=a(Xc,{labels:ze,onPick:s(Ke=>ae(ze[Ke]),"onPick"),value:ze.indexOf($e)}));let Gr=G!=="In game"&&U.length>
1?a(Xc,{className:"cs-v-states",labels:U.map(Ke=>Ke.name||yt),onPick:Y,value:U.indexOf(ue)}):null,Lk=s(Ke=>{let{[A]:hi,...gi}=l;return c(Ke?{...gi,[A]:{name:nt,text:Ke}}:gi),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:f("div",{"aria-label":bt,"aria-modal":"true",className:"cs-v",onClick:s(Ke=>Ke.stopPropagation(),"onClick"),ref:Fe,role:"dialog",tabIndex:-1,children:[f("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:N==="sprite"?`Sprites / ${yt}`:$y(N)??Rc[N]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:bt}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Zy,{notes:l,onPick:Dn,sections:b,
selected:v,sprite:B&&U.length?{colors:Pe,direction:$e,image:E,info:B,onState:Y,stateIndex:U.indexOf(ue),states:U}:null}),f("div",{className:"cs-v-main",children:[T.length>1||wo||Gr?f("div",{className:"\
cs-v-views",children:[T.length>1?a(Xc,{labels:T,onPick:s(Ke=>fn(T[Ke]),"onPick"),value:T.indexOf(G)}):null,Gr,a("span",{className:"cs-grow"}),wo]}):null,a(Xy,{dark:G===Jn,frameTag:_e?`Frame ${ne+1} / ${Ye.
length}`:null,onStep:Ce?fi:null,scale:rt,setZoom:_,stageRef:Re,working:We,zoomable:kt,children:et}),G===Jn?a(yw,{backgrounds:P,onPick:s(Ke=>ee(Ke.key),"onPick"),picked:Ie}):null,_e?a(bw,{frame:ne,frames:Ye.
length,onFrame:s(Ke=>{re(!1),Q(Ke)},"onFrame"),onPlaying:re,onSpeed:de,onStep:mi,playing:te,speed:oe}):null,$?a(wf,{action:"Save note",disabled:!me,initial:l[A]?.text??"",inputRef:he,onSubmit:Lk,placeholder:"\
Note on this piece"},A):a(wf,{action:"Send",disabled:!me,inputRef:he,onSubmit:s(Ke=>!!Ke&&d(Ke,Ke,[{path:A,name:w?.name??Kt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(gw,{hints:[Ce?["↑ ↓",
"Pieces"]:null,_e?["← →","Frames"]:Ce?["← →","Pieces"]:null,be?["Space","Play"]:null,kt?["+ −","Zoom"]:null,T.includes(Jn)?["B","Background"]:null,me?["N",$?"Note":"Change"]:null,["Esc","Clo\
se"]].filter(Boolean)})]})]})]})})}s(vw,"AssetPopup");function kw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:y=!1}){let x=se(js),[S,v]=Ly(e),[A,k]=K(null),[w,E]=K(null),R=fw({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:C,composerKey:N,discard:B,draftOptions:U,draftPick:M,elsewhere:P,entries:T,fresh:z,game:L,inlinePlayer:{onClosePlayer:G,onFrame:q,onPlay:Y,playerOpen:H},library:ae,
opening:V,pendingItem:Q,refuseWhileUpdating:te,select:re,selected:oe,send:de,setDraftPick:ie,shownChat:_,shownStored:X,startGame:ee,startingGame:ke,startOver:fe,stopEditing:Fe,stored:he,title:Re,unreadable:le,
waitingForSelection:ue}=R,[ze,$e]=K(null);I(()=>$e(null),[X,L?.id]);let He=s((we,rt,kt,fn)=>de(we,kt??[],rt??we,fn),"sendFromTurn"),Ye=a(Ub,{entries:T,library:ae,onRequestSeen:s(()=>E(null),"onRequest\
Seen"),request:w,onDiscard:s(we=>B(we),"onDiscard"),onOpenChat:$n,onSelect:re,onStop:Fe,selected:oe,title:Re}),ne=f0({chat:_,ctx:e,game:L,hardwareOn:g,onLibraryChanged:m,onPlay:Y,pending:Q,playing:H,send:s(
we=>de(we),"send")}),be=$x(e,!P&&b&&!y?L:null,X,_?.busy),_e=oe==="new"?a("header",{className:"cs-b-head",children:Ye}):f("header",{className:"cs-b-head",children:[Ye,be.header,ne?ne.track:a(Gb,{builds:C,
chat:_,game:L}),ne?null:a("span",{className:"cs-grow"}),L&&!P?a(Yr,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(y||_?.busy)}}):null,L&&!P?a(Lb,{builds:C,busy:!!(_?.busy||_?.opening||_?.missing||
_?.failure||ke||y),game:L,stored:X,onRestore:s((we,rt,kt)=>!te()&&Ob(L.id,we,rt,kt,(fn,Dn)=>de(fn,[],Dn,{mustLand:!0}),m),"onRestore"),onShow:s(we=>k({key:we,stored:X}),"onShow")},L.id):null,Q&&!_?.busy?
a(j,{onClick:s(()=>{B(Q)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Pe=_?.runtime&&_.busy?_.items?.find(we=>(we.kind==="clarify"||we.kind==="approval")&&!we.answered):null,Ie=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:V?"Opening the conversation…":`Tell ${Se} what to make or change in ${Re}.`}),V?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),Ze=u||(le?"Could not read the selected game.":null),We=Ze?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:Ze},"library-error"):null,$;ue?$=Ze?null:a("div",{className:"cs-b-empty",children:a(ot,{quiet:!0,children:"Reading your games…"})}):P?$=a("div",{className:"cs-b-empty",children:a("p",
{className:"cs-small",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here\
.`})}):_?.missing?$=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(j,{disabled:ke,onClick:fe,
size:"sm",children:"Start a new conversation"}):null]}):_?.failure?$=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${_.failure}`}),a(
j,{onClick:s(()=>{fa(X)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!_?.items?.length||_.unsettled)&&!_?.busy?$=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-co\
l",children:[Ie,be.inline,(H||Yn(L))&&!V?a("div",{className:"cs-b-her",children:H?a(ii,{ctx:e,game:L,onSend:He,note:null,onClose:G,onFrame:q,stored:X},`player:${L.id}`):a(ns,{game:L,onPlay:Y,state:"re\
ady"})}):null]})}):$=a(dw,{chat:_,contributions:be.inline,ctx:e,empty:Ie,game:L,onClosePlayer:G,onFrame:q,onPlay:Y,onSend:He,focusTurn:A?.stored===X?A:null,onFocusHandled:k,playerOpen:H,stored:X},X??"\
none");let Ue=!!(M.model&&!U.isFetching),me=!b||y||ke||P||_?.missing||_?.failure||_?.deleted,nt=!ue&&a(oy,{busy:!!_?.busy,game:L,disabled:!!(me||_?.opening||!z&&!_?.runtime),awaitingModel:z&&!Ue,draftOnly:!!(!me&&
X&&V&&L?.session?.exists!==!1),onSend:de,onStop:s(()=>{Ep(X)},"onStop"),picker:P||_?.missing?null:z?a(Zp,{ctx:e,disabled:ke||y,onPick:ie,options:U,pick:M}):X?a(ly,{chat:_,ctx:e,disabled:!_?.runtime,stored:X}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":ke?"Starting the conversation…":_?.busy?`Reply to ${Se}…`:ne?.placeholder??`Tell ${Se} what to change in ${Re}…`,status:_?
a(U0,{chat:{..._,stored:X},onStop:s(()=>{Ep(X)},"onStop")}):null,ask:Pe&&X?a(z0,{item:Pe,stored:X},Pe.requestId??"prompt"):ne?.ask??null,review:ne?.review??null,stored:X,ctx:e,conversation:he},`compos\
er:${N}`),yt=oe==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a($r,{id:"platformer"},"level"),_e,We,a(Rl,{ctx:e,draftFocus:t,onStart:ee,modelReady:Ue,options:U,updating:y,picker:a(Zp,{
ctx:e,onPick:ie,options:U,pick:M,up:!1})},"new"),a(qb,{entries:T,onAll:s(we=>E(rt=>({view:we,seq:(rt?.seq??0)+1})),"onAll"),onSelect:re,others:ae},"shelf")]}):f("div",{className:"cs-b-chat",children:[
_e,We,f("div",{className:"cs-b-body",children:[...ne?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(ti.Provider,{value:ne.view,children:a(Mc.Provider,{value:ne.
quiet,children:$})},"body"),nt]},"main"),ne.sheet]},"plan")]:[$,nt],ze?a(vw,{...ze,chat:_,game:L,notes:ne?.notes,onClose:s(()=>$e(null),"onClose"),onNotes:ne?.onNotes,onSend:X?(...we)=>Db(X,...we):null},
"popup"):null]})]}),bt=oe!=="new"&&_&&x?.stored===X?a(Uy,{chat:_,onWidth:v,picked:x,stored:X,width:S},`helper:${X}:${x.key}`):null;return a(an.Provider,{value:F0(L,_?.items??[]),children:a(es.Provider,
{value:$e,children:f("div",{className:"cs-b","data-helper":bt?"true":void 0,style:bt?Fy(S):void 0,children:[yt,bt]})})})}s(kw,"BuildPage");function Aw({status:e}){let t=e.data?.profile,[n,r]=K(!1),[o,i]=K(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await ap(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Cn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(ot,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(ot,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Aw,"StudioNeeded");function Sw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(Sw,"blockRetainedControls");function lN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Eu(e)||Sw(e)}s(lN,"blockRetainedKeys");function Ew({shell:e}){if(!e.preparing)return a(cN,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a($r,{id:"platformer"}),a(Rl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Ew,"Build");function cN({shell:e}){let t=ce(()=>e.gameList.filter(o=>!Lt(o)),[e.gameList]);if(!e.retainingBuild&&!dt()&&!e.ambientStudio)return a(
Aw,{status:e.status},"studio-needed");let n=a(kw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
Sw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?lN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(cN,"ConnectedBuild");var Ma=new Map,ho=null,dN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function vf(){ho=null;let e=[...Ma];Ma.clear();
for(let[t,n]of e){Ge(t,o=>n.reduce(Mb,o));let r=Oe.get()[t];r&&!r.busy&&r.heldPick&&wr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&$s(t)}}s(vf,"flushChat\
Events");function uN(e,t){let n=Ma.get(e);if(n?n.push(t):Ma.set(e,[t]),!dN.has(t.type)){ho&&ho.cancel(),vf();return}if(!ho)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(vf);ho={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(vf,50);ho={cancel:s(()=>clearTimeout(o),"cancel")}}}s(uN,"queueChatEvent");var pN=mn();
function Cw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;Tb();let n=pN(e,()=>{_b(),ho?.cancel(),ho=null,Ma.clear(),hb()});if(t)for(let r of fb)n.add(t(r,
o=>{if(!n.active())return;let i=un.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){fa(i);return}uN(i,o)}}))}s(Cw,"watchBuildChats");var Kw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Nw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var fN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Rw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
h3{font:400 20px/1.1 ${Le};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${Le};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${Le};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${Le};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${Le};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
align-items:center;aspect-ratio:1;background:${fN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Le}\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,Pw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${Le};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Mw=50,Tw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Mw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,_w=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Iw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Dw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Mw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Ow="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Gw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Le};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Ow} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Le};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Ow}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Lw({game:e,prompt:t}){if(Lt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Us(n?e.session.storedId:"",t)}s(Lw,"coverRequested");var Fw={id:"build",label:"Build",
Page:Ew,pad:"build",css:[mg,Tw,Gw,Bw,_w,Kw,Iw,hg,Nw,gg,Dw,Rw,Pw,bg],register:s(e=>{Cw(e),Ag(e),Jd(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Lw,"games.chatPromptRequested":Lw,"emulator.presented":s(e=>cu(e),"emulator.presented"),"games.removed":s(e=>gb(e?.deleted),"games.removed")}};function zw(e){return ve({queryKey:[W,"discoverList",e],queryFn:s(async()=>{let t=await ye(Zt,{action:"discoverList"},3e4);if(!t?.ok||!Array.isArray(t.games))throw new Error(t?.error||"Could not load \
Discover.");return t.games},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1})}s(zw,"useCatalogue");function Ta(e,t,n,r=!0){return ve({queryKey:[W,"discoverAsset",e,t,n],queryFn:s(async()=>{
let o=await ye(Zt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!o?.ok||!o.base64)throw new Error(o?.error||"Could not load image.");return"data:image/png;base64,"+o.base64},"queryFn"),enabled:r,staleTime:1/0,
retry:!1})}s(Ta,"useImage");function Uw(e,t,n,r){let o=t.trim().toLowerCase(),i=e.filter(c=>(!n||c.genre===n)&&[c.title,c.repository.split("/")[0],c.genre,c.description].some(d=>d.toLowerCase().includes(
o))),l=s((c,d)=>c.title.localeCompare(d.title),"byTitle");return r==="creator"?i.sort((c,d)=>c.repository.localeCompare(d.repository)||l(c,d)):r==="genre"?i.sort((c,d)=>c.genre.localeCompare(d.genre)||
l(c,d)):i.sort(r==="reverse"?(c,d)=>l(d,c):l)}s(Uw,"results");function mN({viaProfile:e,game:t,shot:n,index:r}){let o=Ta(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(mN,"Screenshot");function hN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(R=>R.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=K(!1),[m,h]=K(null),[g,b]=K(null),y=D(!1),x=vn(r),S=n[g],v=u||tt(S)||!!(g&&!S&&x[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";I(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(A)return t.go("games");p(!0),b(null),h(null);
try{let R=await ye(Zt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!R?.ok||!R.modes?.game?.ok)throw new Error(R?.error||R?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(R.source?.url!==i||R.commit!==e.commit||R.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(R.conflict)throw new Error(
"Another game in Games has this identity.");let C=R.alreadyInstalled?.find(B=>B.sameSource),N=await jt(r,Zt,{reviewedSource:R.source,identity:R.id,title:R.title,commit:R.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(N.error)throw new Error(N.error);b(N.job?.id??N.requestId)}catch(R){h(R.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let E=m||S?.error?.error;return f(je,
{children:[f(j,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(O,{name:v?"loading":A?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),E?a("p",{className:"cs-err\
or",role:"alert",children:E}):null]})}s(hN,"AddGame");function jw({game:e,shell:t,jobs:n,back:r}){let{ctx:o,viaProfile:i}=t,l=Ta(i,e.id,e.cover.sha256),c=D(null);return I(()=>{c.current?.focus(),c.current?.
scrollIntoView?.({block:"start"})},[]),f(je,{children:[f("button",{type:"button",className:"cs-dis-back",ref:c,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"\
cs-dis-game",children:[a(Dt,{title:e.title,image:{thumb:l.data,cover:!0},pending:l.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre,
" · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),
f("div",{className:"cs-row",children:[f(j,{size:"sm",onClick:()=>{o.os.openExternal("https://hermretro.com/discover/?game="+encodeURIComponent(e.id))},children:[a(O,{name:"play",size:15}),"Play",a(O,{
name:"link-external",size:12})]}),a(hN,{game:e,shell:t,jobs:n})]})]})]}),a("div",{className:"cs-dis-shots",children:e.screenshots.map((d,u)=>a(mN,{viaProfile:i,game:e,shot:d,index:u},d.path))}),e.changelog?
f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(jw,"GameDetail");function gN({game:e,viaProfile:t,open:n}){let[r,o]=Oo(),i=Ta(t,e.id,e.cover.sha256,o);return f("button",{type:"button",className:"cs-dis-cover",ref:r,onClick:l=>n(e,l.currentTarget),children:[i.data?a(
"img",{className:"cs-screen",alt:"",draggable:!1,src:i.data}):a("span",{className:"cs-screen ph",children:i.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.title}),f("span",{className:"\
cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(gN,"Cover");function qw({shell:e}){let{ctx:t,viaProfile:n,gameList:r}=e,o=zw(n),i=o.data??
[],l=Ar(t,n,r),[c,d]=K(""),[u,p]=K(""),[m,h]=K("title"),[g,b]=K(null),y=D(null),x=D(null),S=[...new Set(i.map(w=>w.genre))].sort(),v=Uw(i,c,u,m),A=i.find(w=>w.id===g);I(()=>{if(A||!y.current)return;x.
current?.querySelectorAll("button")[y.current.index]?.focus(),y.current=null},[A]);function k(w,E){y.current={index:[...x.current.querySelectorAll("button")].indexOf(E)},b(w.id)}return s(k,"open"),f("\
section",{className:"cs-dis",children:[A?a(jw,{game:A,shell:e,jobs:l,back:()=>b(null)},A.commit):f(je,{children:[a(Rs,{title:"Discover",children:f(j,{size:"sm",variant:"outline",disabled:o.isFetching,
onClick:()=>{o.refetch()},children:[a(O,{name:"refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search",
"aria-label":"Search games",placeholder:"Search games",value:c,onChange:w=>d(w.target.value)})]}),f("select",{"aria-label":"Genre",value:u,onChange:w=>p(w.target.value),children:[a("option",{value:"",
children:"All genres"}),S.map(w=>a("option",{children:w},w))]}),f("select",{"aria-label":"Sort by",value:m,onChange:w=>h(w.target.value),children:[a("option",{value:"title",children:"Title A–Z"}),a(
"option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creator"}),a("option",{value:"genre",children:"Genre"})]})]}),o.isError?a("p",{role:"alert",className:"cs-error",
children:o.error?.message||"Could not load Discover."}):o.isPending?a(ot,{quiet:!0,children:"Loading games…"}):v.length?a("div",{ref:x,className:"cs-dis-grid",children:v.map(w=>a(gN,{game:w,viaProfile:n,
open:k},w.id))}):a("p",{role:"status",children:i.length?"No matching games":"No games yet"})]}),e.games.data?a(ka,{ctx:t,jobs:l,games:r}):null]})}s(qw,"DiscoverPage");var Ww=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${Le};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var $w={id:"discover",label:"Discover",Page:qw,css:[Ww]};function bN({game:e,open:t}){let n=ve({queryKey:[W,"captures",e?.id??null],queryFn:s(()=>_t(jm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(zi,{children:Qe(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(zi,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(bN,"Captures");function Zc({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Nt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Tt,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Yr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,Lt(t)?null:a(Bs,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Tt,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Tt,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(bN,{game:t,
open:u&&i},"caps")]}s(Zc,"EmulatorBar");function ed({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(j,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(ed,"OverPlayer");var td="",kf=new WeakMap,Hw="hermretro-page-style";function Yw(e){td=e}s(Yw,"installPageStyles");function nd(){return pe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=kf.get(e);
if(!t){let n=e.getElementById(Hw);n||(n=e.createElement("style"),n.id=Hw,e.head.appendChild(n)),t={count:0,node:n},kf.set(e,t)}return t.node.textContent!==td&&(t.node.textContent=td),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),kf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:td}):null}s(nd,"PageStyle");var Vw=ge(!0),Pr=ge(0),_a=ge({}),rd=ge({}),ci=new Map,od=new Set,Af=s(e=>`side:${e}`,"sideSurface"),Qw=s(e=>`${W}.emulator.${e}`,"sideKey");var sd=s((e,t)=>rd.set({...rd.get(),[e]:t}),"wait");function id(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=Qw(t.id),r=Af(t.id),o=document.documentElement.dataset.shell==="portal";o?
sd(t.id,!0):It(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(yN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{ci.delete(t.id),sd(t.id,!1),gn(r)},"onClose")});return ci.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return sd(t.id,!1),gn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(id,"openSideEmulator");function xN(e){let[t,n]=K(typeof ResizeObserver!=
"function");return I(()=>Ct(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(xN,"useOnScreen");function yN({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Nt,i=Af(r),l=se(Ft),c=se(Pr),[d]=K(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):Vw),u=D(null),p=xN(u),m=se(d)!==!1&&p,h=!!se(rd)[r],g=l===i,b=g&&m&&!o;I(()=>{m&&(h||l===null)&&(sd(r,!1),It(i))},[l,m,h]),I(()=>()=>gn(i),[]);let y=ve({
queryKey:[W,"gameBuildStatus","side",r],queryFn:s(()=>Ti(_t,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=D({checking:b,tick:c}),S=y.data?.code==="NO_GAME";I(()=>hs("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),I(()=>{S&&!y.isError&&!y.isFetching&&ci.get(r)?.()},[S,y.isError,y.isFetching]),I(()=>{let Q=x.current;x.current={checking:b,tick:c},b&&(!Q.checking||
c!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[b,c]);let v=o?vo:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=K(0),[w,E]=K(null),[R,C]=K(!1),N=se(_a)[r]??null,B=D(N?.seq??
0),[U,M]=K(null);I(()=>{let Q=N?.seq??0;Q!==B.current&&(B.current=Q,E(null),k(te=>te+1))},[N?.seq]);let P=N?.note&&U!==N.seq?N.note:null,{player:T,opened:z}=Fo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Yt(Gn,{id:r},3e4)).data,"queryFn"),enabled:g}),L=D(null),G=D(null),q=y.isError?null:Lo(y.data?.game,T.data),Y=!!(g&&q&&w!==q),H=g&&T.data?.url?`${z}:${T.data.url}`:null,
ae=Fn({ctx:e,frameKey:H,frameRef:L,onAnnotate:s(Q=>_i(e,v,Q),"onAnnotate"),scopeRef:u,visible:g&&m}),V=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(nd,{},"style"),...g?[a(Zc,{capturesOpen:R,ctx:e,focused:ae.focused,game:v,hardwareOn:V,onAsk:s(()=>Ii(e,v,ae.snap),"onAsk"),onFull:s(()=>{G.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(Q=>!Q),"onToggleCaptures"),player:T},"bar"),P?f("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>M(N.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Kn,{game:v,onRefresh:s(()=>k(Q=>Q+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Nn,{ctx:e,frameKey:H,frameRef:L,game:v,player:T,ready:ae.frame.ready,stageRef:G,visible:!0,
over:a(ed,{game:v,onLater:s(()=>E(q),"onLater"),onReload:s(()=>k(Q=>Q+1),"onReload"),rebuilt:Y},"over")},"player")]:[a(ur,{onBring:s(()=>It(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(yN,
"SideEmulator");function Jw({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(j,{onClick:s(()=>{n()&&id(e,t)&&document.documentElement.dataset.shell==="portal"&&As("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(Jw,"SideEmulatorRow");function wN(e){let t=e?.name==="tool_call"?Tn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==aa||e.error)return null;let n=Wn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(wN,"presentedGame");function Xw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
od.has(u))return!1;od.add(u);let p=_a.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return _a.set(
{...p,[t]:h}),Zn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Pr.set(Pr.get()+1),i||bp()===t?!1:id(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Xw,"presentGame");
var vN=mn();function Zw(e){let t=vN(e,()=>{od.clear();for(let l of[...ci.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Tn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(rb.has(u))Pr.set(Pr.get()+1);else if(u===aa){let p=wN(c);p&&Xw(e,p,{fromBuild:p.buildConversation===!0||da(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Pr.set(Pr.get()+1);let u,p=o;try{u=(await Yt(tl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||da(b.sessionId)||da(b.conversationId);Xw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(Zw,"watchBuilds");function ev({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=Ve(pr);return[a(Zc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Kn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(ev,"Emulator");function tv({shell:e}){let{player:t}=e;return a(ed,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(tv,"EmulatorOverPlayer");var nv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function kN({shell:e,canMovePlayer:t}){return a(Jw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(kN,"BelowPlayer");function AN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(AN,"EmulatorBadge");var rv={id:"emulator",label:"Emulator",Page:ev,Badge:AN,pad:"flush",BelowPlayer:kN,OverPlayer:tv,css:[nv],register:Zw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Da={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},go=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function os(e){if(!go(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(os,"d\
uration");var Oa=s(e=>go(e)?`$${e.toFixed(2)}`:"—","usd"),Bt=s(e=>go(e)?e.toLocaleString("en-US"):"—","count");function ad(e){return go(e)?e<1e4?Bt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(ad,"compact");function Jt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(Jt,"batchTitle");var Ef={gbdk:"GBDK",gbstudio:"GB Studio"},Mr=s(e=>go(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Qt=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:os},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Oa},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:Bt},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:Bt},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:Bt}],Ia=s((e,t)=>go(e.of(t))?e.of(t):null,"reported"),Sf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),ld=s(e=>Sf(e)===0,"isRanked");
function Cf(e,t){let n=t.filter(r=>ld(r)&&Ia(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(Cf,"best");function ov(e,t,n){let r=Math.max(0,...n.map(i=>Ia(e,i)??0)),o=Ia(e,t);
return o===null||r===0?0:o/r}s(ov,"share");function sv(e,t,n){let r=s(o=>Ia(t,o),"value");return[...e].sort((o,i)=>Sf(o)-Sf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(sv,"boardOrder");
var iv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:go(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function av(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ia(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Qt[0]),usd:n(Qt[1])}}s(av,"totals");var SN=[{label:"\
Fastest",metric:Qt[0]},{label:"Cheapest to finish",metric:Qt[1]},{label:"Fewest mistakes",metric:Qt[3]}],lv=s(e=>SN.map(({label:t,metric:n})=>({label:t,run:Cf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function cv(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(go(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(cv,"toolRows");function Xt({call:e,store:t,reread:n}){let[r,o]=K(!1),[i,l]=K(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(Xt,"useStoreChange");function Kf({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ve({enabled:o,queryKey:[W,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Cm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Kf,"useCover");function cd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>xt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(cd,"run\
Labels");function di({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=Kf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Dt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Da[r.state]:"No game"})}s(di,"RunCart");function ui({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(rn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(ui,"RunName");var dd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Da[e.state]??e.state}),"RunState");var EN=5,dv=212,CN=40,KN=6,NN=s(e=>Math.max(0,Math.min(KN,Math.floor((e+CN)/dv)-1)),"stacksThatFit");function uv(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Da.stopped:`${t} of ${e.runs.length} finished`}}s(uv,"batchState");function pv({batch:e}){let{state:t,told:n}=uv(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(pv,"BatchState");function fv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=Kf({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=xt(r.model);return a(Dt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(fv,"StripCart");function mv({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Oo(),d=Jt(n),u=Mr(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(fv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(pv,{batch:n})]})}s(mv,"BatchRow");function RN({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Oo(),l=Jt(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,EN).map(c=>a(fv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${Mr(n)}, ${uv(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(pv,{batch:n})]})]})}
s(RN,"BatchStack");function hv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=D(null),[l,c]=K(5*dv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Ct(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,NN(l)).map(d=>a(RN,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(hv,"BatchShelf");var BN=8;function Nf({target:e,store:t,reread:n,onDeleted:r}){let o=Xt({call:e.call,store:t,reread:n}),[i,l]=K(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(Sm,{batches:u});p&&r(p.deleted)},
"remove"),d=a(ht,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(gt,{children:[a(pt,{children:a(ft,{children:`Delete ${i.title}?`})}),a(Mt,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Nf,"useDeleteBatches");function gv({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=K(null),p=(d??
[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(x=>x!==y):[...p,y]),"tick"),h=Nf({target:e,store:t,reread:n,onDeleted:s(y=>{u(x=>x?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(x=>x.id===p[0]):null;h.ask(p,y?Jt(y):`${p.length} batches`)},"askDelete"),b=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>BN,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(mv,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(gv,"AllBatches");var Rf="benchmark",PN=2e4,MN=3e3,bv=s(e=>It(Rf,e),"takePlayer"),Ga=s(({onClick:e})=>f(j,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function xv({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=se(Ft)===Rf,[d,u]=K(0),[p,m]=K(null),h=D(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};I(()=>()=>gn(Rf),[]);
let b=D(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=K({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};I(()=>{let C=c;return C&&t.call(Pm,{store:n,batch:r.id,run:o.folder}).then(N=>({data:N?.
ok?N:{error:N?.error||"This game could not be played."}}),N=>({isError:!0,error:N})).then(N=>C&&x({attempt:d,...N})),()=>{C=!1}},[d,c]);let v=c&&S.data?.url?`${d}:${S.data.url}`:null,k=Fn({ctx:e,frameKey:v,
frameRef:h,visible:c}).frame.ready,w=s(()=>u(C=>C+1),"again"),E=D({heard:!1,wait:null});I(()=>{let C=E.current={heard:!1,wait:null},N=s(B=>{h.current&&B.source===h.current.contentWindow&&B.data?.cs===
zt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",N),()=>{window.removeEventListener("message",N),clearTimeout(C.wait)}},[v]);let R=s(()=>{let C=E.current,N=s(()=>{C.heard||
m(v),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?N():C.wait=setTimeout(N,MN)},"onLoad");return I(()=>{if(!v||k)return;let C=setTimeout(()=>m(v),PN);return()=>clearTimeout(C)},[v,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Kn,{game:g,onRefresh:w,
player:S,refreshing:S.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Ga,{onClick:w})]})}):a(Nn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:R,player:S,ready:k,visible:!0})]})}s(xv,"PlayView");var TN=[1,2,3,4,5];function ud({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=Xt({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(_m,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:TN.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(ud,"Stars");var yv=s(e=>e.stopPropagation(),"keep"),_N={key:"time",down:!1};function IN({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(ov(e,t,n)*100)}%`}})})]})}s(IN,"Measure");function DN({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Qt.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(DN,"Head");function ON({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:yv,role:"cell",children:!i&&r.result?a(ud,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:yv,role:"cell",children:r.game?.playable?a(Ga,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(ON,"After");function wv({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=_N,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let b=Qt.
find(v=>v.key===d.key),y=c?r:sv(r,b,d.down),x=new Map(Qt.map(v=>[v.key,c?null:Cf(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(DN,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((v,A)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&ld(v)?A+1:""}),a("span",{role:"cell",children:a(di,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(ui,{catalog:i,label:o.
get(v.folder),marks:l,run:v}),a(dd,{run:v})]}),...Qt.map(k=>a(IN,{metric:k,off:!c&&!ld(v),run:v,runs:r,top:x.get(k.key)===v},k.key)),a(ON,{batch:n,label:o.get(v.folder),onPlay:m,refresh:h,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}s(wv,"Board");var vv="Other",kv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],GN=s(e=>kv.find(([,t])=>t.test(e))?.[0]??vv,"kindOf"),LN=s(e=>e.reduce((t,n)=>t+n,0),"total");function Av(e){let t=cv(e);return[...kv.map(([n])=>n),vv].map(n=>({name:n,tools:t.
filter(r=>GN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>LN(n.tools.map(i=>i.counts[o])))}))}s(Av,"toolKinds");var FN=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function zN({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:FN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(zN,"kindRows");function Sv({runs:e,labels:t,open:n=[],onOpen:r}){let o=Av(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>zN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Sv,"ToolTable");function UN({target:e,store:t,batch:n,labels:r,onRun:o}){let i=lv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(di,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(UN,"Verdicts");
function jN({batch:e,runs:t}){let n=av(t),r=e.effort?sr.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",os(n.seconds)],["Cost",
Oa(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(jN,"Asked");function Ev({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:y,again:x}){let S=Xt(
{call:t.call,store:n,reread:y}),v=Nf({target:t,store:n,reread:y,onDeleted:m}),A=S.busy||v.busy,k=S.problem||v.problem,w=r.state==="running",E=En(w),{runs:R}=r,C=R.filter(P=>!["waiting","running"].includes(
P.state)).length,N=w?R.map(P=>iv(P,E)):R,B=s(async()=>{await S.ask(Dm,{batch:r.id}),b()},"stop"),U=s(async()=>{let P=await S.ask(Km,{batch:r.id});P&&await sn(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),M=s(async()=>{let P=await S.ask(Xa,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:T,model:z})=>({provider:T,model:z})),effort:r.effort,turns:r.turns});P?x.started(P.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Jt(
r)}),a("span",{className:"cs-bm-note",children:Mr(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(C+1,R.length)}\
 of ${R.length}`:r.state}),w?a(j,{disabled:A,onClick:B,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(j,{disabled:A,onClick:U,size:"sm",variant:"outline",children:"Export"}),w?null:a(j,{disabled:A,
onClick:s(()=>v.ask([r.id],Jt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(j,{disabled:A||x.off,onClick:M,size:"sm",variant:"default",children:"Run again"})]})]}),a(jN,{batch:r,
runs:N})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(UN,{batch:r,labels:o,onRun:g,store:n,target:t}),a(wv,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(P=>u(
{sort:P}),"onSort"),refresh:b,reread:y,running:w,runs:N,sort:c.sort,store:n,target:t}),w?null:a(Sv,{labels:o,onOpen:s(P=>u({open:P}),"onOpen"),open:c.open,runs:R}),v.dialog]})}s(Ev,"BatchView");var qN="custom";function pd(e){let t=ve({...Ri(De(),[W,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ce(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==qN&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(pd,"useCatalog");var Kv=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Nv=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function WN(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Qt.map(c=>[c.key,
Kv(l.map(c.of).filter(Nv))])),rating:Kv(i.map(c=>c.rating).filter(Nv))}})}s(WN,"modelRows");var $N=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Rv({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ve({queryKey:[W,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(Em,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ce(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=ce(()=>WN(c??[]),[c]),u=ce(()=>cd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:Jt(h)}),a("span",{className:"cs-bm-note",children:Mr(h)}),a("span",{className:"cs-bm-note",children:Ef[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Qt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(ui,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Ef[h.kind]},"kind")]})}),a("td",{children:`${Bt(h.finished)} of ${Bt(
h.runs)}`}),...Qt.map(g=>a("td",{className:$N(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(ot,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Rv,"CompareVie\
w");var Bv=s((e,t)=>e.map((n,r)=>a(kn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Pv({items:e,running:t}){let n=Rr(e);return n.flatMap((r,o)=>{let i=Ca(r,null),l=t&&
o===n.length-1;return[...Bv(i.intro,`i${r.key}`),i.entries.length||l?a(Pa,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Bv(i.outro,`o${r.key}`)]})}s(Pv,"SimpleChat");var HN=6,YN=600,VN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Bf=s(e=>e<10?`${e.toFixed(1)} s`:os(e),"stepSeconds");function QN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(QN,"sentCode");function JN(e){let t=Wn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(JN,"returnedCode");function XN(e){let t=e.split(VN);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(XN,"colored");function Mv({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=K(!1),c=e.split(`
`,HN).join(`
`).slice(0,YN),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?XN(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(Mv,"Clamped");var Tv=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),_v=Lr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=K(null),m=u??{args:t,returned:n},h=QN(e,m.args),g=ce(()=>typeof m.returned=="string"&&m.returned?JN(m.returned):null,
[m.returned]),b=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ks,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Bf(d)}`}):null,g?a("span",{children:`returned ${ad(r??n.length)} characters`}):null]}),a(Tv,
{label:"Sent",children:h?a(Mv,{code:h,held:i&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Tv,{label:"Returned",children:a(Mv,{bad:l==="failed",code:g,more:b})}):null]})});var ZN=[];function e2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(rs,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(Zo,{assets:ZN,named:!0,tool:e}),a(_v,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(e2,"stepView");function t2(e){return a(rs,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Bf(e.took)}`}):null]})},`call${e.number}`)}s(t2,"callView");function n2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>e2(o,n,r)):e.kind==="call"?t2(e):e.kind==="thought"||e.
kind==="assistant"?a(rs,{at:e.at,since:n,children:a(Jc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(n2,"itemView");function Iv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>n2(o,i,n,r))})})}s(Iv,"TechnicalChat");var r2=2e3,o2=200,s2=32e3,i2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function a2(e){let{message:t,notLoaded:n}=Ae(e);return n||e?.code===4007||i2.test(t.trim())}s(a2,"ref\
used");function l2(e,t,n){let[r,o]=K([]),[i,l]=K(!1),c=D(e.call),d=D({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:o2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=y?.rows??[];u.rows=y?.reset?[...x]:[...u.rows,...x],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,b=!x.length||!y?.next_cursor}}catch(y){
if(p)return;if(a2(y)){l(!0);return}h+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(r2*2**h,s2)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(l2,"useChatRows");var Dv=[["s\
imple","Simple"],["technical","Technical"]],c2=Dv.map(([e])=>e);function Ov({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=l2(e,t,n),d=ce(()=>vr(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=K("simple"),h=D(null),g=D(!0);return pe(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Dv.map(([b,y],x)=>a("button",{...Ji(c2,p,x,m,!1),"aria-checked":b===p,onClick:s(
()=>m(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(Pv,{items:d,running:n}):a(Iv,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(Ov,"LiveChat");async function d2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(_d,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(d2,"readStored");function Gv({target:e,store:t,batch:n,run:r}){
let o=D(e.call);o.current=e.call;let i=ce(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[W,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>d2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ce(()=>c?vr(c.messages,!1,null,!0,!0):null,[c]),u=Me(async p=>{let m=await o.current(_d,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:Tn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(Gv,"useStoredChat");function u2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(u2,"clockAt");var p2=s(e=>qt({name:e})[1],"words");function Lv({target:e,store:t,batch:n,run:r}){let o=ve({enabled:!!r.result,queryKey:[W,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(Lm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(Lv,"useTimeline");function Fv({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:u2(t.at)}),a("span",{children:p2(t.tool)}),t.calls>1?a("small",{children:`×${Bt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Bt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Bt(e.more)} more`}):null]}):null}s(Fv,"Timeline");var f2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],zv=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Bt(n)]),"byUse"),ss=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Pf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(Pf,"List");function m2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(ss,{label:"Time",value:os(t)}),a(ss,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Oa(e.cost?.usd)}),a(ss,{label:"Model calls",value:Bt(e.calls)}),a(ss,{label:"Tool calls",value:Bt(e.tool_calls)}),a(ss,{bad:e.tool_errors>0,label:"Mistakes",value:Bt(e.tool_errors)}),a(ss,
{label:"Builds",value:Bt(e.builds)}),e.kind?a(ss,{label:"Made with",value:Cl[e.kind]}):null]})}s(m2,"Facts");function Uv({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=De(),h=Xt({call:e.call,store:t,reread:p}),g=Lv({target:e,store:t,batch:n.id,run:r}),b=Gv({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",S=y??r.live,v=En(x),A=s(
async()=>{await h.ask(Nm,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[W,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=zv(S?.tools),
E=zv(g?.errors),R=a(Fv,{data:g}),C=[r.game?.playable?a(Ga,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>$n(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Jt(n)} · ${Mr(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(di,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(ui,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
dd,{run:r}),y?a(ud,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(m2,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(Ov,{
fallback:R,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):R,f("aside",{className:"cs-bm-side",children:[S?a(Pf,{label:"Tokens",rows:f2.map(([N,B])=>[N,ad(S.tokens?.[B])])}):
null,w.length?a(Pf,{label:"Tools",rows:w}):null,E.length?a(Pf,{label:"Mistakes",rows:E}):null]})]})]})}s(Uv,"RunView");var h2=600,g2=new Set(["STORE_CHANGED","FLAG_OFF"]),La={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},jv=s(e=>Object.keys(La).find(t=>La[t].fields.includes(e)),"groupOf"),b2={prompt:null,text:"",models:[],
effort:"high"},Mf=new Map;function x2(e,t){let n=new Set,r=new Set,o={...b2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,b=0,y=0,x=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:b},n.forEach(w=>w())},"show"),v=s(w=>{let E=JSON.stringify(o.models);for(let[R,{fields:C}]of Object.entries(La))r.has(R)||(o={...o,...Object.fromEntries(C.filter(N=>N in w).
map(N=>[N,w[N]]))});g+=JSON.stringify(o.models)===E?0:1},"refresh");async function A(){if(p){m=!0;return}if(u||!c||!r.size)return;let w=[...r],E=Object.fromEntries(w.flatMap(N=>La[N].fields.map(B=>[B,
o[B]]))),R=[];r.clear(),p=!0,m=!1;try{let N=await c(Gm,{store:e,...E});if(N?.ok){i=null,R=w.filter(U=>!La[U].kept(N.setup,E));let B=g;v(Object.fromEntries(Object.entries(N.setup).filter(([U])=>!w.includes(
jv(U))))),b=g===B?b:Date.now()}else R=w,g2.has(N?.code)?(u=!0,d()):i=N?.error||"The benchmark could not be saved.";S()}catch{R=w}finally{p=!1,y=Date.now()}let C=r.size>0||m;R.forEach(N=>r.add(N)),C&&A()}
s(A,"send");let k=s(()=>{clearTimeout(x),x=setTimeout(()=>{A()},h2)},"later");return{get:s(()=>l,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(E=>r.add(jv(E))),o={...o,...w},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(x),A()},"flush"),reach:s((w,E)=>{c=w,d=E},"reach"),answered:s((w,E)=>{u=!1,!p&&E>y&&(v(w),
S()),r.size&&k()},"answered")}}s(x2,"makeDraft");function qv(e,t){let n=JSON.stringify([e,t.store]);return Mf.has(n)||Mf.set(n,x2(t.store,t.setup)),Mf.get(n)}s(qv,"draftFor");var y2=80;function Tf({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(Tf,"MenuChoice");function Wv({effort:e,onChange:t}){let n=ju(),r=sr.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:qu,role:"menu",children:sr.map(([i,l])=>a(Tf,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(Wv,"EffortMenu");function fd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=ju(),[g,b]=K(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,x=`Unsaved ${e}`,S=i||c;I(()=>{h.open||(b(null),m())},[h.open]);let v=s(async R=>{let C=h.opening(),N=await R;C()?N&&h.close():m()},"answered"),A=s((R,C)=>{
v(u(R,C))},"save"),k=s(R=>{h.close(),d(R)},"choose"),w=s((R,C,N)=>f("button",{disabled:C,onClick:N,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),E=g===
null?[n?w("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,w("Save as new",S||!r,()=>b("")),n?w("Delete",S,()=>{v(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:y2,onChange:s(R=>b(R.target.value),"onChange"),onKeyDown:s(R=>{R.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??x}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(O,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:qu,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(R=>a(Tf,{disabled:S,on:R.id===n?.id,onClick:s(()=>k(R.id),"onClick"),children:R.name},R.
id)),a(Tf,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:x},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
fd,"SavedMenu");var $v=24,w2=6,Yv=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),Hv=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function v2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Ei(e),d=D(null),{providers:u}=t,
p=ce(()=>zr(u),[u]),m=ce(()=>new Set(n.map(g=>lr(g.provider,g.model))),[n]),h=Ci(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ki,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?ws(()=>{}):null,onStar:c,picked:s(g=>m.has(lr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(v2,"ModelPanel");function k2({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=xt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Yv,{}):a(rn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(k2,"ModelChip");function Vv({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=Xt({call:l,store:n.store,reread:c}),[h,g]=K(!1),b=D(null),[y,x]=K(null),S=n.lineups!==null&&n.asked>=o.alone,v=S?u.find(B=>y?B.id===y.id:Hv(B.models,
p))??null:null;I(()=>{x(null),n.asked<o.alone&&c()},[o.taken]);let A=ce(()=>zr(i.providers),[i.providers]),k=s(B=>{let U=p.filter(M=>M.provider!==B.provider||M.model!==B.model);(U.length<p.length||p.length<
$v)&&(x({id:v?.id??null}),r.change({models:U.length<p.length?U:[...p,B]}))},"toggle"),w=s(async(B,U)=>{let M=await m.ask(Bm,{id:U,name:B,models:p});return M&&(d({lineups:M.lineups}),x({id:M.lineup})),
!!M},"save"),E=s(async()=>{let B=await m.ask(Rm,{id:v.id});return B&&(d({lineups:B.lineups}),x({id:null})),!!B},"remove"),R=s(B=>{let U=u.find(M=>M.id===B);x({id:U?.id??null}),U&&r.change({models:U.models})},
"choose"),C=s(B=>A.get(B.provider)??B.provider.slice(0,1).toUpperCase(),"mark"),N=s(B=>`${B.provider}:${B.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,w2).map(B=>a("i",{children:a(rn,{className:"cs-bm-chip-mark",letters:C(B),slug:B.
provider})},N(B)))},"marks"):null,p.every(i.available)?null:a(Yv,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(ht,{open:h,onOpenChange:g,children:h?f(gt,{className:"cs-bm-sheet",onCloseAutoFocus:s(B=>{B.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(pt,{children:a(ft,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(fd,{busy:m.busy,changed:v?!Hv(v.models,p):!0,chosen:v,items:u,off:!S,onChoose:R,onClosed:m.forget,onDelete:E,onSave:w,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(B=>a(k2,{mark:C(B),missing:!i.available(B),onRemove:s(()=>k(B),"onRemove"),pair:B,provider:i.providers.find(U=>U.slug===B.provider)},N(B)))}),a(
v2,{catalog:i,ctx:e,full:p.length>=$v,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(Vv,"ModelsBox");var A2=8e3;function Qv({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=Xt({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let b=t.choices(),y=await c.
ask(Tm,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(Mm,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(fd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:A2,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(Qv,"PromptBox");function S2({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Xa,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(S2,"RunBox");function Jv({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=qv(t.key,n),c=se(l),d=pd(t),u=Xt({call:t.call,
reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(Qv,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(Vv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(Wv,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(S2,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(Jv,"Setup");function Xv(){let e=Ee(),t=dt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Ln;if(Ee()!==e)throw new Error(
"The connection changed.");return At(n,o,i)},"call")}}s(Xv,"benchmarkTarget");var Zv=2e3,md="plugin.hermretro.benchmark";function e1({target:e,store:t,open:n}){let r=ve({queryKey:[W,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(Om,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?Zv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ve({enabled:!!n,queryKey:[W,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(Im,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?Zv:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");I(()=>typeof F.
onEvent=="function"?F.onEvent(md,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(e1,"useWatch");var E2=s(()=>Xn().replaceAll("-","").slice(0,16),"requestId");function C2({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=K(void 0),[d,u]=K(null),[p,m]=K(null),[h,g]=K(!1),[b,y]=K({}),x=D(
null),[S]=K(()=>Date.now()),v=pd(t),A=ce(()=>zr(v.providers),[v.providers]),{history:k,batch:w,refresh:E}=e1({target:t,store:n.store,open:l?.batch??null}),R=k.data?.ok?k.data.batches:null,C=R?.find(V=>V.
state==="running")??null,N=!!R&&k.dataUpdatedAt>=S;I(()=>{l===void 0&&N&&c(C?{batch:C.id}:null)},[l,N,C]);let B=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,U=B&&l.run?B.runs.find(V=>V.folder===
l.run):null,M={catalog:v,marks:A,store:n.store,target:t},P=s(V=>(x.current?.asked!==V&&(x.current={asked:V,request:E2()}),x.current.request),"requestFor"),T=s(V=>{x.current=null,E(),c({batch:V.id})},"\
started"),z=s(V=>{c(null),m(V)},"compare"),L=s(V=>{c(Q=>Q&&V.includes(Q.batch)?null:Q),u(Q=>Q&&V.includes(Q.batch)?null:Q),m(Q=>Q?.some(te=>V.includes(te))?null:Q)},"close"),G=s(V=>{E(),L(V)},"left");
I(()=>typeof F.onEvent=="function"?F.onEvent(md,V=>V?.payload?.deleted&&L(V.payload.batches??[V.payload.batch])):void 0,[]),I(()=>{R&&!R.length&&g(!1)},[R]);let q=ce(()=>cd(B?.runs??[],v),[B,v]),Y=h?"\
All batches":"Benchmark",H=d&&B?.id===d.batch?B.runs.find(V=>V.folder===d.run):null,ae=s(V=>{bv(()=>u(null)),u({batch:B.id,run:V})},"onPlay");if(H)return a(xv,{...M,back:U?q.get(U.folder):Jt(B),batch:B,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:H},`play ${H.folder}`);if(U)return a(Uv,{...M,batch:B,label:q.get(U.folder),onBack:s(()=>c({batch:B.id}),"onBack"),onPlay:ae,refresh:E,reread:r,run:U},"run");
if(B)return a(Ev,{...M,again:{off:!!C,requestFor:P,started:T},arranged:b.batch===B.id?b:{},back:Y,batch:B,ctx:e.ctx,labels:q,onArrange:s(V=>y(Q=>({...Q.batch===B.id?Q:{},...V,batch:B.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:G,onPlay:ae,onRun:s(V=>c({batch:B.id,run:V}),"onRun"),refresh:E,reread:r},"batch");if(p&&!l)return a(Rv,{...M,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let V=w.data?.error||w.error?.message;return V?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Y}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:V},"note")]:[i,a(ot,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&R?.length?a(gv,{batches:R,onBack:s(()=>g(!1),"onBack"),onCompare:z,onDeleted:G,onOpen:s(
V=>c({batch:V}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a($r,{id:"platformer"},"level"),i,a(Jv,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:N,
running:!!C,requestFor:P,started:T,refresh:E}},"setup"),R?.length?a(hv,{batches:R,onAll:s(()=>g(!0),"onAll"),onOpen:s(V=>c({batch:V}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(C2,"Views");var _f=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function t1({shell:e}){let t=De(),n=Xv(),r=[W,"benchmark",n.key],o=ve({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Am),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(I(()=>typeof F.onEvent=="function"?F.onEvent(md,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return _f(a(C2,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?_f([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):_f([i,a(ot,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(t1,"Benchmark");var n1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var r1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${Le};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var o1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var K2="96px",N2="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",R2="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",s1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${N2}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${R2}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${K2}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var i1={id:"benchmark",label:"Benchmark",Page:t1,pad:"flush",css:[n1,s1,r1,o1],flag:"benchmark"};var If=[Fw,Ux,$w,rv,i1];var a1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),l1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var c1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function hd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(hd,"rngOf");var vt=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Wt=32;function d1(e){let t=Math.ceil(e.W/Wt)+1,n=Math.ceil((e.H+64)/Wt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Wt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Wt)),u=Math.max(0,Math.floor((l.y+64)/Wt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Wt));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(d1,"indexColliders");function is(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Wt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Wt)),d=Math.max(0,Math.floor((n.y-8+64)/Wt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Wt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(is,"near");function $t(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
is(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?is(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)vt(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)vt(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s($t,"physStep");function u1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of is(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of is(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(u1,"solidAt");var as=2,p1=1e3/60,B2=150,P2=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function M2(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/as),Math.ceil((i.right-n.left)/as)])}return r}s(M2,"flatSpans");function f1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,S="",v="",
A="",k=null,w=null,E=null,R=0,C=null,N=null,B=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*as}px`);let U=s(()=>{k!==null&&l(k),k=null,E=null},"pause"),M=s(Y=>{if(k=null,g()||
B()){U();return}R+=Math.min(100,Y-(E??Y)),E=Y;let H=0;for(;R>=p1&&H<4;)x.step(),R-=p1,H++;H&&x.render(),k=i(M)},"frame"),P=s(()=>{if(w=null,g())return;let Y={width:e.offsetWidth,height:e.offsetHeight};
if(Y.width<40||Y.height<40){U();return}let H=Math.ceil(Y.width/as),ae=Math.ceil(Y.height/as),V=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=M2(e,t),te=JSON.stringify(Q),re=Nl(e,p),oe=P2(re.rgb);if(re.
css!==A&&e.style.setProperty("--cs-at-bg",re.css),A=re.css,!x||x.W!==H||x.H!==ae||S!==te){let de=x;if(x=n(o),x.build(H,ae,{flat:Q}),S=te,t.style.width=`${H*as}px`,t.style.height=`${ae*as}px`,x.attach(
t,oe),B())for(let ie=0;ie<90;ie++)x.step();de&&Object.assign(x,{score:de.score,coinsGot:de.coinsGot}),(V||de?.arriving)&&(x.arrive(),x.arriving=V),x.render()}else v!==oe&&(x.setPalette(oe),x.render());
!!x.arriving!==V&&(V&&x.arrive(),x.arriving=V,x.render()),v=oe,!B()&&k===null&&(k=i(M))},"sync"),T=s((Y,H=!x)=>{g()||w!==null||C||(H?C=u(()=>{C=null,P()}):w=c(P,Y))},"schedule"),z=s(()=>{C?.(),C=null,
w!==null&&d(w),w=null},"cancelSync"),L=s(()=>{(g()||B())&&U(),!C&&(z(),T(0))},"motionChanged"),G=s(()=>{if(g())U(),e.style.removeProperty("--cs-at-bg"),A="",N?.(),N=null;else if(!N){let Y=m("data-at-f\
lat",()=>T(B2)),H=y(()=>T(0));N=s(()=>{Y(),H()},"unwatchPage")}z(),T(0,!0)},"visibilityChanged"),q=b(G);return h?.addEventListener("change",L),G(),()=>{U(),z(),N?.(),q(),e.style.removeProperty("--cs-a\
t-bg"),e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",L)}}s(f1,"runAttract");function h1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of T2(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(h1,"buildSurfaces");function T2(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of is(e,e.sGrid,d))if(vt(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(T2,"standRuns");function _2(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of is(e,e.sGrid,c))if(vt(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(_2,"trimSpan");function cs(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(cs,"surfaceAt");function Tr(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=$t(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:cs(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Tr,"simulate");function g1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=$t(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(g1,"trail");function Of(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=$t(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:cs(e,r.x+10/2,r.y+28)}return null}s(Of,"landsFrom");var m1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function b1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of m1)r(Tr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of m1)r(Tr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Tr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Tr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(b1,"edgesFor");function bd(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(bd,"withoutMovers");function x1(e){bd(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,b1(e,t))})}s(x1,"buildEdges");function y1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of ds(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,E)=>E.y-w.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,y=s((w,E)=>{if(w>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let R=E;R<E+3;R++)if(!t(R,w)||e.at(R,w)!==0||e.at(R,w-1)!==0||e.at(R,w-2)!==0||e.
at(R,w+1)!==0||R>0&&e.at(R-1,w)!==0&&R===E||e.at(R+1,w)!==0&&R===E+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let E of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+w,E)){b={r:m+w,c:E};
break}if(b)break}if(!b){i.add(p.id);continue}let{r:x,c:S}=b;for(let w=S;w<S+3;w++)e.grid[x*e.cols+w]=5;let v={x:S*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let A=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Wt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Wt));w++)for(let E=Math.max(0,Math.floor(v.x/Wt));E<=Math.min(A-1,Math.floor((v.x+v.w)/Wt));E++)e.oGrid[w*A+E].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!_2(e,k)){i.add(p.id);continue}e.surfaces.push(k),bd(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,b1(e,w))}),l++}return l}s(y1,"connect");function ds(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(ds,"shortest");function w1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(w1,"firstEdge");function v1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(b=>{for(let y of e.solids)if(vt({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&vt({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=s(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=s((b,y)=>{let x=[];for(let S of b){
let v={x:S.x,y:S.y,w:12,h:16};if(i(v)||c(v))return null;x.push(S)}for(let S of x)y&&(S.arc=y),e.coinSpots.push(S);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));bd(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of x){
let v=g1(e,S.tx,y.y,S.lx);if(!v)continue;let A=[],k=null;for(let N of v)(!k||Math.hypot(N.x-k.x,N.y-k.y)>=30)&&(A.push({x:Math.round(N.x)-6,y:Math.round(N.y)-8}),k=N);let w=A.slice(1,-1).filter(N=>!i(
{x:N.x,y:N.y,w:12,h:16}));if(w.length<3)continue;let E=Math.floor((w.length-Math.min(4,w.length))/2),R={from:b,to:S.to,tx:S.tx,lx:S.lx,coins:[]},C=d(w.slice(E,E+Math.min(4,w.length)),R);if(C){R.coins=
C,e.arcs.push(R);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(y=>y.length);b++){let y=h[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(S=>S.from===b.id||S.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let S=0;S<y&&e.coinSpots.length<m;S++){let v=b.l+S*x,A=v+x,k=A-v>=90&&t()<.6?3:2,w=30,E=t()<.25?52:0,R=(k-1)*w,C=v+R/2+t()*Math.max(
0,A-v-R);d(Array.from({length:k},(N,B)=>({x:Math.round(C+(B-(k-1)/2)*w)-6,y:b.y-22-E})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let A of e.surfaces)
b.x+6>=A.l-1&&b.x+6<=A.r+1&&A.y>=b.y+16&&(!x||A.y<x.y)&&(x=A);if(!x)return!1;let S={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(vt(S,y))return!0;let v={...S,vy:-6.6};for(let A=0;A<90;A++){if($t(e,v,
!1),vt(v,y))return!0;if(v.vy===0&&A>2)break}return!1})}s(v1,"placeCoins");function k1(e,t,n,{flat:r=[]}={}){let o=hd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((M,P)=>M<0||M>=i||P<0||P>=l?0:d[P*i+M],"at"),p=s((M,P,T)=>{M>=0&&M<i&&
P>=0&&P<l&&(d[P*i+M]=T)},"set"),m=s(M=>c+M*24,"cellY"),h=s((M,P)=>P>=1,"free"),g=l-2;for(let M=0;M<i;M++)p(M,g,1),p(M,g+1,2);let b=new Uint8Array(i),y=s((M,P)=>{for(let T=Math.max(0,M);T<=Math.min(i-1,
P);T++)b[T]=1},"claim"),x=s((M,P)=>{for(let T=M;T<=P;T++)if(T<2||T>i-3||b[T])return!1;return!0},"open"),S=[],v=s((M,P,T)=>{for(let z=1;z<=T;z++)p(M,g-z,6),p(M+1,g-z,6);S.push({c:M,dir:P,h:T,x:M*24,y:m(
g-T),timer:60+Math.floor(o()*300)}),y(M-1,M+2)},"pipe");for(let[M,P]of r)y(Math.floor(M/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let M=Math.floor(i/26);for(let P=0;P<M*3&&S.length<2+M;P++){let T=4+Math.floor(o()*(i-8));x(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let A=[];if(i>=14){let M=Math.max(1,Math.round(i/18));for(let P=0;P<M*6&&A.length<
M;P++){let z=3+Math.floor(o()*(i-6-2));if(x(z-2,z+2+1)){for(let L=z;L<z+2;L++)p(L,g,0),p(L,g+1,0);A.push({c0:z,c1:z+2-1}),y(z-2,z+2+1)}}}if(l>=9){let M=Math.floor(i/22);for(let P=0,T=0;P<M*6&&T<M;P++){
let z=2+Math.floor(o()*2),L=3+Math.floor(o()*(i-6-2*z));if(x(L-1,L+2*z)){for(let G=0;G<z;G++)for(let q=0;q<=G;q++)p(L+G,g-1-q,8),p(L+2*z-1-G,g-1-q,8);y(L-1,L+2*z),T++}}}if(l>=18){let M=Math.floor(i/30);
for(let P=0,T=0;P<M*8&&T<M;P++){let z=4+Math.floor(o()*Math.min(6,l/4)),L=4+Math.floor(o()*(i-9)),G=x(L-1,L+2);for(let q=1;q<=z+2&&G;q++)for(let Y=L-1;Y<=L+2;Y++)(!h(Y,g-q)||u(Y,g-q)!==0)&&(G=!1);if(G){
for(let q=1;q<=z;q++)p(L,g-q,8),p(L+1,g-q,8);p(L-1,g-z,5),p(L+2,g-z,5),y(L-1,L+2),T++}}}let k=[],w=s((M,P,T=3)=>{for(let z=0;z<=T;z++)if(u(M,P+z)!==0&&z>0)return!1;return u(M,P)===0},"clear");{let M=[];
for(let P=g-3;P>=1;P-=3)M.push(P);M[M.length-1]>1&&M.push(1),M.forEach((P,T)=>{let z=T===M.length-1,L=(T%2?0:3)+Math.floor(o()*2),G="";for(;L<i;){let q=z?3+Math.floor(o()*3):3+Math.floor(o()*2),Y=[];for(let oe=L;oe<
Math.min(i,L+q);oe++)Y.push(oe);let H=s(oe=>u(oe,P-1)===0&&(P<2||u(oe,P-2)===0),"head"),ae=Y.filter(oe=>h(oe,P)&&u(oe,P)===0&&H(oe)&&w(oe,P,2)),V=Y.filter(oe=>h(oe,P)&&u(oe,P)===0&&H(oe)&&w(oe,P,2)),Q=o();
(z||T===0)&&(Q=0);let te=Q<.52?"ledge":Q<.84?"brick":"qline";te===G&&te!=="ledge"&&(te="ledge"),te==="island"&&(P>g-4||V.length<3||V.some(oe=>!h(oe,P+1)||u(oe,P+1)!==0))&&(te="ledge"),(te==="brick"||te===
"qline")&&V.length<3&&(te="ledge");let re=!1;if(te==="ledge")for(let oe of ae)p(oe,P,5),re=!0;else if(te==="brick"){for(let de of V)p(de,P,3);let oe=V[1+Math.floor(o()*(V.length-2))];p(oe,P,4),re=!0}else if(te===
"island"){for(let oe of V)p(oe,P,1),p(oe,P+1,2);re=!0}else{for(let oe=0;oe<V.length;oe+=2)p(V[oe],P,4);re=!0}re&&(G=te),L+=q+(re?2+Math.floor(o()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let M of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),T=[];for(let G=3;G<g-3;G++)for(let q=0;q<P;q++){let Y=M>0?i-1-q:q;(u(Y,G)===5||u(Y,G)===3)&&u(Y,G-1)===0&&u(Y-M,G-1)===0&&h(Y,G-1)&&T.push([Y,G])}if(!T.length)continue;
let[z,L]=T[Math.floor(o()*T.length)];p(z,L-1,7),E.push({c:z,r:L-1,x:z*24,y:m(L-1),timer:100+Math.floor(o()*200),dir:-M})}let R=null;if(i>=18){for(let M=i-5;M>i-11;M--)if(u(M,g)===1&&u(M,g-1)===0&&u(M+
1,g-1)===0){R={x:M*24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let M of A){let P=g-3,T=M.c0*24-40,z=(M.c1+1)*24-8+48;for(let L=Math.floor(T/24)-1;L<=Math.ceil(z/24);L++)for(let G of[P,P-1])u(L,G)===
5&&p(L,G,0);for(let L=Math.floor(T/24)-2;L<=Math.ceil(z/24)+1;L++)for(let G of[P-2,P-3])(u(L,G)===3||u(L,G)===4)&&p(L,G,5)}let C=[],N=[];for(let M=0;M<l;M++){let P=0;for(;P<i;){let T=u(P,M);if(T===1||
T===2||T===3||T===6||T===7||T===8){let z=P;for(;z+1<i&&[1,2,3,6,7,8].includes(u(z+1,M));)z++;C.push({x:P*24,y:m(M),w:(z-P+1)*24,h:24,kind:"tile"}),P=z+1}else if(T===4){let z={c:P,r:M,x:P*24,y:m(M),active:!0,
bump:0,reset:0};k.push(z),C.push({x:z.x,y:z.y,w:24,h:24,kind:"block",ref:z}),P++}else if(T===5){let z=P;for(;z+1<i&&u(z+1,M)===5;)z++;N.push({x:P*24,y:m(M),w:(z-P+1)*24,h:8,kind:"ledge"}),P=z+1}else P++}}
let B=[];for(let M of A){let P=m(g-3);if(P<48)continue;let T=M.c0*24-40,z=(M.c1+1)*24-8,L={x:T,y:P,w:48,h:8,x0:T,x1:z,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};B.push(L),N.push(L)}let U={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:C,oneways:N,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:B,cannons:E,flag:R,rng:o,groundY:m(g)};d1(U),h1(U),x1(U),U.steps=y1(U,h),v1(U,o),U.decos=[];for(let M=0;M<
i;M++){if(u(M,g)!==1||u(M,g-1)!==0)continue;let P=o();P<.22?U.decos.push({type:"bush",x:M*24,y:U.groundY}):P<.36?U.decos.push({type:"flower",x:M*24+4,y:U.groundY,ph:Math.floor(o()*60)}):P<.42&&U.decos.
push({type:"tree",x:M*24,y:U.groundY})}return U}s(k1,"buildLevel");var A1={pickGoal(e){let t=this.L,n=this.girl,r=ds(t,e.id),o=[],i=s((m,h,g)=>{let b=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=$t(i,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&vt(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,y=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!vt(l,y))&&!!cs(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Of(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Of(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:cs(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?cs(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Tr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=ds(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:cs(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Tr(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=ds(t,c.id),e.pathsFrom=c.id);let m=w1(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let y=Tr(t,r,o,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let y=Tr(t,r,o,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=$t(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&vt(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)vt(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var I2=[-1,1],D2=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],O2={bug:[20,15],spiny:[20,14],blob:[18,13]},S1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=$t(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=$t(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=O2[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:$t(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;u1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),vt(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!vt(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};vt(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,vt(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of I2)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of D2)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var E1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},xd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:E1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:E1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var G2=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Gf=G2.map(e=>[...e].reverse().join("")),L2=22,yd=12,wd=15,Lf=s(([e,t])=>[L2-1-e,t],"ngM"),Ff={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Lf),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Lf),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Lf)},C1=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],F2={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function R1(){return Array.from({length:40},()=>Array(30).fill("."))}s(R1,"ngGrid");function _r(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(_r,"ngPut");function za(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&_r(e,n+l,r+i,o[l])})}s(za,"ngStamp");function zf(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;_r(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(zf,"ngLine");function Ua(e,t,n,r,o,i){
zf(e,t,n,r,o,i),zf(e,t+1,n,r+1,o,i)}s(Ua,"ngThick");var vd=s(e=>e*Math.PI/180,"ngRad");function K1(e,t,n,r,o,i){let l=e+Math.sin(vd(n))*o,c=t+Math.cos(vd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(vd(
d))*i,ey:c+Math.cos(vd(d))*i}}s(K1,"ngLimb");function B1(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(B1,"ngOutline");function kd(e,t,n=()=>!0){let r=R1();t(r),B1(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(kd,"n\
gLayer");var us={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function N1(e){let t=R1(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[N,B]=e.legs[C];return{k:C,...K1(n+(C==="f"?1:-2),i,N,-B,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-C1.length,m=p+1,h=n-yd+d,g=p-Gf.length+1+(e.lag||0),b=s(C=>{let N=n+d+(C==="\
f"?us.dx:-us.dx),[B,U]=e.arms[C];return{sx:N,...K1(N,m+1,B,U,us.upper,us.fore)}},"arm"),y=s((C,N)=>{let B=us.thick?Ua:zf,U=us.ink||"W";B(C,N.sx,m+1,N.kx,N.ky,U),B(C,N.kx,N.ky,N.ex,N.ey,U),us.hand&&_r(
C,N.ex,N.ey+1,"W")},"drawArm"),x=s((C,N,B)=>{let U=Math.round(N.ex),M=Math.round(N.ey)+1;for(let P=-1;P<=(B?2:1);P++)_r(C,U+P,M,"K");_r(C,U,M-1,"K"),_r(C,U+1,M-1,"K")},"shoe"),S=Gf.slice(wd),v=S.map(C=>C.
slice(0,yd-1)),A=S.map(C=>".".repeat(yd-1)+C.slice(yd-1));za(t,v,h,g+wd);let k=b("b");kd(t,C=>y(C,k));let w=l[0];kd(t,C=>{Ua(C,n-2,i,w.kx,w.ky,"W"),Ua(C,w.kx,w.ky,w.ex,w.ey,"W")}),x(t,w,!1),za(t,F2[e.
skirt||"still"],n-6,u),za(t,C1,n-5+d,p);let E=l[1];if(kd(t,C=>{Ua(C,n+1,i+1,E.kx,E.ky,"W"),Ua(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,N,B)=>!(B==="K"&&N<i+1)),x(t,E,!0),za(t,Gf.slice(0,wd),h,g),za(t,A,h,g+wd),
e.blink)for(let[C,N]of Ff.open)_r(t,h+C,g+N,"W");if(e.eyes==="x"){for(let[C,N]of Ff.hurtW)_r(t,h+C,g+N,"W");for(let[C,N]of Ff.hurtK)_r(t,h+C,g+N,"K")}let R=b("f");return kd(t,C=>y(C,R)),B1(t),t.map(C=>C.
join(""))}s(N1,"ngDraw");var z2=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function P1(){let e={};for(let[t,n]of Object.entries(z2))e[t]=Array.isArray(n)?n.
map(N1):N1(n);return e}s(P1,"ngFrames");var M1=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],T1=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],_1=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Uf=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],I1=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],D1=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],jf=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],O1=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var G1=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],L1=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],F1=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],z1=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],U1=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],j1=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Or(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Or,"canvas");function Dr(e,t){let n=Or(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Dr,"sprite");function U2(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(U2,"outlined");function Ir(e,t){let n=Dr(e,t);return[n,q1(n)]}s(Ir,"pair");function q1(e){let t=Or(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(q1,"flipped");var j2=P1();function W1(e){let t=xd[e],n=s((i,l)=>{let c=i[0].length+2,d=Dr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
U2(d,t.girlLine),[d,q1(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(j2).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:G1.map(i=>Ir(i,t.bug)),bugFlat:Ir(L1,t.bug),spiny:F1.map(i=>Ir(i,t.spiny)),blob:z1.map(i=>Ir(i,t.blob)),blobFlat:Ir(U1,t.blob),bat:j1.map(i=>Ir(i,t.bat)),bullet:Ir(T1,t.bullet),cannon:Ir(
I1,t.cannon),coin:M1.map(i=>Dr(i,t.coin)),coinHud:Dr(D1,t.coin),wing:Ir(_1,t.wing),heart:Dr(jf,{K:t.hud[0],R:t.hud[2]}),heartOff:Dr(jf,{K:t.hud[0],R:t.hud[4]}),spark:O1.map(i=>Dr(i,{W:t.spark})),q:Dr(
Uf,{K:t.block[3]}),qHi:Dr(Uf,{K:t.block[2]})}}s(W1,"makeSprites");var q2={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},W2={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ja=new Map;function $1(e,t){return ja.has(e)||(ja.size>300&&ja.clear(),ja.set(e,t())),
ja.get(e)}s($1,"remember");function Ad(e,t){return $1(`t|${e}|${t}`,()=>{let n=Or(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(q2[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Ad,"pixelText");function H1(e,t){return $1(`s|${e}|${t}`,()=>{let n=Or(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=W2[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(H1,"smal\
lText");function Y1(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Ad("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Ad("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Ad("DEMO PLAY",n.hud[3]),p=Ad("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(Y1,"drawHud");var $2=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),H2=[[3,3],[20,3],[3,20],[20,20]],Y2=[[4,4],[19,4],[4,19],[19,19]],V2=[0,0,1,2,3],Q2=[-6,-2,2,6],J2=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],V1={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=xd[e],this.spr=W1(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Or(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Or(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),b=t.sky.map($2);for(let y=0;y<r;y++){let x=y/r*h,S=Math.min(
h-1,Math.floor(x)),v=x-S;for(let A=0;A<n;A++){let k=S;S<h-1&&v>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&v>.9&&(k=S+1-((A+y*3)%4===0?1:0));let w=(y*n+A)*4,E=b[k];g.data[w]=E[0],g.data[w+1]=E[1],g.data[w+2]=E[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let x=y/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,y,1,1);if(t.moon){let y=Math.round(n*.84),x=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let v=-9;v<=9;v++)v*v+S*S<=81&&(v+4)**2+(S-2)**2>40&&i.fillRect(y+v,x+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let b=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,b,y,x,S)=>{i.fillStyle=S;for(let v=0;v<n;v++){let A=Math.round(g+h*(.5+.5*Math.sin(v*b+x))+h*.35*Math.sin(v*y+x*2));i.fillRect(v,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Or(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let b=e.at(g,h),y=g*24,x=e.oy+h*24;b===1?this.drawGround(p,y,x,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):b===2?this.drawDirt(p,y,x,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):b===3?this.drawBrick(p,y,x):b===5?this.drawLedge(p,y,x,e.at(g-1,h)!==5,e.at(g+1,h)!==5):b===8&&this.drawStone(p,y,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of H2)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of Y2)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=V2[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(H1(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of Q2)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||Y1(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of J2)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
this.W=t,this.H=n,this.L=k1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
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
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||($t(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(qa.prototype,A1,S1,V1);var Q1={id:"platformer",css:[c1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=f1({host:e,canvasEl:r,
makeWorld:s(i=>new qa(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Sd=[Q1];var J1=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var X1=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Z1=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Le};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${Le};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${Le};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Le};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${J};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${Le};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${J};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${Le};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var ek=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:\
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

top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primary);cursor:pointer;font:700 18px/.9 ${Le};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-a\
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

.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function tk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Wl,ek,Hu,Z1,X1,...Sd.flatMap(n=>n.css??[]),...e.flatMap(t),J1].join("")}s(tk,"composeStyles");var X2=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),Z2=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),nk=/^[a-z][a-z0-9-]*$/,eR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,pi=s(e=>typeof e=="function","isFunction");function tR(e,t=a1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!nk.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!pi(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...rk(l,d,
X2,n,t,p).map(h=>({...h,owner:l.id}))),!pi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!nk.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),pi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...rk(h??{},g,Z2,n,t,p||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!eR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!pi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(pi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(tR,"pageProblems");function rk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!pi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(rk,"describe");function nR(e,{events:t,slots:n}){let r=tR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(nR,"wirePages");var qf=nR(If,{events:xi,slots:Ru});Yw(tk(If));var ok=qf.pages,Wf=s(e=>ok.find(t=>t.id===e)??null,"pageById");function sk(e,t=ok){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(sk,"visiblePages");var rR=mn();function ik(e){let t=rR(e);for(let n of qf.
registers)n(e);for(let{name:n,fn:r}of qf.listeners)t.add(xi.on(n,o=>{t.active()&&r(o,e)}))}s(ik,"startPages");var Ed=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],oR=["games","benchmark"],Cd=Object.fromEntries(ps.map(e=>[e.id,oR.includes(e.id)?"keep":"delete"])),Vf=s(
e=>ps.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function $a(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s($a,"connectionOf");function Qf(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(Qf,"appProfile");var Wa="resetDone",Hf=["history","logs","games","benchmark","chats","settings","toolchain"],sR=6e5,Yf=s(e=>ps.find(t=>t.id===e)?.label??
e,"label");function ak(e,t={},n=ps){let r={...e},o={};for(let{id:c}of ps)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(ak,"settleChoices");function Jf(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Hf.filter(t).map(n=>({id:n,label:Yf(n)})),...t("profile")?[{id:"profile",label:Yf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Jf,"resetSteps");
async function iR(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Ne),rh(
t,e.route)}s(iR,"deleteStudioProfile");async function $f(e,t,n={}){let r=await ln(e,Xm,{part:t,...n},sR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Yf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s($f,"backendPart");function lk(e){let t=Je(e,Wa);return t&&typeof t=="object"?t:null}s(lk,"pendingReset");function Xf(e){Be(
e,Wa,null)}s(Xf,"forgetReset");function aR(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===$a(t)}s(aR,"sameInstall");async function ck({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,
install:l,version:c,parts:d,onStep:u=s(()=>{},"onStep")}){let p=Ee(),m=Jf(t),h=new Set,g=s(()=>Vf(d).filter(x=>!h.has(x.id)).map(x=>x.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},y=t.profile==="delete";for(let[x,S]of m.entries()){u(x);try{if(S.id!=="update"&&!h.has("profile")){let v=await yn(i);if(v.length)throw new Error(zo(v,"reset hermretro"))}if(S.
id==="stop")await $f(o,"stop",{parts:m.map(v=>v.id).filter(v=>Hf.includes(v))});else if(Hf.includes(S.id))b.deleted+=await $f(o,S.id);else if(S.id==="profile")await iR(i,p),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ne&&(b.ambient="default"),l&&await $f(l,"links");else if(l){let v=Je(e,xn);if(v&&!aR(v,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let A=s(k=>Be(e,xn,{at:Date.now(),error:k,connectionId:$a(l),profile:l.profile}),"mark");Be(e,Wa,b),b.update=await Yi({install:l,resume:!!v,studio:y?null:i,busy:s(
()=>yn(y?null:i),"busy"),confirmInstallIdle:s(async()=>null,"confirmInstallIdle"),installed:s(()=>A(null),"installed"),refused:s(()=>Be(e,xn,null),"refused"),remember:s(k=>{Be(e,xn,null),Be(e,mr,{...k,
from:c}),Be(e,Wa,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&A(b.update.error??null)}}catch(v){b.failed={step:S.label,error:String(v?.message??v)},b.deleted+=
v?.removed??0,v?.partly&&(h.add(S.id),b.kept=g());break}S.id!=="stop"&&S.id!=="update"&&(h.add(S.id),b.kept=g())}return b.update&&Be(e,Wa,b),b}s(ck,"runReset");var Zf=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],uk="reset",Kd=s(e=>e.typed.trim().toLowerCase()===uk,"typedReset");function lR(e,t){let n=t[e]??{},r=n.bytes>0?St(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(lR,"detail");function cR({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[lR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(pm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Zf,sizing:"equal",value:e.choices[n]})})]},n))})}s(cR,"Choose");function dk({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:ps.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?St(r[i].bytes):
"")})]},i))})]})}s(dk,"Column");function dR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(dk,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(dk,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:uk})]}),a(Qa,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(dR,"Confirm");function uR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(uR,"Steps");function pR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
s(pR,"versionLine");function fR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",St(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",pR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(fR,"Done");function mR(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(cR,{reset:e});case"confirm":return a(dR,{reset:e});case"running":return a(uR,{
reset:e});default:return a(fR,{reset:e})}}s(mR,"body");function hR(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Kd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}s(hR,"footer");var gR={running:"Resetting hermretro",done:"hermretro is reset"};function Nd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ht,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(gt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(pt,{children:a(
ft,{children:n?"The reset stopped":gR[e.phase]??"Factory reset hermretro"})}),mR(e),a(Mt,{className:"cs-rst-foot",children:hR(e)})]})})}s(Nd,"ResetDialog");var bR="No studio profile",xR="Not made by hermretro";async function em(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>at(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(em,"profileOn");async function pk(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(at),
i=[...new Set([Ne,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await em(l,e);if(c)try{let d=await ln(c,Ht,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(pk,"\
statusOn");async function fk(e){let t;try{t=await ln(e,Gd,{},12e4)}catch(n){throw Ae(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(fk,"readPlan");async function yR(){let e=$a({route:null}),t=Qf(),n=await pk(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Ne?o:await em(Ne,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await fk(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let S=await pk(e,t,[Ne]);if(!S)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=S,d=o,u=await fk(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await em(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await ln(g,Gd,{},12e4).then(S=>!!S?.ok,()=>!1):!1,y=c?null:p?xR:bR,x=!!m?.linked||m?.profile===
Ne;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof F.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(yR,"readContext");
function Rd(e){let t=De(),[n,r]=K(()=>{let S=lk(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=K(Cd),[l,c]=K(!1),[d,u]=K(""),p=n.context??null,m=Vf(p?.parts),h=ak(o,p?.locked,m);I(()=>{
if(n.phase!=="loading")return;let S=!0;return yR().then(v=>S&&r({phase:"choose",context:v}),v=>S&&r({phase:"failed",error:String(v?.message??v)})),()=>{S=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&ln(S,Ht,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(A=>({...A,version:v.plugin.version})),()=>{})},[g]);let b=s(async()=>{
let S=Jf(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),wn(!0);let v;try{v=await ck({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{wn(!1),h.choices.toolchain===
"delete"&&(al(),t.resetQueries({queryKey:No}))}r(A=>({...A,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Xf(e),i(Cd),u(""),r({phase:"closed"}))},"close"),x=s(async()=>{c(!0);try{let S=n.
summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(S&&$a({route:null})!==S||v&&Qf()!==v)throw new Error("Hermes is on another connection now.");await F.restartGateway()!==!1&&(Xf(
e),await Hi())}catch(S){F.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.
notes,typed:d,type:u,choose:s((S,v)=>{u(""),i(A=>({...A,[S]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Cd).map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loadin\
g"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(()=>{b()},"run"),canRestart:typeof F.restartGateway=="functi\
on",restarting:l,restart:s(()=>{x()},"restart")}}s(Rd,"useReset");function mk({ctx:e}){let t=Rd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Ed}),a(op,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(am,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Nd,{reset:t})]})}s(mk,"SettingsPage");var hk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var gk={hermes:hk};var xk="background",Bd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],bk=ge(null);function wR(e){let t=Je(e,xk);return Bd.some(n=>n.id===t)?t:Bd[0].id}s(wR,"storedLook");function Pd(e){
let t=se(bk)??wR(e),n=Me(r=>{e.storage.set(xk,r),bk.set(r)},[]);return[t,n]}s(Pd,"useLook");var Md=new Map(Sd.map(e=>[e.id,e]));function vR(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(vR,"browserEnv");function yk({background:e,shown:t}){let n=D(null);return pe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:vR(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(yk,"BackgroundSlot");var kR=1230;function wk({id:e}){let t=D(null),[n,r]=K(0);return pe(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/kR),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(yk,{background:Md.get(e),shown:!0})})})}s(wk,"BackgroundPreview");function vk({ctx:e}){let[t]=Pd(e),[n,r]=K(Nu),o=t==="blank"?null:n,[i,l]=K([]);pe(
()=>{let d=s(()=>r(Nu()),"update");return d(),yg(d)},[]),o&&!Md.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Md.has(o)&&!i.includes(o)?[...i,
o]:i;return pe(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(yk,{background:Md.get(d),shown:d===o},d))}s(vk,"BackgroundLayer");var AR=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Ha({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(Ha,"row");function pn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...Ha({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(pn,"choiceR\
ow");function Ya({on:e,set:t,...n}){return pn({...n,choices:AR,current:e,choose:t})}s(Ya,"toggleRow");function Pt({run:e,...t}){return{...Ha(t),open:e??null}}s(Pt,"actionRow");function xo({screen:e,...t}){
return{...Ha(t),screen:e}}s(xo,"screenRow");function An(e){return Ha(e)}s(An,"infoRow");function kk({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?pn(
{...c,choices:o,current:i,choose:l}):{};return{...Ha(c),title:n,picked:e,pick:t,verb:r,change:d}}s(kk,"itemRow");function yo({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=De(),d=i?.[t],u=s(async p=>{let m=await ye(el,{key:t,value:p}).catch(h=>({ok:!1,error:Qe(h,"change this sett\
ing")}));if(!m?.ok){F.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:nn})},"set");return r?
Ya({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?An({id:t,label:n,gap:o}):Ya({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(yo,"useHermesSetting");var SR=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function ER(e){let t=ir(e)?[]:ar(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Bo("")},...t]}s(ER,"efforts");function CR({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=yl(e),l=r.flatMap(c=>c.models.map(d=>kk({id:`${c.slug}:${d}`,label:ys(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(CR,"useModelRows");var KR={title:"Model",useRows:CR};function NR({ctx:e,studio:t}){let[n,r]=au(),o=yl(e),i=yo({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[pn({id:"start",label:"Start with",choices:SR,current:n,choose:r}),xo({id:"model",label:"Model",value:o.pick.model?ys(o.pick.
model):"",screen:KR}),o.effortOpen?pn({id:"effort",label:"Effort",choices:ER(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):An({id:"effort",label:"Effort"}),o.fastOffered&&Ya({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(NR,"useGameRows");var Ak={id:"game",label:"Game",useRows:NR};var nm="HermRetro Recorder",RR="https://github.com/HermRetro/hermretro-recorder",Sk={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},tm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Ek(){let[e,t]=K(null),[n,r]=K(!1),[o,i]=K(null),l=D(null),
c=D(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await st(m,Qm,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&Xe(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),I(()=>{let u=dt();if(!u){t({state:"unreleased"});return}return l.current={owner:Ee(),revision:lt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Ek,"useRecorder");function BR({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Ek(),[l,c]=K(!1),d=t?.release&&tm[t.state],u=t?.installed?.version??t?.release?.version,p=s(b=>{c(b),o("prepare")},"ask"),m=l?"Uninstall":r&&tm[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
Uo,{title:`${m} ${nm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&An({id:"\
version",label:"Version",value:u}),An({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),An({id:"status",label:"Status",value:Sk[t?.state]??"…"}),d&&Pt({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&Pt({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&Pt({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),Pt({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(RR)},"run")})],dialog:g}}s(BR,"useRecorderRows");var PR={title:nm,useRows:BR};function MR(){let{plan:e}=Ek(),t=e?.release&&tm[e.state]||
Sk[e?.state]||"…";return{rows:[xo({id:"recorder",label:nm,value:t,screen:PR})]}}s(MR,"useRows");var Ck={id:"external",label:"External",useRows:MR};var TR=["loading","choose","confirm"];function rm(e){I(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(rm,"useNotifyError");function _R(){let e=qo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&Xe(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=oa(n?t:null);rm(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>An({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let m=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(An({id:"providers",label:"Connected providers",value:m}))}return{start:u.length,
rows:[...u,Pt({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),Pt({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(_R,"useProvidersRows");var IR={title:"Provider\
s",useRows:_R};function DR(){let e=qo({checks:!1});return rm(e.error),{rows:[],below:a(na,{binding:e.binding.current})}}s(DR,"useImageRows");var OR={title:"Image generation",useRows:DR};function GR({reset:e}){
let t=s(()=>Kd(e)&&e.run(),"go");return a(Uo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Kd(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(GR,"TypeReset");function LR({studio:e,back:t}){let{reset:n}=e,r=D(n),o=D(!1);
return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>TR.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>pn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Zf,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),Pt({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),Pt({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(GR,{reset:n})}}s(LR,"useResetRows");var FR={title:"Re\
set",useRows:LR};function zR({removal:e}){return a(Uo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:jl})})}s(zR,"RemoveDialog");function UR({studio:e}){let t=qo({checks:!1}),n=D(null),r=ql({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return rm(t.error),{rows:[yo({studio:e,setting:"auto_update",
label:"Auto update"}),An({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&xo({id:"providers",label:"Model providers",gap:!0,screen:IR}),i&&xo({id:"images",label:"Image generation",
screen:OR}),Pt({id:"tools",label:"Game tools",value:l?"Repair":o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),gr(o)&&Pt({id:"profile",label:"Studio p\
rofile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&Pt({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),xo({id:"reset",label:"\
Factory reset",tone:"danger",gap:!0,screen:FR})],dialog:r.state==="confirm"&&a(zR,{removal:r})}}s(UR,"useStudioRows");var Kk={id:"studio",label:"Studio",useRows:UR};var jR=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],qR=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],WR=qr.map(e=>({id:e,label:Sl(e)}));async function $R(e){let t=await _t(Zm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await sn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s($R,"openSkinsFolder");function HR({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(HR,"SkinArt");function YR({ctx:e,studio:t}){let[n,r]=Gi(e),o=ve({queryKey:[W,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(Gn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=on(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[pn({id:"view",label:"View",choices:jR,current:n.view,choose:s(d=>r({view:d}),"choose")}),pn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),pn({id:"scale",label:"Scale",choices:WR,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),pn({id:"panel",label:"Playtest panel",choices:qR,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),Pt({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{$R(e)},"run")})],beside:a(HR,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(YR,"usePlayerRows");var VR={id:"player",label:"Player",useRows:YR};function QR({ctx:e}){let[t,n]=Pd(e);return{rows:[pn({id:"background",label:"Background",choices:Bd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(wk,{id:t},t)})}}s(QR,"useLookRows");var JR={id:"look",label:"Look",useRows:QR};function XR({ctx:e,studio:t}){
let n=t.deviceSetup,r=ta(t.status?.deps?.device_cli);return{rows:[yo({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),Pt({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),Pt({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(bn.quickstart)},"run")})],dialog:n.dialog}}s(XR,"useChromaticRows");var ZR={id:"chromat\
ic",label:"Chromatic",useRows:XR};function eB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[yo({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),yo({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}s(eB,"useLabsRows");var tB={id:"labs",label:"Labs",useRows:eB},Nk=[Ak,VR,JR,ZR,Ck,Kk,tB];var nB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Bk(e,t=!1,n=!1){return nB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(Bk,"footHints");function rB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(rB,"Value");var Rk=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Pk({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=D(
null);return pe(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Rk(["Enter"," "]),onKeyUp:c===
t?void 0:Rk([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(rB,{row:l})]},l.id)])})}s(Pk,"OptionRows");var Td=-1;function oB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(oB,"nextTab");function sB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:y,beside:x,below:S,dialog:v,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((B,U)=>{let M=B.screen?()=>m(B.screen):B.open,P=B.change&&
(T=>{R(U),B.change(T)});return{...B,change:P,open:M&&(()=>{R(U),M(),h()})}}),w=u?o:o==null?A:Math.max(0,k.findIndex(B=>B.id===o)),E=k[w],R=s(B=>{i(u?B:k[B]?.id),c(!0)},"point"),C=s(B=>Math.max(u?Td:0,
Math.min(k.length-1,w+B)),"next"),N=s(B=>C(B)!==w&&R(C(B)),"move");return d.current=(B,U)=>{if(B==="Escape")p();else if(l)if(B==="ArrowUp")N(-1);else if(B==="ArrowDown")N(1);else if(B==="ArrowLeft"||B===
"ArrowRight"){let M=B==="ArrowLeft"?-1:1;w===Td?u(M):E?.change?.(M)}else if(B==="Enter"&&U)(E?.pick??E?.open)?.();else return!1;else return B==="ArrowUp"||B==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(Pk,{at:l?w:null,onHover:s((B,U)=>{R(B),g(U)},"onHover"),onLeave:s(
B=>{c(!1),b(B)},"onLeave"),onPoint:R,rows:k}),x&&a("div",{className:"cs-opt-aside",children:x}),S]}),a("div",{className:"cs-opt-foot",children:Bk(k,!!u,!l).map(([B,U])=>f("span",{children:[a("kbd",{children:B}),
U]},U))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(B=>B.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(sB,"OptionsBody");function iB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(iB,"Title");function Mk({ctx:e,studio:t,
onClose:n,tabs:r=Nk}){let[o,i]=K(r[0].id),[l,c]=K(0),[{screens:d,lit:u},p]=K({screens:[],lit:!1}),m=D(null),h=D(null),g=D(!1),b=D(!1),y=D(null),x=r.find(C=>C.id===o),S=d.at(-1);I(()=>{let C=m.current,
N=C.ownerDocument,B=N.activeElement,U=new N.defaultView.MutationObserver(()=>{let M=N.activeElement;(M===N.body||C.contains(M)&&M.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return U.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{U.disconnect(),B?.focus?.({preventScroll:!0})}},[]),I(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((C,N)=>{i(C),c(N),A(!1),m.current?.focus?.({preventScroll:!0})},"pick"),A=s(C=>p(N=>({...N,lit:C})),"setLit"),k=s(C=>p(N=>({...N,screens:C(N.screens)})),"setScreens"),w=s(C=>{let N=!g.
current;p(B=>{let U=C(B.screens);return U===B.screens?B:{screens:U,lit:N}})},"turn"),E=S?{at:S.at,onBack:s(()=>w(C=>C.at(-1)?.key===S.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>k(N=>[...N.slice(0,-1),{
...N.at(-1),at:C}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(C=>v(oB(r,o,C),Td),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=b.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,b.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(A(!0),C.preventDefault(),C.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||Xu(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(iB,{screens:d}),a(sB,{...E,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===Td?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===o,onClick:s(()=>v(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:h,lit:u,onHover:s(C=>{let N=m.current?.querySelector("button:focus");N&&!C.contains(
N)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:s(C=>{let N=C.ownerDocument.activeElement;N===y.current&&C.contains(N)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>w(N=>[...N,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(C=>C.title).join("/"):o)]})})}s(Mk,"OptionsMenu");function Tk({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(Tk,"SettingsButton");function om({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=D(null);return I(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Tt,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f(
"span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(Lu,{update:c}):null,!i&&a(Tk,{onToggle:o.toggle,open:!!o.menu})]}),o?.menu]})}
s(om,"StudioNav");function _k({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(ot,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(ot,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Cn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ae(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ae(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Cn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(j,{onClick:s(()=>F.navigate(ms),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(qh,{command:bm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(_k,"NotRunning");function aB(e,t){let n=Je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(aB,"storedTab");function lB({page:e,shell:t}){let[n,r]=K(()=>aB(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Be(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(lB,"TabbedPage");function sm({page:e,shell:t}){return Array.isArray(e.tabs)?a(lB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(sm,"PageView");var cB=["failed","running","done"];function Ik({reset:e}){return cB.includes(e.phase)&&[a("style",{children:Ed},"style"),a(Nd,{reset:e},"dialog")]}s(Ik,"ResetRun");var Dk=s(e=>[nn[1],No[1]].includes(e.queryKey[1]),"backendQuery");async function Ok(e,t,n){if(!n())return;let r=Ee(),o=nh({rescan:!0}),i=s(()=>ct()===o,"current");if(await e.invalidateQueries({queryKey:[
W],predicate:Dk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&tn(r,c.route,
d)&&cl(r,c),"routeCurrent");e.prefetchQuery(jd(l.data)),ku(e,c,u)}e.invalidateQueries({queryKey:[W],predicate:s(c=>!Dk(c)&&c.queryKey[1]!=="player","predicate")})}}s(Ok,"refreshStudio");function im(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?du():null}}s(im,"pageVisit");function Gk({ctx:e}){let[t,n]=K({fast:!0,
pollDoctor:!1}),r=sp(e),o=r.workspace,i=tu(o,r.awaiting),l=ce(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=hh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ts.Provider,{value:c.backend==="ok",children:a(ul.Provider,{value:c.canOpenPlayer,children:a(dB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(Gk,"StudioPage");function dB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=De(),[l,c]=K(()=>{let Ce=Je(e,"page","build");return im(Wf(Ce)?Ce:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:b,statusKey:y}=n,x=b.isFetching||m.isFetching,S=u==="ok",v=lp({backend:u,doctor:m,status:b}),A=ct(),k=S?b.data.via_profile??null:null,w=S?!k&&
!!b.data.profile?.is_studio:null;pe(()=>{w!==null&&oh(A,w)},[A,w]);let E=D(null);(E.current===null||b.data&&!b.isFetching)&&(E.current=l1(b.data));let R=sk(E.current),C=R.find(Ce=>Ce.id===d)??R[0],N=C.
id,B=ce(()=>N===d&&l.workspace===t.workspace?l:im(N,l.visit+1,t.workspace),[N,d,l,t.workspace]);pe(()=>{S&&B!==l&&c(Ce=>Ce===l?B:Ce)},[S,B,l]);let{buildSelection:U,buildPending:M,buildPlayer:P,visit:T}=B,
z=Me(Ce=>{c(et=>et.page==="build"&&et.visit===T?Ce(et):et)},[T]),L=Me(Ce=>{z(et=>et.buildSelection===Ce?et:{...et,buildSelection:Ce})},[z]),G=s(Ce=>{z(et=>({...et,buildPending:Ce(et.buildPending)}))},
"changeBuildPending"),q=!!b.data?.hardware_enabled,Y=S&&(!!(m.data||m.verified)||m.isError),[H,ae]=K(null),V=D(null),Q=!!H&&H.session===o.data?.session&&H.installation===o.data.installation&&H.owner===
o.binding?.owner&&H.revision===o.binding.revision,te=Wo(o.data)&&(!o.buildReady||Q)||Q&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";I(()=>{H&&(!Q||!te)&&ae(null)},[H,Q,te]);
let re=te||o.state!=="ready"&&!o.buildReady&&!o.reconciling,oe=Q?"emulator":"build",de=v.find(Ce=>Ce.id==="toolchain"),ie=S&&de?.state==="todo",_=o.state==="ready"&&S,X=np({ctx:e,enabled:_,polling:_&&
ie}),ee=Ju({ctx:e,installing:X.starting||X.busy,installError:X.updateBlock,confirmInstallIdle:X.confirmIdle,maintain:o.request,running:_,status:b}),ke=Po(S?_t:null);dp({doctor:m,install:X,setPolling:r,
studioActive:_,toolchainStep:de});let fe=s((Ce,et=null)=>{if(!R.some(Gr=>Gr.id===Ce))return;let wo=s(()=>{c(Gr=>Ce===Gr.page&&et===null?Gr:im(Ce,Gr.visit+1,t.workspace,et)),Be(e,"page",Ce)},"visitPage");
P&&(Ce!==d||et!==null)?P.leave(wo):wo()},"go"),Fe=D(fe);Fe.current=fe,I(()=>gh((Ce,et)=>Fe.current(Ce,et)),[]);let he=D(null);pe(()=>{if(!o.arrived)return;let Ce="buildHandoff:"+o.data.installation,et=o.
data.session;he.current===Ce+et||Je(e,Ce)===et||(he.current=Ce+et,Be(e,Hr(t,"buildSelected"),"new"),Be(e,Ce,et),Fe.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let Re=s(
()=>Ok(i,b,g),"refresh"),le=lu({backend:u,canOpenPlayer:p,status:b,statusKey:y,page:N,buildPlayer:P}),{pageLive:ue,frameRef:ze,readMetadata:$e,retainingBuild:He,actionsReady:Ye,canUseBackend:ne,canHandoff:be,
canMovePlayer:_e}=le,[Pe,Ie]=K(!1),Ze=String(se(hn).id),We=!re&&Pe,$=Rd(e),Ue=Xr(e,{options:!0,softwareOnly:!0,visible:We}),me=Cu({...le,returning:o.returning,canOpenPlayer:p,ctx:e,gated:re,go:fe,isCurrentGateway:g,
optionsOpen:Pe,page:N,running:S}),nt=He||!S&&me.playerVisible,yt={ambientStudio:!!w,draftFocus:V,preparing:te?o.data:null,setupModel:o.setupModel,ctx:te||N==="build"?t:e,page:N,go:fe,refresh:Re,refreshing:x,
backend:u,doctor:m,gateway:h,status:b,viaProfile:k,install:X,pluginUpdate:ee,hardwareOn:q,buildSelection:U,buildPending:M,buildPlayer:P,retainingBuild:He,changeBuildPending:G,selectBuild:L,games:me.shelf,
gameList:me.gameList,libraryError:me.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[W,"games"]})},"gamesChanged"),play:me.play,player:{game:me.game,gameError:me.gameError,query:me.player,
focused:me.bridge.focused,rebuilt:me.rebuilt,capturesOpen:me.capturesOpen,ask:me.ask,fullScreen:s(()=>{me.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>me.setDismissed(
me.currentBuild),"later"),reload:s(()=>me.setEmu(Ce=>({id:me.game.id,reload:Ce.reload+1})),"reload"),refresh:s(()=>{Re(),me.setEmu(Ce=>({id:Ce.id,reload:Ce.reload+1}))},"refresh"),toggleCaptures:s(()=>me.
setCapturesOpen(Ce=>!Ce),"toggleCaptures")}},bt=!re&&(S||nt),we=ce(()=>({key:le.playerTarget,actionsReady:Ye,canUseBackend:ne}),[le.playerTarget,Ye,ne]),rt=S?null:a(_k,{backend:u,gateway:h,onRefresh:Re,
refreshing:x,status:b},"off"),kt=bt?a(pr.Provider,{value:we,children:a(sm,{page:C,shell:yt},N==="build"?N+t.workspace:N)},"page"):te?Q?a(Zu,{flow:o,ctx:e},o.data.session):a(sm,{page:Wf("build"),shell:yt},
"draft"):re?a(rp,{flow:o,ctx:e},"first-run"):rt,fn=te?Q?"flush":"build":re?"cs-fr-pad":bt?C.pad??null:null,Dn=_&&Y&&!re?v.find(Ce=>!Ce.complete):null,fi=bt&&C.OverPlayer?a(C.OverPlayer,{shell:yt},"ove\
r"):null,mi=me.showPlayerStage||me.frameKey?ue?a(Nn,{ctx:e,frameKey:me.frameKey,frameRef:ze,game:me.game,gameError:me.gameError,onLoad:me.onFrameLoad,player:me.player,ready:me.bridge.frame.ready,stageRef:me.
stageRef,visible:me.playerVisible,over:fi},"player"):me.onEmulator?a(ur,{onBring:s(()=>It("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(um,{className:`h-full cs-stud\
io-scroll${We?" cs-opt-lock":""}`,style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":te?oe:N,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?
"hidden":void 0,"--cs-hermes":`url("${gk.hermes}")`,"--cs-cart":ke?`url("${ke.cart}")`:void 0},children:[a(nd,{},"style"),!re&&a(Wu,{update:ee},"update-card"),!re&&a($u,{update:ee},"update-dialog"),a(
Ik,{reset:$},"reset-run"),te?a(om,{pages:R.filter(Ce=>["build","games","emulator"].includes(Ce.id)),nav:{page:oe},progress:a(Ll,{flow:o,onBuild:Q?()=>ae(null):null},o.data.operation),onGo:s(Ce=>ae(Ce===
"emulator"?{session:o.data.session,installation:o.data.installation,owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):re?null:a(om,{nav:{page:N,playing:!!(mi&&me.game&&me.
player.data?.url)},onGo:s(Ce=>{Ie(!1),fe(Ce)},"onGo"),onRefresh:Re,progress:o.buildReady?a(Ll,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Pe&&m.verified&&m.refetch(),Ie(Ce=>!Ce)},"toggle"),
menu:Pe?a(Mk,{ctx:t,onClose:s(()=>Ie(!1),"onClose"),studio:{games:me.gameList,read:$e,ready:Ye,scope:le.metadataScope,status:b.data,statusKey:y,reset:$,deviceSetup:Ue}},Ze):null},pages:R,update:ee,viaProfile:k},
"nav"),f("div",{className:fn?`cs-pad ${fn}`:"cs-pad",inert:We||void 0,children:[a(vk,{ctx:e},"background"),Dn?a(cp,{step:Dn},"repair"):null,kt,re?null:mi,!re&&fn&&be&&me.selected&&C.BelowPlayer?a(C.BelowPlayer,
{shell:yt,canMovePlayer:_e},"side"):null,!re&&nt?rt:null,fn?null:a(Wh,{ctx:e},"foot")]},"pad")]})})}s(dB,"StudioContents");var Nse={id:W,name:"hermretro",register(e){mh(e),ik(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(mk,{ctx:e}),"render")}),e.registerMany([{id:"page",area:cm,data:{
path:fs},render:s(()=>a(Gk,{ctx:e}),"render")},{id:"nav",area:fm,order:60,data:{codicon:"game",label:"HermRetro",path:fs}},{id:"open",area:lm,data:{id:`${W}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(fs),"run")}}])}};export{Nse as default};
