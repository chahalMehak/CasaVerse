(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function a(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=a(l);fetch(l.href,c)}})();function ry(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Dd={exports:{}},Hs={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function cy(){if(Up)return Hs;Up=1;var n=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function a(s,l,c){var u=null;if(c!==void 0&&(u=""+c),l.key!==void 0&&(u=""+l.key),"key"in l){c={};for(var h in l)h!=="key"&&(c[h]=l[h])}else c=l;return l=c.ref,{$$typeof:n,type:s,key:u,ref:l!==void 0?l:null,props:c}}return Hs.Fragment=t,Hs.jsx=a,Hs.jsxs=a,Hs}var qp;function dy(){return qp||(qp=1,Dd.exports=cy()),Dd.exports}var r=dy(),Od={exports:{}},ue={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vp;function uy(){if(Vp)return ue;Vp=1;var n=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),b=Symbol.for("react.activity"),y=Symbol.iterator;function j(E){return E===null||typeof E!="object"?null:(E=y&&E[y]||E["@@iterator"],typeof E=="function"?E:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,_={};function k(E,P,$){this.props=E,this.context=P,this.refs=_,this.updater=$||S}k.prototype.isReactComponent={},k.prototype.setState=function(E,P){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,P,"setState")},k.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function M(){}M.prototype=k.prototype;function D(E,P,$){this.props=E,this.context=P,this.refs=_,this.updater=$||S}var U=D.prototype=new M;U.constructor=D,w(U,k.prototype),U.isPureReactComponent=!0;var L=Array.isArray;function X(){}var V={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function K(E,P,$){var ee=$.ref;return{$$typeof:n,type:E,key:P,ref:ee!==void 0?ee:null,props:$}}function ie(E,P){return K(E.type,P,E.props)}function Q(E){return typeof E=="object"&&E!==null&&E.$$typeof===n}function J(E){var P={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function($){return P[$]})}var me=/\/+/g;function ke(E,P){return typeof E=="object"&&E!==null&&E.key!=null?J(""+E.key):P.toString(36)}function de(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then(X,X):(E.status="pending",E.then(function(P){E.status==="pending"&&(E.status="fulfilled",E.value=P)},function(P){E.status==="pending"&&(E.status="rejected",E.reason=P)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function B(E,P,$,ee,re){var ce=typeof E;(ce==="undefined"||ce==="boolean")&&(E=null);var Me=!1;if(E===null)Me=!0;else switch(ce){case"bigint":case"string":case"number":Me=!0;break;case"object":switch(E.$$typeof){case n:case t:Me=!0;break;case x:return Me=E._init,B(Me(E._payload),P,$,ee,re)}}if(Me)return re=re(E),Me=ee===""?"."+ke(E,0):ee,L(re)?($="",Me!=null&&($=Me.replace(me,"$&/")+"/"),B(re,P,$,"",function(Xn){return Xn})):re!=null&&(Q(re)&&(re=ie(re,$+(re.key==null||E&&E.key===re.key?"":(""+re.key).replace(me,"$&/")+"/")+Me)),P.push(re)),1;Me=0;var bt=ee===""?".":ee+":";if(L(E))for(var Ie=0;Ie<E.length;Ie++)ee=E[Ie],ce=bt+ke(ee,Ie),Me+=B(ee,P,$,ce,re);else if(Ie=j(E),typeof Ie=="function")for(E=Ie.call(E),Ie=0;!(ee=E.next()).done;)ee=ee.value,ce=bt+ke(ee,Ie++),Me+=B(ee,P,$,ce,re);else if(ce==="object"){if(typeof E.then=="function")return B(de(E),P,$,ee,re);throw P=String(E),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.")}return Me}function I(E,P,$){if(E==null)return E;var ee=[],re=0;return B(E,ee,"","",function(ce){return P.call($,ce,re++)}),ee}function ae(E){if(E._status===-1){var P=E._result;P=P(),P.then(function($){(E._status===0||E._status===-1)&&(E._status=1,E._result=$)},function($){(E._status===0||E._status===-1)&&(E._status=2,E._result=$)}),E._status===-1&&(E._status=0,E._result=P)}if(E._status===1)return E._result.default;throw E._result}var Z=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var P=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(P))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)},ne={map:I,forEach:function(E,P,$){I(E,function(){P.apply(this,arguments)},$)},count:function(E){var P=0;return I(E,function(){P++}),P},toArray:function(E){return I(E,function(P){return P})||[]},only:function(E){if(!Q(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return ue.Activity=b,ue.Children=ne,ue.Component=k,ue.Fragment=a,ue.Profiler=l,ue.PureComponent=D,ue.StrictMode=s,ue.Suspense=f,ue.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=V,ue.__COMPILER_RUNTIME={__proto__:null,c:function(E){return V.H.useMemoCache(E)}},ue.cache=function(E){return function(){return E.apply(null,arguments)}},ue.cacheSignal=function(){return null},ue.cloneElement=function(E,P,$){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var ee=w({},E.props),re=E.key;if(P!=null)for(ce in P.key!==void 0&&(re=""+P.key),P)!W.call(P,ce)||ce==="key"||ce==="__self"||ce==="__source"||ce==="ref"&&P.ref===void 0||(ee[ce]=P[ce]);var ce=arguments.length-2;if(ce===1)ee.children=$;else if(1<ce){for(var Me=Array(ce),bt=0;bt<ce;bt++)Me[bt]=arguments[bt+2];ee.children=Me}return K(E.type,re,ee)},ue.createContext=function(E){return E={$$typeof:u,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:c,_context:E},E},ue.createElement=function(E,P,$){var ee,re={},ce=null;if(P!=null)for(ee in P.key!==void 0&&(ce=""+P.key),P)W.call(P,ee)&&ee!=="key"&&ee!=="__self"&&ee!=="__source"&&(re[ee]=P[ee]);var Me=arguments.length-2;if(Me===1)re.children=$;else if(1<Me){for(var bt=Array(Me),Ie=0;Ie<Me;Ie++)bt[Ie]=arguments[Ie+2];re.children=bt}if(E&&E.defaultProps)for(ee in Me=E.defaultProps,Me)re[ee]===void 0&&(re[ee]=Me[ee]);return K(E,ce,re)},ue.createRef=function(){return{current:null}},ue.forwardRef=function(E){return{$$typeof:h,render:E}},ue.isValidElement=Q,ue.lazy=function(E){return{$$typeof:x,_payload:{_status:-1,_result:E},_init:ae}},ue.memo=function(E,P){return{$$typeof:p,type:E,compare:P===void 0?null:P}},ue.startTransition=function(E){var P=V.T,$={};V.T=$;try{var ee=E(),re=V.S;re!==null&&re($,ee),typeof ee=="object"&&ee!==null&&typeof ee.then=="function"&&ee.then(X,Z)}catch(ce){Z(ce)}finally{P!==null&&$.types!==null&&(P.types=$.types),V.T=P}},ue.unstable_useCacheRefresh=function(){return V.H.useCacheRefresh()},ue.use=function(E){return V.H.use(E)},ue.useActionState=function(E,P,$){return V.H.useActionState(E,P,$)},ue.useCallback=function(E,P){return V.H.useCallback(E,P)},ue.useContext=function(E){return V.H.useContext(E)},ue.useDebugValue=function(){},ue.useDeferredValue=function(E,P){return V.H.useDeferredValue(E,P)},ue.useEffect=function(E,P){return V.H.useEffect(E,P)},ue.useEffectEvent=function(E){return V.H.useEffectEvent(E)},ue.useId=function(){return V.H.useId()},ue.useImperativeHandle=function(E,P,$){return V.H.useImperativeHandle(E,P,$)},ue.useInsertionEffect=function(E,P){return V.H.useInsertionEffect(E,P)},ue.useLayoutEffect=function(E,P){return V.H.useLayoutEffect(E,P)},ue.useMemo=function(E,P){return V.H.useMemo(E,P)},ue.useOptimistic=function(E,P){return V.H.useOptimistic(E,P)},ue.useReducer=function(E,P,$){return V.H.useReducer(E,P,$)},ue.useRef=function(E){return V.H.useRef(E)},ue.useState=function(E){return V.H.useState(E)},ue.useSyncExternalStore=function(E,P,$){return V.H.useSyncExternalStore(E,P,$)},ue.useTransition=function(){return V.H.useTransition()},ue.version="19.2.0",ue}var Pp;function mu(){return Pp||(Pp=1,Od.exports=uy()),Od.exports}var A=mu();const hy=ry(A);var Rd={exports:{}},Ys={},Ld={exports:{}},Bd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function fy(){return Fp||(Fp=1,(function(n){function t(B,I){var ae=B.length;B.push(I);e:for(;0<ae;){var Z=ae-1>>>1,ne=B[Z];if(0<l(ne,I))B[Z]=I,B[ae]=ne,ae=Z;else break e}}function a(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var I=B[0],ae=B.pop();if(ae!==I){B[0]=ae;e:for(var Z=0,ne=B.length,E=ne>>>1;Z<E;){var P=2*(Z+1)-1,$=B[P],ee=P+1,re=B[ee];if(0>l($,ae))ee<ne&&0>l(re,$)?(B[Z]=re,B[ee]=ae,Z=ee):(B[Z]=$,B[P]=ae,Z=P);else if(ee<ne&&0>l(re,ae))B[Z]=re,B[ee]=ae,Z=ee;else break e}}return I}function l(B,I){var ae=B.sortIndex-I.sortIndex;return ae!==0?ae:B.id-I.id}if(n.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;n.unstable_now=function(){return c.now()}}else{var u=Date,h=u.now();n.unstable_now=function(){return u.now()-h}}var f=[],p=[],x=1,b=null,y=3,j=!1,S=!1,w=!1,_=!1,k=typeof setTimeout=="function"?setTimeout:null,M=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function U(B){for(var I=a(p);I!==null;){if(I.callback===null)s(p);else if(I.startTime<=B)s(p),I.sortIndex=I.expirationTime,t(f,I);else break;I=a(p)}}function L(B){if(w=!1,U(B),!S)if(a(f)!==null)S=!0,X||(X=!0,J());else{var I=a(p);I!==null&&de(L,I.startTime-B)}}var X=!1,V=-1,W=5,K=-1;function ie(){return _?!0:!(n.unstable_now()-K<W)}function Q(){if(_=!1,X){var B=n.unstable_now();K=B;var I=!0;try{e:{S=!1,w&&(w=!1,M(V),V=-1),j=!0;var ae=y;try{t:{for(U(B),b=a(f);b!==null&&!(b.expirationTime>B&&ie());){var Z=b.callback;if(typeof Z=="function"){b.callback=null,y=b.priorityLevel;var ne=Z(b.expirationTime<=B);if(B=n.unstable_now(),typeof ne=="function"){b.callback=ne,U(B),I=!0;break t}b===a(f)&&s(f),U(B)}else s(f);b=a(f)}if(b!==null)I=!0;else{var E=a(p);E!==null&&de(L,E.startTime-B),I=!1}}break e}finally{b=null,y=ae,j=!1}I=void 0}}finally{I?J():X=!1}}}var J;if(typeof D=="function")J=function(){D(Q)};else if(typeof MessageChannel<"u"){var me=new MessageChannel,ke=me.port2;me.port1.onmessage=Q,J=function(){ke.postMessage(null)}}else J=function(){k(Q,0)};function de(B,I){V=k(function(){B(n.unstable_now())},I)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(B){B.callback=null},n.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<B?Math.floor(1e3/B):5},n.unstable_getCurrentPriorityLevel=function(){return y},n.unstable_next=function(B){switch(y){case 1:case 2:case 3:var I=3;break;default:I=y}var ae=y;y=I;try{return B()}finally{y=ae}},n.unstable_requestPaint=function(){_=!0},n.unstable_runWithPriority=function(B,I){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ae=y;y=B;try{return I()}finally{y=ae}},n.unstable_scheduleCallback=function(B,I,ae){var Z=n.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?Z+ae:Z):ae=Z,B){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=ae+ne,B={id:x++,callback:I,priorityLevel:B,startTime:ae,expirationTime:ne,sortIndex:-1},ae>Z?(B.sortIndex=ae,t(p,B),a(f)===null&&B===a(p)&&(w?(M(V),V=-1):w=!0,de(L,ae-Z))):(B.sortIndex=ne,t(f,B),S||j||(S=!0,X||(X=!0,J()))),B},n.unstable_shouldYield=ie,n.unstable_wrapCallback=function(B){var I=y;return function(){var ae=y;y=I;try{return B.apply(this,arguments)}finally{y=ae}}}})(Bd)),Bd}var Xp;function my(){return Xp||(Xp=1,Ld.exports=fy()),Ld.exports}var Hd={exports:{}},ft={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gp;function py(){if(Gp)return ft;Gp=1;var n=mu();function t(f){var p="https://react.dev/errors/"+f;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)p+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+f+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(t(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(f,p,x){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:b==null?null:""+b,children:f,containerInfo:p,implementation:x}}var u=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(f,p){if(f==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return ft.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,ft.createPortal=function(f,p){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return c(f,p,null,x)},ft.flushSync=function(f){var p=u.T,x=s.p;try{if(u.T=null,s.p=2,f)return f()}finally{u.T=p,s.p=x,s.d.f()}},ft.preconnect=function(f,p){typeof f=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(f,p))},ft.prefetchDNS=function(f){typeof f=="string"&&s.d.D(f)},ft.preinit=function(f,p){if(typeof f=="string"&&p&&typeof p.as=="string"){var x=p.as,b=h(x,p.crossOrigin),y=typeof p.integrity=="string"?p.integrity:void 0,j=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;x==="style"?s.d.S(f,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:b,integrity:y,fetchPriority:j}):x==="script"&&s.d.X(f,{crossOrigin:b,integrity:y,fetchPriority:j,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},ft.preinitModule=function(f,p){if(typeof f=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var x=h(p.as,p.crossOrigin);s.d.M(f,{crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(f)},ft.preload=function(f,p){if(typeof f=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var x=p.as,b=h(x,p.crossOrigin);s.d.L(f,x,{crossOrigin:b,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},ft.preloadModule=function(f,p){if(typeof f=="string")if(p){var x=h(p.as,p.crossOrigin);s.d.m(f,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:x,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(f)},ft.requestFormReset=function(f){s.d.r(f)},ft.unstable_batchedUpdates=function(f,p){return f(p)},ft.useFormState=function(f,p,x){return u.H.useFormState(f,p,x)},ft.useFormStatus=function(){return u.H.useHostTransitionStatus()},ft.version="19.2.0",ft}var Wp;function gy(){if(Wp)return Hd.exports;Wp=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(t){console.error(t)}}return n(),Hd.exports=py(),Hd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qp;function xy(){if(Qp)return Ys;Qp=1;var n=my(),t=mu(),a=gy();function s(e){var i="https://react.dev/errors/"+e;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var o=2;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o])}return"Minified React error #"+e+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var i=e,o=e;if(e.alternate)for(;i.return;)i=i.return;else{e=i;do i=e,(i.flags&4098)!==0&&(o=i.return),e=i.return;while(e)}return i.tag===3?o:null}function u(e){if(e.tag===13){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function h(e){if(e.tag===31){var i=e.memoizedState;if(i===null&&(e=e.alternate,e!==null&&(i=e.memoizedState)),i!==null)return i.dehydrated}return null}function f(e){if(c(e)!==e)throw Error(s(188))}function p(e){var i=e.alternate;if(!i){if(i=c(e),i===null)throw Error(s(188));return i!==e?null:e}for(var o=e,d=i;;){var m=o.return;if(m===null)break;var g=m.alternate;if(g===null){if(d=m.return,d!==null){o=d;continue}break}if(m.child===g.child){for(g=m.child;g;){if(g===o)return f(m),e;if(g===d)return f(m),i;g=g.sibling}throw Error(s(188))}if(o.return!==d.return)o=m,d=g;else{for(var v=!1,N=m.child;N;){if(N===o){v=!0,o=m,d=g;break}if(N===d){v=!0,d=m,o=g;break}N=N.sibling}if(!v){for(N=g.child;N;){if(N===o){v=!0,o=g,d=m;break}if(N===d){v=!0,d=g,o=m;break}N=N.sibling}if(!v)throw Error(s(189))}}if(o.alternate!==d)throw Error(s(190))}if(o.tag!==3)throw Error(s(188));return o.stateNode.current===o?e:i}function x(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e;for(e=e.child;e!==null;){if(i=x(e),i!==null)return i;e=e.sibling}return null}var b=Object.assign,y=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),S=Symbol.for("react.portal"),w=Symbol.for("react.fragment"),_=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),M=Symbol.for("react.consumer"),D=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),L=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),K=Symbol.for("react.activity"),ie=Symbol.for("react.memo_cache_sentinel"),Q=Symbol.iterator;function J(e){return e===null||typeof e!="object"?null:(e=Q&&e[Q]||e["@@iterator"],typeof e=="function"?e:null)}var me=Symbol.for("react.client.reference");function ke(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case w:return"Fragment";case k:return"Profiler";case _:return"StrictMode";case L:return"Suspense";case X:return"SuspenseList";case K:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case S:return"Portal";case D:return e.displayName||"Context";case M:return(e._context.displayName||"Context")+".Consumer";case U:var i=e.render;return e=e.displayName,e||(e=i.displayName||i.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case V:return i=e.displayName||null,i!==null?i:ke(e.type)||"Memo";case W:i=e._payload,e=e._init;try{return ke(e(i))}catch{}}return null}var de=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,I=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae={pending:!1,data:null,method:null,action:null},Z=[],ne=-1;function E(e){return{current:e}}function P(e){0>ne||(e.current=Z[ne],Z[ne]=null,ne--)}function $(e,i){ne++,Z[ne]=e.current,e.current=i}var ee=E(null),re=E(null),ce=E(null),Me=E(null);function bt(e,i){switch($(ce,i),$(re,e),$(ee,null),i.nodeType){case 9:case 11:e=(e=i.documentElement)&&(e=e.namespaceURI)?cp(e):0;break;default:if(e=i.tagName,i=i.namespaceURI)i=cp(i),e=dp(i,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}P(ee),$(ee,e)}function Ie(){P(ee),P(re),P(ce)}function Xn(e){e.memoizedState!==null&&$(Me,e);var i=ee.current,o=dp(i,e.type);i!==o&&($(re,e),$(ee,o))}function mo(e){re.current===e&&(P(ee),P(re)),Me.current===e&&(P(Me),Os._currentValue=ae)}var pr,Hu;function ja(e){if(pr===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);pr=i&&i[1]||"",Hu=-1<o.stack.indexOf(`
    at`)?" (<anonymous>)":-1<o.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pr+e+Hu}var gr=!1;function xr(e,i){if(!e||gr)return"";gr=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var d={DetermineComponentFrameRoot:function(){try{if(i){var G=function(){throw Error()};if(Object.defineProperty(G.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(G,[])}catch(Y){var H=Y}Reflect.construct(e,[],G)}else{try{G.call()}catch(Y){H=Y}e.call(G.prototype)}}else{try{throw Error()}catch(Y){H=Y}(G=e())&&typeof G.catch=="function"&&G.catch(function(){})}}catch(Y){if(Y&&H&&typeof Y.stack=="string")return[Y.stack,H.stack]}return[null,null]}};d.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var m=Object.getOwnPropertyDescriptor(d.DetermineComponentFrameRoot,"name");m&&m.configurable&&Object.defineProperty(d.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var g=d.DetermineComponentFrameRoot(),v=g[0],N=g[1];if(v&&N){var C=v.split(`
`),R=N.split(`
`);for(m=d=0;d<C.length&&!C[d].includes("DetermineComponentFrameRoot");)d++;for(;m<R.length&&!R[m].includes("DetermineComponentFrameRoot");)m++;if(d===C.length||m===R.length)for(d=C.length-1,m=R.length-1;1<=d&&0<=m&&C[d]!==R[m];)m--;for(;1<=d&&0<=m;d--,m--)if(C[d]!==R[m]){if(d!==1||m!==1)do if(d--,m--,0>m||C[d]!==R[m]){var q=`
`+C[d].replace(" at new "," at ");return e.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",e.displayName)),q}while(1<=d&&0<=m);break}}}finally{gr=!1,Error.prepareStackTrace=o}return(o=e?e.displayName||e.name:"")?ja(o):""}function Yx(e,i){switch(e.tag){case 26:case 27:case 5:return ja(e.type);case 16:return ja("Lazy");case 13:return e.child!==i&&i!==null?ja("Suspense Fallback"):ja("Suspense");case 19:return ja("SuspenseList");case 0:case 15:return xr(e.type,!1);case 11:return xr(e.type.render,!1);case 1:return xr(e.type,!0);case 31:return ja("Activity");default:return""}}function Yu(e){try{var i="",o=null;do i+=Yx(e,o),o=e,e=e.return;while(e);return i}catch(d){return`
Error generating stack: `+d.message+`
`+d.stack}}var br=Object.prototype.hasOwnProperty,vr=n.unstable_scheduleCallback,yr=n.unstable_cancelCallback,Ux=n.unstable_shouldYield,qx=n.unstable_requestPaint,Et=n.unstable_now,Vx=n.unstable_getCurrentPriorityLevel,Uu=n.unstable_ImmediatePriority,qu=n.unstable_UserBlockingPriority,po=n.unstable_NormalPriority,Px=n.unstable_LowPriority,Vu=n.unstable_IdlePriority,Fx=n.log,Xx=n.unstable_setDisableYieldValue,Gn=null,zt=null;function qi(e){if(typeof Fx=="function"&&Xx(e),zt&&typeof zt.setStrictMode=="function")try{zt.setStrictMode(Gn,e)}catch{}}var At=Math.clz32?Math.clz32:Qx,Gx=Math.log,Wx=Math.LN2;function Qx(e){return e>>>=0,e===0?32:31-(Gx(e)/Wx|0)|0}var go=256,xo=262144,bo=4194304;function wa(e){var i=e&42;if(i!==0)return i;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function vo(e,i,o){var d=e.pendingLanes;if(d===0)return 0;var m=0,g=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var N=d&134217727;return N!==0?(d=N&~g,d!==0?m=wa(d):(v&=N,v!==0?m=wa(v):o||(o=N&~e,o!==0&&(m=wa(o))))):(N=d&~g,N!==0?m=wa(N):v!==0?m=wa(v):o||(o=d&~e,o!==0&&(m=wa(o)))),m===0?0:i!==0&&i!==m&&(i&g)===0&&(g=m&-m,o=i&-i,g>=o||g===32&&(o&4194048)!==0)?i:m}function Wn(e,i){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&i)===0}function Ix(e,i){switch(e){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Pu(){var e=bo;return bo<<=1,(bo&62914560)===0&&(bo=4194304),e}function jr(e){for(var i=[],o=0;31>o;o++)i.push(e);return i}function Qn(e,i){e.pendingLanes|=i,i!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Zx(e,i,o,d,m,g){var v=e.pendingLanes;e.pendingLanes=o,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=o,e.entangledLanes&=o,e.errorRecoveryDisabledLanes&=o,e.shellSuspendCounter=0;var N=e.entanglements,C=e.expirationTimes,R=e.hiddenUpdates;for(o=v&~o;0<o;){var q=31-At(o),G=1<<q;N[q]=0,C[q]=-1;var H=R[q];if(H!==null)for(R[q]=null,q=0;q<H.length;q++){var Y=H[q];Y!==null&&(Y.lane&=-536870913)}o&=~G}d!==0&&Fu(e,d,0),g!==0&&m===0&&e.tag!==0&&(e.suspendedLanes|=g&~(v&~i))}function Fu(e,i,o){e.pendingLanes|=i,e.suspendedLanes&=~i;var d=31-At(i);e.entangledLanes|=i,e.entanglements[d]=e.entanglements[d]|1073741824|o&261930}function Xu(e,i){var o=e.entangledLanes|=i;for(e=e.entanglements;o;){var d=31-At(o),m=1<<d;m&i|e[d]&i&&(e[d]|=i),o&=~m}}function Gu(e,i){var o=i&-i;return o=(o&42)!==0?1:wr(o),(o&(e.suspendedLanes|i))!==0?0:o}function wr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Nr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Wu(){var e=I.p;return e!==0?e:(e=window.event,e===void 0?32:Dp(e.type))}function Qu(e,i){var o=I.p;try{return I.p=e,i()}finally{I.p=o}}var Vi=Math.random().toString(36).slice(2),rt="__reactFiber$"+Vi,yt="__reactProps$"+Vi,Ka="__reactContainer$"+Vi,Sr="__reactEvents$"+Vi,Kx="__reactListeners$"+Vi,$x="__reactHandles$"+Vi,Iu="__reactResources$"+Vi,In="__reactMarker$"+Vi;function _r(e){delete e[rt],delete e[yt],delete e[Sr],delete e[Kx],delete e[$x]}function $a(e){var i=e[rt];if(i)return i;for(var o=e.parentNode;o;){if(i=o[Ka]||o[rt]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(e=xp(e);e!==null;){if(o=e[rt])return o;e=xp(e)}return i}e=o,o=e.parentNode}return null}function Ja(e){if(e=e[rt]||e[Ka]){var i=e.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return e}return null}function Zn(e){var i=e.tag;if(i===5||i===26||i===27||i===6)return e.stateNode;throw Error(s(33))}function en(e){var i=e[Iu];return i||(i=e[Iu]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function st(e){e[In]=!0}var Zu=new Set,Ku={};function Na(e,i){tn(e,i),tn(e+"Capture",i)}function tn(e,i){for(Ku[e]=i,e=0;e<i.length;e++)Zu.add(i[e])}var Jx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$u={},Ju={};function eb(e){return br.call(Ju,e)?!0:br.call($u,e)?!1:Jx.test(e)?Ju[e]=!0:($u[e]=!0,!1)}function yo(e,i,o){if(eb(i))if(o===null)e.removeAttribute(i);else{switch(typeof o){case"undefined":case"function":case"symbol":e.removeAttribute(i);return;case"boolean":var d=i.toLowerCase().slice(0,5);if(d!=="data-"&&d!=="aria-"){e.removeAttribute(i);return}}e.setAttribute(i,""+o)}}function jo(e,i,o){if(o===null)e.removeAttribute(i);else{switch(typeof o){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(i);return}e.setAttribute(i,""+o)}}function ui(e,i,o,d){if(d===null)e.removeAttribute(o);else{switch(typeof d){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(o);return}e.setAttributeNS(i,o,""+d)}}function Ut(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function eh(e){var i=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function tb(e,i,o){var d=Object.getOwnPropertyDescriptor(e.constructor.prototype,i);if(!e.hasOwnProperty(i)&&typeof d<"u"&&typeof d.get=="function"&&typeof d.set=="function"){var m=d.get,g=d.set;return Object.defineProperty(e,i,{configurable:!0,get:function(){return m.call(this)},set:function(v){o=""+v,g.call(this,v)}}),Object.defineProperty(e,i,{enumerable:d.enumerable}),{getValue:function(){return o},setValue:function(v){o=""+v},stopTracking:function(){e._valueTracker=null,delete e[i]}}}}function kr(e){if(!e._valueTracker){var i=eh(e)?"checked":"value";e._valueTracker=tb(e,i,""+e[i])}}function th(e){if(!e)return!1;var i=e._valueTracker;if(!i)return!0;var o=i.getValue(),d="";return e&&(d=eh(e)?e.checked?"true":"false":e.value),e=d,e!==o?(i.setValue(e),!0):!1}function wo(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ib=/[\n"\\]/g;function qt(e){return e.replace(ib,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function Cr(e,i,o,d,m,g,v,N){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),i!=null?v==="number"?(i===0&&e.value===""||e.value!=i)&&(e.value=""+Ut(i)):e.value!==""+Ut(i)&&(e.value=""+Ut(i)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),i!=null?Mr(e,v,Ut(i)):o!=null?Mr(e,v,Ut(o)):d!=null&&e.removeAttribute("value"),m==null&&g!=null&&(e.defaultChecked=!!g),m!=null&&(e.checked=m&&typeof m!="function"&&typeof m!="symbol"),N!=null&&typeof N!="function"&&typeof N!="symbol"&&typeof N!="boolean"?e.name=""+Ut(N):e.removeAttribute("name")}function ih(e,i,o,d,m,g,v,N){if(g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(e.type=g),i!=null||o!=null){if(!(g!=="submit"&&g!=="reset"||i!=null)){kr(e);return}o=o!=null?""+Ut(o):"",i=i!=null?""+Ut(i):o,N||i===e.value||(e.value=i),e.defaultValue=i}d=d??m,d=typeof d!="function"&&typeof d!="symbol"&&!!d,e.checked=N?e.checked:!!d,e.defaultChecked=!!d,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),kr(e)}function Mr(e,i,o){i==="number"&&wo(e.ownerDocument)===e||e.defaultValue===""+o||(e.defaultValue=""+o)}function an(e,i,o,d){if(e=e.options,i){i={};for(var m=0;m<o.length;m++)i["$"+o[m]]=!0;for(o=0;o<e.length;o++)m=i.hasOwnProperty("$"+e[o].value),e[o].selected!==m&&(e[o].selected=m),m&&d&&(e[o].defaultSelected=!0)}else{for(o=""+Ut(o),i=null,m=0;m<e.length;m++){if(e[m].value===o){e[m].selected=!0,d&&(e[m].defaultSelected=!0);return}i!==null||e[m].disabled||(i=e[m])}i!==null&&(i.selected=!0)}}function ah(e,i,o){if(i!=null&&(i=""+Ut(i),i!==e.value&&(e.value=i),o==null)){e.defaultValue!==i&&(e.defaultValue=i);return}e.defaultValue=o!=null?""+Ut(o):""}function nh(e,i,o,d){if(i==null){if(d!=null){if(o!=null)throw Error(s(92));if(de(d)){if(1<d.length)throw Error(s(93));d=d[0]}o=d}o==null&&(o=""),i=o}o=Ut(i),e.defaultValue=o,d=e.textContent,d===o&&d!==""&&d!==null&&(e.value=d),kr(e)}function nn(e,i){if(i){var o=e.firstChild;if(o&&o===e.lastChild&&o.nodeType===3){o.nodeValue=i;return}}e.textContent=i}var ab=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function sh(e,i,o){var d=i.indexOf("--")===0;o==null||typeof o=="boolean"||o===""?d?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="":d?e.setProperty(i,o):typeof o!="number"||o===0||ab.has(i)?i==="float"?e.cssFloat=o:e[i]=(""+o).trim():e[i]=o+"px"}function oh(e,i,o){if(i!=null&&typeof i!="object")throw Error(s(62));if(e=e.style,o!=null){for(var d in o)!o.hasOwnProperty(d)||i!=null&&i.hasOwnProperty(d)||(d.indexOf("--")===0?e.setProperty(d,""):d==="float"?e.cssFloat="":e[d]="");for(var m in i)d=i[m],i.hasOwnProperty(m)&&o[m]!==d&&sh(e,m,d)}else for(var g in i)i.hasOwnProperty(g)&&sh(e,g,i[g])}function Er(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),sb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function No(e){return sb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function hi(){}var zr=null;function Ar(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var sn=null,on=null;function lh(e){var i=Ja(e);if(i&&(e=i.stateNode)){var o=e[yt]||null;e:switch(e=i.stateNode,i.type){case"input":if(Cr(e,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name),i=o.name,o.type==="radio"&&i!=null){for(o=e;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll('input[name="'+qt(""+i)+'"][type="radio"]'),i=0;i<o.length;i++){var d=o[i];if(d!==e&&d.form===e.form){var m=d[yt]||null;if(!m)throw Error(s(90));Cr(d,m.value,m.defaultValue,m.defaultValue,m.checked,m.defaultChecked,m.type,m.name)}}for(i=0;i<o.length;i++)d=o[i],d.form===e.form&&th(d)}break e;case"textarea":ah(e,o.value,o.defaultValue);break e;case"select":i=o.value,i!=null&&an(e,!!o.multiple,i,!1)}}}var Tr=!1;function rh(e,i,o){if(Tr)return e(i,o);Tr=!0;try{var d=e(i);return d}finally{if(Tr=!1,(sn!==null||on!==null)&&(dl(),sn&&(i=sn,e=on,on=sn=null,lh(i),e)))for(i=0;i<e.length;i++)lh(e[i])}}function Kn(e,i){var o=e.stateNode;if(o===null)return null;var d=o[yt]||null;if(d===null)return null;o=d[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(e=e.type,d=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!d;break e;default:e=!1}if(e)return null;if(o&&typeof o!="function")throw Error(s(231,i,typeof o));return o}var fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Dr=!1;if(fi)try{var $n={};Object.defineProperty($n,"passive",{get:function(){Dr=!0}}),window.addEventListener("test",$n,$n),window.removeEventListener("test",$n,$n)}catch{Dr=!1}var Pi=null,Or=null,So=null;function ch(){if(So)return So;var e,i=Or,o=i.length,d,m="value"in Pi?Pi.value:Pi.textContent,g=m.length;for(e=0;e<o&&i[e]===m[e];e++);var v=o-e;for(d=1;d<=v&&i[o-d]===m[g-d];d++);return So=m.slice(e,1<d?1-d:void 0)}function _o(e){var i=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&i===13&&(e=13)):e=i,e===10&&(e=13),32<=e||e===13?e:0}function ko(){return!0}function dh(){return!1}function jt(e){function i(o,d,m,g,v){this._reactName=o,this._targetInst=m,this.type=d,this.nativeEvent=g,this.target=v,this.currentTarget=null;for(var N in e)e.hasOwnProperty(N)&&(o=e[N],this[N]=o?o(g):g[N]);return this.isDefaultPrevented=(g.defaultPrevented!=null?g.defaultPrevented:g.returnValue===!1)?ko:dh,this.isPropagationStopped=dh,this}return b(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ko)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ko)},persist:function(){},isPersistent:ko}),i}var Sa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Co=jt(Sa),Jn=b({},Sa,{view:0,detail:0}),ob=jt(Jn),Rr,Lr,es,Mo=b({},Jn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==es&&(es&&e.type==="mousemove"?(Rr=e.screenX-es.screenX,Lr=e.screenY-es.screenY):Lr=Rr=0,es=e),Rr)},movementY:function(e){return"movementY"in e?e.movementY:Lr}}),uh=jt(Mo),lb=b({},Mo,{dataTransfer:0}),rb=jt(lb),cb=b({},Jn,{relatedTarget:0}),Br=jt(cb),db=b({},Sa,{animationName:0,elapsedTime:0,pseudoElement:0}),ub=jt(db),hb=b({},Sa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fb=jt(hb),mb=b({},Sa,{data:0}),hh=jt(mb),pb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function bb(e){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(e):(e=xb[e])?!!i[e]:!1}function Hr(){return bb}var vb=b({},Jn,{key:function(e){if(e.key){var i=pb[e.key]||e.key;if(i!=="Unidentified")return i}return e.type==="keypress"?(e=_o(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?gb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hr,charCode:function(e){return e.type==="keypress"?_o(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?_o(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yb=jt(vb),jb=b({},Mo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),fh=jt(jb),wb=b({},Jn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hr}),Nb=jt(wb),Sb=b({},Sa,{propertyName:0,elapsedTime:0,pseudoElement:0}),_b=jt(Sb),kb=b({},Mo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Cb=jt(kb),Mb=b({},Sa,{newState:0,oldState:0}),Eb=jt(Mb),zb=[9,13,27,32],Yr=fi&&"CompositionEvent"in window,ts=null;fi&&"documentMode"in document&&(ts=document.documentMode);var Ab=fi&&"TextEvent"in window&&!ts,mh=fi&&(!Yr||ts&&8<ts&&11>=ts),ph=" ",gh=!1;function xh(e,i){switch(e){case"keyup":return zb.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ln=!1;function Tb(e,i){switch(e){case"compositionend":return bh(i);case"keypress":return i.which!==32?null:(gh=!0,ph);case"textInput":return e=i.data,e===ph&&gh?null:e;default:return null}}function Db(e,i){if(ln)return e==="compositionend"||!Yr&&xh(e,i)?(e=ch(),So=Or=Pi=null,ln=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return mh&&i.locale!=="ko"?null:i.data;default:return null}}var Ob={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function vh(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i==="input"?!!Ob[e.type]:i==="textarea"}function yh(e,i,o,d){sn?on?on.push(d):on=[d]:sn=d,i=xl(i,"onChange"),0<i.length&&(o=new Co("onChange","change",null,o,d),e.push({event:o,listeners:i}))}var is=null,as=null;function Rb(e){ap(e,0)}function Eo(e){var i=Zn(e);if(th(i))return e}function jh(e,i){if(e==="change")return i}var wh=!1;if(fi){var Ur;if(fi){var qr="oninput"in document;if(!qr){var Nh=document.createElement("div");Nh.setAttribute("oninput","return;"),qr=typeof Nh.oninput=="function"}Ur=qr}else Ur=!1;wh=Ur&&(!document.documentMode||9<document.documentMode)}function Sh(){is&&(is.detachEvent("onpropertychange",_h),as=is=null)}function _h(e){if(e.propertyName==="value"&&Eo(as)){var i=[];yh(i,as,e,Ar(e)),rh(Rb,i)}}function Lb(e,i,o){e==="focusin"?(Sh(),is=i,as=o,is.attachEvent("onpropertychange",_h)):e==="focusout"&&Sh()}function Bb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Eo(as)}function Hb(e,i){if(e==="click")return Eo(i)}function Yb(e,i){if(e==="input"||e==="change")return Eo(i)}function Ub(e,i){return e===i&&(e!==0||1/e===1/i)||e!==e&&i!==i}var Tt=typeof Object.is=="function"?Object.is:Ub;function ns(e,i){if(Tt(e,i))return!0;if(typeof e!="object"||e===null||typeof i!="object"||i===null)return!1;var o=Object.keys(e),d=Object.keys(i);if(o.length!==d.length)return!1;for(d=0;d<o.length;d++){var m=o[d];if(!br.call(i,m)||!Tt(e[m],i[m]))return!1}return!0}function kh(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ch(e,i){var o=kh(e);e=0;for(var d;o;){if(o.nodeType===3){if(d=e+o.textContent.length,e<=i&&d>=i)return{node:o,offset:i-e};e=d}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=kh(o)}}function Mh(e,i){return e&&i?e===i?!0:e&&e.nodeType===3?!1:i&&i.nodeType===3?Mh(e,i.parentNode):"contains"in e?e.contains(i):e.compareDocumentPosition?!!(e.compareDocumentPosition(i)&16):!1:!1}function Eh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var i=wo(e.document);i instanceof e.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)e=i.contentWindow;else break;i=wo(e.document)}return i}function Vr(e){var i=e&&e.nodeName&&e.nodeName.toLowerCase();return i&&(i==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||i==="textarea"||e.contentEditable==="true")}var qb=fi&&"documentMode"in document&&11>=document.documentMode,rn=null,Pr=null,ss=null,Fr=!1;function zh(e,i,o){var d=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Fr||rn==null||rn!==wo(d)||(d=rn,"selectionStart"in d&&Vr(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),ss&&ns(ss,d)||(ss=d,d=xl(Pr,"onSelect"),0<d.length&&(i=new Co("onSelect","select",null,i,o),e.push({event:i,listeners:d}),i.target=rn)))}function _a(e,i){var o={};return o[e.toLowerCase()]=i.toLowerCase(),o["Webkit"+e]="webkit"+i,o["Moz"+e]="moz"+i,o}var cn={animationend:_a("Animation","AnimationEnd"),animationiteration:_a("Animation","AnimationIteration"),animationstart:_a("Animation","AnimationStart"),transitionrun:_a("Transition","TransitionRun"),transitionstart:_a("Transition","TransitionStart"),transitioncancel:_a("Transition","TransitionCancel"),transitionend:_a("Transition","TransitionEnd")},Xr={},Ah={};fi&&(Ah=document.createElement("div").style,"AnimationEvent"in window||(delete cn.animationend.animation,delete cn.animationiteration.animation,delete cn.animationstart.animation),"TransitionEvent"in window||delete cn.transitionend.transition);function ka(e){if(Xr[e])return Xr[e];if(!cn[e])return e;var i=cn[e],o;for(o in i)if(i.hasOwnProperty(o)&&o in Ah)return Xr[e]=i[o];return e}var Th=ka("animationend"),Dh=ka("animationiteration"),Oh=ka("animationstart"),Vb=ka("transitionrun"),Pb=ka("transitionstart"),Fb=ka("transitioncancel"),Rh=ka("transitionend"),Lh=new Map,Gr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Gr.push("scrollEnd");function Kt(e,i){Lh.set(e,i),Na(i,[e])}var zo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Vt=[],dn=0,Wr=0;function Ao(){for(var e=dn,i=Wr=dn=0;i<e;){var o=Vt[i];Vt[i++]=null;var d=Vt[i];Vt[i++]=null;var m=Vt[i];Vt[i++]=null;var g=Vt[i];if(Vt[i++]=null,d!==null&&m!==null){var v=d.pending;v===null?m.next=m:(m.next=v.next,v.next=m),d.pending=m}g!==0&&Bh(o,m,g)}}function To(e,i,o,d){Vt[dn++]=e,Vt[dn++]=i,Vt[dn++]=o,Vt[dn++]=d,Wr|=d,e.lanes|=d,e=e.alternate,e!==null&&(e.lanes|=d)}function Qr(e,i,o,d){return To(e,i,o,d),Do(e)}function Ca(e,i){return To(e,null,null,i),Do(e)}function Bh(e,i,o){e.lanes|=o;var d=e.alternate;d!==null&&(d.lanes|=o);for(var m=!1,g=e.return;g!==null;)g.childLanes|=o,d=g.alternate,d!==null&&(d.childLanes|=o),g.tag===22&&(e=g.stateNode,e===null||e._visibility&1||(m=!0)),e=g,g=g.return;return e.tag===3?(g=e.stateNode,m&&i!==null&&(m=31-At(o),e=g.hiddenUpdates,d=e[m],d===null?e[m]=[i]:d.push(i),i.lane=o|536870912),g):null}function Do(e){if(50<Cs)throw Cs=0,ad=null,Error(s(185));for(var i=e.return;i!==null;)e=i,i=e.return;return e.tag===3?e.stateNode:null}var un={};function Xb(e,i,o,d){this.tag=e,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Dt(e,i,o,d){return new Xb(e,i,o,d)}function Ir(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mi(e,i){var o=e.alternate;return o===null?(o=Dt(e.tag,i,e.key,e.mode),o.elementType=e.elementType,o.type=e.type,o.stateNode=e.stateNode,o.alternate=e,e.alternate=o):(o.pendingProps=i,o.type=e.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=e.flags&65011712,o.childLanes=e.childLanes,o.lanes=e.lanes,o.child=e.child,o.memoizedProps=e.memoizedProps,o.memoizedState=e.memoizedState,o.updateQueue=e.updateQueue,i=e.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=e.sibling,o.index=e.index,o.ref=e.ref,o.refCleanup=e.refCleanup,o}function Hh(e,i){e.flags&=65011714;var o=e.alternate;return o===null?(e.childLanes=0,e.lanes=i,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=o.childLanes,e.lanes=o.lanes,e.child=o.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=o.memoizedProps,e.memoizedState=o.memoizedState,e.updateQueue=o.updateQueue,e.type=o.type,i=o.dependencies,e.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),e}function Oo(e,i,o,d,m,g){var v=0;if(d=e,typeof e=="function")Ir(e)&&(v=1);else if(typeof e=="string")v=Zv(e,o,ee.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case K:return e=Dt(31,o,i,m),e.elementType=K,e.lanes=g,e;case w:return Ma(o.children,m,g,i);case _:v=8,m|=24;break;case k:return e=Dt(12,o,i,m|2),e.elementType=k,e.lanes=g,e;case L:return e=Dt(13,o,i,m),e.elementType=L,e.lanes=g,e;case X:return e=Dt(19,o,i,m),e.elementType=X,e.lanes=g,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:v=10;break e;case M:v=9;break e;case U:v=11;break e;case V:v=14;break e;case W:v=16,d=null;break e}v=29,o=Error(s(130,e===null?"null":typeof e,"")),d=null}return i=Dt(v,o,i,m),i.elementType=e,i.type=d,i.lanes=g,i}function Ma(e,i,o,d){return e=Dt(7,e,d,i),e.lanes=o,e}function Zr(e,i,o){return e=Dt(6,e,null,i),e.lanes=o,e}function Yh(e){var i=Dt(18,null,null,0);return i.stateNode=e,i}function Kr(e,i,o){return i=Dt(4,e.children!==null?e.children:[],e.key,i),i.lanes=o,i.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},i}var Uh=new WeakMap;function Pt(e,i){if(typeof e=="object"&&e!==null){var o=Uh.get(e);return o!==void 0?o:(i={value:e,source:i,stack:Yu(i)},Uh.set(e,i),i)}return{value:e,source:i,stack:Yu(i)}}var hn=[],fn=0,Ro=null,os=0,Ft=[],Xt=0,Fi=null,ti=1,ii="";function pi(e,i){hn[fn++]=os,hn[fn++]=Ro,Ro=e,os=i}function qh(e,i,o){Ft[Xt++]=ti,Ft[Xt++]=ii,Ft[Xt++]=Fi,Fi=e;var d=ti;e=ii;var m=32-At(d)-1;d&=~(1<<m),o+=1;var g=32-At(i)+m;if(30<g){var v=m-m%5;g=(d&(1<<v)-1).toString(32),d>>=v,m-=v,ti=1<<32-At(i)+m|o<<m|d,ii=g+e}else ti=1<<g|o<<m|d,ii=e}function $r(e){e.return!==null&&(pi(e,1),qh(e,1,0))}function Jr(e){for(;e===Ro;)Ro=hn[--fn],hn[fn]=null,os=hn[--fn],hn[fn]=null;for(;e===Fi;)Fi=Ft[--Xt],Ft[Xt]=null,ii=Ft[--Xt],Ft[Xt]=null,ti=Ft[--Xt],Ft[Xt]=null}function Vh(e,i){Ft[Xt++]=ti,Ft[Xt++]=ii,Ft[Xt++]=Fi,ti=i.id,ii=i.overflow,Fi=e}var ct=null,Ye=null,we=!1,Xi=null,Gt=!1,ec=Error(s(519));function Gi(e){var i=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ls(Pt(i,e)),ec}function Ph(e){var i=e.stateNode,o=e.type,d=e.memoizedProps;switch(i[rt]=e,i[yt]=d,o){case"dialog":xe("cancel",i),xe("close",i);break;case"iframe":case"object":case"embed":xe("load",i);break;case"video":case"audio":for(o=0;o<Es.length;o++)xe(Es[o],i);break;case"source":xe("error",i);break;case"img":case"image":case"link":xe("error",i),xe("load",i);break;case"details":xe("toggle",i);break;case"input":xe("invalid",i),ih(i,d.value,d.defaultValue,d.checked,d.defaultChecked,d.type,d.name,!0);break;case"select":xe("invalid",i);break;case"textarea":xe("invalid",i),nh(i,d.value,d.defaultValue,d.children)}o=d.children,typeof o!="string"&&typeof o!="number"&&typeof o!="bigint"||i.textContent===""+o||d.suppressHydrationWarning===!0||lp(i.textContent,o)?(d.popover!=null&&(xe("beforetoggle",i),xe("toggle",i)),d.onScroll!=null&&xe("scroll",i),d.onScrollEnd!=null&&xe("scrollend",i),d.onClick!=null&&(i.onclick=hi),i=!0):i=!1,i||Gi(e,!0)}function Fh(e){for(ct=e.return;ct;)switch(ct.tag){case 5:case 31:case 13:Gt=!1;return;case 27:case 3:Gt=!0;return;default:ct=ct.return}}function mn(e){if(e!==ct)return!1;if(!we)return Fh(e),we=!0,!1;var i=e.tag,o;if((o=i!==3&&i!==27)&&((o=i===5)&&(o=e.type,o=!(o!=="form"&&o!=="button")||bd(e.type,e.memoizedProps)),o=!o),o&&Ye&&Gi(e),Fh(e),i===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ye=gp(e)}else if(i===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Ye=gp(e)}else i===27?(i=Ye,oa(e.type)?(e=Nd,Nd=null,Ye=e):Ye=i):Ye=ct?Qt(e.stateNode.nextSibling):null;return!0}function Ea(){Ye=ct=null,we=!1}function tc(){var e=Xi;return e!==null&&(_t===null?_t=e:_t.push.apply(_t,e),Xi=null),e}function ls(e){Xi===null?Xi=[e]:Xi.push(e)}var ic=E(null),za=null,gi=null;function Wi(e,i,o){$(ic,i._currentValue),i._currentValue=o}function xi(e){e._currentValue=ic.current,P(ic)}function ac(e,i,o){for(;e!==null;){var d=e.alternate;if((e.childLanes&i)!==i?(e.childLanes|=i,d!==null&&(d.childLanes|=i)):d!==null&&(d.childLanes&i)!==i&&(d.childLanes|=i),e===o)break;e=e.return}}function nc(e,i,o,d){var m=e.child;for(m!==null&&(m.return=e);m!==null;){var g=m.dependencies;if(g!==null){var v=m.child;g=g.firstContext;e:for(;g!==null;){var N=g;g=m;for(var C=0;C<i.length;C++)if(N.context===i[C]){g.lanes|=o,N=g.alternate,N!==null&&(N.lanes|=o),ac(g.return,o,e),d||(v=null);break e}g=N.next}}else if(m.tag===18){if(v=m.return,v===null)throw Error(s(341));v.lanes|=o,g=v.alternate,g!==null&&(g.lanes|=o),ac(v,o,e),v=null}else v=m.child;if(v!==null)v.return=m;else for(v=m;v!==null;){if(v===e){v=null;break}if(m=v.sibling,m!==null){m.return=v.return,v=m;break}v=v.return}m=v}}function pn(e,i,o,d){e=null;for(var m=i,g=!1;m!==null;){if(!g){if((m.flags&524288)!==0)g=!0;else if((m.flags&262144)!==0)break}if(m.tag===10){var v=m.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var N=m.type;Tt(m.pendingProps.value,v.value)||(e!==null?e.push(N):e=[N])}}else if(m===Me.current){if(v=m.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==m.memoizedState.memoizedState&&(e!==null?e.push(Os):e=[Os])}m=m.return}e!==null&&nc(i,e,o,d),i.flags|=262144}function Lo(e){for(e=e.firstContext;e!==null;){if(!Tt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Aa(e){za=e,gi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function dt(e){return Xh(za,e)}function Bo(e,i){return za===null&&Aa(e),Xh(e,i)}function Xh(e,i){var o=i._currentValue;if(i={context:i,memoizedValue:o,next:null},gi===null){if(e===null)throw Error(s(308));gi=i,e.dependencies={lanes:0,firstContext:i},e.flags|=524288}else gi=gi.next=i;return o}var Gb=typeof AbortController<"u"?AbortController:function(){var e=[],i=this.signal={aborted:!1,addEventListener:function(o,d){e.push(d)}};this.abort=function(){i.aborted=!0,e.forEach(function(o){return o()})}},Wb=n.unstable_scheduleCallback,Qb=n.unstable_NormalPriority,Je={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sc(){return{controller:new Gb,data:new Map,refCount:0}}function rs(e){e.refCount--,e.refCount===0&&Wb(Qb,function(){e.controller.abort()})}var cs=null,oc=0,gn=0,xn=null;function Ib(e,i){if(cs===null){var o=cs=[];oc=0,gn=cd(),xn={status:"pending",value:void 0,then:function(d){o.push(d)}}}return oc++,i.then(Gh,Gh),i}function Gh(){if(--oc===0&&cs!==null){xn!==null&&(xn.status="fulfilled");var e=cs;cs=null,gn=0,xn=null;for(var i=0;i<e.length;i++)(0,e[i])()}}function Zb(e,i){var o=[],d={status:"pending",value:null,reason:null,then:function(m){o.push(m)}};return e.then(function(){d.status="fulfilled",d.value=i;for(var m=0;m<o.length;m++)(0,o[m])(i)},function(m){for(d.status="rejected",d.reason=m,m=0;m<o.length;m++)(0,o[m])(void 0)}),d}var Wh=B.S;B.S=function(e,i){Am=Et(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&Ib(e,i),Wh!==null&&Wh(e,i)};var Ta=E(null);function lc(){var e=Ta.current;return e!==null?e:Le.pooledCache}function Ho(e,i){i===null?$(Ta,Ta.current):$(Ta,i.pool)}function Qh(){var e=lc();return e===null?null:{parent:Je._currentValue,pool:e}}var bn=Error(s(460)),rc=Error(s(474)),Yo=Error(s(542)),Uo={then:function(){}};function Ih(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Zh(e,i,o){switch(o=e[o],o===void 0?e.push(i):o!==i&&(i.then(hi,hi),i=o),i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,$h(e),e;default:if(typeof i.status=="string")i.then(hi,hi);else{if(e=Le,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=i,e.status="pending",e.then(function(d){if(i.status==="pending"){var m=i;m.status="fulfilled",m.value=d}},function(d){if(i.status==="pending"){var m=i;m.status="rejected",m.reason=d}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw e=i.reason,$h(e),e}throw Oa=i,bn}}function Da(e){try{var i=e._init;return i(e._payload)}catch(o){throw o!==null&&typeof o=="object"&&typeof o.then=="function"?(Oa=o,bn):o}}var Oa=null;function Kh(){if(Oa===null)throw Error(s(459));var e=Oa;return Oa=null,e}function $h(e){if(e===bn||e===Yo)throw Error(s(483))}var vn=null,ds=0;function qo(e){var i=ds;return ds+=1,vn===null&&(vn=[]),Zh(vn,e,i)}function us(e,i){i=i.props.ref,e.ref=i!==void 0?i:null}function Vo(e,i){throw i.$$typeof===y?Error(s(525)):(e=Object.prototype.toString.call(i),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":e)))}function Jh(e){function i(T,z){if(e){var O=T.deletions;O===null?(T.deletions=[z],T.flags|=16):O.push(z)}}function o(T,z){if(!e)return null;for(;z!==null;)i(T,z),z=z.sibling;return null}function d(T){for(var z=new Map;T!==null;)T.key!==null?z.set(T.key,T):z.set(T.index,T),T=T.sibling;return z}function m(T,z){return T=mi(T,z),T.index=0,T.sibling=null,T}function g(T,z,O){return T.index=O,e?(O=T.alternate,O!==null?(O=O.index,O<z?(T.flags|=67108866,z):O):(T.flags|=67108866,z)):(T.flags|=1048576,z)}function v(T){return e&&T.alternate===null&&(T.flags|=67108866),T}function N(T,z,O,F){return z===null||z.tag!==6?(z=Zr(O,T.mode,F),z.return=T,z):(z=m(z,O),z.return=T,z)}function C(T,z,O,F){var oe=O.type;return oe===w?q(T,z,O.props.children,F,O.key):z!==null&&(z.elementType===oe||typeof oe=="object"&&oe!==null&&oe.$$typeof===W&&Da(oe)===z.type)?(z=m(z,O.props),us(z,O),z.return=T,z):(z=Oo(O.type,O.key,O.props,null,T.mode,F),us(z,O),z.return=T,z)}function R(T,z,O,F){return z===null||z.tag!==4||z.stateNode.containerInfo!==O.containerInfo||z.stateNode.implementation!==O.implementation?(z=Kr(O,T.mode,F),z.return=T,z):(z=m(z,O.children||[]),z.return=T,z)}function q(T,z,O,F,oe){return z===null||z.tag!==7?(z=Ma(O,T.mode,F,oe),z.return=T,z):(z=m(z,O),z.return=T,z)}function G(T,z,O){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=Zr(""+z,T.mode,O),z.return=T,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case j:return O=Oo(z.type,z.key,z.props,null,T.mode,O),us(O,z),O.return=T,O;case S:return z=Kr(z,T.mode,O),z.return=T,z;case W:return z=Da(z),G(T,z,O)}if(de(z)||J(z))return z=Ma(z,T.mode,O,null),z.return=T,z;if(typeof z.then=="function")return G(T,qo(z),O);if(z.$$typeof===D)return G(T,Bo(T,z),O);Vo(T,z)}return null}function H(T,z,O,F){var oe=z!==null?z.key:null;if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return oe!==null?null:N(T,z,""+O,F);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case j:return O.key===oe?C(T,z,O,F):null;case S:return O.key===oe?R(T,z,O,F):null;case W:return O=Da(O),H(T,z,O,F)}if(de(O)||J(O))return oe!==null?null:q(T,z,O,F,null);if(typeof O.then=="function")return H(T,z,qo(O),F);if(O.$$typeof===D)return H(T,z,Bo(T,O),F);Vo(T,O)}return null}function Y(T,z,O,F,oe){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return T=T.get(O)||null,N(z,T,""+F,oe);if(typeof F=="object"&&F!==null){switch(F.$$typeof){case j:return T=T.get(F.key===null?O:F.key)||null,C(z,T,F,oe);case S:return T=T.get(F.key===null?O:F.key)||null,R(z,T,F,oe);case W:return F=Da(F),Y(T,z,O,F,oe)}if(de(F)||J(F))return T=T.get(O)||null,q(z,T,F,oe,null);if(typeof F.then=="function")return Y(T,z,O,qo(F),oe);if(F.$$typeof===D)return Y(T,z,O,Bo(z,F),oe);Vo(z,F)}return null}function te(T,z,O,F){for(var oe=null,Ne=null,se=z,pe=z=0,ye=null;se!==null&&pe<O.length;pe++){se.index>pe?(ye=se,se=null):ye=se.sibling;var Se=H(T,se,O[pe],F);if(Se===null){se===null&&(se=ye);break}e&&se&&Se.alternate===null&&i(T,se),z=g(Se,z,pe),Ne===null?oe=Se:Ne.sibling=Se,Ne=Se,se=ye}if(pe===O.length)return o(T,se),we&&pi(T,pe),oe;if(se===null){for(;pe<O.length;pe++)se=G(T,O[pe],F),se!==null&&(z=g(se,z,pe),Ne===null?oe=se:Ne.sibling=se,Ne=se);return we&&pi(T,pe),oe}for(se=d(se);pe<O.length;pe++)ye=Y(se,T,pe,O[pe],F),ye!==null&&(e&&ye.alternate!==null&&se.delete(ye.key===null?pe:ye.key),z=g(ye,z,pe),Ne===null?oe=ye:Ne.sibling=ye,Ne=ye);return e&&se.forEach(function(ua){return i(T,ua)}),we&&pi(T,pe),oe}function le(T,z,O,F){if(O==null)throw Error(s(151));for(var oe=null,Ne=null,se=z,pe=z=0,ye=null,Se=O.next();se!==null&&!Se.done;pe++,Se=O.next()){se.index>pe?(ye=se,se=null):ye=se.sibling;var ua=H(T,se,Se.value,F);if(ua===null){se===null&&(se=ye);break}e&&se&&ua.alternate===null&&i(T,se),z=g(ua,z,pe),Ne===null?oe=ua:Ne.sibling=ua,Ne=ua,se=ye}if(Se.done)return o(T,se),we&&pi(T,pe),oe;if(se===null){for(;!Se.done;pe++,Se=O.next())Se=G(T,Se.value,F),Se!==null&&(z=g(Se,z,pe),Ne===null?oe=Se:Ne.sibling=Se,Ne=Se);return we&&pi(T,pe),oe}for(se=d(se);!Se.done;pe++,Se=O.next())Se=Y(se,T,pe,Se.value,F),Se!==null&&(e&&Se.alternate!==null&&se.delete(Se.key===null?pe:Se.key),z=g(Se,z,pe),Ne===null?oe=Se:Ne.sibling=Se,Ne=Se);return e&&se.forEach(function(ly){return i(T,ly)}),we&&pi(T,pe),oe}function Oe(T,z,O,F){if(typeof O=="object"&&O!==null&&O.type===w&&O.key===null&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case j:e:{for(var oe=O.key;z!==null;){if(z.key===oe){if(oe=O.type,oe===w){if(z.tag===7){o(T,z.sibling),F=m(z,O.props.children),F.return=T,T=F;break e}}else if(z.elementType===oe||typeof oe=="object"&&oe!==null&&oe.$$typeof===W&&Da(oe)===z.type){o(T,z.sibling),F=m(z,O.props),us(F,O),F.return=T,T=F;break e}o(T,z);break}else i(T,z);z=z.sibling}O.type===w?(F=Ma(O.props.children,T.mode,F,O.key),F.return=T,T=F):(F=Oo(O.type,O.key,O.props,null,T.mode,F),us(F,O),F.return=T,T=F)}return v(T);case S:e:{for(oe=O.key;z!==null;){if(z.key===oe)if(z.tag===4&&z.stateNode.containerInfo===O.containerInfo&&z.stateNode.implementation===O.implementation){o(T,z.sibling),F=m(z,O.children||[]),F.return=T,T=F;break e}else{o(T,z);break}else i(T,z);z=z.sibling}F=Kr(O,T.mode,F),F.return=T,T=F}return v(T);case W:return O=Da(O),Oe(T,z,O,F)}if(de(O))return te(T,z,O,F);if(J(O)){if(oe=J(O),typeof oe!="function")throw Error(s(150));return O=oe.call(O),le(T,z,O,F)}if(typeof O.then=="function")return Oe(T,z,qo(O),F);if(O.$$typeof===D)return Oe(T,z,Bo(T,O),F);Vo(T,O)}return typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint"?(O=""+O,z!==null&&z.tag===6?(o(T,z.sibling),F=m(z,O),F.return=T,T=F):(o(T,z),F=Zr(O,T.mode,F),F.return=T,T=F),v(T)):o(T,z)}return function(T,z,O,F){try{ds=0;var oe=Oe(T,z,O,F);return vn=null,oe}catch(se){if(se===bn||se===Yo)throw se;var Ne=Dt(29,se,null,T.mode);return Ne.lanes=F,Ne.return=T,Ne}finally{}}}var Ra=Jh(!0),ef=Jh(!1),Qi=!1;function cc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function dc(e,i){e=e.updateQueue,i.updateQueue===e&&(i.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ii(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Zi(e,i,o){var d=e.updateQueue;if(d===null)return null;if(d=d.shared,(Ce&2)!==0){var m=d.pending;return m===null?i.next=i:(i.next=m.next,m.next=i),d.pending=i,i=Do(e),Bh(e,null,o),i}return To(e,d,i,o),Do(e)}function hs(e,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194048)!==0)){var d=i.lanes;d&=e.pendingLanes,o|=d,i.lanes=o,Xu(e,o)}}function uc(e,i){var o=e.updateQueue,d=e.alternate;if(d!==null&&(d=d.updateQueue,o===d)){var m=null,g=null;if(o=o.firstBaseUpdate,o!==null){do{var v={lane:o.lane,tag:o.tag,payload:o.payload,callback:null,next:null};g===null?m=g=v:g=g.next=v,o=o.next}while(o!==null);g===null?m=g=i:g=g.next=i}else m=g=i;o={baseState:d.baseState,firstBaseUpdate:m,lastBaseUpdate:g,shared:d.shared,callbacks:d.callbacks},e.updateQueue=o;return}e=o.lastBaseUpdate,e===null?o.firstBaseUpdate=i:e.next=i,o.lastBaseUpdate=i}var hc=!1;function fs(){if(hc){var e=xn;if(e!==null)throw e}}function ms(e,i,o,d){hc=!1;var m=e.updateQueue;Qi=!1;var g=m.firstBaseUpdate,v=m.lastBaseUpdate,N=m.shared.pending;if(N!==null){m.shared.pending=null;var C=N,R=C.next;C.next=null,v===null?g=R:v.next=R,v=C;var q=e.alternate;q!==null&&(q=q.updateQueue,N=q.lastBaseUpdate,N!==v&&(N===null?q.firstBaseUpdate=R:N.next=R,q.lastBaseUpdate=C))}if(g!==null){var G=m.baseState;v=0,q=R=C=null,N=g;do{var H=N.lane&-536870913,Y=H!==N.lane;if(Y?(ve&H)===H:(d&H)===H){H!==0&&H===gn&&(hc=!0),q!==null&&(q=q.next={lane:0,tag:N.tag,payload:N.payload,callback:null,next:null});e:{var te=e,le=N;H=i;var Oe=o;switch(le.tag){case 1:if(te=le.payload,typeof te=="function"){G=te.call(Oe,G,H);break e}G=te;break e;case 3:te.flags=te.flags&-65537|128;case 0:if(te=le.payload,H=typeof te=="function"?te.call(Oe,G,H):te,H==null)break e;G=b({},G,H);break e;case 2:Qi=!0}}H=N.callback,H!==null&&(e.flags|=64,Y&&(e.flags|=8192),Y=m.callbacks,Y===null?m.callbacks=[H]:Y.push(H))}else Y={lane:H,tag:N.tag,payload:N.payload,callback:N.callback,next:null},q===null?(R=q=Y,C=G):q=q.next=Y,v|=H;if(N=N.next,N===null){if(N=m.shared.pending,N===null)break;Y=N,N=Y.next,Y.next=null,m.lastBaseUpdate=Y,m.shared.pending=null}}while(!0);q===null&&(C=G),m.baseState=C,m.firstBaseUpdate=R,m.lastBaseUpdate=q,g===null&&(m.shared.lanes=0),ta|=v,e.lanes=v,e.memoizedState=G}}function tf(e,i){if(typeof e!="function")throw Error(s(191,e));e.call(i)}function af(e,i){var o=e.callbacks;if(o!==null)for(e.callbacks=null,e=0;e<o.length;e++)tf(o[e],i)}var yn=E(null),Po=E(0);function nf(e,i){e=ki,$(Po,e),$(yn,i),ki=e|i.baseLanes}function fc(){$(Po,ki),$(yn,yn.current)}function mc(){ki=Po.current,P(yn),P(Po)}var Ot=E(null),Wt=null;function Ki(e){var i=e.alternate;$(Ze,Ze.current&1),$(Ot,e),Wt===null&&(i===null||yn.current!==null||i.memoizedState!==null)&&(Wt=e)}function pc(e){$(Ze,Ze.current),$(Ot,e),Wt===null&&(Wt=e)}function sf(e){e.tag===22?($(Ze,Ze.current),$(Ot,e),Wt===null&&(Wt=e)):$i()}function $i(){$(Ze,Ze.current),$(Ot,Ot.current)}function Rt(e){P(Ot),Wt===e&&(Wt=null),P(Ze)}var Ze=E(0);function Fo(e){for(var i=e;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||jd(o)||wd(o)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var bi=0,fe=null,Te=null,et=null,Xo=!1,jn=!1,La=!1,Go=0,ps=0,wn=null,Kb=0;function Ge(){throw Error(s(321))}function gc(e,i){if(i===null)return!1;for(var o=0;o<i.length&&o<e.length;o++)if(!Tt(e[o],i[o]))return!1;return!0}function xc(e,i,o,d,m,g){return bi=g,fe=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=e===null||e.memoizedState===null?Vf:Tc,La=!1,g=o(d,m),La=!1,jn&&(g=lf(i,o,d,m)),of(e),g}function of(e){B.H=bs;var i=Te!==null&&Te.next!==null;if(bi=0,et=Te=fe=null,Xo=!1,ps=0,wn=null,i)throw Error(s(300));e===null||tt||(e=e.dependencies,e!==null&&Lo(e)&&(tt=!0))}function lf(e,i,o,d){fe=e;var m=0;do{if(jn&&(wn=null),ps=0,jn=!1,25<=m)throw Error(s(301));if(m+=1,et=Te=null,e.updateQueue!=null){var g=e.updateQueue;g.lastEffect=null,g.events=null,g.stores=null,g.memoCache!=null&&(g.memoCache.index=0)}B.H=Pf,g=i(o,d)}while(jn);return g}function $b(){var e=B.H,i=e.useState()[0];return i=typeof i.then=="function"?gs(i):i,e=e.useState()[0],(Te!==null?Te.memoizedState:null)!==e&&(fe.flags|=1024),i}function bc(){var e=Go!==0;return Go=0,e}function vc(e,i,o){i.updateQueue=e.updateQueue,i.flags&=-2053,e.lanes&=~o}function yc(e){if(Xo){for(e=e.memoizedState;e!==null;){var i=e.queue;i!==null&&(i.pending=null),e=e.next}Xo=!1}bi=0,et=Te=fe=null,jn=!1,ps=Go=0,wn=null}function vt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return et===null?fe.memoizedState=et=e:et=et.next=e,et}function Ke(){if(Te===null){var e=fe.alternate;e=e!==null?e.memoizedState:null}else e=Te.next;var i=et===null?fe.memoizedState:et.next;if(i!==null)et=i,Te=e;else{if(e===null)throw fe.alternate===null?Error(s(467)):Error(s(310));Te=e,e={memoizedState:Te.memoizedState,baseState:Te.baseState,baseQueue:Te.baseQueue,queue:Te.queue,next:null},et===null?fe.memoizedState=et=e:et=et.next=e}return et}function Wo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function gs(e){var i=ps;return ps+=1,wn===null&&(wn=[]),e=Zh(wn,e,i),i=fe,(et===null?i.memoizedState:et.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?Vf:Tc),e}function Qo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return gs(e);if(e.$$typeof===D)return dt(e)}throw Error(s(438,String(e)))}function jc(e){var i=null,o=fe.updateQueue;if(o!==null&&(i=o.memoCache),i==null){var d=fe.alternate;d!==null&&(d=d.updateQueue,d!==null&&(d=d.memoCache,d!=null&&(i={data:d.data.map(function(m){return m.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),o===null&&(o=Wo(),fe.updateQueue=o),o.memoCache=i,o=i.data[i.index],o===void 0)for(o=i.data[i.index]=Array(e),d=0;d<e;d++)o[d]=ie;return i.index++,o}function vi(e,i){return typeof i=="function"?i(e):i}function Io(e){var i=Ke();return wc(i,Te,e)}function wc(e,i,o){var d=e.queue;if(d===null)throw Error(s(311));d.lastRenderedReducer=o;var m=e.baseQueue,g=d.pending;if(g!==null){if(m!==null){var v=m.next;m.next=g.next,g.next=v}i.baseQueue=m=g,d.pending=null}if(g=e.baseState,m===null)e.memoizedState=g;else{i=m.next;var N=v=null,C=null,R=i,q=!1;do{var G=R.lane&-536870913;if(G!==R.lane?(ve&G)===G:(bi&G)===G){var H=R.revertLane;if(H===0)C!==null&&(C=C.next={lane:0,revertLane:0,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null}),G===gn&&(q=!0);else if((bi&H)===H){R=R.next,H===gn&&(q=!0);continue}else G={lane:0,revertLane:R.revertLane,gesture:null,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},C===null?(N=C=G,v=g):C=C.next=G,fe.lanes|=H,ta|=H;G=R.action,La&&o(g,G),g=R.hasEagerState?R.eagerState:o(g,G)}else H={lane:G,revertLane:R.revertLane,gesture:R.gesture,action:R.action,hasEagerState:R.hasEagerState,eagerState:R.eagerState,next:null},C===null?(N=C=H,v=g):C=C.next=H,fe.lanes|=G,ta|=G;R=R.next}while(R!==null&&R!==i);if(C===null?v=g:C.next=N,!Tt(g,e.memoizedState)&&(tt=!0,q&&(o=xn,o!==null)))throw o;e.memoizedState=g,e.baseState=v,e.baseQueue=C,d.lastRenderedState=g}return m===null&&(d.lanes=0),[e.memoizedState,d.dispatch]}function Nc(e){var i=Ke(),o=i.queue;if(o===null)throw Error(s(311));o.lastRenderedReducer=e;var d=o.dispatch,m=o.pending,g=i.memoizedState;if(m!==null){o.pending=null;var v=m=m.next;do g=e(g,v.action),v=v.next;while(v!==m);Tt(g,i.memoizedState)||(tt=!0),i.memoizedState=g,i.baseQueue===null&&(i.baseState=g),o.lastRenderedState=g}return[g,d]}function rf(e,i,o){var d=fe,m=Ke(),g=we;if(g){if(o===void 0)throw Error(s(407));o=o()}else o=i();var v=!Tt((Te||m).memoizedState,o);if(v&&(m.memoizedState=o,tt=!0),m=m.queue,kc(uf.bind(null,d,m,e),[e]),m.getSnapshot!==i||v||et!==null&&et.memoizedState.tag&1){if(d.flags|=2048,Nn(9,{destroy:void 0},df.bind(null,d,m,o,i),null),Le===null)throw Error(s(349));g||(bi&127)!==0||cf(d,i,o)}return o}function cf(e,i,o){e.flags|=16384,e={getSnapshot:i,value:o},i=fe.updateQueue,i===null?(i=Wo(),fe.updateQueue=i,i.stores=[e]):(o=i.stores,o===null?i.stores=[e]:o.push(e))}function df(e,i,o,d){i.value=o,i.getSnapshot=d,hf(i)&&ff(e)}function uf(e,i,o){return o(function(){hf(i)&&ff(e)})}function hf(e){var i=e.getSnapshot;e=e.value;try{var o=i();return!Tt(e,o)}catch{return!0}}function ff(e){var i=Ca(e,2);i!==null&&kt(i,e,2)}function Sc(e){var i=vt();if(typeof e=="function"){var o=e;if(e=o(),La){qi(!0);try{o()}finally{qi(!1)}}}return i.memoizedState=i.baseState=e,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vi,lastRenderedState:e},i}function mf(e,i,o,d){return e.baseState=o,wc(e,Te,typeof d=="function"?d:vi)}function Jb(e,i,o,d,m){if($o(e))throw Error(s(485));if(e=i.action,e!==null){var g={payload:m,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){g.listeners.push(v)}};B.T!==null?o(!0):g.isTransition=!1,d(g),o=i.pending,o===null?(g.next=i.pending=g,pf(i,g)):(g.next=o.next,i.pending=o.next=g)}}function pf(e,i){var o=i.action,d=i.payload,m=e.state;if(i.isTransition){var g=B.T,v={};B.T=v;try{var N=o(m,d),C=B.S;C!==null&&C(v,N),gf(e,i,N)}catch(R){_c(e,i,R)}finally{g!==null&&v.types!==null&&(g.types=v.types),B.T=g}}else try{g=o(m,d),gf(e,i,g)}catch(R){_c(e,i,R)}}function gf(e,i,o){o!==null&&typeof o=="object"&&typeof o.then=="function"?o.then(function(d){xf(e,i,d)},function(d){return _c(e,i,d)}):xf(e,i,o)}function xf(e,i,o){i.status="fulfilled",i.value=o,bf(i),e.state=o,i=e.pending,i!==null&&(o=i.next,o===i?e.pending=null:(o=o.next,i.next=o,pf(e,o)))}function _c(e,i,o){var d=e.pending;if(e.pending=null,d!==null){d=d.next;do i.status="rejected",i.reason=o,bf(i),i=i.next;while(i!==d)}e.action=null}function bf(e){e=e.listeners;for(var i=0;i<e.length;i++)(0,e[i])()}function vf(e,i){return i}function yf(e,i){if(we){var o=Le.formState;if(o!==null){e:{var d=fe;if(we){if(Ye){t:{for(var m=Ye,g=Gt;m.nodeType!==8;){if(!g){m=null;break t}if(m=Qt(m.nextSibling),m===null){m=null;break t}}g=m.data,m=g==="F!"||g==="F"?m:null}if(m){Ye=Qt(m.nextSibling),d=m.data==="F!";break e}}Gi(d)}d=!1}d&&(i=o[0])}}return o=vt(),o.memoizedState=o.baseState=i,d={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vf,lastRenderedState:i},o.queue=d,o=Yf.bind(null,fe,d),d.dispatch=o,d=Sc(!1),g=Ac.bind(null,fe,!1,d.queue),d=vt(),m={state:i,dispatch:null,action:e,pending:null},d.queue=m,o=Jb.bind(null,fe,m,g,o),m.dispatch=o,d.memoizedState=e,[i,o,!1]}function jf(e){var i=Ke();return wf(i,Te,e)}function wf(e,i,o){if(i=wc(e,i,vf)[0],e=Io(vi)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var d=gs(i)}catch(v){throw v===bn?Yo:v}else d=i;i=Ke();var m=i.queue,g=m.dispatch;return o!==i.memoizedState&&(fe.flags|=2048,Nn(9,{destroy:void 0},ev.bind(null,m,o),null)),[d,g,e]}function ev(e,i){e.action=i}function Nf(e){var i=Ke(),o=Te;if(o!==null)return wf(i,o,e);Ke(),i=i.memoizedState,o=Ke();var d=o.queue.dispatch;return o.memoizedState=e,[i,d,!1]}function Nn(e,i,o,d){return e={tag:e,create:o,deps:d,inst:i,next:null},i=fe.updateQueue,i===null&&(i=Wo(),fe.updateQueue=i),o=i.lastEffect,o===null?i.lastEffect=e.next=e:(d=o.next,o.next=e,e.next=d,i.lastEffect=e),e}function Sf(){return Ke().memoizedState}function Zo(e,i,o,d){var m=vt();fe.flags|=e,m.memoizedState=Nn(1|i,{destroy:void 0},o,d===void 0?null:d)}function Ko(e,i,o,d){var m=Ke();d=d===void 0?null:d;var g=m.memoizedState.inst;Te!==null&&d!==null&&gc(d,Te.memoizedState.deps)?m.memoizedState=Nn(i,g,o,d):(fe.flags|=e,m.memoizedState=Nn(1|i,g,o,d))}function _f(e,i){Zo(8390656,8,e,i)}function kc(e,i){Ko(2048,8,e,i)}function tv(e){fe.flags|=4;var i=fe.updateQueue;if(i===null)i=Wo(),fe.updateQueue=i,i.events=[e];else{var o=i.events;o===null?i.events=[e]:o.push(e)}}function kf(e){var i=Ke().memoizedState;return tv({ref:i,nextImpl:e}),function(){if((Ce&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}function Cf(e,i){return Ko(4,2,e,i)}function Mf(e,i){return Ko(4,4,e,i)}function Ef(e,i){if(typeof i=="function"){e=e();var o=i(e);return function(){typeof o=="function"?o():i(null)}}if(i!=null)return e=e(),i.current=e,function(){i.current=null}}function zf(e,i,o){o=o!=null?o.concat([e]):null,Ko(4,4,Ef.bind(null,i,e),o)}function Cc(){}function Af(e,i){var o=Ke();i=i===void 0?null:i;var d=o.memoizedState;return i!==null&&gc(i,d[1])?d[0]:(o.memoizedState=[e,i],e)}function Tf(e,i){var o=Ke();i=i===void 0?null:i;var d=o.memoizedState;if(i!==null&&gc(i,d[1]))return d[0];if(d=e(),La){qi(!0);try{e()}finally{qi(!1)}}return o.memoizedState=[d,i],d}function Mc(e,i,o){return o===void 0||(bi&1073741824)!==0&&(ve&261930)===0?e.memoizedState=i:(e.memoizedState=o,e=Dm(),fe.lanes|=e,ta|=e,o)}function Df(e,i,o,d){return Tt(o,i)?o:yn.current!==null?(e=Mc(e,o,d),Tt(e,i)||(tt=!0),e):(bi&42)===0||(bi&1073741824)!==0&&(ve&261930)===0?(tt=!0,e.memoizedState=o):(e=Dm(),fe.lanes|=e,ta|=e,i)}function Of(e,i,o,d,m){var g=I.p;I.p=g!==0&&8>g?g:8;var v=B.T,N={};B.T=N,Ac(e,!1,i,o);try{var C=m(),R=B.S;if(R!==null&&R(N,C),C!==null&&typeof C=="object"&&typeof C.then=="function"){var q=Zb(C,d);xs(e,i,q,Ht(e))}else xs(e,i,d,Ht(e))}catch(G){xs(e,i,{then:function(){},status:"rejected",reason:G},Ht())}finally{I.p=g,v!==null&&N.types!==null&&(v.types=N.types),B.T=v}}function iv(){}function Ec(e,i,o,d){if(e.tag!==5)throw Error(s(476));var m=Rf(e).queue;Of(e,m,i,ae,o===null?iv:function(){return Lf(e),o(d)})}function Rf(e){var i=e.memoizedState;if(i!==null)return i;i={memoizedState:ae,baseState:ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vi,lastRenderedState:ae},next:null};var o={};return i.next={memoizedState:o,baseState:o,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:vi,lastRenderedState:o},next:null},e.memoizedState=i,e=e.alternate,e!==null&&(e.memoizedState=i),i}function Lf(e){var i=Rf(e);i.next===null&&(i=e.alternate.memoizedState),xs(e,i.next.queue,{},Ht())}function zc(){return dt(Os)}function Bf(){return Ke().memoizedState}function Hf(){return Ke().memoizedState}function av(e){for(var i=e.return;i!==null;){switch(i.tag){case 24:case 3:var o=Ht();e=Ii(o);var d=Zi(i,e,o);d!==null&&(kt(d,i,o),hs(d,i,o)),i={cache:sc()},e.payload=i;return}i=i.return}}function nv(e,i,o){var d=Ht();o={lane:d,revertLane:0,gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null},$o(e)?Uf(i,o):(o=Qr(e,i,o,d),o!==null&&(kt(o,e,d),qf(o,i,d)))}function Yf(e,i,o){var d=Ht();xs(e,i,o,d)}function xs(e,i,o,d){var m={lane:d,revertLane:0,gesture:null,action:o,hasEagerState:!1,eagerState:null,next:null};if($o(e))Uf(i,m);else{var g=e.alternate;if(e.lanes===0&&(g===null||g.lanes===0)&&(g=i.lastRenderedReducer,g!==null))try{var v=i.lastRenderedState,N=g(v,o);if(m.hasEagerState=!0,m.eagerState=N,Tt(N,v))return To(e,i,m,0),Le===null&&Ao(),!1}catch{}finally{}if(o=Qr(e,i,m,d),o!==null)return kt(o,e,d),qf(o,i,d),!0}return!1}function Ac(e,i,o,d){if(d={lane:2,revertLane:cd(),gesture:null,action:d,hasEagerState:!1,eagerState:null,next:null},$o(e)){if(i)throw Error(s(479))}else i=Qr(e,o,d,2),i!==null&&kt(i,e,2)}function $o(e){var i=e.alternate;return e===fe||i!==null&&i===fe}function Uf(e,i){jn=Xo=!0;var o=e.pending;o===null?i.next=i:(i.next=o.next,o.next=i),e.pending=i}function qf(e,i,o){if((o&4194048)!==0){var d=i.lanes;d&=e.pendingLanes,o|=d,i.lanes=o,Xu(e,o)}}var bs={readContext:dt,use:Qo,useCallback:Ge,useContext:Ge,useEffect:Ge,useImperativeHandle:Ge,useLayoutEffect:Ge,useInsertionEffect:Ge,useMemo:Ge,useReducer:Ge,useRef:Ge,useState:Ge,useDebugValue:Ge,useDeferredValue:Ge,useTransition:Ge,useSyncExternalStore:Ge,useId:Ge,useHostTransitionStatus:Ge,useFormState:Ge,useActionState:Ge,useOptimistic:Ge,useMemoCache:Ge,useCacheRefresh:Ge};bs.useEffectEvent=Ge;var Vf={readContext:dt,use:Qo,useCallback:function(e,i){return vt().memoizedState=[e,i===void 0?null:i],e},useContext:dt,useEffect:_f,useImperativeHandle:function(e,i,o){o=o!=null?o.concat([e]):null,Zo(4194308,4,Ef.bind(null,i,e),o)},useLayoutEffect:function(e,i){return Zo(4194308,4,e,i)},useInsertionEffect:function(e,i){Zo(4,2,e,i)},useMemo:function(e,i){var o=vt();i=i===void 0?null:i;var d=e();if(La){qi(!0);try{e()}finally{qi(!1)}}return o.memoizedState=[d,i],d},useReducer:function(e,i,o){var d=vt();if(o!==void 0){var m=o(i);if(La){qi(!0);try{o(i)}finally{qi(!1)}}}else m=i;return d.memoizedState=d.baseState=m,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:m},d.queue=e,e=e.dispatch=nv.bind(null,fe,e),[d.memoizedState,e]},useRef:function(e){var i=vt();return e={current:e},i.memoizedState=e},useState:function(e){e=Sc(e);var i=e.queue,o=Yf.bind(null,fe,i);return i.dispatch=o,[e.memoizedState,o]},useDebugValue:Cc,useDeferredValue:function(e,i){var o=vt();return Mc(o,e,i)},useTransition:function(){var e=Sc(!1);return e=Of.bind(null,fe,e.queue,!0,!1),vt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,i,o){var d=fe,m=vt();if(we){if(o===void 0)throw Error(s(407));o=o()}else{if(o=i(),Le===null)throw Error(s(349));(ve&127)!==0||cf(d,i,o)}m.memoizedState=o;var g={value:o,getSnapshot:i};return m.queue=g,_f(uf.bind(null,d,g,e),[e]),d.flags|=2048,Nn(9,{destroy:void 0},df.bind(null,d,g,o,i),null),o},useId:function(){var e=vt(),i=Le.identifierPrefix;if(we){var o=ii,d=ti;o=(d&~(1<<32-At(d)-1)).toString(32)+o,i="_"+i+"R_"+o,o=Go++,0<o&&(i+="H"+o.toString(32)),i+="_"}else o=Kb++,i="_"+i+"r_"+o.toString(32)+"_";return e.memoizedState=i},useHostTransitionStatus:zc,useFormState:yf,useActionState:yf,useOptimistic:function(e){var i=vt();i.memoizedState=i.baseState=e;var o={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=o,i=Ac.bind(null,fe,!0,o),o.dispatch=i,[e,i]},useMemoCache:jc,useCacheRefresh:function(){return vt().memoizedState=av.bind(null,fe)},useEffectEvent:function(e){var i=vt(),o={impl:e};return i.memoizedState=o,function(){if((Ce&2)!==0)throw Error(s(440));return o.impl.apply(void 0,arguments)}}},Tc={readContext:dt,use:Qo,useCallback:Af,useContext:dt,useEffect:kc,useImperativeHandle:zf,useInsertionEffect:Cf,useLayoutEffect:Mf,useMemo:Tf,useReducer:Io,useRef:Sf,useState:function(){return Io(vi)},useDebugValue:Cc,useDeferredValue:function(e,i){var o=Ke();return Df(o,Te.memoizedState,e,i)},useTransition:function(){var e=Io(vi)[0],i=Ke().memoizedState;return[typeof e=="boolean"?e:gs(e),i]},useSyncExternalStore:rf,useId:Bf,useHostTransitionStatus:zc,useFormState:jf,useActionState:jf,useOptimistic:function(e,i){var o=Ke();return mf(o,Te,e,i)},useMemoCache:jc,useCacheRefresh:Hf};Tc.useEffectEvent=kf;var Pf={readContext:dt,use:Qo,useCallback:Af,useContext:dt,useEffect:kc,useImperativeHandle:zf,useInsertionEffect:Cf,useLayoutEffect:Mf,useMemo:Tf,useReducer:Nc,useRef:Sf,useState:function(){return Nc(vi)},useDebugValue:Cc,useDeferredValue:function(e,i){var o=Ke();return Te===null?Mc(o,e,i):Df(o,Te.memoizedState,e,i)},useTransition:function(){var e=Nc(vi)[0],i=Ke().memoizedState;return[typeof e=="boolean"?e:gs(e),i]},useSyncExternalStore:rf,useId:Bf,useHostTransitionStatus:zc,useFormState:Nf,useActionState:Nf,useOptimistic:function(e,i){var o=Ke();return Te!==null?mf(o,Te,e,i):(o.baseState=e,[e,o.queue.dispatch])},useMemoCache:jc,useCacheRefresh:Hf};Pf.useEffectEvent=kf;function Dc(e,i,o,d){i=e.memoizedState,o=o(d,i),o=o==null?i:b({},i,o),e.memoizedState=o,e.lanes===0&&(e.updateQueue.baseState=o)}var Oc={enqueueSetState:function(e,i,o){e=e._reactInternals;var d=Ht(),m=Ii(d);m.payload=i,o!=null&&(m.callback=o),i=Zi(e,m,d),i!==null&&(kt(i,e,d),hs(i,e,d))},enqueueReplaceState:function(e,i,o){e=e._reactInternals;var d=Ht(),m=Ii(d);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=Zi(e,m,d),i!==null&&(kt(i,e,d),hs(i,e,d))},enqueueForceUpdate:function(e,i){e=e._reactInternals;var o=Ht(),d=Ii(o);d.tag=2,i!=null&&(d.callback=i),i=Zi(e,d,o),i!==null&&(kt(i,e,o),hs(i,e,o))}};function Ff(e,i,o,d,m,g,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(d,g,v):i.prototype&&i.prototype.isPureReactComponent?!ns(o,d)||!ns(m,g):!0}function Xf(e,i,o,d){e=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,d),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,d),i.state!==e&&Oc.enqueueReplaceState(i,i.state,null)}function Ba(e,i){var o=i;if("ref"in i){o={};for(var d in i)d!=="ref"&&(o[d]=i[d])}if(e=e.defaultProps){o===i&&(o=b({},o));for(var m in e)o[m]===void 0&&(o[m]=e[m])}return o}function Gf(e){zo(e)}function Wf(e){console.error(e)}function Qf(e){zo(e)}function Jo(e,i){try{var o=e.onUncaughtError;o(i.value,{componentStack:i.stack})}catch(d){setTimeout(function(){throw d})}}function If(e,i,o){try{var d=e.onCaughtError;d(o.value,{componentStack:o.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(m){setTimeout(function(){throw m})}}function Rc(e,i,o){return o=Ii(o),o.tag=3,o.payload={element:null},o.callback=function(){Jo(e,i)},o}function Zf(e){return e=Ii(e),e.tag=3,e}function Kf(e,i,o,d){var m=o.type.getDerivedStateFromError;if(typeof m=="function"){var g=d.value;e.payload=function(){return m(g)},e.callback=function(){If(i,o,d)}}var v=o.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){If(i,o,d),typeof m!="function"&&(ia===null?ia=new Set([this]):ia.add(this));var N=d.stack;this.componentDidCatch(d.value,{componentStack:N!==null?N:""})})}function sv(e,i,o,d,m){if(o.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){if(i=o.alternate,i!==null&&pn(i,o,m,!0),o=Ot.current,o!==null){switch(o.tag){case 31:case 13:return Wt===null?ul():o.alternate===null&&We===0&&(We=3),o.flags&=-257,o.flags|=65536,o.lanes=m,d===Uo?o.flags|=16384:(i=o.updateQueue,i===null?o.updateQueue=new Set([d]):i.add(d),od(e,d,m)),!1;case 22:return o.flags|=65536,d===Uo?o.flags|=16384:(i=o.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([d])},o.updateQueue=i):(o=i.retryQueue,o===null?i.retryQueue=new Set([d]):o.add(d)),od(e,d,m)),!1}throw Error(s(435,o.tag))}return od(e,d,m),ul(),!1}if(we)return i=Ot.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=m,d!==ec&&(e=Error(s(422),{cause:d}),ls(Pt(e,o)))):(d!==ec&&(i=Error(s(423),{cause:d}),ls(Pt(i,o))),e=e.current.alternate,e.flags|=65536,m&=-m,e.lanes|=m,d=Pt(d,o),m=Rc(e.stateNode,d,m),uc(e,m),We!==4&&(We=2)),!1;var g=Error(s(520),{cause:d});if(g=Pt(g,o),ks===null?ks=[g]:ks.push(g),We!==4&&(We=2),i===null)return!0;d=Pt(d,o),o=i;do{switch(o.tag){case 3:return o.flags|=65536,e=m&-m,o.lanes|=e,e=Rc(o.stateNode,d,e),uc(o,e),!1;case 1:if(i=o.type,g=o.stateNode,(o.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(ia===null||!ia.has(g))))return o.flags|=65536,m&=-m,o.lanes|=m,m=Zf(m),Kf(m,e,o,d),uc(o,m),!1}o=o.return}while(o!==null);return!1}var Lc=Error(s(461)),tt=!1;function ut(e,i,o,d){i.child=e===null?ef(i,null,o,d):Ra(i,e.child,o,d)}function $f(e,i,o,d,m){o=o.render;var g=i.ref;if("ref"in d){var v={};for(var N in d)N!=="ref"&&(v[N]=d[N])}else v=d;return Aa(i),d=xc(e,i,o,v,g,m),N=bc(),e!==null&&!tt?(vc(e,i,m),yi(e,i,m)):(we&&N&&$r(i),i.flags|=1,ut(e,i,d,m),i.child)}function Jf(e,i,o,d,m){if(e===null){var g=o.type;return typeof g=="function"&&!Ir(g)&&g.defaultProps===void 0&&o.compare===null?(i.tag=15,i.type=g,em(e,i,g,d,m)):(e=Oo(o.type,null,d,i,i.mode,m),e.ref=i.ref,e.return=i,i.child=e)}if(g=e.child,!Fc(e,m)){var v=g.memoizedProps;if(o=o.compare,o=o!==null?o:ns,o(v,d)&&e.ref===i.ref)return yi(e,i,m)}return i.flags|=1,e=mi(g,d),e.ref=i.ref,e.return=i,i.child=e}function em(e,i,o,d,m){if(e!==null){var g=e.memoizedProps;if(ns(g,d)&&e.ref===i.ref)if(tt=!1,i.pendingProps=d=g,Fc(e,m))(e.flags&131072)!==0&&(tt=!0);else return i.lanes=e.lanes,yi(e,i,m)}return Bc(e,i,o,d,m)}function tm(e,i,o,d){var m=d.children,g=e!==null?e.memoizedState:null;if(e===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),d.mode==="hidden"){if((i.flags&128)!==0){if(g=g!==null?g.baseLanes|o:o,e!==null){for(d=i.child=e.child,m=0;d!==null;)m=m|d.lanes|d.childLanes,d=d.sibling;d=m&~g}else d=0,i.child=null;return im(e,i,g,o,d)}if((o&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ho(i,g!==null?g.cachePool:null),g!==null?nf(i,g):fc(),sf(i);else return d=i.lanes=536870912,im(e,i,g!==null?g.baseLanes|o:o,o,d)}else g!==null?(Ho(i,g.cachePool),nf(i,g),$i(),i.memoizedState=null):(e!==null&&Ho(i,null),fc(),$i());return ut(e,i,m,o),i.child}function vs(e,i){return e!==null&&e.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function im(e,i,o,d,m){var g=lc();return g=g===null?null:{parent:Je._currentValue,pool:g},i.memoizedState={baseLanes:o,cachePool:g},e!==null&&Ho(i,null),fc(),sf(i),e!==null&&pn(e,i,d,!0),i.childLanes=m,null}function el(e,i){return i=il({mode:i.mode,children:i.children},e.mode),i.ref=e.ref,e.child=i,i.return=e,i}function am(e,i,o){return Ra(i,e.child,null,o),e=el(i,i.pendingProps),e.flags|=2,Rt(i),i.memoizedState=null,e}function ov(e,i,o){var d=i.pendingProps,m=(i.flags&128)!==0;if(i.flags&=-129,e===null){if(we){if(d.mode==="hidden")return e=el(i,d),i.lanes=536870912,vs(null,e);if(pc(i),(e=Ye)?(e=pp(e,Gt),e=e!==null&&e.data==="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Fi!==null?{id:ti,overflow:ii}:null,retryLane:536870912,hydrationErrors:null},o=Yh(e),o.return=i,i.child=o,ct=i,Ye=null)):e=null,e===null)throw Gi(i);return i.lanes=536870912,null}return el(i,d)}var g=e.memoizedState;if(g!==null){var v=g.dehydrated;if(pc(i),m)if(i.flags&256)i.flags&=-257,i=am(e,i,o);else if(i.memoizedState!==null)i.child=e.child,i.flags|=128,i=null;else throw Error(s(558));else if(tt||pn(e,i,o,!1),m=(o&e.childLanes)!==0,tt||m){if(d=Le,d!==null&&(v=Gu(d,o),v!==0&&v!==g.retryLane))throw g.retryLane=v,Ca(e,v),kt(d,e,v),Lc;ul(),i=am(e,i,o)}else e=g.treeContext,Ye=Qt(v.nextSibling),ct=i,we=!0,Xi=null,Gt=!1,e!==null&&Vh(i,e),i=el(i,d),i.flags|=4096;return i}return e=mi(e.child,{mode:d.mode,children:d.children}),e.ref=i.ref,i.child=e,e.return=i,e}function tl(e,i){var o=i.ref;if(o===null)e!==null&&e.ref!==null&&(i.flags|=4194816);else{if(typeof o!="function"&&typeof o!="object")throw Error(s(284));(e===null||e.ref!==o)&&(i.flags|=4194816)}}function Bc(e,i,o,d,m){return Aa(i),o=xc(e,i,o,d,void 0,m),d=bc(),e!==null&&!tt?(vc(e,i,m),yi(e,i,m)):(we&&d&&$r(i),i.flags|=1,ut(e,i,o,m),i.child)}function nm(e,i,o,d,m,g){return Aa(i),i.updateQueue=null,o=lf(i,d,o,m),of(e),d=bc(),e!==null&&!tt?(vc(e,i,g),yi(e,i,g)):(we&&d&&$r(i),i.flags|=1,ut(e,i,o,g),i.child)}function sm(e,i,o,d,m){if(Aa(i),i.stateNode===null){var g=un,v=o.contextType;typeof v=="object"&&v!==null&&(g=dt(v)),g=new o(d,g),i.memoizedState=g.state!==null&&g.state!==void 0?g.state:null,g.updater=Oc,i.stateNode=g,g._reactInternals=i,g=i.stateNode,g.props=d,g.state=i.memoizedState,g.refs={},cc(i),v=o.contextType,g.context=typeof v=="object"&&v!==null?dt(v):un,g.state=i.memoizedState,v=o.getDerivedStateFromProps,typeof v=="function"&&(Dc(i,o,v,d),g.state=i.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof g.getSnapshotBeforeUpdate=="function"||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(v=g.state,typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount(),v!==g.state&&Oc.enqueueReplaceState(g,g.state,null),ms(i,d,g,m),fs(),g.state=i.memoizedState),typeof g.componentDidMount=="function"&&(i.flags|=4194308),d=!0}else if(e===null){g=i.stateNode;var N=i.memoizedProps,C=Ba(o,N);g.props=C;var R=g.context,q=o.contextType;v=un,typeof q=="object"&&q!==null&&(v=dt(q));var G=o.getDerivedStateFromProps;q=typeof G=="function"||typeof g.getSnapshotBeforeUpdate=="function",N=i.pendingProps!==N,q||typeof g.UNSAFE_componentWillReceiveProps!="function"&&typeof g.componentWillReceiveProps!="function"||(N||R!==v)&&Xf(i,g,d,v),Qi=!1;var H=i.memoizedState;g.state=H,ms(i,d,g,m),fs(),R=i.memoizedState,N||H!==R||Qi?(typeof G=="function"&&(Dc(i,o,G,d),R=i.memoizedState),(C=Qi||Ff(i,o,C,d,H,R,v))?(q||typeof g.UNSAFE_componentWillMount!="function"&&typeof g.componentWillMount!="function"||(typeof g.componentWillMount=="function"&&g.componentWillMount(),typeof g.UNSAFE_componentWillMount=="function"&&g.UNSAFE_componentWillMount()),typeof g.componentDidMount=="function"&&(i.flags|=4194308)):(typeof g.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=d,i.memoizedState=R),g.props=d,g.state=R,g.context=v,d=C):(typeof g.componentDidMount=="function"&&(i.flags|=4194308),d=!1)}else{g=i.stateNode,dc(e,i),v=i.memoizedProps,q=Ba(o,v),g.props=q,G=i.pendingProps,H=g.context,R=o.contextType,C=un,typeof R=="object"&&R!==null&&(C=dt(R)),N=o.getDerivedStateFromProps,(R=typeof N=="function"||typeof g.getSnapshotBeforeUpdate=="function")||typeof g.UNSAFE_componentWillReceiveProps!="function"&&typeof g.componentWillReceiveProps!="function"||(v!==G||H!==C)&&Xf(i,g,d,C),Qi=!1,H=i.memoizedState,g.state=H,ms(i,d,g,m),fs();var Y=i.memoizedState;v!==G||H!==Y||Qi||e!==null&&e.dependencies!==null&&Lo(e.dependencies)?(typeof N=="function"&&(Dc(i,o,N,d),Y=i.memoizedState),(q=Qi||Ff(i,o,q,d,H,Y,C)||e!==null&&e.dependencies!==null&&Lo(e.dependencies))?(R||typeof g.UNSAFE_componentWillUpdate!="function"&&typeof g.componentWillUpdate!="function"||(typeof g.componentWillUpdate=="function"&&g.componentWillUpdate(d,Y,C),typeof g.UNSAFE_componentWillUpdate=="function"&&g.UNSAFE_componentWillUpdate(d,Y,C)),typeof g.componentDidUpdate=="function"&&(i.flags|=4),typeof g.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof g.componentDidUpdate!="function"||v===e.memoizedProps&&H===e.memoizedState||(i.flags|=4),typeof g.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&H===e.memoizedState||(i.flags|=1024),i.memoizedProps=d,i.memoizedState=Y),g.props=d,g.state=Y,g.context=C,d=q):(typeof g.componentDidUpdate!="function"||v===e.memoizedProps&&H===e.memoizedState||(i.flags|=4),typeof g.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&H===e.memoizedState||(i.flags|=1024),d=!1)}return g=d,tl(e,i),d=(i.flags&128)!==0,g||d?(g=i.stateNode,o=d&&typeof o.getDerivedStateFromError!="function"?null:g.render(),i.flags|=1,e!==null&&d?(i.child=Ra(i,e.child,null,m),i.child=Ra(i,null,o,m)):ut(e,i,o,m),i.memoizedState=g.state,e=i.child):e=yi(e,i,m),e}function om(e,i,o,d){return Ea(),i.flags|=256,ut(e,i,o,d),i.child}var Hc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yc(e){return{baseLanes:e,cachePool:Qh()}}function Uc(e,i,o){return e=e!==null?e.childLanes&~o:0,i&&(e|=Bt),e}function lm(e,i,o){var d=i.pendingProps,m=!1,g=(i.flags&128)!==0,v;if((v=g)||(v=e!==null&&e.memoizedState===null?!1:(Ze.current&2)!==0),v&&(m=!0,i.flags&=-129),v=(i.flags&32)!==0,i.flags&=-33,e===null){if(we){if(m?Ki(i):$i(),(e=Ye)?(e=pp(e,Gt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(i.memoizedState={dehydrated:e,treeContext:Fi!==null?{id:ti,overflow:ii}:null,retryLane:536870912,hydrationErrors:null},o=Yh(e),o.return=i,i.child=o,ct=i,Ye=null)):e=null,e===null)throw Gi(i);return wd(e)?i.lanes=32:i.lanes=536870912,null}var N=d.children;return d=d.fallback,m?($i(),m=i.mode,N=il({mode:"hidden",children:N},m),d=Ma(d,m,o,null),N.return=i,d.return=i,N.sibling=d,i.child=N,d=i.child,d.memoizedState=Yc(o),d.childLanes=Uc(e,v,o),i.memoizedState=Hc,vs(null,d)):(Ki(i),qc(i,N))}var C=e.memoizedState;if(C!==null&&(N=C.dehydrated,N!==null)){if(g)i.flags&256?(Ki(i),i.flags&=-257,i=Vc(e,i,o)):i.memoizedState!==null?($i(),i.child=e.child,i.flags|=128,i=null):($i(),N=d.fallback,m=i.mode,d=il({mode:"visible",children:d.children},m),N=Ma(N,m,o,null),N.flags|=2,d.return=i,N.return=i,d.sibling=N,i.child=d,Ra(i,e.child,null,o),d=i.child,d.memoizedState=Yc(o),d.childLanes=Uc(e,v,o),i.memoizedState=Hc,i=vs(null,d));else if(Ki(i),wd(N)){if(v=N.nextSibling&&N.nextSibling.dataset,v)var R=v.dgst;v=R,d=Error(s(419)),d.stack="",d.digest=v,ls({value:d,source:null,stack:null}),i=Vc(e,i,o)}else if(tt||pn(e,i,o,!1),v=(o&e.childLanes)!==0,tt||v){if(v=Le,v!==null&&(d=Gu(v,o),d!==0&&d!==C.retryLane))throw C.retryLane=d,Ca(e,d),kt(v,e,d),Lc;jd(N)||ul(),i=Vc(e,i,o)}else jd(N)?(i.flags|=192,i.child=e.child,i=null):(e=C.treeContext,Ye=Qt(N.nextSibling),ct=i,we=!0,Xi=null,Gt=!1,e!==null&&Vh(i,e),i=qc(i,d.children),i.flags|=4096);return i}return m?($i(),N=d.fallback,m=i.mode,C=e.child,R=C.sibling,d=mi(C,{mode:"hidden",children:d.children}),d.subtreeFlags=C.subtreeFlags&65011712,R!==null?N=mi(R,N):(N=Ma(N,m,o,null),N.flags|=2),N.return=i,d.return=i,d.sibling=N,i.child=d,vs(null,d),d=i.child,N=e.child.memoizedState,N===null?N=Yc(o):(m=N.cachePool,m!==null?(C=Je._currentValue,m=m.parent!==C?{parent:C,pool:C}:m):m=Qh(),N={baseLanes:N.baseLanes|o,cachePool:m}),d.memoizedState=N,d.childLanes=Uc(e,v,o),i.memoizedState=Hc,vs(e.child,d)):(Ki(i),o=e.child,e=o.sibling,o=mi(o,{mode:"visible",children:d.children}),o.return=i,o.sibling=null,e!==null&&(v=i.deletions,v===null?(i.deletions=[e],i.flags|=16):v.push(e)),i.child=o,i.memoizedState=null,o)}function qc(e,i){return i=il({mode:"visible",children:i},e.mode),i.return=e,e.child=i}function il(e,i){return e=Dt(22,e,null,i),e.lanes=0,e}function Vc(e,i,o){return Ra(i,e.child,null,o),e=qc(i,i.pendingProps.children),e.flags|=2,i.memoizedState=null,e}function rm(e,i,o){e.lanes|=i;var d=e.alternate;d!==null&&(d.lanes|=i),ac(e.return,i,o)}function Pc(e,i,o,d,m,g){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:d,tail:o,tailMode:m,treeForkCount:g}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=d,v.tail=o,v.tailMode=m,v.treeForkCount=g)}function cm(e,i,o){var d=i.pendingProps,m=d.revealOrder,g=d.tail;d=d.children;var v=Ze.current,N=(v&2)!==0;if(N?(v=v&1|2,i.flags|=128):v&=1,$(Ze,v),ut(e,i,d,o),d=we?os:0,!N&&e!==null&&(e.flags&128)!==0)e:for(e=i.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&rm(e,o,i);else if(e.tag===19)rm(e,o,i);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===i)break e;for(;e.sibling===null;){if(e.return===null||e.return===i)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(m){case"forwards":for(o=i.child,m=null;o!==null;)e=o.alternate,e!==null&&Fo(e)===null&&(m=o),o=o.sibling;o=m,o===null?(m=i.child,i.child=null):(m=o.sibling,o.sibling=null),Pc(i,!1,m,o,g,d);break;case"backwards":case"unstable_legacy-backwards":for(o=null,m=i.child,i.child=null;m!==null;){if(e=m.alternate,e!==null&&Fo(e)===null){i.child=m;break}e=m.sibling,m.sibling=o,o=m,m=e}Pc(i,!0,o,null,g,d);break;case"together":Pc(i,!1,null,null,void 0,d);break;default:i.memoizedState=null}return i.child}function yi(e,i,o){if(e!==null&&(i.dependencies=e.dependencies),ta|=i.lanes,(o&i.childLanes)===0)if(e!==null){if(pn(e,i,o,!1),(o&i.childLanes)===0)return null}else return null;if(e!==null&&i.child!==e.child)throw Error(s(153));if(i.child!==null){for(e=i.child,o=mi(e,e.pendingProps),i.child=o,o.return=i;e.sibling!==null;)e=e.sibling,o=o.sibling=mi(e,e.pendingProps),o.return=i;o.sibling=null}return i.child}function Fc(e,i){return(e.lanes&i)!==0?!0:(e=e.dependencies,!!(e!==null&&Lo(e)))}function lv(e,i,o){switch(i.tag){case 3:bt(i,i.stateNode.containerInfo),Wi(i,Je,e.memoizedState.cache),Ea();break;case 27:case 5:Xn(i);break;case 4:bt(i,i.stateNode.containerInfo);break;case 10:Wi(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,pc(i),null;break;case 13:var d=i.memoizedState;if(d!==null)return d.dehydrated!==null?(Ki(i),i.flags|=128,null):(o&i.child.childLanes)!==0?lm(e,i,o):(Ki(i),e=yi(e,i,o),e!==null?e.sibling:null);Ki(i);break;case 19:var m=(e.flags&128)!==0;if(d=(o&i.childLanes)!==0,d||(pn(e,i,o,!1),d=(o&i.childLanes)!==0),m){if(d)return cm(e,i,o);i.flags|=128}if(m=i.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),$(Ze,Ze.current),d)break;return null;case 22:return i.lanes=0,tm(e,i,o,i.pendingProps);case 24:Wi(i,Je,e.memoizedState.cache)}return yi(e,i,o)}function dm(e,i,o){if(e!==null)if(e.memoizedProps!==i.pendingProps)tt=!0;else{if(!Fc(e,o)&&(i.flags&128)===0)return tt=!1,lv(e,i,o);tt=(e.flags&131072)!==0}else tt=!1,we&&(i.flags&1048576)!==0&&qh(i,os,i.index);switch(i.lanes=0,i.tag){case 16:e:{var d=i.pendingProps;if(e=Da(i.elementType),i.type=e,typeof e=="function")Ir(e)?(d=Ba(e,d),i.tag=1,i=sm(null,i,e,d,o)):(i.tag=0,i=Bc(null,i,e,d,o));else{if(e!=null){var m=e.$$typeof;if(m===U){i.tag=11,i=$f(null,i,e,d,o);break e}else if(m===V){i.tag=14,i=Jf(null,i,e,d,o);break e}}throw i=ke(e)||e,Error(s(306,i,""))}}return i;case 0:return Bc(e,i,i.type,i.pendingProps,o);case 1:return d=i.type,m=Ba(d,i.pendingProps),sm(e,i,d,m,o);case 3:e:{if(bt(i,i.stateNode.containerInfo),e===null)throw Error(s(387));d=i.pendingProps;var g=i.memoizedState;m=g.element,dc(e,i),ms(i,d,null,o);var v=i.memoizedState;if(d=v.cache,Wi(i,Je,d),d!==g.cache&&nc(i,[Je],o,!0),fs(),d=v.element,g.isDehydrated)if(g={element:d,isDehydrated:!1,cache:v.cache},i.updateQueue.baseState=g,i.memoizedState=g,i.flags&256){i=om(e,i,d,o);break e}else if(d!==m){m=Pt(Error(s(424)),i),ls(m),i=om(e,i,d,o);break e}else{switch(e=i.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ye=Qt(e.firstChild),ct=i,we=!0,Xi=null,Gt=!0,o=ef(i,null,d,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling}else{if(Ea(),d===m){i=yi(e,i,o);break e}ut(e,i,d,o)}i=i.child}return i;case 26:return tl(e,i),e===null?(o=jp(i.type,null,i.pendingProps,null))?i.memoizedState=o:we||(o=i.type,e=i.pendingProps,d=bl(ce.current).createElement(o),d[rt]=i,d[yt]=e,ht(d,o,e),st(d),i.stateNode=d):i.memoizedState=jp(i.type,e.memoizedProps,i.pendingProps,e.memoizedState),null;case 27:return Xn(i),e===null&&we&&(d=i.stateNode=bp(i.type,i.pendingProps,ce.current),ct=i,Gt=!0,m=Ye,oa(i.type)?(Nd=m,Ye=Qt(d.firstChild)):Ye=m),ut(e,i,i.pendingProps.children,o),tl(e,i),e===null&&(i.flags|=4194304),i.child;case 5:return e===null&&we&&((m=d=Ye)&&(d=Bv(d,i.type,i.pendingProps,Gt),d!==null?(i.stateNode=d,ct=i,Ye=Qt(d.firstChild),Gt=!1,m=!0):m=!1),m||Gi(i)),Xn(i),m=i.type,g=i.pendingProps,v=e!==null?e.memoizedProps:null,d=g.children,bd(m,g)?d=null:v!==null&&bd(m,v)&&(i.flags|=32),i.memoizedState!==null&&(m=xc(e,i,$b,null,null,o),Os._currentValue=m),tl(e,i),ut(e,i,d,o),i.child;case 6:return e===null&&we&&((e=o=Ye)&&(o=Hv(o,i.pendingProps,Gt),o!==null?(i.stateNode=o,ct=i,Ye=null,e=!0):e=!1),e||Gi(i)),null;case 13:return lm(e,i,o);case 4:return bt(i,i.stateNode.containerInfo),d=i.pendingProps,e===null?i.child=Ra(i,null,d,o):ut(e,i,d,o),i.child;case 11:return $f(e,i,i.type,i.pendingProps,o);case 7:return ut(e,i,i.pendingProps,o),i.child;case 8:return ut(e,i,i.pendingProps.children,o),i.child;case 12:return ut(e,i,i.pendingProps.children,o),i.child;case 10:return d=i.pendingProps,Wi(i,i.type,d.value),ut(e,i,d.children,o),i.child;case 9:return m=i.type._context,d=i.pendingProps.children,Aa(i),m=dt(m),d=d(m),i.flags|=1,ut(e,i,d,o),i.child;case 14:return Jf(e,i,i.type,i.pendingProps,o);case 15:return em(e,i,i.type,i.pendingProps,o);case 19:return cm(e,i,o);case 31:return ov(e,i,o);case 22:return tm(e,i,o,i.pendingProps);case 24:return Aa(i),d=dt(Je),e===null?(m=lc(),m===null&&(m=Le,g=sc(),m.pooledCache=g,g.refCount++,g!==null&&(m.pooledCacheLanes|=o),m=g),i.memoizedState={parent:d,cache:m},cc(i),Wi(i,Je,m)):((e.lanes&o)!==0&&(dc(e,i),ms(i,null,null,o),fs()),m=e.memoizedState,g=i.memoizedState,m.parent!==d?(m={parent:d,cache:d},i.memoizedState=m,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=m),Wi(i,Je,d)):(d=g.cache,Wi(i,Je,d),d!==m.cache&&nc(i,[Je],o,!0))),ut(e,i,i.pendingProps.children,o),i.child;case 29:throw i.pendingProps}throw Error(s(156,i.tag))}function ji(e){e.flags|=4}function Xc(e,i,o,d,m){if((i=(e.mode&32)!==0)&&(i=!1),i){if(e.flags|=16777216,(m&335544128)===m)if(e.stateNode.complete)e.flags|=8192;else if(Bm())e.flags|=8192;else throw Oa=Uo,rc}else e.flags&=-16777217}function um(e,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!kp(i))if(Bm())e.flags|=8192;else throw Oa=Uo,rc}function al(e,i){i!==null&&(e.flags|=4),e.flags&16384&&(i=e.tag!==22?Pu():536870912,e.lanes|=i,Cn|=i)}function ys(e,i){if(!we)switch(e.tailMode){case"hidden":i=e.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?e.tail=null:o.sibling=null;break;case"collapsed":o=e.tail;for(var d=null;o!==null;)o.alternate!==null&&(d=o),o=o.sibling;d===null?i||e.tail===null?e.tail=null:e.tail.sibling=null:d.sibling=null}}function Ue(e){var i=e.alternate!==null&&e.alternate.child===e.child,o=0,d=0;if(i)for(var m=e.child;m!==null;)o|=m.lanes|m.childLanes,d|=m.subtreeFlags&65011712,d|=m.flags&65011712,m.return=e,m=m.sibling;else for(m=e.child;m!==null;)o|=m.lanes|m.childLanes,d|=m.subtreeFlags,d|=m.flags,m.return=e,m=m.sibling;return e.subtreeFlags|=d,e.childLanes=o,i}function rv(e,i,o){var d=i.pendingProps;switch(Jr(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(i),null;case 1:return Ue(i),null;case 3:return o=i.stateNode,d=null,e!==null&&(d=e.memoizedState.cache),i.memoizedState.cache!==d&&(i.flags|=2048),xi(Je),Ie(),o.pendingContext&&(o.context=o.pendingContext,o.pendingContext=null),(e===null||e.child===null)&&(mn(i)?ji(i):e===null||e.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,tc())),Ue(i),null;case 26:var m=i.type,g=i.memoizedState;return e===null?(ji(i),g!==null?(Ue(i),um(i,g)):(Ue(i),Xc(i,m,null,d,o))):g?g!==e.memoizedState?(ji(i),Ue(i),um(i,g)):(Ue(i),i.flags&=-16777217):(e=e.memoizedProps,e!==d&&ji(i),Ue(i),Xc(i,m,e,d,o)),null;case 27:if(mo(i),o=ce.current,m=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==d&&ji(i);else{if(!d){if(i.stateNode===null)throw Error(s(166));return Ue(i),null}e=ee.current,mn(i)?Ph(i):(e=bp(m,d,o),i.stateNode=e,ji(i))}return Ue(i),null;case 5:if(mo(i),m=i.type,e!==null&&i.stateNode!=null)e.memoizedProps!==d&&ji(i);else{if(!d){if(i.stateNode===null)throw Error(s(166));return Ue(i),null}if(g=ee.current,mn(i))Ph(i);else{var v=bl(ce.current);switch(g){case 1:g=v.createElementNS("http://www.w3.org/2000/svg",m);break;case 2:g=v.createElementNS("http://www.w3.org/1998/Math/MathML",m);break;default:switch(m){case"svg":g=v.createElementNS("http://www.w3.org/2000/svg",m);break;case"math":g=v.createElementNS("http://www.w3.org/1998/Math/MathML",m);break;case"script":g=v.createElement("div"),g.innerHTML="<script><\/script>",g=g.removeChild(g.firstChild);break;case"select":g=typeof d.is=="string"?v.createElement("select",{is:d.is}):v.createElement("select"),d.multiple?g.multiple=!0:d.size&&(g.size=d.size);break;default:g=typeof d.is=="string"?v.createElement(m,{is:d.is}):v.createElement(m)}}g[rt]=i,g[yt]=d;e:for(v=i.child;v!==null;){if(v.tag===5||v.tag===6)g.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===i)break e;for(;v.sibling===null;){if(v.return===null||v.return===i)break e;v=v.return}v.sibling.return=v.return,v=v.sibling}i.stateNode=g;e:switch(ht(g,m,d),m){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}d&&ji(i)}}return Ue(i),Xc(i,i.type,e===null?null:e.memoizedProps,i.pendingProps,o),null;case 6:if(e&&i.stateNode!=null)e.memoizedProps!==d&&ji(i);else{if(typeof d!="string"&&i.stateNode===null)throw Error(s(166));if(e=ce.current,mn(i)){if(e=i.stateNode,o=i.memoizedProps,d=null,m=ct,m!==null)switch(m.tag){case 27:case 5:d=m.memoizedProps}e[rt]=i,e=!!(e.nodeValue===o||d!==null&&d.suppressHydrationWarning===!0||lp(e.nodeValue,o)),e||Gi(i,!0)}else e=bl(e).createTextNode(d),e[rt]=i,i.stateNode=e}return Ue(i),null;case 31:if(o=i.memoizedState,e===null||e.memoizedState!==null){if(d=mn(i),o!==null){if(e===null){if(!d)throw Error(s(318));if(e=i.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[rt]=i}else Ea(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ue(i),e=!1}else o=tc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),e=!0;if(!e)return i.flags&256?(Rt(i),i):(Rt(i),null);if((i.flags&128)!==0)throw Error(s(558))}return Ue(i),null;case 13:if(d=i.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(m=mn(i),d!==null&&d.dehydrated!==null){if(e===null){if(!m)throw Error(s(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(s(317));m[rt]=i}else Ea(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ue(i),m=!1}else m=tc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=m),m=!0;if(!m)return i.flags&256?(Rt(i),i):(Rt(i),null)}return Rt(i),(i.flags&128)!==0?(i.lanes=o,i):(o=d!==null,e=e!==null&&e.memoizedState!==null,o&&(d=i.child,m=null,d.alternate!==null&&d.alternate.memoizedState!==null&&d.alternate.memoizedState.cachePool!==null&&(m=d.alternate.memoizedState.cachePool.pool),g=null,d.memoizedState!==null&&d.memoizedState.cachePool!==null&&(g=d.memoizedState.cachePool.pool),g!==m&&(d.flags|=2048)),o!==e&&o&&(i.child.flags|=8192),al(i,i.updateQueue),Ue(i),null);case 4:return Ie(),e===null&&fd(i.stateNode.containerInfo),Ue(i),null;case 10:return xi(i.type),Ue(i),null;case 19:if(P(Ze),d=i.memoizedState,d===null)return Ue(i),null;if(m=(i.flags&128)!==0,g=d.rendering,g===null)if(m)ys(d,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=i.child;e!==null;){if(g=Fo(e),g!==null){for(i.flags|=128,ys(d,!1),e=g.updateQueue,i.updateQueue=e,al(i,e),i.subtreeFlags=0,e=o,o=i.child;o!==null;)Hh(o,e),o=o.sibling;return $(Ze,Ze.current&1|2),we&&pi(i,d.treeForkCount),i.child}e=e.sibling}d.tail!==null&&Et()>rl&&(i.flags|=128,m=!0,ys(d,!1),i.lanes=4194304)}else{if(!m)if(e=Fo(g),e!==null){if(i.flags|=128,m=!0,e=e.updateQueue,i.updateQueue=e,al(i,e),ys(d,!0),d.tail===null&&d.tailMode==="hidden"&&!g.alternate&&!we)return Ue(i),null}else 2*Et()-d.renderingStartTime>rl&&o!==536870912&&(i.flags|=128,m=!0,ys(d,!1),i.lanes=4194304);d.isBackwards?(g.sibling=i.child,i.child=g):(e=d.last,e!==null?e.sibling=g:i.child=g,d.last=g)}return d.tail!==null?(e=d.tail,d.rendering=e,d.tail=e.sibling,d.renderingStartTime=Et(),e.sibling=null,o=Ze.current,$(Ze,m?o&1|2:o&1),we&&pi(i,d.treeForkCount),e):(Ue(i),null);case 22:case 23:return Rt(i),mc(),d=i.memoizedState!==null,e!==null?e.memoizedState!==null!==d&&(i.flags|=8192):d&&(i.flags|=8192),d?(o&536870912)!==0&&(i.flags&128)===0&&(Ue(i),i.subtreeFlags&6&&(i.flags|=8192)):Ue(i),o=i.updateQueue,o!==null&&al(i,o.retryQueue),o=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(o=e.memoizedState.cachePool.pool),d=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(d=i.memoizedState.cachePool.pool),d!==o&&(i.flags|=2048),e!==null&&P(Ta),null;case 24:return o=null,e!==null&&(o=e.memoizedState.cache),i.memoizedState.cache!==o&&(i.flags|=2048),xi(Je),Ue(i),null;case 25:return null;case 30:return null}throw Error(s(156,i.tag))}function cv(e,i){switch(Jr(i),i.tag){case 1:return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 3:return xi(Je),Ie(),e=i.flags,(e&65536)!==0&&(e&128)===0?(i.flags=e&-65537|128,i):null;case 26:case 27:case 5:return mo(i),null;case 31:if(i.memoizedState!==null){if(Rt(i),i.alternate===null)throw Error(s(340));Ea()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 13:if(Rt(i),e=i.memoizedState,e!==null&&e.dehydrated!==null){if(i.alternate===null)throw Error(s(340));Ea()}return e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 19:return P(Ze),null;case 4:return Ie(),null;case 10:return xi(i.type),null;case 22:case 23:return Rt(i),mc(),e!==null&&P(Ta),e=i.flags,e&65536?(i.flags=e&-65537|128,i):null;case 24:return xi(Je),null;case 25:return null;default:return null}}function hm(e,i){switch(Jr(i),i.tag){case 3:xi(Je),Ie();break;case 26:case 27:case 5:mo(i);break;case 4:Ie();break;case 31:i.memoizedState!==null&&Rt(i);break;case 13:Rt(i);break;case 19:P(Ze);break;case 10:xi(i.type);break;case 22:case 23:Rt(i),mc(),e!==null&&P(Ta);break;case 24:xi(Je)}}function js(e,i){try{var o=i.updateQueue,d=o!==null?o.lastEffect:null;if(d!==null){var m=d.next;o=m;do{if((o.tag&e)===e){d=void 0;var g=o.create,v=o.inst;d=g(),v.destroy=d}o=o.next}while(o!==m)}}catch(N){ze(i,i.return,N)}}function Ji(e,i,o){try{var d=i.updateQueue,m=d!==null?d.lastEffect:null;if(m!==null){var g=m.next;d=g;do{if((d.tag&e)===e){var v=d.inst,N=v.destroy;if(N!==void 0){v.destroy=void 0,m=i;var C=o,R=N;try{R()}catch(q){ze(m,C,q)}}}d=d.next}while(d!==g)}}catch(q){ze(i,i.return,q)}}function fm(e){var i=e.updateQueue;if(i!==null){var o=e.stateNode;try{af(i,o)}catch(d){ze(e,e.return,d)}}}function mm(e,i,o){o.props=Ba(e.type,e.memoizedProps),o.state=e.memoizedState;try{o.componentWillUnmount()}catch(d){ze(e,i,d)}}function ws(e,i){try{var o=e.ref;if(o!==null){switch(e.tag){case 26:case 27:case 5:var d=e.stateNode;break;case 30:d=e.stateNode;break;default:d=e.stateNode}typeof o=="function"?e.refCleanup=o(d):o.current=d}}catch(m){ze(e,i,m)}}function ai(e,i){var o=e.ref,d=e.refCleanup;if(o!==null)if(typeof d=="function")try{d()}catch(m){ze(e,i,m)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof o=="function")try{o(null)}catch(m){ze(e,i,m)}else o.current=null}function pm(e){var i=e.type,o=e.memoizedProps,d=e.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":o.autoFocus&&d.focus();break e;case"img":o.src?d.src=o.src:o.srcSet&&(d.srcset=o.srcSet)}}catch(m){ze(e,e.return,m)}}function Gc(e,i,o){try{var d=e.stateNode;Av(d,e.type,o,i),d[yt]=i}catch(m){ze(e,e.return,m)}}function gm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&oa(e.type)||e.tag===4}function Wc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||gm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,i,o){var d=e.tag;if(d===5||d===6)e=e.stateNode,i?(o.nodeType===9?o.body:o.nodeName==="HTML"?o.ownerDocument.body:o).insertBefore(e,i):(i=o.nodeType===9?o.body:o.nodeName==="HTML"?o.ownerDocument.body:o,i.appendChild(e),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=hi));else if(d!==4&&(d===27&&oa(e.type)&&(o=e.stateNode,i=null),e=e.child,e!==null))for(Qc(e,i,o),e=e.sibling;e!==null;)Qc(e,i,o),e=e.sibling}function nl(e,i,o){var d=e.tag;if(d===5||d===6)e=e.stateNode,i?o.insertBefore(e,i):o.appendChild(e);else if(d!==4&&(d===27&&oa(e.type)&&(o=e.stateNode),e=e.child,e!==null))for(nl(e,i,o),e=e.sibling;e!==null;)nl(e,i,o),e=e.sibling}function xm(e){var i=e.stateNode,o=e.memoizedProps;try{for(var d=e.type,m=i.attributes;m.length;)i.removeAttributeNode(m[0]);ht(i,d,o),i[rt]=e,i[yt]=o}catch(g){ze(e,e.return,g)}}var wi=!1,it=!1,Ic=!1,bm=typeof WeakSet=="function"?WeakSet:Set,ot=null;function dv(e,i){if(e=e.containerInfo,gd=_l,e=Eh(e),Vr(e)){if("selectionStart"in e)var o={start:e.selectionStart,end:e.selectionEnd};else e:{o=(o=e.ownerDocument)&&o.defaultView||window;var d=o.getSelection&&o.getSelection();if(d&&d.rangeCount!==0){o=d.anchorNode;var m=d.anchorOffset,g=d.focusNode;d=d.focusOffset;try{o.nodeType,g.nodeType}catch{o=null;break e}var v=0,N=-1,C=-1,R=0,q=0,G=e,H=null;t:for(;;){for(var Y;G!==o||m!==0&&G.nodeType!==3||(N=v+m),G!==g||d!==0&&G.nodeType!==3||(C=v+d),G.nodeType===3&&(v+=G.nodeValue.length),(Y=G.firstChild)!==null;)H=G,G=Y;for(;;){if(G===e)break t;if(H===o&&++R===m&&(N=v),H===g&&++q===d&&(C=v),(Y=G.nextSibling)!==null)break;G=H,H=G.parentNode}G=Y}o=N===-1||C===-1?null:{start:N,end:C}}else o=null}o=o||{start:0,end:0}}else o=null;for(xd={focusedElem:e,selectionRange:o},_l=!1,ot=i;ot!==null;)if(i=ot,e=i.child,(i.subtreeFlags&1028)!==0&&e!==null)e.return=i,ot=e;else for(;ot!==null;){switch(i=ot,g=i.alternate,e=i.flags,i.tag){case 0:if((e&4)!==0&&(e=i.updateQueue,e=e!==null?e.events:null,e!==null))for(o=0;o<e.length;o++)m=e[o],m.ref.impl=m.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&g!==null){e=void 0,o=i,m=g.memoizedProps,g=g.memoizedState,d=o.stateNode;try{var te=Ba(o.type,m);e=d.getSnapshotBeforeUpdate(te,g),d.__reactInternalSnapshotBeforeUpdate=e}catch(le){ze(o,o.return,le)}}break;case 3:if((e&1024)!==0){if(e=i.stateNode.containerInfo,o=e.nodeType,o===9)yd(e);else if(o===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":yd(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=i.sibling,e!==null){e.return=i.return,ot=e;break}ot=i.return}}function vm(e,i,o){var d=o.flags;switch(o.tag){case 0:case 11:case 15:Si(e,o),d&4&&js(5,o);break;case 1:if(Si(e,o),d&4)if(e=o.stateNode,i===null)try{e.componentDidMount()}catch(v){ze(o,o.return,v)}else{var m=Ba(o.type,i.memoizedProps);i=i.memoizedState;try{e.componentDidUpdate(m,i,e.__reactInternalSnapshotBeforeUpdate)}catch(v){ze(o,o.return,v)}}d&64&&fm(o),d&512&&ws(o,o.return);break;case 3:if(Si(e,o),d&64&&(e=o.updateQueue,e!==null)){if(i=null,o.child!==null)switch(o.child.tag){case 27:case 5:i=o.child.stateNode;break;case 1:i=o.child.stateNode}try{af(e,i)}catch(v){ze(o,o.return,v)}}break;case 27:i===null&&d&4&&xm(o);case 26:case 5:Si(e,o),i===null&&d&4&&pm(o),d&512&&ws(o,o.return);break;case 12:Si(e,o);break;case 31:Si(e,o),d&4&&wm(e,o);break;case 13:Si(e,o),d&4&&Nm(e,o),d&64&&(e=o.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(o=vv.bind(null,o),Yv(e,o))));break;case 22:if(d=o.memoizedState!==null||wi,!d){i=i!==null&&i.memoizedState!==null||it,m=wi;var g=it;wi=d,(it=i)&&!g?_i(e,o,(o.subtreeFlags&8772)!==0):Si(e,o),wi=m,it=g}break;case 30:break;default:Si(e,o)}}function ym(e){var i=e.alternate;i!==null&&(e.alternate=null,ym(i)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(i=e.stateNode,i!==null&&_r(i)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ve=null,wt=!1;function Ni(e,i,o){for(o=o.child;o!==null;)jm(e,i,o),o=o.sibling}function jm(e,i,o){if(zt&&typeof zt.onCommitFiberUnmount=="function")try{zt.onCommitFiberUnmount(Gn,o)}catch{}switch(o.tag){case 26:it||ai(o,i),Ni(e,i,o),o.memoizedState?o.memoizedState.count--:o.stateNode&&(o=o.stateNode,o.parentNode.removeChild(o));break;case 27:it||ai(o,i);var d=Ve,m=wt;oa(o.type)&&(Ve=o.stateNode,wt=!1),Ni(e,i,o),As(o.stateNode),Ve=d,wt=m;break;case 5:it||ai(o,i);case 6:if(d=Ve,m=wt,Ve=null,Ni(e,i,o),Ve=d,wt=m,Ve!==null)if(wt)try{(Ve.nodeType===9?Ve.body:Ve.nodeName==="HTML"?Ve.ownerDocument.body:Ve).removeChild(o.stateNode)}catch(g){ze(o,i,g)}else try{Ve.removeChild(o.stateNode)}catch(g){ze(o,i,g)}break;case 18:Ve!==null&&(wt?(e=Ve,fp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,o.stateNode),Rn(e)):fp(Ve,o.stateNode));break;case 4:d=Ve,m=wt,Ve=o.stateNode.containerInfo,wt=!0,Ni(e,i,o),Ve=d,wt=m;break;case 0:case 11:case 14:case 15:Ji(2,o,i),it||Ji(4,o,i),Ni(e,i,o);break;case 1:it||(ai(o,i),d=o.stateNode,typeof d.componentWillUnmount=="function"&&mm(o,i,d)),Ni(e,i,o);break;case 21:Ni(e,i,o);break;case 22:it=(d=it)||o.memoizedState!==null,Ni(e,i,o),it=d;break;default:Ni(e,i,o)}}function wm(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Rn(e)}catch(o){ze(i,i.return,o)}}}function Nm(e,i){if(i.memoizedState===null&&(e=i.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Rn(e)}catch(o){ze(i,i.return,o)}}function uv(e){switch(e.tag){case 31:case 13:case 19:var i=e.stateNode;return i===null&&(i=e.stateNode=new bm),i;case 22:return e=e.stateNode,i=e._retryCache,i===null&&(i=e._retryCache=new bm),i;default:throw Error(s(435,e.tag))}}function sl(e,i){var o=uv(e);i.forEach(function(d){if(!o.has(d)){o.add(d);var m=yv.bind(null,e,d);d.then(m,m)}})}function Nt(e,i){var o=i.deletions;if(o!==null)for(var d=0;d<o.length;d++){var m=o[d],g=e,v=i,N=v;e:for(;N!==null;){switch(N.tag){case 27:if(oa(N.type)){Ve=N.stateNode,wt=!1;break e}break;case 5:Ve=N.stateNode,wt=!1;break e;case 3:case 4:Ve=N.stateNode.containerInfo,wt=!0;break e}N=N.return}if(Ve===null)throw Error(s(160));jm(g,v,m),Ve=null,wt=!1,g=m.alternate,g!==null&&(g.return=null),m.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)Sm(i,e),i=i.sibling}var $t=null;function Sm(e,i){var o=e.alternate,d=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Nt(i,e),St(e),d&4&&(Ji(3,e,e.return),js(3,e),Ji(5,e,e.return));break;case 1:Nt(i,e),St(e),d&512&&(it||o===null||ai(o,o.return)),d&64&&wi&&(e=e.updateQueue,e!==null&&(d=e.callbacks,d!==null&&(o=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=o===null?d:o.concat(d))));break;case 26:var m=$t;if(Nt(i,e),St(e),d&512&&(it||o===null||ai(o,o.return)),d&4){var g=o!==null?o.memoizedState:null;if(d=e.memoizedState,o===null)if(d===null)if(e.stateNode===null){e:{d=e.type,o=e.memoizedProps,m=m.ownerDocument||m;t:switch(d){case"title":g=m.getElementsByTagName("title")[0],(!g||g[In]||g[rt]||g.namespaceURI==="http://www.w3.org/2000/svg"||g.hasAttribute("itemprop"))&&(g=m.createElement(d),m.head.insertBefore(g,m.querySelector("head > title"))),ht(g,d,o),g[rt]=e,st(g),d=g;break e;case"link":var v=Sp("link","href",m).get(d+(o.href||""));if(v){for(var N=0;N<v.length;N++)if(g=v[N],g.getAttribute("href")===(o.href==null||o.href===""?null:o.href)&&g.getAttribute("rel")===(o.rel==null?null:o.rel)&&g.getAttribute("title")===(o.title==null?null:o.title)&&g.getAttribute("crossorigin")===(o.crossOrigin==null?null:o.crossOrigin)){v.splice(N,1);break t}}g=m.createElement(d),ht(g,d,o),m.head.appendChild(g);break;case"meta":if(v=Sp("meta","content",m).get(d+(o.content||""))){for(N=0;N<v.length;N++)if(g=v[N],g.getAttribute("content")===(o.content==null?null:""+o.content)&&g.getAttribute("name")===(o.name==null?null:o.name)&&g.getAttribute("property")===(o.property==null?null:o.property)&&g.getAttribute("http-equiv")===(o.httpEquiv==null?null:o.httpEquiv)&&g.getAttribute("charset")===(o.charSet==null?null:o.charSet)){v.splice(N,1);break t}}g=m.createElement(d),ht(g,d,o),m.head.appendChild(g);break;default:throw Error(s(468,d))}g[rt]=e,st(g),d=g}e.stateNode=d}else _p(m,e.type,e.stateNode);else e.stateNode=Np(m,d,e.memoizedProps);else g!==d?(g===null?o.stateNode!==null&&(o=o.stateNode,o.parentNode.removeChild(o)):g.count--,d===null?_p(m,e.type,e.stateNode):Np(m,d,e.memoizedProps)):d===null&&e.stateNode!==null&&Gc(e,e.memoizedProps,o.memoizedProps)}break;case 27:Nt(i,e),St(e),d&512&&(it||o===null||ai(o,o.return)),o!==null&&d&4&&Gc(e,e.memoizedProps,o.memoizedProps);break;case 5:if(Nt(i,e),St(e),d&512&&(it||o===null||ai(o,o.return)),e.flags&32){m=e.stateNode;try{nn(m,"")}catch(te){ze(e,e.return,te)}}d&4&&e.stateNode!=null&&(m=e.memoizedProps,Gc(e,m,o!==null?o.memoizedProps:m)),d&1024&&(Ic=!0);break;case 6:if(Nt(i,e),St(e),d&4){if(e.stateNode===null)throw Error(s(162));d=e.memoizedProps,o=e.stateNode;try{o.nodeValue=d}catch(te){ze(e,e.return,te)}}break;case 3:if(jl=null,m=$t,$t=vl(i.containerInfo),Nt(i,e),$t=m,St(e),d&4&&o!==null&&o.memoizedState.isDehydrated)try{Rn(i.containerInfo)}catch(te){ze(e,e.return,te)}Ic&&(Ic=!1,_m(e));break;case 4:d=$t,$t=vl(e.stateNode.containerInfo),Nt(i,e),St(e),$t=d;break;case 12:Nt(i,e),St(e);break;case 31:Nt(i,e),St(e),d&4&&(d=e.updateQueue,d!==null&&(e.updateQueue=null,sl(e,d)));break;case 13:Nt(i,e),St(e),e.child.flags&8192&&e.memoizedState!==null!=(o!==null&&o.memoizedState!==null)&&(ll=Et()),d&4&&(d=e.updateQueue,d!==null&&(e.updateQueue=null,sl(e,d)));break;case 22:m=e.memoizedState!==null;var C=o!==null&&o.memoizedState!==null,R=wi,q=it;if(wi=R||m,it=q||C,Nt(i,e),it=q,wi=R,St(e),d&8192)e:for(i=e.stateNode,i._visibility=m?i._visibility&-2:i._visibility|1,m&&(o===null||C||wi||it||Ha(e)),o=null,i=e;;){if(i.tag===5||i.tag===26){if(o===null){C=o=i;try{if(g=C.stateNode,m)v=g.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none";else{N=C.stateNode;var G=C.memoizedProps.style,H=G!=null&&G.hasOwnProperty("display")?G.display:null;N.style.display=H==null||typeof H=="boolean"?"":(""+H).trim()}}catch(te){ze(C,C.return,te)}}}else if(i.tag===6){if(o===null){C=i;try{C.stateNode.nodeValue=m?"":C.memoizedProps}catch(te){ze(C,C.return,te)}}}else if(i.tag===18){if(o===null){C=i;try{var Y=C.stateNode;m?mp(Y,!0):mp(C.stateNode,!1)}catch(te){ze(C,C.return,te)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===e)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break e;for(;i.sibling===null;){if(i.return===null||i.return===e)break e;o===i&&(o=null),i=i.return}o===i&&(o=null),i.sibling.return=i.return,i=i.sibling}d&4&&(d=e.updateQueue,d!==null&&(o=d.retryQueue,o!==null&&(d.retryQueue=null,sl(e,o))));break;case 19:Nt(i,e),St(e),d&4&&(d=e.updateQueue,d!==null&&(e.updateQueue=null,sl(e,d)));break;case 30:break;case 21:break;default:Nt(i,e),St(e)}}function St(e){var i=e.flags;if(i&2){try{for(var o,d=e.return;d!==null;){if(gm(d)){o=d;break}d=d.return}if(o==null)throw Error(s(160));switch(o.tag){case 27:var m=o.stateNode,g=Wc(e);nl(e,g,m);break;case 5:var v=o.stateNode;o.flags&32&&(nn(v,""),o.flags&=-33);var N=Wc(e);nl(e,N,v);break;case 3:case 4:var C=o.stateNode.containerInfo,R=Wc(e);Qc(e,R,C);break;default:throw Error(s(161))}}catch(q){ze(e,e.return,q)}e.flags&=-3}i&4096&&(e.flags&=-4097)}function _m(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var i=e;_m(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),e=e.sibling}}function Si(e,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)vm(e,i.alternate,i),i=i.sibling}function Ha(e){for(e=e.child;e!==null;){var i=e;switch(i.tag){case 0:case 11:case 14:case 15:Ji(4,i,i.return),Ha(i);break;case 1:ai(i,i.return);var o=i.stateNode;typeof o.componentWillUnmount=="function"&&mm(i,i.return,o),Ha(i);break;case 27:As(i.stateNode);case 26:case 5:ai(i,i.return),Ha(i);break;case 22:i.memoizedState===null&&Ha(i);break;case 30:Ha(i);break;default:Ha(i)}e=e.sibling}}function _i(e,i,o){for(o=o&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var d=i.alternate,m=e,g=i,v=g.flags;switch(g.tag){case 0:case 11:case 15:_i(m,g,o),js(4,g);break;case 1:if(_i(m,g,o),d=g,m=d.stateNode,typeof m.componentDidMount=="function")try{m.componentDidMount()}catch(R){ze(d,d.return,R)}if(d=g,m=d.updateQueue,m!==null){var N=d.stateNode;try{var C=m.shared.hiddenCallbacks;if(C!==null)for(m.shared.hiddenCallbacks=null,m=0;m<C.length;m++)tf(C[m],N)}catch(R){ze(d,d.return,R)}}o&&v&64&&fm(g),ws(g,g.return);break;case 27:xm(g);case 26:case 5:_i(m,g,o),o&&d===null&&v&4&&pm(g),ws(g,g.return);break;case 12:_i(m,g,o);break;case 31:_i(m,g,o),o&&v&4&&wm(m,g);break;case 13:_i(m,g,o),o&&v&4&&Nm(m,g);break;case 22:g.memoizedState===null&&_i(m,g,o),ws(g,g.return);break;case 30:break;default:_i(m,g,o)}i=i.sibling}}function Zc(e,i){var o=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(o=e.memoizedState.cachePool.pool),e=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(e=i.memoizedState.cachePool.pool),e!==o&&(e!=null&&e.refCount++,o!=null&&rs(o))}function Kc(e,i){e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&rs(e))}function Jt(e,i,o,d){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)km(e,i,o,d),i=i.sibling}function km(e,i,o,d){var m=i.flags;switch(i.tag){case 0:case 11:case 15:Jt(e,i,o,d),m&2048&&js(9,i);break;case 1:Jt(e,i,o,d);break;case 3:Jt(e,i,o,d),m&2048&&(e=null,i.alternate!==null&&(e=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==e&&(i.refCount++,e!=null&&rs(e)));break;case 12:if(m&2048){Jt(e,i,o,d),e=i.stateNode;try{var g=i.memoizedProps,v=g.id,N=g.onPostCommit;typeof N=="function"&&N(v,i.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(C){ze(i,i.return,C)}}else Jt(e,i,o,d);break;case 31:Jt(e,i,o,d);break;case 13:Jt(e,i,o,d);break;case 23:break;case 22:g=i.stateNode,v=i.alternate,i.memoizedState!==null?g._visibility&2?Jt(e,i,o,d):Ns(e,i):g._visibility&2?Jt(e,i,o,d):(g._visibility|=2,Sn(e,i,o,d,(i.subtreeFlags&10256)!==0||!1)),m&2048&&Zc(v,i);break;case 24:Jt(e,i,o,d),m&2048&&Kc(i.alternate,i);break;default:Jt(e,i,o,d)}}function Sn(e,i,o,d,m){for(m=m&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var g=e,v=i,N=o,C=d,R=v.flags;switch(v.tag){case 0:case 11:case 15:Sn(g,v,N,C,m),js(8,v);break;case 23:break;case 22:var q=v.stateNode;v.memoizedState!==null?q._visibility&2?Sn(g,v,N,C,m):Ns(g,v):(q._visibility|=2,Sn(g,v,N,C,m)),m&&R&2048&&Zc(v.alternate,v);break;case 24:Sn(g,v,N,C,m),m&&R&2048&&Kc(v.alternate,v);break;default:Sn(g,v,N,C,m)}i=i.sibling}}function Ns(e,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var o=e,d=i,m=d.flags;switch(d.tag){case 22:Ns(o,d),m&2048&&Zc(d.alternate,d);break;case 24:Ns(o,d),m&2048&&Kc(d.alternate,d);break;default:Ns(o,d)}i=i.sibling}}var Ss=8192;function _n(e,i,o){if(e.subtreeFlags&Ss)for(e=e.child;e!==null;)Cm(e,i,o),e=e.sibling}function Cm(e,i,o){switch(e.tag){case 26:_n(e,i,o),e.flags&Ss&&e.memoizedState!==null&&Kv(o,$t,e.memoizedState,e.memoizedProps);break;case 5:_n(e,i,o);break;case 3:case 4:var d=$t;$t=vl(e.stateNode.containerInfo),_n(e,i,o),$t=d;break;case 22:e.memoizedState===null&&(d=e.alternate,d!==null&&d.memoizedState!==null?(d=Ss,Ss=16777216,_n(e,i,o),Ss=d):_n(e,i,o));break;default:_n(e,i,o)}}function Mm(e){var i=e.alternate;if(i!==null&&(e=i.child,e!==null)){i.child=null;do i=e.sibling,e.sibling=null,e=i;while(e!==null)}}function _s(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var o=0;o<i.length;o++){var d=i[o];ot=d,zm(d,e)}Mm(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Em(e),e=e.sibling}function Em(e){switch(e.tag){case 0:case 11:case 15:_s(e),e.flags&2048&&Ji(9,e,e.return);break;case 3:_s(e);break;case 12:_s(e);break;case 22:var i=e.stateNode;e.memoizedState!==null&&i._visibility&2&&(e.return===null||e.return.tag!==13)?(i._visibility&=-3,ol(e)):_s(e);break;default:_s(e)}}function ol(e){var i=e.deletions;if((e.flags&16)!==0){if(i!==null)for(var o=0;o<i.length;o++){var d=i[o];ot=d,zm(d,e)}Mm(e)}for(e=e.child;e!==null;){switch(i=e,i.tag){case 0:case 11:case 15:Ji(8,i,i.return),ol(i);break;case 22:o=i.stateNode,o._visibility&2&&(o._visibility&=-3,ol(i));break;default:ol(i)}e=e.sibling}}function zm(e,i){for(;ot!==null;){var o=ot;switch(o.tag){case 0:case 11:case 15:Ji(8,o,i);break;case 23:case 22:if(o.memoizedState!==null&&o.memoizedState.cachePool!==null){var d=o.memoizedState.cachePool.pool;d!=null&&d.refCount++}break;case 24:rs(o.memoizedState.cache)}if(d=o.child,d!==null)d.return=o,ot=d;else e:for(o=e;ot!==null;){d=ot;var m=d.sibling,g=d.return;if(ym(d),d===o){ot=null;break e}if(m!==null){m.return=g,ot=m;break e}ot=g}}}var hv={getCacheForType:function(e){var i=dt(Je),o=i.data.get(e);return o===void 0&&(o=e(),i.data.set(e,o)),o},cacheSignal:function(){return dt(Je).controller.signal}},fv=typeof WeakMap=="function"?WeakMap:Map,Ce=0,Le=null,ge=null,ve=0,Ee=0,Lt=null,ea=!1,kn=!1,$c=!1,ki=0,We=0,ta=0,Ya=0,Jc=0,Bt=0,Cn=0,ks=null,_t=null,ed=!1,ll=0,Am=0,rl=1/0,cl=null,ia=null,at=0,aa=null,Mn=null,Ci=0,td=0,id=null,Tm=null,Cs=0,ad=null;function Ht(){return(Ce&2)!==0&&ve!==0?ve&-ve:B.T!==null?cd():Wu()}function Dm(){if(Bt===0)if((ve&536870912)===0||we){var e=xo;xo<<=1,(xo&3932160)===0&&(xo=262144),Bt=e}else Bt=536870912;return e=Ot.current,e!==null&&(e.flags|=32),Bt}function kt(e,i,o){(e===Le&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)&&(En(e,0),na(e,ve,Bt,!1)),Qn(e,o),((Ce&2)===0||e!==Le)&&(e===Le&&((Ce&2)===0&&(Ya|=o),We===4&&na(e,ve,Bt,!1)),ni(e))}function Om(e,i,o){if((Ce&6)!==0)throw Error(s(327));var d=!o&&(i&127)===0&&(i&e.expiredLanes)===0||Wn(e,i),m=d?gv(e,i):sd(e,i,!0),g=d;do{if(m===0){kn&&!d&&na(e,i,0,!1);break}else{if(o=e.current.alternate,g&&!mv(o)){m=sd(e,i,!1),g=!1;continue}if(m===2){if(g=i,e.errorRecoveryDisabledLanes&g)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){i=v;e:{var N=e;m=ks;var C=N.current.memoizedState.isDehydrated;if(C&&(En(N,v).flags|=256),v=sd(N,v,!1),v!==2){if($c&&!C){N.errorRecoveryDisabledLanes|=g,Ya|=g,m=4;break e}g=_t,_t=m,g!==null&&(_t===null?_t=g:_t.push.apply(_t,g))}m=v}if(g=!1,m!==2)continue}}if(m===1){En(e,0),na(e,i,0,!0);break}e:{switch(d=e,g=m,g){case 0:case 1:throw Error(s(345));case 4:if((i&4194048)!==i)break;case 6:na(d,i,Bt,!ea);break e;case 2:_t=null;break;case 3:case 5:break;default:throw Error(s(329))}if((i&62914560)===i&&(m=ll+300-Et(),10<m)){if(na(d,i,Bt,!ea),vo(d,0,!0)!==0)break e;Ci=i,d.timeoutHandle=up(Rm.bind(null,d,o,_t,cl,ed,i,Bt,Ya,Cn,ea,g,"Throttled",-0,0),m);break e}Rm(d,o,_t,cl,ed,i,Bt,Ya,Cn,ea,g,null,-0,0)}}break}while(!0);ni(e)}function Rm(e,i,o,d,m,g,v,N,C,R,q,G,H,Y){if(e.timeoutHandle=-1,G=i.subtreeFlags,G&8192||(G&16785408)===16785408){G={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:hi},Cm(i,g,G);var te=(g&62914560)===g?ll-Et():(g&4194048)===g?Am-Et():0;if(te=$v(G,te),te!==null){Ci=g,e.cancelPendingCommit=te(Pm.bind(null,e,i,g,o,d,m,v,N,C,q,G,null,H,Y)),na(e,g,v,!R);return}}Pm(e,i,g,o,d,m,v,N,C)}function mv(e){for(var i=e;;){var o=i.tag;if((o===0||o===11||o===15)&&i.flags&16384&&(o=i.updateQueue,o!==null&&(o=o.stores,o!==null)))for(var d=0;d<o.length;d++){var m=o[d],g=m.getSnapshot;m=m.value;try{if(!Tt(g(),m))return!1}catch{return!1}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===e)break;for(;i.sibling===null;){if(i.return===null||i.return===e)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function na(e,i,o,d){i&=~Jc,i&=~Ya,e.suspendedLanes|=i,e.pingedLanes&=~i,d&&(e.warmLanes|=i),d=e.expirationTimes;for(var m=i;0<m;){var g=31-At(m),v=1<<g;d[g]=-1,m&=~v}o!==0&&Fu(e,o,i)}function dl(){return(Ce&6)===0?(Ms(0),!1):!0}function nd(){if(ge!==null){if(Ee===0)var e=ge.return;else e=ge,gi=za=null,yc(e),vn=null,ds=0,e=ge;for(;e!==null;)hm(e.alternate,e),e=e.return;ge=null}}function En(e,i){var o=e.timeoutHandle;o!==-1&&(e.timeoutHandle=-1,Ov(o)),o=e.cancelPendingCommit,o!==null&&(e.cancelPendingCommit=null,o()),Ci=0,nd(),Le=e,ge=o=mi(e.current,null),ve=i,Ee=0,Lt=null,ea=!1,kn=Wn(e,i),$c=!1,Cn=Bt=Jc=Ya=ta=We=0,_t=ks=null,ed=!1,(i&8)!==0&&(i|=i&32);var d=e.entangledLanes;if(d!==0)for(e=e.entanglements,d&=i;0<d;){var m=31-At(d),g=1<<m;i|=e[m],d&=~g}return ki=i,Ao(),o}function Lm(e,i){fe=null,B.H=bs,i===bn||i===Yo?(i=Kh(),Ee=3):i===rc?(i=Kh(),Ee=4):Ee=i===Lc?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,Lt=i,ge===null&&(We=1,Jo(e,Pt(i,e.current)))}function Bm(){var e=Ot.current;return e===null?!0:(ve&4194048)===ve?Wt===null:(ve&62914560)===ve||(ve&536870912)!==0?e===Wt:!1}function Hm(){var e=B.H;return B.H=bs,e===null?bs:e}function Ym(){var e=B.A;return B.A=hv,e}function ul(){We=4,ea||(ve&4194048)!==ve&&Ot.current!==null||(kn=!0),(ta&134217727)===0&&(Ya&134217727)===0||Le===null||na(Le,ve,Bt,!1)}function sd(e,i,o){var d=Ce;Ce|=2;var m=Hm(),g=Ym();(Le!==e||ve!==i)&&(cl=null,En(e,i)),i=!1;var v=We;e:do try{if(Ee!==0&&ge!==null){var N=ge,C=Lt;switch(Ee){case 8:nd(),v=6;break e;case 3:case 2:case 9:case 6:Ot.current===null&&(i=!0);var R=Ee;if(Ee=0,Lt=null,zn(e,N,C,R),o&&kn){v=0;break e}break;default:R=Ee,Ee=0,Lt=null,zn(e,N,C,R)}}pv(),v=We;break}catch(q){Lm(e,q)}while(!0);return i&&e.shellSuspendCounter++,gi=za=null,Ce=d,B.H=m,B.A=g,ge===null&&(Le=null,ve=0,Ao()),v}function pv(){for(;ge!==null;)Um(ge)}function gv(e,i){var o=Ce;Ce|=2;var d=Hm(),m=Ym();Le!==e||ve!==i?(cl=null,rl=Et()+500,En(e,i)):kn=Wn(e,i);e:do try{if(Ee!==0&&ge!==null){i=ge;var g=Lt;t:switch(Ee){case 1:Ee=0,Lt=null,zn(e,i,g,1);break;case 2:case 9:if(Ih(g)){Ee=0,Lt=null,qm(i);break}i=function(){Ee!==2&&Ee!==9||Le!==e||(Ee=7),ni(e)},g.then(i,i);break e;case 3:Ee=7;break e;case 4:Ee=5;break e;case 7:Ih(g)?(Ee=0,Lt=null,qm(i)):(Ee=0,Lt=null,zn(e,i,g,7));break;case 5:var v=null;switch(ge.tag){case 26:v=ge.memoizedState;case 5:case 27:var N=ge;if(v?kp(v):N.stateNode.complete){Ee=0,Lt=null;var C=N.sibling;if(C!==null)ge=C;else{var R=N.return;R!==null?(ge=R,hl(R)):ge=null}break t}}Ee=0,Lt=null,zn(e,i,g,5);break;case 6:Ee=0,Lt=null,zn(e,i,g,6);break;case 8:nd(),We=6;break e;default:throw Error(s(462))}}xv();break}catch(q){Lm(e,q)}while(!0);return gi=za=null,B.H=d,B.A=m,Ce=o,ge!==null?0:(Le=null,ve=0,Ao(),We)}function xv(){for(;ge!==null&&!Ux();)Um(ge)}function Um(e){var i=dm(e.alternate,e,ki);e.memoizedProps=e.pendingProps,i===null?hl(e):ge=i}function qm(e){var i=e,o=i.alternate;switch(i.tag){case 15:case 0:i=nm(o,i,i.pendingProps,i.type,void 0,ve);break;case 11:i=nm(o,i,i.pendingProps,i.type.render,i.ref,ve);break;case 5:yc(i);default:hm(o,i),i=ge=Hh(i,ki),i=dm(o,i,ki)}e.memoizedProps=e.pendingProps,i===null?hl(e):ge=i}function zn(e,i,o,d){gi=za=null,yc(i),vn=null,ds=0;var m=i.return;try{if(sv(e,m,i,o,ve)){We=1,Jo(e,Pt(o,e.current)),ge=null;return}}catch(g){if(m!==null)throw ge=m,g;We=1,Jo(e,Pt(o,e.current)),ge=null;return}i.flags&32768?(we||d===1?e=!0:kn||(ve&536870912)!==0?e=!1:(ea=e=!0,(d===2||d===9||d===3||d===6)&&(d=Ot.current,d!==null&&d.tag===13&&(d.flags|=16384))),Vm(i,e)):hl(i)}function hl(e){var i=e;do{if((i.flags&32768)!==0){Vm(i,ea);return}e=i.return;var o=rv(i.alternate,i,ki);if(o!==null){ge=o;return}if(i=i.sibling,i!==null){ge=i;return}ge=i=e}while(i!==null);We===0&&(We=5)}function Vm(e,i){do{var o=cv(e.alternate,e);if(o!==null){o.flags&=32767,ge=o;return}if(o=e.return,o!==null&&(o.flags|=32768,o.subtreeFlags=0,o.deletions=null),!i&&(e=e.sibling,e!==null)){ge=e;return}ge=e=o}while(e!==null);We=6,ge=null}function Pm(e,i,o,d,m,g,v,N,C){e.cancelPendingCommit=null;do fl();while(at!==0);if((Ce&6)!==0)throw Error(s(327));if(i!==null){if(i===e.current)throw Error(s(177));if(g=i.lanes|i.childLanes,g|=Wr,Zx(e,o,g,v,N,C),e===Le&&(ge=Le=null,ve=0),Mn=i,aa=e,Ci=o,td=g,id=m,Tm=d,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,jv(po,function(){return Qm(),null})):(e.callbackNode=null,e.callbackPriority=0),d=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||d){d=B.T,B.T=null,m=I.p,I.p=2,v=Ce,Ce|=4;try{dv(e,i,o)}finally{Ce=v,I.p=m,B.T=d}}at=1,Fm(),Xm(),Gm()}}function Fm(){if(at===1){at=0;var e=aa,i=Mn,o=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||o){o=B.T,B.T=null;var d=I.p;I.p=2;var m=Ce;Ce|=4;try{Sm(i,e);var g=xd,v=Eh(e.containerInfo),N=g.focusedElem,C=g.selectionRange;if(v!==N&&N&&N.ownerDocument&&Mh(N.ownerDocument.documentElement,N)){if(C!==null&&Vr(N)){var R=C.start,q=C.end;if(q===void 0&&(q=R),"selectionStart"in N)N.selectionStart=R,N.selectionEnd=Math.min(q,N.value.length);else{var G=N.ownerDocument||document,H=G&&G.defaultView||window;if(H.getSelection){var Y=H.getSelection(),te=N.textContent.length,le=Math.min(C.start,te),Oe=C.end===void 0?le:Math.min(C.end,te);!Y.extend&&le>Oe&&(v=Oe,Oe=le,le=v);var T=Ch(N,le),z=Ch(N,Oe);if(T&&z&&(Y.rangeCount!==1||Y.anchorNode!==T.node||Y.anchorOffset!==T.offset||Y.focusNode!==z.node||Y.focusOffset!==z.offset)){var O=G.createRange();O.setStart(T.node,T.offset),Y.removeAllRanges(),le>Oe?(Y.addRange(O),Y.extend(z.node,z.offset)):(O.setEnd(z.node,z.offset),Y.addRange(O))}}}}for(G=[],Y=N;Y=Y.parentNode;)Y.nodeType===1&&G.push({element:Y,left:Y.scrollLeft,top:Y.scrollTop});for(typeof N.focus=="function"&&N.focus(),N=0;N<G.length;N++){var F=G[N];F.element.scrollLeft=F.left,F.element.scrollTop=F.top}}_l=!!gd,xd=gd=null}finally{Ce=m,I.p=d,B.T=o}}e.current=i,at=2}}function Xm(){if(at===2){at=0;var e=aa,i=Mn,o=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||o){o=B.T,B.T=null;var d=I.p;I.p=2;var m=Ce;Ce|=4;try{vm(e,i.alternate,i)}finally{Ce=m,I.p=d,B.T=o}}at=3}}function Gm(){if(at===4||at===3){at=0,qx();var e=aa,i=Mn,o=Ci,d=Tm;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?at=5:(at=0,Mn=aa=null,Wm(e,e.pendingLanes));var m=e.pendingLanes;if(m===0&&(ia=null),Nr(o),i=i.stateNode,zt&&typeof zt.onCommitFiberRoot=="function")try{zt.onCommitFiberRoot(Gn,i,void 0,(i.current.flags&128)===128)}catch{}if(d!==null){i=B.T,m=I.p,I.p=2,B.T=null;try{for(var g=e.onRecoverableError,v=0;v<d.length;v++){var N=d[v];g(N.value,{componentStack:N.stack})}}finally{B.T=i,I.p=m}}(Ci&3)!==0&&fl(),ni(e),m=e.pendingLanes,(o&261930)!==0&&(m&42)!==0?e===ad?Cs++:(Cs=0,ad=e):Cs=0,Ms(0)}}function Wm(e,i){(e.pooledCacheLanes&=i)===0&&(i=e.pooledCache,i!=null&&(e.pooledCache=null,rs(i)))}function fl(){return Fm(),Xm(),Gm(),Qm()}function Qm(){if(at!==5)return!1;var e=aa,i=td;td=0;var o=Nr(Ci),d=B.T,m=I.p;try{I.p=32>o?32:o,B.T=null,o=id,id=null;var g=aa,v=Ci;if(at=0,Mn=aa=null,Ci=0,(Ce&6)!==0)throw Error(s(331));var N=Ce;if(Ce|=4,Em(g.current),km(g,g.current,v,o),Ce=N,Ms(0,!1),zt&&typeof zt.onPostCommitFiberRoot=="function")try{zt.onPostCommitFiberRoot(Gn,g)}catch{}return!0}finally{I.p=m,B.T=d,Wm(e,i)}}function Im(e,i,o){i=Pt(o,i),i=Rc(e.stateNode,i,2),e=Zi(e,i,2),e!==null&&(Qn(e,2),ni(e))}function ze(e,i,o){if(e.tag===3)Im(e,e,o);else for(;i!==null;){if(i.tag===3){Im(i,e,o);break}else if(i.tag===1){var d=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(ia===null||!ia.has(d))){e=Pt(o,e),o=Zf(2),d=Zi(i,o,2),d!==null&&(Kf(o,d,i,e),Qn(d,2),ni(d));break}}i=i.return}}function od(e,i,o){var d=e.pingCache;if(d===null){d=e.pingCache=new fv;var m=new Set;d.set(i,m)}else m=d.get(i),m===void 0&&(m=new Set,d.set(i,m));m.has(o)||($c=!0,m.add(o),e=bv.bind(null,e,i,o),i.then(e,e))}function bv(e,i,o){var d=e.pingCache;d!==null&&d.delete(i),e.pingedLanes|=e.suspendedLanes&o,e.warmLanes&=~o,Le===e&&(ve&o)===o&&(We===4||We===3&&(ve&62914560)===ve&&300>Et()-ll?(Ce&2)===0&&En(e,0):Jc|=o,Cn===ve&&(Cn=0)),ni(e)}function Zm(e,i){i===0&&(i=Pu()),e=Ca(e,i),e!==null&&(Qn(e,i),ni(e))}function vv(e){var i=e.memoizedState,o=0;i!==null&&(o=i.retryLane),Zm(e,o)}function yv(e,i){var o=0;switch(e.tag){case 31:case 13:var d=e.stateNode,m=e.memoizedState;m!==null&&(o=m.retryLane);break;case 19:d=e.stateNode;break;case 22:d=e.stateNode._retryCache;break;default:throw Error(s(314))}d!==null&&d.delete(i),Zm(e,o)}function jv(e,i){return vr(e,i)}var ml=null,An=null,ld=!1,pl=!1,rd=!1,sa=0;function ni(e){e!==An&&e.next===null&&(An===null?ml=An=e:An=An.next=e),pl=!0,ld||(ld=!0,Nv())}function Ms(e,i){if(!rd&&pl){rd=!0;do for(var o=!1,d=ml;d!==null;){if(e!==0){var m=d.pendingLanes;if(m===0)var g=0;else{var v=d.suspendedLanes,N=d.pingedLanes;g=(1<<31-At(42|e)+1)-1,g&=m&~(v&~N),g=g&201326741?g&201326741|1:g?g|2:0}g!==0&&(o=!0,ep(d,g))}else g=ve,g=vo(d,d===Le?g:0,d.cancelPendingCommit!==null||d.timeoutHandle!==-1),(g&3)===0||Wn(d,g)||(o=!0,ep(d,g));d=d.next}while(o);rd=!1}}function wv(){Km()}function Km(){pl=ld=!1;var e=0;sa!==0&&Dv()&&(e=sa);for(var i=Et(),o=null,d=ml;d!==null;){var m=d.next,g=$m(d,i);g===0?(d.next=null,o===null?ml=m:o.next=m,m===null&&(An=o)):(o=d,(e!==0||(g&3)!==0)&&(pl=!0)),d=m}at!==0&&at!==5||Ms(e),sa!==0&&(sa=0)}function $m(e,i){for(var o=e.suspendedLanes,d=e.pingedLanes,m=e.expirationTimes,g=e.pendingLanes&-62914561;0<g;){var v=31-At(g),N=1<<v,C=m[v];C===-1?((N&o)===0||(N&d)!==0)&&(m[v]=Ix(N,i)):C<=i&&(e.expiredLanes|=N),g&=~N}if(i=Le,o=ve,o=vo(e,e===i?o:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),d=e.callbackNode,o===0||e===i&&(Ee===2||Ee===9)||e.cancelPendingCommit!==null)return d!==null&&d!==null&&yr(d),e.callbackNode=null,e.callbackPriority=0;if((o&3)===0||Wn(e,o)){if(i=o&-o,i===e.callbackPriority)return i;switch(d!==null&&yr(d),Nr(o)){case 2:case 8:o=qu;break;case 32:o=po;break;case 268435456:o=Vu;break;default:o=po}return d=Jm.bind(null,e),o=vr(o,d),e.callbackPriority=i,e.callbackNode=o,i}return d!==null&&d!==null&&yr(d),e.callbackPriority=2,e.callbackNode=null,2}function Jm(e,i){if(at!==0&&at!==5)return e.callbackNode=null,e.callbackPriority=0,null;var o=e.callbackNode;if(fl()&&e.callbackNode!==o)return null;var d=ve;return d=vo(e,e===Le?d:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),d===0?null:(Om(e,d,i),$m(e,Et()),e.callbackNode!=null&&e.callbackNode===o?Jm.bind(null,e):null)}function ep(e,i){if(fl())return null;Om(e,i,!0)}function Nv(){Rv(function(){(Ce&6)!==0?vr(Uu,wv):Km()})}function cd(){if(sa===0){var e=gn;e===0&&(e=go,go<<=1,(go&261888)===0&&(go=256)),sa=e}return sa}function tp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:No(""+e)}function ip(e,i){var o=i.ownerDocument.createElement("input");return o.name=i.name,o.value=i.value,e.id&&o.setAttribute("form",e.id),i.parentNode.insertBefore(o,i),e=new FormData(e),o.parentNode.removeChild(o),e}function Sv(e,i,o,d,m){if(i==="submit"&&o&&o.stateNode===m){var g=tp((m[yt]||null).action),v=d.submitter;v&&(i=(i=v[yt]||null)?tp(i.formAction):v.getAttribute("formAction"),i!==null&&(g=i,v=null));var N=new Co("action","action",null,d,m);e.push({event:N,listeners:[{instance:null,listener:function(){if(d.defaultPrevented){if(sa!==0){var C=v?ip(m,v):new FormData(m);Ec(o,{pending:!0,data:C,method:m.method,action:g},null,C)}}else typeof g=="function"&&(N.preventDefault(),C=v?ip(m,v):new FormData(m),Ec(o,{pending:!0,data:C,method:m.method,action:g},g,C))},currentTarget:m}]})}}for(var dd=0;dd<Gr.length;dd++){var ud=Gr[dd],_v=ud.toLowerCase(),kv=ud[0].toUpperCase()+ud.slice(1);Kt(_v,"on"+kv)}Kt(Th,"onAnimationEnd"),Kt(Dh,"onAnimationIteration"),Kt(Oh,"onAnimationStart"),Kt("dblclick","onDoubleClick"),Kt("focusin","onFocus"),Kt("focusout","onBlur"),Kt(Vb,"onTransitionRun"),Kt(Pb,"onTransitionStart"),Kt(Fb,"onTransitionCancel"),Kt(Rh,"onTransitionEnd"),tn("onMouseEnter",["mouseout","mouseover"]),tn("onMouseLeave",["mouseout","mouseover"]),tn("onPointerEnter",["pointerout","pointerover"]),tn("onPointerLeave",["pointerout","pointerover"]),Na("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Na("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Na("onBeforeInput",["compositionend","keypress","textInput","paste"]),Na("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Na("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Na("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Es="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Es));function ap(e,i){i=(i&4)!==0;for(var o=0;o<e.length;o++){var d=e[o],m=d.event;d=d.listeners;e:{var g=void 0;if(i)for(var v=d.length-1;0<=v;v--){var N=d[v],C=N.instance,R=N.currentTarget;if(N=N.listener,C!==g&&m.isPropagationStopped())break e;g=N,m.currentTarget=R;try{g(m)}catch(q){zo(q)}m.currentTarget=null,g=C}else for(v=0;v<d.length;v++){if(N=d[v],C=N.instance,R=N.currentTarget,N=N.listener,C!==g&&m.isPropagationStopped())break e;g=N,m.currentTarget=R;try{g(m)}catch(q){zo(q)}m.currentTarget=null,g=C}}}}function xe(e,i){var o=i[Sr];o===void 0&&(o=i[Sr]=new Set);var d=e+"__bubble";o.has(d)||(np(i,e,2,!1),o.add(d))}function hd(e,i,o){var d=0;i&&(d|=4),np(o,e,d,i)}var gl="_reactListening"+Math.random().toString(36).slice(2);function fd(e){if(!e[gl]){e[gl]=!0,Zu.forEach(function(o){o!=="selectionchange"&&(Cv.has(o)||hd(o,!1,e),hd(o,!0,e))});var i=e.nodeType===9?e:e.ownerDocument;i===null||i[gl]||(i[gl]=!0,hd("selectionchange",!1,i))}}function np(e,i,o,d){switch(Dp(i)){case 2:var m=ty;break;case 8:m=iy;break;default:m=Md}o=m.bind(null,i,o,e),m=void 0,!Dr||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(m=!0),d?m!==void 0?e.addEventListener(i,o,{capture:!0,passive:m}):e.addEventListener(i,o,!0):m!==void 0?e.addEventListener(i,o,{passive:m}):e.addEventListener(i,o,!1)}function md(e,i,o,d,m){var g=d;if((i&1)===0&&(i&2)===0&&d!==null)e:for(;;){if(d===null)return;var v=d.tag;if(v===3||v===4){var N=d.stateNode.containerInfo;if(N===m)break;if(v===4)for(v=d.return;v!==null;){var C=v.tag;if((C===3||C===4)&&v.stateNode.containerInfo===m)return;v=v.return}for(;N!==null;){if(v=$a(N),v===null)return;if(C=v.tag,C===5||C===6||C===26||C===27){d=g=v;continue e}N=N.parentNode}}d=d.return}rh(function(){var R=g,q=Ar(o),G=[];e:{var H=Lh.get(e);if(H!==void 0){var Y=Co,te=e;switch(e){case"keypress":if(_o(o)===0)break e;case"keydown":case"keyup":Y=yb;break;case"focusin":te="focus",Y=Br;break;case"focusout":te="blur",Y=Br;break;case"beforeblur":case"afterblur":Y=Br;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Y=uh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Y=rb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Y=Nb;break;case Th:case Dh:case Oh:Y=ub;break;case Rh:Y=_b;break;case"scroll":case"scrollend":Y=ob;break;case"wheel":Y=Cb;break;case"copy":case"cut":case"paste":Y=fb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Y=fh;break;case"toggle":case"beforetoggle":Y=Eb}var le=(i&4)!==0,Oe=!le&&(e==="scroll"||e==="scrollend"),T=le?H!==null?H+"Capture":null:H;le=[];for(var z=R,O;z!==null;){var F=z;if(O=F.stateNode,F=F.tag,F!==5&&F!==26&&F!==27||O===null||T===null||(F=Kn(z,T),F!=null&&le.push(zs(z,F,O))),Oe)break;z=z.return}0<le.length&&(H=new Y(H,te,null,o,q),G.push({event:H,listeners:le}))}}if((i&7)===0){e:{if(H=e==="mouseover"||e==="pointerover",Y=e==="mouseout"||e==="pointerout",H&&o!==zr&&(te=o.relatedTarget||o.fromElement)&&($a(te)||te[Ka]))break e;if((Y||H)&&(H=q.window===q?q:(H=q.ownerDocument)?H.defaultView||H.parentWindow:window,Y?(te=o.relatedTarget||o.toElement,Y=R,te=te?$a(te):null,te!==null&&(Oe=c(te),le=te.tag,te!==Oe||le!==5&&le!==27&&le!==6)&&(te=null)):(Y=null,te=R),Y!==te)){if(le=uh,F="onMouseLeave",T="onMouseEnter",z="mouse",(e==="pointerout"||e==="pointerover")&&(le=fh,F="onPointerLeave",T="onPointerEnter",z="pointer"),Oe=Y==null?H:Zn(Y),O=te==null?H:Zn(te),H=new le(F,z+"leave",Y,o,q),H.target=Oe,H.relatedTarget=O,F=null,$a(q)===R&&(le=new le(T,z+"enter",te,o,q),le.target=O,le.relatedTarget=Oe,F=le),Oe=F,Y&&te)t:{for(le=Mv,T=Y,z=te,O=0,F=T;F;F=le(F))O++;F=0;for(var oe=z;oe;oe=le(oe))F++;for(;0<O-F;)T=le(T),O--;for(;0<F-O;)z=le(z),F--;for(;O--;){if(T===z||z!==null&&T===z.alternate){le=T;break t}T=le(T),z=le(z)}le=null}else le=null;Y!==null&&sp(G,H,Y,le,!1),te!==null&&Oe!==null&&sp(G,Oe,te,le,!0)}}e:{if(H=R?Zn(R):window,Y=H.nodeName&&H.nodeName.toLowerCase(),Y==="select"||Y==="input"&&H.type==="file")var Ne=jh;else if(vh(H))if(wh)Ne=Yb;else{Ne=Bb;var se=Lb}else Y=H.nodeName,!Y||Y.toLowerCase()!=="input"||H.type!=="checkbox"&&H.type!=="radio"?R&&Er(R.elementType)&&(Ne=jh):Ne=Hb;if(Ne&&(Ne=Ne(e,R))){yh(G,Ne,o,q);break e}se&&se(e,H,R),e==="focusout"&&R&&H.type==="number"&&R.memoizedProps.value!=null&&Mr(H,"number",H.value)}switch(se=R?Zn(R):window,e){case"focusin":(vh(se)||se.contentEditable==="true")&&(rn=se,Pr=R,ss=null);break;case"focusout":ss=Pr=rn=null;break;case"mousedown":Fr=!0;break;case"contextmenu":case"mouseup":case"dragend":Fr=!1,zh(G,o,q);break;case"selectionchange":if(qb)break;case"keydown":case"keyup":zh(G,o,q)}var pe;if(Yr)e:{switch(e){case"compositionstart":var ye="onCompositionStart";break e;case"compositionend":ye="onCompositionEnd";break e;case"compositionupdate":ye="onCompositionUpdate";break e}ye=void 0}else ln?xh(e,o)&&(ye="onCompositionEnd"):e==="keydown"&&o.keyCode===229&&(ye="onCompositionStart");ye&&(mh&&o.locale!=="ko"&&(ln||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&ln&&(pe=ch()):(Pi=q,Or="value"in Pi?Pi.value:Pi.textContent,ln=!0)),se=xl(R,ye),0<se.length&&(ye=new hh(ye,e,null,o,q),G.push({event:ye,listeners:se}),pe?ye.data=pe:(pe=bh(o),pe!==null&&(ye.data=pe)))),(pe=Ab?Tb(e,o):Db(e,o))&&(ye=xl(R,"onBeforeInput"),0<ye.length&&(se=new hh("onBeforeInput","beforeinput",null,o,q),G.push({event:se,listeners:ye}),se.data=pe)),Sv(G,e,R,o,q)}ap(G,i)})}function zs(e,i,o){return{instance:e,listener:i,currentTarget:o}}function xl(e,i){for(var o=i+"Capture",d=[];e!==null;){var m=e,g=m.stateNode;if(m=m.tag,m!==5&&m!==26&&m!==27||g===null||(m=Kn(e,o),m!=null&&d.unshift(zs(e,m,g)),m=Kn(e,i),m!=null&&d.push(zs(e,m,g))),e.tag===3)return d;e=e.return}return[]}function Mv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function sp(e,i,o,d,m){for(var g=i._reactName,v=[];o!==null&&o!==d;){var N=o,C=N.alternate,R=N.stateNode;if(N=N.tag,C!==null&&C===d)break;N!==5&&N!==26&&N!==27||R===null||(C=R,m?(R=Kn(o,g),R!=null&&v.unshift(zs(o,R,C))):m||(R=Kn(o,g),R!=null&&v.push(zs(o,R,C)))),o=o.return}v.length!==0&&e.push({event:i,listeners:v})}var Ev=/\r\n?/g,zv=/\u0000|\uFFFD/g;function op(e){return(typeof e=="string"?e:""+e).replace(Ev,`
`).replace(zv,"")}function lp(e,i){return i=op(i),op(e)===i}function De(e,i,o,d,m,g){switch(o){case"children":typeof d=="string"?i==="body"||i==="textarea"&&d===""||nn(e,d):(typeof d=="number"||typeof d=="bigint")&&i!=="body"&&nn(e,""+d);break;case"className":jo(e,"class",d);break;case"tabIndex":jo(e,"tabindex",d);break;case"dir":case"role":case"viewBox":case"width":case"height":jo(e,o,d);break;case"style":oh(e,d,g);break;case"data":if(i!=="object"){jo(e,"data",d);break}case"src":case"href":if(d===""&&(i!=="a"||o!=="href")){e.removeAttribute(o);break}if(d==null||typeof d=="function"||typeof d=="symbol"||typeof d=="boolean"){e.removeAttribute(o);break}d=No(""+d),e.setAttribute(o,d);break;case"action":case"formAction":if(typeof d=="function"){e.setAttribute(o,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof g=="function"&&(o==="formAction"?(i!=="input"&&De(e,i,"name",m.name,m,null),De(e,i,"formEncType",m.formEncType,m,null),De(e,i,"formMethod",m.formMethod,m,null),De(e,i,"formTarget",m.formTarget,m,null)):(De(e,i,"encType",m.encType,m,null),De(e,i,"method",m.method,m,null),De(e,i,"target",m.target,m,null)));if(d==null||typeof d=="symbol"||typeof d=="boolean"){e.removeAttribute(o);break}d=No(""+d),e.setAttribute(o,d);break;case"onClick":d!=null&&(e.onclick=hi);break;case"onScroll":d!=null&&xe("scroll",e);break;case"onScrollEnd":d!=null&&xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(d!=null){if(typeof d!="object"||!("__html"in d))throw Error(s(61));if(o=d.__html,o!=null){if(m.children!=null)throw Error(s(60));e.innerHTML=o}}break;case"multiple":e.multiple=d&&typeof d!="function"&&typeof d!="symbol";break;case"muted":e.muted=d&&typeof d!="function"&&typeof d!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(d==null||typeof d=="function"||typeof d=="boolean"||typeof d=="symbol"){e.removeAttribute("xlink:href");break}o=No(""+d),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",o);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":d!=null&&typeof d!="function"&&typeof d!="symbol"?e.setAttribute(o,""+d):e.removeAttribute(o);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":d&&typeof d!="function"&&typeof d!="symbol"?e.setAttribute(o,""):e.removeAttribute(o);break;case"capture":case"download":d===!0?e.setAttribute(o,""):d!==!1&&d!=null&&typeof d!="function"&&typeof d!="symbol"?e.setAttribute(o,d):e.removeAttribute(o);break;case"cols":case"rows":case"size":case"span":d!=null&&typeof d!="function"&&typeof d!="symbol"&&!isNaN(d)&&1<=d?e.setAttribute(o,d):e.removeAttribute(o);break;case"rowSpan":case"start":d==null||typeof d=="function"||typeof d=="symbol"||isNaN(d)?e.removeAttribute(o):e.setAttribute(o,d);break;case"popover":xe("beforetoggle",e),xe("toggle",e),yo(e,"popover",d);break;case"xlinkActuate":ui(e,"http://www.w3.org/1999/xlink","xlink:actuate",d);break;case"xlinkArcrole":ui(e,"http://www.w3.org/1999/xlink","xlink:arcrole",d);break;case"xlinkRole":ui(e,"http://www.w3.org/1999/xlink","xlink:role",d);break;case"xlinkShow":ui(e,"http://www.w3.org/1999/xlink","xlink:show",d);break;case"xlinkTitle":ui(e,"http://www.w3.org/1999/xlink","xlink:title",d);break;case"xlinkType":ui(e,"http://www.w3.org/1999/xlink","xlink:type",d);break;case"xmlBase":ui(e,"http://www.w3.org/XML/1998/namespace","xml:base",d);break;case"xmlLang":ui(e,"http://www.w3.org/XML/1998/namespace","xml:lang",d);break;case"xmlSpace":ui(e,"http://www.w3.org/XML/1998/namespace","xml:space",d);break;case"is":yo(e,"is",d);break;case"innerText":case"textContent":break;default:(!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(o=nb.get(o)||o,yo(e,o,d))}}function pd(e,i,o,d,m,g){switch(o){case"style":oh(e,d,g);break;case"dangerouslySetInnerHTML":if(d!=null){if(typeof d!="object"||!("__html"in d))throw Error(s(61));if(o=d.__html,o!=null){if(m.children!=null)throw Error(s(60));e.innerHTML=o}}break;case"children":typeof d=="string"?nn(e,d):(typeof d=="number"||typeof d=="bigint")&&nn(e,""+d);break;case"onScroll":d!=null&&xe("scroll",e);break;case"onScrollEnd":d!=null&&xe("scrollend",e);break;case"onClick":d!=null&&(e.onclick=hi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Ku.hasOwnProperty(o))e:{if(o[0]==="o"&&o[1]==="n"&&(m=o.endsWith("Capture"),i=o.slice(2,m?o.length-7:void 0),g=e[yt]||null,g=g!=null?g[o]:null,typeof g=="function"&&e.removeEventListener(i,g,m),typeof d=="function")){typeof g!="function"&&g!==null&&(o in e?e[o]=null:e.hasAttribute(o)&&e.removeAttribute(o)),e.addEventListener(i,d,m);break e}o in e?e[o]=d:d===!0?e.setAttribute(o,""):yo(e,o,d)}}}function ht(e,i,o){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",e),xe("load",e);var d=!1,m=!1,g;for(g in o)if(o.hasOwnProperty(g)){var v=o[g];if(v!=null)switch(g){case"src":d=!0;break;case"srcSet":m=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:De(e,i,g,v,o,null)}}m&&De(e,i,"srcSet",o.srcSet,o,null),d&&De(e,i,"src",o.src,o,null);return;case"input":xe("invalid",e);var N=g=v=m=null,C=null,R=null;for(d in o)if(o.hasOwnProperty(d)){var q=o[d];if(q!=null)switch(d){case"name":m=q;break;case"type":v=q;break;case"checked":C=q;break;case"defaultChecked":R=q;break;case"value":g=q;break;case"defaultValue":N=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,i));break;default:De(e,i,d,q,o,null)}}ih(e,g,N,C,R,v,m,!1);return;case"select":xe("invalid",e),d=v=g=null;for(m in o)if(o.hasOwnProperty(m)&&(N=o[m],N!=null))switch(m){case"value":g=N;break;case"defaultValue":v=N;break;case"multiple":d=N;default:De(e,i,m,N,o,null)}i=g,o=v,e.multiple=!!d,i!=null?an(e,!!d,i,!1):o!=null&&an(e,!!d,o,!0);return;case"textarea":xe("invalid",e),g=m=d=null;for(v in o)if(o.hasOwnProperty(v)&&(N=o[v],N!=null))switch(v){case"value":d=N;break;case"defaultValue":m=N;break;case"children":g=N;break;case"dangerouslySetInnerHTML":if(N!=null)throw Error(s(91));break;default:De(e,i,v,N,o,null)}nh(e,d,m,g);return;case"option":for(C in o)if(o.hasOwnProperty(C)&&(d=o[C],d!=null))switch(C){case"selected":e.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:De(e,i,C,d,o,null)}return;case"dialog":xe("beforetoggle",e),xe("toggle",e),xe("cancel",e),xe("close",e);break;case"iframe":case"object":xe("load",e);break;case"video":case"audio":for(d=0;d<Es.length;d++)xe(Es[d],e);break;case"image":xe("error",e),xe("load",e);break;case"details":xe("toggle",e);break;case"embed":case"source":case"link":xe("error",e),xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(R in o)if(o.hasOwnProperty(R)&&(d=o[R],d!=null))switch(R){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,i));default:De(e,i,R,d,o,null)}return;default:if(Er(i)){for(q in o)o.hasOwnProperty(q)&&(d=o[q],d!==void 0&&pd(e,i,q,d,o,void 0));return}}for(N in o)o.hasOwnProperty(N)&&(d=o[N],d!=null&&De(e,i,N,d,o,null))}function Av(e,i,o,d){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var m=null,g=null,v=null,N=null,C=null,R=null,q=null;for(Y in o){var G=o[Y];if(o.hasOwnProperty(Y)&&G!=null)switch(Y){case"checked":break;case"value":break;case"defaultValue":C=G;default:d.hasOwnProperty(Y)||De(e,i,Y,null,d,G)}}for(var H in d){var Y=d[H];if(G=o[H],d.hasOwnProperty(H)&&(Y!=null||G!=null))switch(H){case"type":g=Y;break;case"name":m=Y;break;case"checked":R=Y;break;case"defaultChecked":q=Y;break;case"value":v=Y;break;case"defaultValue":N=Y;break;case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(s(137,i));break;default:Y!==G&&De(e,i,H,Y,d,G)}}Cr(e,v,N,C,R,q,g,m);return;case"select":Y=v=N=H=null;for(g in o)if(C=o[g],o.hasOwnProperty(g)&&C!=null)switch(g){case"value":break;case"multiple":Y=C;default:d.hasOwnProperty(g)||De(e,i,g,null,d,C)}for(m in d)if(g=d[m],C=o[m],d.hasOwnProperty(m)&&(g!=null||C!=null))switch(m){case"value":H=g;break;case"defaultValue":N=g;break;case"multiple":v=g;default:g!==C&&De(e,i,m,g,d,C)}i=N,o=v,d=Y,H!=null?an(e,!!o,H,!1):!!d!=!!o&&(i!=null?an(e,!!o,i,!0):an(e,!!o,o?[]:"",!1));return;case"textarea":Y=H=null;for(N in o)if(m=o[N],o.hasOwnProperty(N)&&m!=null&&!d.hasOwnProperty(N))switch(N){case"value":break;case"children":break;default:De(e,i,N,null,d,m)}for(v in d)if(m=d[v],g=o[v],d.hasOwnProperty(v)&&(m!=null||g!=null))switch(v){case"value":H=m;break;case"defaultValue":Y=m;break;case"children":break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(s(91));break;default:m!==g&&De(e,i,v,m,d,g)}ah(e,H,Y);return;case"option":for(var te in o)if(H=o[te],o.hasOwnProperty(te)&&H!=null&&!d.hasOwnProperty(te))switch(te){case"selected":e.selected=!1;break;default:De(e,i,te,null,d,H)}for(C in d)if(H=d[C],Y=o[C],d.hasOwnProperty(C)&&H!==Y&&(H!=null||Y!=null))switch(C){case"selected":e.selected=H&&typeof H!="function"&&typeof H!="symbol";break;default:De(e,i,C,H,d,Y)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var le in o)H=o[le],o.hasOwnProperty(le)&&H!=null&&!d.hasOwnProperty(le)&&De(e,i,le,null,d,H);for(R in d)if(H=d[R],Y=o[R],d.hasOwnProperty(R)&&H!==Y&&(H!=null||Y!=null))switch(R){case"children":case"dangerouslySetInnerHTML":if(H!=null)throw Error(s(137,i));break;default:De(e,i,R,H,d,Y)}return;default:if(Er(i)){for(var Oe in o)H=o[Oe],o.hasOwnProperty(Oe)&&H!==void 0&&!d.hasOwnProperty(Oe)&&pd(e,i,Oe,void 0,d,H);for(q in d)H=d[q],Y=o[q],!d.hasOwnProperty(q)||H===Y||H===void 0&&Y===void 0||pd(e,i,q,H,d,Y);return}}for(var T in o)H=o[T],o.hasOwnProperty(T)&&H!=null&&!d.hasOwnProperty(T)&&De(e,i,T,null,d,H);for(G in d)H=d[G],Y=o[G],!d.hasOwnProperty(G)||H===Y||H==null&&Y==null||De(e,i,G,H,d,Y)}function rp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Tv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,i=0,o=performance.getEntriesByType("resource"),d=0;d<o.length;d++){var m=o[d],g=m.transferSize,v=m.initiatorType,N=m.duration;if(g&&N&&rp(v)){for(v=0,N=m.responseEnd,d+=1;d<o.length;d++){var C=o[d],R=C.startTime;if(R>N)break;var q=C.transferSize,G=C.initiatorType;q&&rp(G)&&(C=C.responseEnd,v+=q*(C<N?1:(N-R)/(C-R)))}if(--d,i+=8*(g+v)/(m.duration/1e3),e++,10<e)break}}if(0<e)return i/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var gd=null,xd=null;function bl(e){return e.nodeType===9?e:e.ownerDocument}function cp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function dp(e,i){if(e===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&i==="foreignObject"?0:e}function bd(e,i){return e==="textarea"||e==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var vd=null;function Dv(){var e=window.event;return e&&e.type==="popstate"?e===vd?!1:(vd=e,!0):(vd=null,!1)}var up=typeof setTimeout=="function"?setTimeout:void 0,Ov=typeof clearTimeout=="function"?clearTimeout:void 0,hp=typeof Promise=="function"?Promise:void 0,Rv=typeof queueMicrotask=="function"?queueMicrotask:typeof hp<"u"?function(e){return hp.resolve(null).then(e).catch(Lv)}:up;function Lv(e){setTimeout(function(){throw e})}function oa(e){return e==="head"}function fp(e,i){var o=i,d=0;do{var m=o.nextSibling;if(e.removeChild(o),m&&m.nodeType===8)if(o=m.data,o==="/$"||o==="/&"){if(d===0){e.removeChild(m),Rn(i);return}d--}else if(o==="$"||o==="$?"||o==="$~"||o==="$!"||o==="&")d++;else if(o==="html")As(e.ownerDocument.documentElement);else if(o==="head"){o=e.ownerDocument.head,As(o);for(var g=o.firstChild;g;){var v=g.nextSibling,N=g.nodeName;g[In]||N==="SCRIPT"||N==="STYLE"||N==="LINK"&&g.rel.toLowerCase()==="stylesheet"||o.removeChild(g),g=v}}else o==="body"&&As(e.ownerDocument.body);o=m}while(o);Rn(i)}function mp(e,i){var o=e;e=0;do{var d=o.nextSibling;if(o.nodeType===1?i?(o._stashedDisplay=o.style.display,o.style.display="none"):(o.style.display=o._stashedDisplay||"",o.getAttribute("style")===""&&o.removeAttribute("style")):o.nodeType===3&&(i?(o._stashedText=o.nodeValue,o.nodeValue=""):o.nodeValue=o._stashedText||""),d&&d.nodeType===8)if(o=d.data,o==="/$"){if(e===0)break;e--}else o!=="$"&&o!=="$?"&&o!=="$~"&&o!=="$!"||e++;o=d}while(o)}function yd(e){var i=e.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var o=i;switch(i=i.nextSibling,o.nodeName){case"HTML":case"HEAD":case"BODY":yd(o),_r(o);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(o.rel.toLowerCase()==="stylesheet")continue}e.removeChild(o)}}function Bv(e,i,o,d){for(;e.nodeType===1;){var m=o;if(e.nodeName.toLowerCase()!==i.toLowerCase()){if(!d&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(d){if(!e[In])switch(i){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(g=e.getAttribute("rel"),g==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(g!==m.rel||e.getAttribute("href")!==(m.href==null||m.href===""?null:m.href)||e.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin)||e.getAttribute("title")!==(m.title==null?null:m.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(g=e.getAttribute("src"),(g!==(m.src==null?null:m.src)||e.getAttribute("type")!==(m.type==null?null:m.type)||e.getAttribute("crossorigin")!==(m.crossOrigin==null?null:m.crossOrigin))&&g&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(i==="input"&&e.type==="hidden"){var g=m.name==null?null:""+m.name;if(m.type==="hidden"&&e.getAttribute("name")===g)return e}else return e;if(e=Qt(e.nextSibling),e===null)break}return null}function Hv(e,i,o){if(i==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!o||(e=Qt(e.nextSibling),e===null))return null;return e}function pp(e,i){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!i||(e=Qt(e.nextSibling),e===null))return null;return e}function jd(e){return e.data==="$?"||e.data==="$~"}function wd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Yv(e,i){var o=e.ownerDocument;if(e.data==="$~")e._reactRetry=i;else if(e.data!=="$?"||o.readyState!=="loading")i();else{var d=function(){i(),o.removeEventListener("DOMContentLoaded",d)};o.addEventListener("DOMContentLoaded",d),e._reactRetry=d}}function Qt(e){for(;e!=null;e=e.nextSibling){var i=e.nodeType;if(i===1||i===3)break;if(i===8){if(i=e.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return e}var Nd=null;function gp(e){e=e.nextSibling;for(var i=0;e;){if(e.nodeType===8){var o=e.data;if(o==="/$"||o==="/&"){if(i===0)return Qt(e.nextSibling);i--}else o!=="$"&&o!=="$!"&&o!=="$?"&&o!=="$~"&&o!=="&"||i++}e=e.nextSibling}return null}function xp(e){e=e.previousSibling;for(var i=0;e;){if(e.nodeType===8){var o=e.data;if(o==="$"||o==="$!"||o==="$?"||o==="$~"||o==="&"){if(i===0)return e;i--}else o!=="/$"&&o!=="/&"||i++}e=e.previousSibling}return null}function bp(e,i,o){switch(i=bl(o),e){case"html":if(e=i.documentElement,!e)throw Error(s(452));return e;case"head":if(e=i.head,!e)throw Error(s(453));return e;case"body":if(e=i.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function As(e){for(var i=e.attributes;i.length;)e.removeAttributeNode(i[0]);_r(e)}var It=new Map,vp=new Set;function vl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Mi=I.d;I.d={f:Uv,r:qv,D:Vv,C:Pv,L:Fv,m:Xv,X:Wv,S:Gv,M:Qv};function Uv(){var e=Mi.f(),i=dl();return e||i}function qv(e){var i=Ja(e);i!==null&&i.tag===5&&i.type==="form"?Lf(i):Mi.r(e)}var Tn=typeof document>"u"?null:document;function yp(e,i,o){var d=Tn;if(d&&typeof i=="string"&&i){var m=qt(i);m='link[rel="'+e+'"][href="'+m+'"]',typeof o=="string"&&(m+='[crossorigin="'+o+'"]'),vp.has(m)||(vp.add(m),e={rel:e,crossOrigin:o,href:i},d.querySelector(m)===null&&(i=d.createElement("link"),ht(i,"link",e),st(i),d.head.appendChild(i)))}}function Vv(e){Mi.D(e),yp("dns-prefetch",e,null)}function Pv(e,i){Mi.C(e,i),yp("preconnect",e,i)}function Fv(e,i,o){Mi.L(e,i,o);var d=Tn;if(d&&e&&i){var m='link[rel="preload"][as="'+qt(i)+'"]';i==="image"&&o&&o.imageSrcSet?(m+='[imagesrcset="'+qt(o.imageSrcSet)+'"]',typeof o.imageSizes=="string"&&(m+='[imagesizes="'+qt(o.imageSizes)+'"]')):m+='[href="'+qt(e)+'"]';var g=m;switch(i){case"style":g=Dn(e);break;case"script":g=On(e)}It.has(g)||(e=b({rel:"preload",href:i==="image"&&o&&o.imageSrcSet?void 0:e,as:i},o),It.set(g,e),d.querySelector(m)!==null||i==="style"&&d.querySelector(Ts(g))||i==="script"&&d.querySelector(Ds(g))||(i=d.createElement("link"),ht(i,"link",e),st(i),d.head.appendChild(i)))}}function Xv(e,i){Mi.m(e,i);var o=Tn;if(o&&e){var d=i&&typeof i.as=="string"?i.as:"script",m='link[rel="modulepreload"][as="'+qt(d)+'"][href="'+qt(e)+'"]',g=m;switch(d){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":g=On(e)}if(!It.has(g)&&(e=b({rel:"modulepreload",href:e},i),It.set(g,e),o.querySelector(m)===null)){switch(d){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(o.querySelector(Ds(g)))return}d=o.createElement("link"),ht(d,"link",e),st(d),o.head.appendChild(d)}}}function Gv(e,i,o){Mi.S(e,i,o);var d=Tn;if(d&&e){var m=en(d).hoistableStyles,g=Dn(e);i=i||"default";var v=m.get(g);if(!v){var N={loading:0,preload:null};if(v=d.querySelector(Ts(g)))N.loading=5;else{e=b({rel:"stylesheet",href:e,"data-precedence":i},o),(o=It.get(g))&&Sd(e,o);var C=v=d.createElement("link");st(C),ht(C,"link",e),C._p=new Promise(function(R,q){C.onload=R,C.onerror=q}),C.addEventListener("load",function(){N.loading|=1}),C.addEventListener("error",function(){N.loading|=2}),N.loading|=4,yl(v,i,d)}v={type:"stylesheet",instance:v,count:1,state:N},m.set(g,v)}}}function Wv(e,i){Mi.X(e,i);var o=Tn;if(o&&e){var d=en(o).hoistableScripts,m=On(e),g=d.get(m);g||(g=o.querySelector(Ds(m)),g||(e=b({src:e,async:!0},i),(i=It.get(m))&&_d(e,i),g=o.createElement("script"),st(g),ht(g,"link",e),o.head.appendChild(g)),g={type:"script",instance:g,count:1,state:null},d.set(m,g))}}function Qv(e,i){Mi.M(e,i);var o=Tn;if(o&&e){var d=en(o).hoistableScripts,m=On(e),g=d.get(m);g||(g=o.querySelector(Ds(m)),g||(e=b({src:e,async:!0,type:"module"},i),(i=It.get(m))&&_d(e,i),g=o.createElement("script"),st(g),ht(g,"link",e),o.head.appendChild(g)),g={type:"script",instance:g,count:1,state:null},d.set(m,g))}}function jp(e,i,o,d){var m=(m=ce.current)?vl(m):null;if(!m)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof o.precedence=="string"&&typeof o.href=="string"?(i=Dn(o.href),o=en(m).hoistableStyles,d=o.get(i),d||(d={type:"style",instance:null,count:0,state:null},o.set(i,d)),d):{type:"void",instance:null,count:0,state:null};case"link":if(o.rel==="stylesheet"&&typeof o.href=="string"&&typeof o.precedence=="string"){e=Dn(o.href);var g=en(m).hoistableStyles,v=g.get(e);if(v||(m=m.ownerDocument||m,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},g.set(e,v),(g=m.querySelector(Ts(e)))&&!g._p&&(v.instance=g,v.state.loading=5),It.has(e)||(o={rel:"preload",as:"style",href:o.href,crossOrigin:o.crossOrigin,integrity:o.integrity,media:o.media,hrefLang:o.hrefLang,referrerPolicy:o.referrerPolicy},It.set(e,o),g||Iv(m,e,o,v.state))),i&&d===null)throw Error(s(528,""));return v}if(i&&d!==null)throw Error(s(529,""));return null;case"script":return i=o.async,o=o.src,typeof o=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=On(o),o=en(m).hoistableScripts,d=o.get(i),d||(d={type:"script",instance:null,count:0,state:null},o.set(i,d)),d):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Dn(e){return'href="'+qt(e)+'"'}function Ts(e){return'link[rel="stylesheet"]['+e+"]"}function wp(e){return b({},e,{"data-precedence":e.precedence,precedence:null})}function Iv(e,i,o,d){e.querySelector('link[rel="preload"][as="style"]['+i+"]")?d.loading=1:(i=e.createElement("link"),d.preload=i,i.addEventListener("load",function(){return d.loading|=1}),i.addEventListener("error",function(){return d.loading|=2}),ht(i,"link",o),st(i),e.head.appendChild(i))}function On(e){return'[src="'+qt(e)+'"]'}function Ds(e){return"script[async]"+e}function Np(e,i,o){if(i.count++,i.instance===null)switch(i.type){case"style":var d=e.querySelector('style[data-href~="'+qt(o.href)+'"]');if(d)return i.instance=d,st(d),d;var m=b({},o,{"data-href":o.href,"data-precedence":o.precedence,href:null,precedence:null});return d=(e.ownerDocument||e).createElement("style"),st(d),ht(d,"style",m),yl(d,o.precedence,e),i.instance=d;case"stylesheet":m=Dn(o.href);var g=e.querySelector(Ts(m));if(g)return i.state.loading|=4,i.instance=g,st(g),g;d=wp(o),(m=It.get(m))&&Sd(d,m),g=(e.ownerDocument||e).createElement("link"),st(g);var v=g;return v._p=new Promise(function(N,C){v.onload=N,v.onerror=C}),ht(g,"link",d),i.state.loading|=4,yl(g,o.precedence,e),i.instance=g;case"script":return g=On(o.src),(m=e.querySelector(Ds(g)))?(i.instance=m,st(m),m):(d=o,(m=It.get(g))&&(d=b({},o),_d(d,m)),e=e.ownerDocument||e,m=e.createElement("script"),st(m),ht(m,"link",d),e.head.appendChild(m),i.instance=m);case"void":return null;default:throw Error(s(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(d=i.instance,i.state.loading|=4,yl(d,o.precedence,e));return i.instance}function yl(e,i,o){for(var d=o.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),m=d.length?d[d.length-1]:null,g=m,v=0;v<d.length;v++){var N=d[v];if(N.dataset.precedence===i)g=N;else if(g!==m)break}g?g.parentNode.insertBefore(e,g.nextSibling):(i=o.nodeType===9?o.head:o,i.insertBefore(e,i.firstChild))}function Sd(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.title==null&&(e.title=i.title)}function _d(e,i){e.crossOrigin==null&&(e.crossOrigin=i.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=i.referrerPolicy),e.integrity==null&&(e.integrity=i.integrity)}var jl=null;function Sp(e,i,o){if(jl===null){var d=new Map,m=jl=new Map;m.set(o,d)}else m=jl,d=m.get(o),d||(d=new Map,m.set(o,d));if(d.has(e))return d;for(d.set(e,null),o=o.getElementsByTagName(e),m=0;m<o.length;m++){var g=o[m];if(!(g[In]||g[rt]||e==="link"&&g.getAttribute("rel")==="stylesheet")&&g.namespaceURI!=="http://www.w3.org/2000/svg"){var v=g.getAttribute(i)||"";v=e+v;var N=d.get(v);N?N.push(g):d.set(v,[g])}}return d}function _p(e,i,o){e=e.ownerDocument||e,e.head.insertBefore(o,i==="title"?e.querySelector("head > title"):null)}function Zv(e,i,o){if(o===1||i.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return e=i.disabled,typeof i.precedence=="string"&&e==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function kp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Kv(e,i,o,d){if(o.type==="stylesheet"&&(typeof d.media!="string"||matchMedia(d.media).matches!==!1)&&(o.state.loading&4)===0){if(o.instance===null){var m=Dn(d.href),g=i.querySelector(Ts(m));if(g){i=g._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(e.count++,e=wl.bind(e),i.then(e,e)),o.state.loading|=4,o.instance=g,st(g);return}g=i.ownerDocument||i,d=wp(d),(m=It.get(m))&&Sd(d,m),g=g.createElement("link"),st(g);var v=g;v._p=new Promise(function(N,C){v.onload=N,v.onerror=C}),ht(g,"link",d),o.instance=g}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(o,i),(i=o.state.preload)&&(o.state.loading&3)===0&&(e.count++,o=wl.bind(e),i.addEventListener("load",o),i.addEventListener("error",o))}}var kd=0;function $v(e,i){return e.stylesheets&&e.count===0&&Sl(e,e.stylesheets),0<e.count||0<e.imgCount?function(o){var d=setTimeout(function(){if(e.stylesheets&&Sl(e,e.stylesheets),e.unsuspend){var g=e.unsuspend;e.unsuspend=null,g()}},6e4+i);0<e.imgBytes&&kd===0&&(kd=62500*Tv());var m=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Sl(e,e.stylesheets),e.unsuspend)){var g=e.unsuspend;e.unsuspend=null,g()}},(e.imgBytes>kd?50:800)+i);return e.unsuspend=o,function(){e.unsuspend=null,clearTimeout(d),clearTimeout(m)}}:null}function wl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Sl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Nl=null;function Sl(e,i){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Nl=new Map,i.forEach(Jv,e),Nl=null,wl.call(e))}function Jv(e,i){if(!(i.state.loading&4)){var o=Nl.get(e);if(o)var d=o.get(null);else{o=new Map,Nl.set(e,o);for(var m=e.querySelectorAll("link[data-precedence],style[data-precedence]"),g=0;g<m.length;g++){var v=m[g];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(o.set(v.dataset.precedence,v),d=v)}d&&o.set(null,d)}m=i.instance,v=m.getAttribute("data-precedence"),g=o.get(v)||d,g===d&&o.set(null,m),o.set(v,m),this.count++,d=wl.bind(this),m.addEventListener("load",d),m.addEventListener("error",d),g?g.parentNode.insertBefore(m,g.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(m,e.firstChild)),i.state.loading|=4}}var Os={$$typeof:D,Provider:null,Consumer:null,_currentValue:ae,_currentValue2:ae,_threadCount:0};function ey(e,i,o,d,m,g,v,N,C){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=jr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jr(0),this.hiddenUpdates=jr(null),this.identifierPrefix=d,this.onUncaughtError=m,this.onCaughtError=g,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function Cp(e,i,o,d,m,g,v,N,C,R,q,G){return e=new ey(e,i,o,v,C,R,q,G,N),i=1,g===!0&&(i|=24),g=Dt(3,null,null,i),e.current=g,g.stateNode=e,i=sc(),i.refCount++,e.pooledCache=i,i.refCount++,g.memoizedState={element:d,isDehydrated:o,cache:i},cc(g),e}function Mp(e){return e?(e=un,e):un}function Ep(e,i,o,d,m,g){m=Mp(m),d.context===null?d.context=m:d.pendingContext=m,d=Ii(i),d.payload={element:o},g=g===void 0?null:g,g!==null&&(d.callback=g),o=Zi(e,d,i),o!==null&&(kt(o,e,i),hs(o,e,i))}function zp(e,i){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var o=e.retryLane;e.retryLane=o!==0&&o<i?o:i}}function Cd(e,i){zp(e,i),(e=e.alternate)&&zp(e,i)}function Ap(e){if(e.tag===13||e.tag===31){var i=Ca(e,67108864);i!==null&&kt(i,e,67108864),Cd(e,67108864)}}function Tp(e){if(e.tag===13||e.tag===31){var i=Ht();i=wr(i);var o=Ca(e,i);o!==null&&kt(o,e,i),Cd(e,i)}}var _l=!0;function ty(e,i,o,d){var m=B.T;B.T=null;var g=I.p;try{I.p=2,Md(e,i,o,d)}finally{I.p=g,B.T=m}}function iy(e,i,o,d){var m=B.T;B.T=null;var g=I.p;try{I.p=8,Md(e,i,o,d)}finally{I.p=g,B.T=m}}function Md(e,i,o,d){if(_l){var m=Ed(d);if(m===null)md(e,i,d,kl,o),Op(e,d);else if(ny(m,e,i,o,d))d.stopPropagation();else if(Op(e,d),i&4&&-1<ay.indexOf(e)){for(;m!==null;){var g=Ja(m);if(g!==null)switch(g.tag){case 3:if(g=g.stateNode,g.current.memoizedState.isDehydrated){var v=wa(g.pendingLanes);if(v!==0){var N=g;for(N.pendingLanes|=2,N.entangledLanes|=2;v;){var C=1<<31-At(v);N.entanglements[1]|=C,v&=~C}ni(g),(Ce&6)===0&&(rl=Et()+500,Ms(0))}}break;case 31:case 13:N=Ca(g,2),N!==null&&kt(N,g,2),dl(),Cd(g,2)}if(g=Ed(d),g===null&&md(e,i,d,kl,o),g===m)break;m=g}m!==null&&d.stopPropagation()}else md(e,i,d,null,o)}}function Ed(e){return e=Ar(e),zd(e)}var kl=null;function zd(e){if(kl=null,e=$a(e),e!==null){var i=c(e);if(i===null)e=null;else{var o=i.tag;if(o===13){if(e=u(i),e!==null)return e;e=null}else if(o===31){if(e=h(i),e!==null)return e;e=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;e=null}else i!==e&&(e=null)}}return kl=e,null}function Dp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vx()){case Uu:return 2;case qu:return 8;case po:case Px:return 32;case Vu:return 268435456;default:return 32}default:return 32}}var Ad=!1,la=null,ra=null,ca=null,Rs=new Map,Ls=new Map,da=[],ay="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Op(e,i){switch(e){case"focusin":case"focusout":la=null;break;case"dragenter":case"dragleave":ra=null;break;case"mouseover":case"mouseout":ca=null;break;case"pointerover":case"pointerout":Rs.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ls.delete(i.pointerId)}}function Bs(e,i,o,d,m,g){return e===null||e.nativeEvent!==g?(e={blockedOn:i,domEventName:o,eventSystemFlags:d,nativeEvent:g,targetContainers:[m]},i!==null&&(i=Ja(i),i!==null&&Ap(i)),e):(e.eventSystemFlags|=d,i=e.targetContainers,m!==null&&i.indexOf(m)===-1&&i.push(m),e)}function ny(e,i,o,d,m){switch(i){case"focusin":return la=Bs(la,e,i,o,d,m),!0;case"dragenter":return ra=Bs(ra,e,i,o,d,m),!0;case"mouseover":return ca=Bs(ca,e,i,o,d,m),!0;case"pointerover":var g=m.pointerId;return Rs.set(g,Bs(Rs.get(g)||null,e,i,o,d,m)),!0;case"gotpointercapture":return g=m.pointerId,Ls.set(g,Bs(Ls.get(g)||null,e,i,o,d,m)),!0}return!1}function Rp(e){var i=$a(e.target);if(i!==null){var o=c(i);if(o!==null){if(i=o.tag,i===13){if(i=u(o),i!==null){e.blockedOn=i,Qu(e.priority,function(){Tp(o)});return}}else if(i===31){if(i=h(o),i!==null){e.blockedOn=i,Qu(e.priority,function(){Tp(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){e.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Cl(e){if(e.blockedOn!==null)return!1;for(var i=e.targetContainers;0<i.length;){var o=Ed(e.nativeEvent);if(o===null){o=e.nativeEvent;var d=new o.constructor(o.type,o);zr=d,o.target.dispatchEvent(d),zr=null}else return i=Ja(o),i!==null&&Ap(i),e.blockedOn=o,!1;i.shift()}return!0}function Lp(e,i,o){Cl(e)&&o.delete(i)}function sy(){Ad=!1,la!==null&&Cl(la)&&(la=null),ra!==null&&Cl(ra)&&(ra=null),ca!==null&&Cl(ca)&&(ca=null),Rs.forEach(Lp),Ls.forEach(Lp)}function Ml(e,i){e.blockedOn===i&&(e.blockedOn=null,Ad||(Ad=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,sy)))}var El=null;function Bp(e){El!==e&&(El=e,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){El===e&&(El=null);for(var i=0;i<e.length;i+=3){var o=e[i],d=e[i+1],m=e[i+2];if(typeof d!="function"){if(zd(d||o)===null)continue;break}var g=Ja(o);g!==null&&(e.splice(i,3),i-=3,Ec(g,{pending:!0,data:m,method:o.method,action:d},d,m))}}))}function Rn(e){function i(C){return Ml(C,e)}la!==null&&Ml(la,e),ra!==null&&Ml(ra,e),ca!==null&&Ml(ca,e),Rs.forEach(i),Ls.forEach(i);for(var o=0;o<da.length;o++){var d=da[o];d.blockedOn===e&&(d.blockedOn=null)}for(;0<da.length&&(o=da[0],o.blockedOn===null);)Rp(o),o.blockedOn===null&&da.shift();if(o=(e.ownerDocument||e).$$reactFormReplay,o!=null)for(d=0;d<o.length;d+=3){var m=o[d],g=o[d+1],v=m[yt]||null;if(typeof g=="function")v||Bp(o);else if(v){var N=null;if(g&&g.hasAttribute("formAction")){if(m=g,v=g[yt]||null)N=v.formAction;else if(zd(m)!==null)continue}else N=v.action;typeof N=="function"?o[d+1]=N:(o.splice(d,3),d-=3),Bp(o)}}}function Hp(){function e(g){g.canIntercept&&g.info==="react-transition"&&g.intercept({handler:function(){return new Promise(function(v){return m=v})},focusReset:"manual",scroll:"manual"})}function i(){m!==null&&(m(),m=null),d||setTimeout(o,20)}function o(){if(!d&&!navigation.transition){var g=navigation.currentEntry;g&&g.url!=null&&navigation.navigate(g.url,{state:g.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var d=!1,m=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(o,100),function(){d=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),m!==null&&(m(),m=null)}}}function Td(e){this._internalRoot=e}zl.prototype.render=Td.prototype.render=function(e){var i=this._internalRoot;if(i===null)throw Error(s(409));var o=i.current,d=Ht();Ep(o,d,e,i,null,null)},zl.prototype.unmount=Td.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var i=e.containerInfo;Ep(e.current,2,null,e,null,null),dl(),i[Ka]=null}};function zl(e){this._internalRoot=e}zl.prototype.unstable_scheduleHydration=function(e){if(e){var i=Wu();e={blockedOn:null,target:e,priority:i};for(var o=0;o<da.length&&i!==0&&i<da[o].priority;o++);da.splice(o,0,e),o===0&&Rp(e)}};var Yp=t.version;if(Yp!=="19.2.0")throw Error(s(527,Yp,"19.2.0"));I.findDOMNode=function(e){var i=e._reactInternals;if(i===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(i),e=e!==null?x(e):null,e=e===null?null:e.stateNode,e};var oy={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Al.isDisabled&&Al.supportsFiber)try{Gn=Al.inject(oy),zt=Al}catch{}}return Ys.createRoot=function(e,i){if(!l(e))throw Error(s(299));var o=!1,d="",m=Gf,g=Wf,v=Qf;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(d=i.identifierPrefix),i.onUncaughtError!==void 0&&(m=i.onUncaughtError),i.onCaughtError!==void 0&&(g=i.onCaughtError),i.onRecoverableError!==void 0&&(v=i.onRecoverableError)),i=Cp(e,1,!1,null,null,o,d,null,m,g,v,Hp),e[Ka]=i.current,fd(e),new Td(i)},Ys.hydrateRoot=function(e,i,o){if(!l(e))throw Error(s(299));var d=!1,m="",g=Gf,v=Wf,N=Qf,C=null;return o!=null&&(o.unstable_strictMode===!0&&(d=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onUncaughtError!==void 0&&(g=o.onUncaughtError),o.onCaughtError!==void 0&&(v=o.onCaughtError),o.onRecoverableError!==void 0&&(N=o.onRecoverableError),o.formState!==void 0&&(C=o.formState)),i=Cp(e,1,!0,i,o??null,d,m,C,g,v,N,Hp),i.context=Mp(null),o=i.current,d=Ht(),d=wr(d),m=Ii(d),m.callback=null,Zi(o,m,d),o=d,i.current.lanes=o,Qn(i,o),ni(i),e[Ka]=i.current,fd(e),new zl(i)},Ys.version="19.2.0",Ys}var Ip;function by(){if(Ip)return Rd.exports;Ip=1;function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(t){console.error(t)}}return n(),Rd.exports=xy(),Rd.exports}var vy=by();/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */var Zp="popstate";function yy(n={}){function t(s,l){let{pathname:c,search:u,hash:h}=s.location;return tu("",{pathname:c,search:u,hash:h},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function a(s,l){return typeof l=="string"?l:eo(l)}return wy(t,a,null,n)}function Xe(n,t){if(n===!1||n===null||typeof n>"u")throw new Error(t)}function ci(n,t){if(!n){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function jy(){return Math.random().toString(36).substring(2,10)}function Kp(n,t){return{usr:n.state,key:n.key,idx:t}}function tu(n,t,a=null,s){return{pathname:typeof n=="string"?n:n.pathname,search:"",hash:"",...typeof t=="string"?Pn(t):t,state:a,key:t&&t.key||s||jy()}}function eo({pathname:n="/",search:t="",hash:a=""}){return t&&t!=="?"&&(n+=t.charAt(0)==="?"?t:"?"+t),a&&a!=="#"&&(n+=a.charAt(0)==="#"?a:"#"+a),n}function Pn(n){let t={};if(n){let a=n.indexOf("#");a>=0&&(t.hash=n.substring(a),n=n.substring(0,a));let s=n.indexOf("?");s>=0&&(t.search=n.substring(s),n=n.substring(0,s)),n&&(t.pathname=n)}return t}function wy(n,t,a,s={}){let{window:l=document.defaultView,v5Compat:c=!1}=s,u=l.history,h="POP",f=null,p=x();p==null&&(p=0,u.replaceState({...u.state,idx:p},""));function x(){return(u.state||{idx:null}).idx}function b(){h="POP";let _=x(),k=_==null?null:_-p;p=_,f&&f({action:h,location:w.location,delta:k})}function y(_,k){h="PUSH";let M=tu(w.location,_,k);p=x()+1;let D=Kp(M,p),U=w.createHref(M);try{u.pushState(D,"",U)}catch(L){if(L instanceof DOMException&&L.name==="DataCloneError")throw L;l.location.assign(U)}c&&f&&f({action:h,location:w.location,delta:1})}function j(_,k){h="REPLACE";let M=tu(w.location,_,k);p=x();let D=Kp(M,p),U=w.createHref(M);u.replaceState(D,"",U),c&&f&&f({action:h,location:w.location,delta:0})}function S(_){return Ny(_)}let w={get action(){return h},get location(){return n(l,u)},listen(_){if(f)throw new Error("A history only accepts one active listener");return l.addEventListener(Zp,b),f=_,()=>{l.removeEventListener(Zp,b),f=null}},createHref(_){return t(l,_)},createURL:S,encodeLocation(_){let k=S(_);return{pathname:k.pathname,search:k.search,hash:k.hash}},push:y,replace:j,go(_){return u.go(_)}};return w}function Ny(n,t=!1){let a="http://localhost";typeof window<"u"&&(a=window.location.origin!=="null"?window.location.origin:window.location.href),Xe(a,"No window.location.(origin|href) available to create URL");let s=typeof n=="string"?n:eo(n);return s=s.replace(/ $/,"%20"),!t&&s.startsWith("//")&&(s=a+s),new URL(s,a)}function _0(n,t,a="/"){return Sy(n,t,a,!1)}function Sy(n,t,a,s){let l=typeof t=="string"?Pn(t):t,c=Bi(l.pathname||"/",a);if(c==null)return null;let u=k0(n);_y(u);let h=null;for(let f=0;h==null&&f<u.length;++f){let p=Ly(c);h=Oy(u[f],p,s)}return h}function k0(n,t=[],a=[],s="",l=!1){let c=(u,h,f=l,p)=>{let x={relativePath:p===void 0?u.path||"":p,caseSensitive:u.caseSensitive===!0,childrenIndex:h,route:u};if(x.relativePath.startsWith("/")){if(!x.relativePath.startsWith(s)&&f)return;Xe(x.relativePath.startsWith(s),`Absolute route path "${x.relativePath}" nested under path "${s}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),x.relativePath=x.relativePath.slice(s.length)}let b=Li([s,x.relativePath]),y=a.concat(x);u.children&&u.children.length>0&&(Xe(u.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${b}".`),k0(u.children,t,y,b,f)),!(u.path==null&&!u.index)&&t.push({path:b,score:Ty(b,u.index),routesMeta:y})};return n.forEach((u,h)=>{if(u.path===""||!u.path?.includes("?"))c(u,h);else for(let f of C0(u.path))c(u,h,!0,f)}),t}function C0(n){let t=n.split("/");if(t.length===0)return[];let[a,...s]=t,l=a.endsWith("?"),c=a.replace(/\?$/,"");if(s.length===0)return l?[c,""]:[c];let u=C0(s.join("/")),h=[];return h.push(...u.map(f=>f===""?c:[c,f].join("/"))),l&&h.push(...u),h.map(f=>n.startsWith("/")&&f===""?"/":f)}function _y(n){n.sort((t,a)=>t.score!==a.score?a.score-t.score:Dy(t.routesMeta.map(s=>s.childrenIndex),a.routesMeta.map(s=>s.childrenIndex)))}var ky=/^:[\w-]+$/,Cy=3,My=2,Ey=1,zy=10,Ay=-2,$p=n=>n==="*";function Ty(n,t){let a=n.split("/"),s=a.length;return a.some($p)&&(s+=Ay),t&&(s+=My),a.filter(l=>!$p(l)).reduce((l,c)=>l+(ky.test(c)?Cy:c===""?Ey:zy),s)}function Dy(n,t){return n.length===t.length&&n.slice(0,-1).every((s,l)=>s===t[l])?n[n.length-1]-t[t.length-1]:0}function Oy(n,t,a=!1){let{routesMeta:s}=n,l={},c="/",u=[];for(let h=0;h<s.length;++h){let f=s[h],p=h===s.length-1,x=c==="/"?t:t.slice(c.length)||"/",b=Zl({path:f.relativePath,caseSensitive:f.caseSensitive,end:p},x),y=f.route;if(!b&&p&&a&&!s[s.length-1].route.index&&(b=Zl({path:f.relativePath,caseSensitive:f.caseSensitive,end:!1},x)),!b)return null;Object.assign(l,b.params),u.push({params:l,pathname:Li([c,b.pathname]),pathnameBase:Uy(Li([c,b.pathnameBase])),route:y}),b.pathnameBase!=="/"&&(c=Li([c,b.pathnameBase]))}return u}function Zl(n,t){typeof n=="string"&&(n={path:n,caseSensitive:!1,end:!0});let[a,s]=Ry(n.path,n.caseSensitive,n.end),l=t.match(a);if(!l)return null;let c=l[0],u=c.replace(/(.)\/+$/,"$1"),h=l.slice(1);return{params:s.reduce((p,{paramName:x,isOptional:b},y)=>{if(x==="*"){let S=h[y]||"";u=c.slice(0,c.length-S.length).replace(/(.)\/+$/,"$1")}const j=h[y];return b&&!j?p[x]=void 0:p[x]=(j||"").replace(/%2F/g,"/"),p},{}),pathname:c,pathnameBase:u,pattern:n}}function Ry(n,t=!1,a=!0){ci(n==="*"||!n.endsWith("*")||n.endsWith("/*"),`Route path "${n}" will be treated as if it were "${n.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${n.replace(/\*$/,"/*")}".`);let s=[],l="^"+n.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,h,f)=>(s.push({paramName:h,isOptional:f!=null}),f?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return n.endsWith("*")?(s.push({paramName:"*"}),l+=n==="*"||n==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):a?l+="\\/*$":n!==""&&n!=="/"&&(l+="(?:(?=\\/|$))"),[new RegExp(l,t?void 0:"i"),s]}function Ly(n){try{return n.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return ci(!1,`The URL path "${n}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),n}}function Bi(n,t){if(t==="/")return n;if(!n.toLowerCase().startsWith(t.toLowerCase()))return null;let a=t.endsWith("/")?t.length-1:t.length,s=n.charAt(a);return s&&s!=="/"?null:n.slice(a)||"/"}function By(n,t="/"){let{pathname:a,search:s="",hash:l=""}=typeof n=="string"?Pn(n):n;return{pathname:a?a.startsWith("/")?a:Hy(a,t):t,search:qy(s),hash:Vy(l)}}function Hy(n,t){let a=t.replace(/\/+$/,"").split("/");return n.split("/").forEach(l=>{l===".."?a.length>1&&a.pop():l!=="."&&a.push(l)}),a.length>1?a.join("/"):"/"}function Yd(n,t,a,s){return`Cannot include a '${n}' character in a manually specified \`to.${t}\` field [${JSON.stringify(s)}].  Please separate it out to the \`to.${a}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Yy(n){return n.filter((t,a)=>a===0||t.route.path&&t.route.path.length>0)}function M0(n){let t=Yy(n);return t.map((a,s)=>s===t.length-1?a.pathname:a.pathnameBase)}function E0(n,t,a,s=!1){let l;typeof n=="string"?l=Pn(n):(l={...n},Xe(!l.pathname||!l.pathname.includes("?"),Yd("?","pathname","search",l)),Xe(!l.pathname||!l.pathname.includes("#"),Yd("#","pathname","hash",l)),Xe(!l.search||!l.search.includes("#"),Yd("#","search","hash",l)));let c=n===""||l.pathname==="",u=c?"/":l.pathname,h;if(u==null)h=a;else{let b=t.length-1;if(!s&&u.startsWith("..")){let y=u.split("/");for(;y[0]==="..";)y.shift(),b-=1;l.pathname=y.join("/")}h=b>=0?t[b]:"/"}let f=By(l,h),p=u&&u!=="/"&&u.endsWith("/"),x=(c||u===".")&&a.endsWith("/");return!f.pathname.endsWith("/")&&(p||x)&&(f.pathname+="/"),f}var Li=n=>n.join("/").replace(/\/\/+/g,"/"),Uy=n=>n.replace(/\/+$/,"").replace(/^\/*/,"/"),qy=n=>!n||n==="?"?"":n.startsWith("?")?n:"?"+n,Vy=n=>!n||n==="#"?"":n.startsWith("#")?n:"#"+n;function Py(n){return n!=null&&typeof n.status=="number"&&typeof n.statusText=="string"&&typeof n.internal=="boolean"&&"data"in n}var z0=["POST","PUT","PATCH","DELETE"];new Set(z0);var Fy=["GET",...z0];new Set(Fy);var Fn=A.createContext(null);Fn.displayName="DataRouter";var sr=A.createContext(null);sr.displayName="DataRouterState";A.createContext(!1);var A0=A.createContext({isTransitioning:!1});A0.displayName="ViewTransition";var Xy=A.createContext(new Map);Xy.displayName="Fetchers";var Gy=A.createContext(null);Gy.displayName="Await";var di=A.createContext(null);di.displayName="Navigation";var ro=A.createContext(null);ro.displayName="Location";var Hi=A.createContext({outlet:null,matches:[],isDataRoute:!1});Hi.displayName="Route";var pu=A.createContext(null);pu.displayName="RouteError";function Wy(n,{relative:t}={}){Xe(co(),"useHref() may be used only in the context of a <Router> component.");let{basename:a,navigator:s}=A.useContext(di),{hash:l,pathname:c,search:u}=uo(n,{relative:t}),h=c;return a!=="/"&&(h=c==="/"?a:Li([a,c])),s.createHref({pathname:h,search:u,hash:l})}function co(){return A.useContext(ro)!=null}function Yi(){return Xe(co(),"useLocation() may be used only in the context of a <Router> component."),A.useContext(ro).location}var T0="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function D0(n){A.useContext(di).static||A.useLayoutEffect(n)}function gu(){let{isDataRoute:n}=A.useContext(Hi);return n?o1():Qy()}function Qy(){Xe(co(),"useNavigate() may be used only in the context of a <Router> component.");let n=A.useContext(Fn),{basename:t,navigator:a}=A.useContext(di),{matches:s}=A.useContext(Hi),{pathname:l}=Yi(),c=JSON.stringify(M0(s)),u=A.useRef(!1);return D0(()=>{u.current=!0}),A.useCallback((f,p={})=>{if(ci(u.current,T0),!u.current)return;if(typeof f=="number"){a.go(f);return}let x=E0(f,JSON.parse(c),l,p.relative==="path");n==null&&t!=="/"&&(x.pathname=x.pathname==="/"?t:Li([t,x.pathname])),(p.replace?a.replace:a.push)(x,p.state,p)},[t,a,c,l,n])}A.createContext(null);function uo(n,{relative:t}={}){let{matches:a}=A.useContext(Hi),{pathname:s}=Yi(),l=JSON.stringify(M0(a));return A.useMemo(()=>E0(n,JSON.parse(l),s,t==="path"),[n,l,s,t])}function Iy(n,t){return O0(n,t)}function O0(n,t,a,s,l){Xe(co(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:c}=A.useContext(di),{matches:u}=A.useContext(Hi),h=u[u.length-1],f=h?h.params:{},p=h?h.pathname:"/",x=h?h.pathnameBase:"/",b=h&&h.route;{let M=b&&b.path||"";R0(p,!b||M.endsWith("*")||M.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${p}" (under <Route path="${M}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${M}"> to <Route path="${M==="/"?"*":`${M}/*`}">.`)}let y=Yi(),j;if(t){let M=typeof t=="string"?Pn(t):t;Xe(x==="/"||M.pathname?.startsWith(x),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${x}" but pathname "${M.pathname}" was given in the \`location\` prop.`),j=M}else j=y;let S=j.pathname||"/",w=S;if(x!=="/"){let M=x.replace(/^\//,"").split("/");w="/"+S.replace(/^\//,"").split("/").slice(M.length).join("/")}let _=_0(n,{pathname:w});ci(b||_!=null,`No routes matched location "${j.pathname}${j.search}${j.hash}" `),ci(_==null||_[_.length-1].route.element!==void 0||_[_.length-1].route.Component!==void 0||_[_.length-1].route.lazy!==void 0,`Matched leaf route at location "${j.pathname}${j.search}${j.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let k=e1(_&&_.map(M=>Object.assign({},M,{params:Object.assign({},f,M.params),pathname:Li([x,c.encodeLocation?c.encodeLocation(M.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathname]),pathnameBase:M.pathnameBase==="/"?x:Li([x,c.encodeLocation?c.encodeLocation(M.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:M.pathnameBase])})),u,a,s,l);return t&&k?A.createElement(ro.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...j},navigationType:"POP"}},k):k}function Zy(){let n=s1(),t=Py(n)?`${n.status} ${n.statusText}`:n instanceof Error?n.message:JSON.stringify(n),a=n instanceof Error?n.stack:null,s="rgba(200,200,200, 0.5)",l={padding:"0.5rem",backgroundColor:s},c={padding:"2px 4px",backgroundColor:s},u=null;return console.error("Error handled by React Router default ErrorBoundary:",n),u=A.createElement(A.Fragment,null,A.createElement("p",null,"💿 Hey developer 👋"),A.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",A.createElement("code",{style:c},"ErrorBoundary")," or"," ",A.createElement("code",{style:c},"errorElement")," prop on your route.")),A.createElement(A.Fragment,null,A.createElement("h2",null,"Unexpected Application Error!"),A.createElement("h3",{style:{fontStyle:"italic"}},t),a?A.createElement("pre",{style:l},a):null,u)}var Ky=A.createElement(Zy,null),$y=class extends A.Component{constructor(n){super(n),this.state={location:n.location,revalidation:n.revalidation,error:n.error}}static getDerivedStateFromError(n){return{error:n}}static getDerivedStateFromProps(n,t){return t.location!==n.location||t.revalidation!=="idle"&&n.revalidation==="idle"?{error:n.error,location:n.location,revalidation:n.revalidation}:{error:n.error!==void 0?n.error:t.error,location:t.location,revalidation:n.revalidation||t.revalidation}}componentDidCatch(n,t){this.props.unstable_onError?this.props.unstable_onError(n,t):console.error("React Router caught the following error during render",n)}render(){return this.state.error!==void 0?A.createElement(Hi.Provider,{value:this.props.routeContext},A.createElement(pu.Provider,{value:this.state.error,children:this.props.component})):this.props.children}};function Jy({routeContext:n,match:t,children:a}){let s=A.useContext(Fn);return s&&s.static&&s.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=t.route.id),A.createElement(Hi.Provider,{value:n},a)}function e1(n,t=[],a=null,s=null,l=null){if(n==null){if(!a)return null;if(a.errors)n=a.matches;else if(t.length===0&&!a.initialized&&a.matches.length>0)n=a.matches;else return null}let c=n,u=a?.errors;if(u!=null){let p=c.findIndex(x=>x.route.id&&u?.[x.route.id]!==void 0);Xe(p>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(u).join(",")}`),c=c.slice(0,Math.min(c.length,p+1))}let h=!1,f=-1;if(a)for(let p=0;p<c.length;p++){let x=c[p];if((x.route.HydrateFallback||x.route.hydrateFallbackElement)&&(f=p),x.route.id){let{loaderData:b,errors:y}=a,j=x.route.loader&&!b.hasOwnProperty(x.route.id)&&(!y||y[x.route.id]===void 0);if(x.route.lazy||j){h=!0,f>=0?c=c.slice(0,f+1):c=[c[0]];break}}}return c.reduceRight((p,x,b)=>{let y,j=!1,S=null,w=null;a&&(y=u&&x.route.id?u[x.route.id]:void 0,S=x.route.errorElement||Ky,h&&(f<0&&b===0?(R0("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),j=!0,w=null):f===b&&(j=!0,w=x.route.hydrateFallbackElement||null)));let _=t.concat(c.slice(0,b+1)),k=()=>{let M;return y?M=S:j?M=w:x.route.Component?M=A.createElement(x.route.Component,null):x.route.element?M=x.route.element:M=p,A.createElement(Jy,{match:x,routeContext:{outlet:p,matches:_,isDataRoute:a!=null},children:M})};return a&&(x.route.ErrorBoundary||x.route.errorElement||b===0)?A.createElement($y,{location:a.location,revalidation:a.revalidation,component:S,error:y,children:k(),routeContext:{outlet:null,matches:_,isDataRoute:!0},unstable_onError:s}):k()},null)}function xu(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function t1(n){let t=A.useContext(Fn);return Xe(t,xu(n)),t}function i1(n){let t=A.useContext(sr);return Xe(t,xu(n)),t}function a1(n){let t=A.useContext(Hi);return Xe(t,xu(n)),t}function bu(n){let t=a1(n),a=t.matches[t.matches.length-1];return Xe(a.route.id,`${n} can only be used on routes that contain a unique "id"`),a.route.id}function n1(){return bu("useRouteId")}function s1(){let n=A.useContext(pu),t=i1("useRouteError"),a=bu("useRouteError");return n!==void 0?n:t.errors?.[a]}function o1(){let{router:n}=t1("useNavigate"),t=bu("useNavigate"),a=A.useRef(!1);return D0(()=>{a.current=!0}),A.useCallback(async(l,c={})=>{ci(a.current,T0),a.current&&(typeof l=="number"?n.navigate(l):await n.navigate(l,{fromRouteId:t,...c}))},[n,t])}var Jp={};function R0(n,t,a){!t&&!Jp[n]&&(Jp[n]=!0,ci(!1,a))}A.memo(l1);function l1({routes:n,future:t,state:a,unstable_onError:s}){return O0(n,void 0,a,s,t)}function Re(n){Xe(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function r1({basename:n="/",children:t=null,location:a,navigationType:s="POP",navigator:l,static:c=!1}){Xe(!co(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let u=n.replace(/^\/*/,"/"),h=A.useMemo(()=>({basename:u,navigator:l,static:c,future:{}}),[u,l,c]);typeof a=="string"&&(a=Pn(a));let{pathname:f="/",search:p="",hash:x="",state:b=null,key:y="default"}=a,j=A.useMemo(()=>{let S=Bi(f,u);return S==null?null:{location:{pathname:S,search:p,hash:x,state:b,key:y},navigationType:s}},[u,f,p,x,b,y,s]);return ci(j!=null,`<Router basename="${u}"> is not able to match the URL "${f}${p}${x}" because it does not start with the basename, so the <Router> won't render anything.`),j==null?null:A.createElement(di.Provider,{value:h},A.createElement(ro.Provider,{children:t,value:j}))}function c1({children:n,location:t}){return Iy(iu(n),t)}function iu(n,t=[]){let a=[];return A.Children.forEach(n,(s,l)=>{if(!A.isValidElement(s))return;let c=[...t,l];if(s.type===A.Fragment){a.push.apply(a,iu(s.props.children,c));return}Xe(s.type===Re,`[${typeof s.type=="string"?s.type:s.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),Xe(!s.props.index||!s.props.children,"An index route cannot have child routes.");let u={id:s.props.id||c.join("-"),caseSensitive:s.props.caseSensitive,element:s.props.element,Component:s.props.Component,index:s.props.index,path:s.props.path,middleware:s.props.middleware,loader:s.props.loader,action:s.props.action,hydrateFallbackElement:s.props.hydrateFallbackElement,HydrateFallback:s.props.HydrateFallback,errorElement:s.props.errorElement,ErrorBoundary:s.props.ErrorBoundary,hasErrorBoundary:s.props.hasErrorBoundary===!0||s.props.ErrorBoundary!=null||s.props.errorElement!=null,shouldRevalidate:s.props.shouldRevalidate,handle:s.props.handle,lazy:s.props.lazy};s.props.children&&(u.children=iu(s.props.children,c)),a.push(u)}),a}var Gl="get",Wl="application/x-www-form-urlencoded";function or(n){return n!=null&&typeof n.tagName=="string"}function d1(n){return or(n)&&n.tagName.toLowerCase()==="button"}function u1(n){return or(n)&&n.tagName.toLowerCase()==="form"}function h1(n){return or(n)&&n.tagName.toLowerCase()==="input"}function f1(n){return!!(n.metaKey||n.altKey||n.ctrlKey||n.shiftKey)}function m1(n,t){return n.button===0&&(!t||t==="_self")&&!f1(n)}var Tl=null;function p1(){if(Tl===null)try{new FormData(document.createElement("form"),0),Tl=!1}catch{Tl=!0}return Tl}var g1=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ud(n){return n!=null&&!g1.has(n)?(ci(!1,`"${n}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Wl}"`),null):n}function x1(n,t){let a,s,l,c,u;if(u1(n)){let h=n.getAttribute("action");s=h?Bi(h,t):null,a=n.getAttribute("method")||Gl,l=Ud(n.getAttribute("enctype"))||Wl,c=new FormData(n)}else if(d1(n)||h1(n)&&(n.type==="submit"||n.type==="image")){let h=n.form;if(h==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let f=n.getAttribute("formaction")||h.getAttribute("action");if(s=f?Bi(f,t):null,a=n.getAttribute("formmethod")||h.getAttribute("method")||Gl,l=Ud(n.getAttribute("formenctype"))||Ud(h.getAttribute("enctype"))||Wl,c=new FormData(h,n),!p1()){let{name:p,type:x,value:b}=n;if(x==="image"){let y=p?`${p}.`:"";c.append(`${y}x`,"0"),c.append(`${y}y`,"0")}else p&&c.append(p,b)}}else{if(or(n))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');a=Gl,s=null,l=Wl,u=n}return c&&l==="text/plain"&&(u=c,c=void 0),{action:s,method:a.toLowerCase(),encType:l,formData:c,body:u}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function vu(n,t){if(n===!1||n===null||typeof n>"u")throw new Error(t)}function b1(n,t,a){let s=typeof n=="string"?new URL(n,typeof window>"u"?"server://singlefetch/":window.location.origin):n;return s.pathname==="/"?s.pathname=`_root.${a}`:t&&Bi(s.pathname,t)==="/"?s.pathname=`${t.replace(/\/$/,"")}/_root.${a}`:s.pathname=`${s.pathname.replace(/\/$/,"")}.${a}`,s}async function v1(n,t){if(n.id in t)return t[n.id];try{let a=await import(n.module);return t[n.id]=a,a}catch(a){return console.error(`Error loading route module \`${n.module}\`, reloading page...`),console.error(a),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function y1(n){return n==null?!1:n.href==null?n.rel==="preload"&&typeof n.imageSrcSet=="string"&&typeof n.imageSizes=="string":typeof n.rel=="string"&&typeof n.href=="string"}async function j1(n,t,a){let s=await Promise.all(n.map(async l=>{let c=t.routes[l.route.id];if(c){let u=await v1(c,a);return u.links?u.links():[]}return[]}));return _1(s.flat(1).filter(y1).filter(l=>l.rel==="stylesheet"||l.rel==="preload").map(l=>l.rel==="stylesheet"?{...l,rel:"prefetch",as:"style"}:{...l,rel:"prefetch"}))}function eg(n,t,a,s,l,c){let u=(f,p)=>a[p]?f.route.id!==a[p].route.id:!0,h=(f,p)=>a[p].pathname!==f.pathname||a[p].route.path?.endsWith("*")&&a[p].params["*"]!==f.params["*"];return c==="assets"?t.filter((f,p)=>u(f,p)||h(f,p)):c==="data"?t.filter((f,p)=>{let x=s.routes[f.route.id];if(!x||!x.hasLoader)return!1;if(u(f,p)||h(f,p))return!0;if(f.route.shouldRevalidate){let b=f.route.shouldRevalidate({currentUrl:new URL(l.pathname+l.search+l.hash,window.origin),currentParams:a[0]?.params||{},nextUrl:new URL(n,window.origin),nextParams:f.params,defaultShouldRevalidate:!0});if(typeof b=="boolean")return b}return!0}):[]}function w1(n,t,{includeHydrateFallback:a}={}){return N1(n.map(s=>{let l=t.routes[s.route.id];if(!l)return[];let c=[l.module];return l.clientActionModule&&(c=c.concat(l.clientActionModule)),l.clientLoaderModule&&(c=c.concat(l.clientLoaderModule)),a&&l.hydrateFallbackModule&&(c=c.concat(l.hydrateFallbackModule)),l.imports&&(c=c.concat(l.imports)),c}).flat(1))}function N1(n){return[...new Set(n)]}function S1(n){let t={},a=Object.keys(n).sort();for(let s of a)t[s]=n[s];return t}function _1(n,t){let a=new Set;return new Set(t),n.reduce((s,l)=>{let c=JSON.stringify(S1(l));return a.has(c)||(a.add(c),s.push({key:c,link:l})),s},[])}function L0(){let n=A.useContext(Fn);return vu(n,"You must render this element inside a <DataRouterContext.Provider> element"),n}function k1(){let n=A.useContext(sr);return vu(n,"You must render this element inside a <DataRouterStateContext.Provider> element"),n}var yu=A.createContext(void 0);yu.displayName="FrameworkContext";function B0(){let n=A.useContext(yu);return vu(n,"You must render this element inside a <HydratedRouter> element"),n}function C1(n,t){let a=A.useContext(yu),[s,l]=A.useState(!1),[c,u]=A.useState(!1),{onFocus:h,onBlur:f,onMouseEnter:p,onMouseLeave:x,onTouchStart:b}=t,y=A.useRef(null);A.useEffect(()=>{if(n==="render"&&u(!0),n==="viewport"){let w=k=>{k.forEach(M=>{u(M.isIntersecting)})},_=new IntersectionObserver(w,{threshold:.5});return y.current&&_.observe(y.current),()=>{_.disconnect()}}},[n]),A.useEffect(()=>{if(s){let w=setTimeout(()=>{u(!0)},100);return()=>{clearTimeout(w)}}},[s]);let j=()=>{l(!0)},S=()=>{l(!1),u(!1)};return a?n!=="intent"?[c,y,{}]:[c,y,{onFocus:Us(h,j),onBlur:Us(f,S),onMouseEnter:Us(p,j),onMouseLeave:Us(x,S),onTouchStart:Us(b,j)}]:[!1,y,{}]}function Us(n,t){return a=>{n&&n(a),a.defaultPrevented||t(a)}}function M1({page:n,...t}){let{router:a}=L0(),s=A.useMemo(()=>_0(a.routes,n,a.basename),[a.routes,n,a.basename]);return s?A.createElement(z1,{page:n,matches:s,...t}):null}function E1(n){let{manifest:t,routeModules:a}=B0(),[s,l]=A.useState([]);return A.useEffect(()=>{let c=!1;return j1(n,t,a).then(u=>{c||l(u)}),()=>{c=!0}},[n,t,a]),s}function z1({page:n,matches:t,...a}){let s=Yi(),{manifest:l,routeModules:c}=B0(),{basename:u}=L0(),{loaderData:h,matches:f}=k1(),p=A.useMemo(()=>eg(n,t,f,l,s,"data"),[n,t,f,l,s]),x=A.useMemo(()=>eg(n,t,f,l,s,"assets"),[n,t,f,l,s]),b=A.useMemo(()=>{if(n===s.pathname+s.search+s.hash)return[];let S=new Set,w=!1;if(t.forEach(k=>{let M=l.routes[k.route.id];!M||!M.hasLoader||(!p.some(D=>D.route.id===k.route.id)&&k.route.id in h&&c[k.route.id]?.shouldRevalidate||M.hasClientLoader?w=!0:S.add(k.route.id))}),S.size===0)return[];let _=b1(n,u,"data");return w&&S.size>0&&_.searchParams.set("_routes",t.filter(k=>S.has(k.route.id)).map(k=>k.route.id).join(",")),[_.pathname+_.search]},[u,h,s,l,p,t,n,c]),y=A.useMemo(()=>w1(x,l),[x,l]),j=E1(x);return A.createElement(A.Fragment,null,b.map(S=>A.createElement("link",{key:S,rel:"prefetch",as:"fetch",href:S,...a})),y.map(S=>A.createElement("link",{key:S,rel:"modulepreload",href:S,...a})),j.map(({key:S,link:w})=>A.createElement("link",{key:S,nonce:a.nonce,...w})))}function A1(...n){return t=>{n.forEach(a=>{typeof a=="function"?a(t):a!=null&&(a.current=t)})}}var H0=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{H0&&(window.__reactRouterVersion="7.9.4")}catch{}function T1({basename:n,children:t,window:a}){let s=A.useRef();s.current==null&&(s.current=yy({window:a,v5Compat:!0}));let l=s.current,[c,u]=A.useState({action:l.action,location:l.location}),h=A.useCallback(f=>{A.startTransition(()=>u(f))},[u]);return A.useLayoutEffect(()=>l.listen(h),[l,h]),A.createElement(r1,{basename:n,children:t,location:c.location,navigationType:c.action,navigator:l})}var Y0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,li=A.forwardRef(function({onClick:t,discover:a="render",prefetch:s="none",relative:l,reloadDocument:c,replace:u,state:h,target:f,to:p,preventScrollReset:x,viewTransition:b,...y},j){let{basename:S}=A.useContext(di),w=typeof p=="string"&&Y0.test(p),_,k=!1;if(typeof p=="string"&&w&&(_=p,H0))try{let K=new URL(window.location.href),ie=p.startsWith("//")?new URL(K.protocol+p):new URL(p),Q=Bi(ie.pathname,S);ie.origin===K.origin&&Q!=null?p=Q+ie.search+ie.hash:k=!0}catch{ci(!1,`<Link to="${p}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}let M=Wy(p,{relative:l}),[D,U,L]=C1(s,y),X=L1(p,{replace:u,state:h,target:f,preventScrollReset:x,relative:l,viewTransition:b});function V(K){t&&t(K),K.defaultPrevented||X(K)}let W=A.createElement("a",{...y,...L,href:_||M,onClick:k||c?t:V,ref:A1(j,U),target:f,"data-discover":!w&&a==="render"?"true":void 0});return D&&!w?A.createElement(A.Fragment,null,W,A.createElement(M1,{page:M})):W});li.displayName="Link";var D1=A.forwardRef(function({"aria-current":t="page",caseSensitive:a=!1,className:s="",end:l=!1,style:c,to:u,viewTransition:h,children:f,...p},x){let b=uo(u,{relative:p.relative}),y=Yi(),j=A.useContext(sr),{navigator:S,basename:w}=A.useContext(di),_=j!=null&&q1(b)&&h===!0,k=S.encodeLocation?S.encodeLocation(b).pathname:b.pathname,M=y.pathname,D=j&&j.navigation&&j.navigation.location?j.navigation.location.pathname:null;a||(M=M.toLowerCase(),D=D?D.toLowerCase():null,k=k.toLowerCase()),D&&w&&(D=Bi(D,w)||D);const U=k!=="/"&&k.endsWith("/")?k.length-1:k.length;let L=M===k||!l&&M.startsWith(k)&&M.charAt(U)==="/",X=D!=null&&(D===k||!l&&D.startsWith(k)&&D.charAt(k.length)==="/"),V={isActive:L,isPending:X,isTransitioning:_},W=L?t:void 0,K;typeof s=="function"?K=s(V):K=[s,L?"active":null,X?"pending":null,_?"transitioning":null].filter(Boolean).join(" ");let ie=typeof c=="function"?c(V):c;return A.createElement(li,{...p,"aria-current":W,className:K,ref:x,style:ie,to:u,viewTransition:h},typeof f=="function"?f(V):f)});D1.displayName="NavLink";var O1=A.forwardRef(({discover:n="render",fetcherKey:t,navigate:a,reloadDocument:s,replace:l,state:c,method:u=Gl,action:h,onSubmit:f,relative:p,preventScrollReset:x,viewTransition:b,...y},j)=>{let S=Y1(),w=U1(h,{relative:p}),_=u.toLowerCase()==="get"?"get":"post",k=typeof h=="string"&&Y0.test(h),M=D=>{if(f&&f(D),D.defaultPrevented)return;D.preventDefault();let U=D.nativeEvent.submitter,L=U?.getAttribute("formmethod")||u;S(U||D.currentTarget,{fetcherKey:t,method:L,navigate:a,replace:l,state:c,relative:p,preventScrollReset:x,viewTransition:b})};return A.createElement("form",{ref:j,method:_,action:w,onSubmit:s?f:M,...y,"data-discover":!k&&n==="render"?"true":void 0})});O1.displayName="Form";function R1(n){return`${n} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function U0(n){let t=A.useContext(Fn);return Xe(t,R1(n)),t}function L1(n,{target:t,replace:a,state:s,preventScrollReset:l,relative:c,viewTransition:u}={}){let h=gu(),f=Yi(),p=uo(n,{relative:c});return A.useCallback(x=>{if(m1(x,t)){x.preventDefault();let b=a!==void 0?a:eo(f)===eo(p);h(n,{replace:b,state:s,preventScrollReset:l,relative:c,viewTransition:u})}},[f,h,p,a,s,t,n,l,c,u])}var B1=0,H1=()=>`__${String(++B1)}__`;function Y1(){let{router:n}=U0("useSubmit"),{basename:t}=A.useContext(di),a=n1();return A.useCallback(async(s,l={})=>{let{action:c,method:u,encType:h,formData:f,body:p}=x1(s,t);if(l.navigate===!1){let x=l.fetcherKey||H1();await n.fetch(x,a,l.action||c,{preventScrollReset:l.preventScrollReset,formData:f,body:p,formMethod:l.method||u,formEncType:l.encType||h,flushSync:l.flushSync})}else await n.navigate(l.action||c,{preventScrollReset:l.preventScrollReset,formData:f,body:p,formMethod:l.method||u,formEncType:l.encType||h,replace:l.replace,state:l.state,fromRouteId:a,flushSync:l.flushSync,viewTransition:l.viewTransition})},[n,t,a])}function U1(n,{relative:t}={}){let{basename:a}=A.useContext(di),s=A.useContext(Hi);Xe(s,"useFormAction must be used inside a RouteContext");let[l]=s.matches.slice(-1),c={...uo(n||".",{relative:t})},u=Yi();if(n==null){c.search=u.search;let h=new URLSearchParams(c.search),f=h.getAll("index");if(f.some(x=>x==="")){h.delete("index"),f.filter(b=>b).forEach(b=>h.append("index",b));let x=h.toString();c.search=x?`?${x}`:""}}return(!n||n===".")&&l.route.index&&(c.search=c.search?c.search.replace(/^\?/,"?index&"):"?index"),a!=="/"&&(c.pathname=c.pathname==="/"?a:Li([a,c.pathname])),eo(c)}function q1(n,{relative:t}={}){let a=A.useContext(A0);Xe(a!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:s}=U0("useViewTransitionState"),l=uo(n,{relative:t});if(!a.isTransitioning)return!1;let c=Bi(a.currentLocation.pathname,s)||a.currentLocation.pathname,u=Bi(a.nextLocation.pathname,s)||a.nextLocation.pathname;return Zl(l.pathname,u)!=null||Zl(l.pathname,c)!=null}const V1=({setCurrentPage:n})=>{const[t,a]=A.useState(!1),[s,l]=A.useState(!1),[c,u]=A.useState(!1);A.useEffect(()=>{const j=()=>{a(window.scrollY>50)};return window.addEventListener("scroll",j),()=>window.removeEventListener("scroll",j)},[]);const h=()=>{l(j=>{const S=!j;return document.body.style.overflow=S?"hidden":"auto",S})},f=()=>{l(!1),document.body.style.overflow="auto"},p=gu();Yi();const x=j=>{console.log("Navbar: Navigating to page:",j),n(j),p(`/${j}`),f()},b=j=>{j.stopPropagation(),u(S=>!S)},y=j=>{n(j),p(`/${j}`),u(!1)};return A.useEffect(()=>{const j=S=>{S.target.closest(".user-menu")||u(!1)};return document.addEventListener("click",j),()=>document.removeEventListener("click",j)},[]),r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --primary-color: #7a4b2b;
          --secondary-color: #c7922b;
          --accent-color: #8a6d3b;
          --dark-color: #3a2c1a;
          --light-color: #f9f5f0;
          --text-color: #333;
          --white: #ffffff;
          --transition: all 0.3s ease;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          margin: 0;
          font-family: 'Raleway', sans-serif;
          background-color: var(--white);
          color: var(--text-color);
          line-height: 1.6;
          padding-top: 80px;
        }

        nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 5%;
          background: rgba(249, 245, 240, 0.9);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          position: fixed;
          width: 100%;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
          border-bottom: 1px solid rgba(122, 75, 43, 0.1);
          transition: var(--transition);
        }

        nav.scrolled {
          padding: 15px 5%;
          background: rgba(249, 245, 240, 0.95);
          box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
        }

        nav .logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.8em;
          font-weight: 700;
          letter-spacing: 1px;
          color: var(--primary-color);
          display: flex;
          align-items: center;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          cursor: pointer;
        }

        nav .logo span {
          color: var(--secondary-color);
        }

        nav .logo i {
          margin-right: 10px;
          font-size: 1.2rem;
        }

        .menu-toggle {
          display: none;
          cursor: pointer;
          flex-direction: column;
          justify-content: space-between;
          width: 30px;
          height: 21px;
          position: relative;
          z-index: 1001;
        }

        .menu-toggle .bar {
          height: 3px;
          width: 100%;
          background-color: var(--primary-color);
          border-radius: 10px;
          transition: var(--transition);
          transform-origin: center;
        }

        .menu-toggle.active .bar:nth-child(1) {
          transform: translateY(9px) rotate(45deg);
          background-color: var(--light-color);
        }

        .menu-toggle.active .bar:nth-child(2) {
          opacity: 0;
        }

        .menu-toggle.active .bar:nth-child(3) {
          transform: translateY(-9px) rotate(-45deg);
          background-color: var(--light-color);
        }

        nav ul {
          list-style: none;
          display: flex;
          gap: 20px;
          margin: 0;
          padding: 0;
        }

        nav ul li button {
          text-decoration: none;
          color: var(--text-color);
          font-weight: 500;
          font-size: 1rem;
          padding: 8px 15px;
          border-radius: 6px;
          transition: var(--transition);
          position: relative;
          background: none;
          border: none;
          cursor: pointer;
        }

        nav ul li button::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--secondary-color);
          transition: var(--transition);
        }

        nav ul li button:hover::after {
          width: 60%;
        }

        nav ul li button:hover {
          color: var(--primary-color);
        }

        .user-menu {
          position: relative;
          margin-left: 20px;
        }

        .user-icon {
          background: none;
          border: none;
          color: var(--primary-color);
          font-size: 1.5rem;
          cursor: pointer;
          padding: 10px;
          border-radius: 50%;
          transition: var(--transition);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .user-icon:hover {
          background: rgba(122, 75, 43, 0.1);
          color: var(--secondary-color);
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background: linear-gradient(135deg, #9b8b77 0%, #8b7b67 100%);
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
          min-width: 220px;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: var(--transition);
          z-index: 1000;
          border: 1px solid rgba(199, 146, 43, 0.2);
        }

        .dropdown-menu.show {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-menu button {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          color: var(--text-color);
          background: none;
          border: none;
          text-decoration: none;
          transition: var(--transition);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          width: 100%;
          text-align: left;
          cursor: pointer;
        }

        .dropdown-menu button:last-child {
          border-bottom: none;
        }

        .dropdown-menu button:hover {
          background: rgba(199, 146, 43, 0.1);
          color: var(--primary-color);
        }

        .dropdown-menu button i {
          width: 16px;
          color: var(--secondary-color);
        }

        @media (max-width: 768px) {
          body {
            padding-top: 70px;
          }
          nav {
            padding: 15px 5%;
          }
          .menu-toggle {
            display: flex;
          }
          nav ul {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(58, 44, 26, 0.9);
            backdrop-filter: blur(15px);
            -webkit-backdrop-filter: blur(15px);
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 30px;
            padding: 0;
            margin: 0;
            z-index: 999;
            transition: var(--transition);
          }
          nav ul.show {
            display: flex;
            animation: fadeIn 0.4s ease forwards;
          }
          nav ul li button {
            color: var(--light-color);
            font-size: 1.5rem;
            padding: 10px 25px;
          }
          nav ul li button::after {
            background: var(--secondary-color);
          }
          nav ul li button:hover {
            color: var(--secondary-color);
          }
          .user-menu {
            margin-left: 15px;
          }
          .dropdown-menu {
            right: -10px;
            min-width: 180px;
          }
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }
      `}),r.jsxs("nav",{id:"navbar",className:t?"scrolled":"",children:[r.jsxs("div",{className:"logo",onClick:()=>x("home"),children:[r.jsx("i",{className:"fas fa-home"}),"Casa ",r.jsx("span",{children:"Verse"})]}),r.jsxs("div",{className:`menu-toggle ${s?"active":""}`,id:"mobile-menu",onClick:h,children:[r.jsx("span",{className:"bar"}),r.jsx("span",{className:"bar"}),r.jsx("span",{className:"bar"})]}),r.jsxs("ul",{id:"nav-menu",className:s?"show":"",children:[r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("home"),children:"HOME"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("about"),children:"ABOUT"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("services"),children:"SERVICES"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("offers"),children:"OFFERS"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("contact"),children:"CONTACT"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("design-gallery"),children:"DESIGN"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("client-showcase"),children:"CLIENT SHOW CASE"})}),r.jsx("li",{children:r.jsx("button",{type:"button",onClick:()=>x("reviews"),children:"REVIEWS"})})]}),r.jsxs("div",{className:"user-menu",children:[r.jsx("button",{type:"button",className:"user-icon",id:"user-icon",onClick:b,children:r.jsx("i",{className:"fas fa-user"})}),r.jsxs("div",{className:`dropdown-menu ${c?"show":""}`,id:"dropdown-menu",children:[r.jsxs("button",{type:"button",onClick:()=>y("dashboard"),children:[r.jsx("i",{className:"fas fa-tachometer-alt"})," User Dashboard"]}),r.jsxs("button",{type:"button",onClick:()=>y("designer-login"),children:[r.jsx("i",{className:"fas fa-palette"})," Designer Dashboard"]})]})]})]})]})},P1=({setCurrentPage:n})=>{const[t,a]=A.useState("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"),[s,l]=A.useState(!1),[c,u]=A.useState(!1);A.useEffect(()=>{const p=document.getElementById("navbar"),x=()=>{window.scrollY>50?p.classList.add("scrolled"):p.classList.remove("scrolled")};return window.addEventListener("scroll",x),()=>{window.removeEventListener("scroll",x)}},[]);const h=p=>{a(p)},f=()=>{l(!s)};return r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.3s ease;
        }
        
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        
        body {
            margin: 0;
            font-family: 'Raleway', sans-serif;
            background-color: var(--white);
            color: var(--text-color);
            line-height: 1.6;
            padding-top: 80px;
            /* Added to prevent content from hiding behind fixed navbar */
        }
        /* Enhanced Navbar */
        
        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
        }
        
        nav.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
        }
        
        nav .logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        nav .logo span {
            color: var(--secondary-color);
        }
        
        nav .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
        }
        /* Modern 3-line menu */
        
        .menu-toggle {
            display: none;
            cursor: pointer;
            flex-direction: column;
            justify-content: space-between;
            width: 30px;
            height: 21px;
            position: relative;
            z-index: 1001;
        }
        
        .menu-toggle .bar {
            height: 3px;
            width: 100%;
            background-color: var(--primary-color);
            border-radius: 10px;
            transition: var(--transition);
            transform-origin: center;
        }
        
        .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
            background-color: var(--light-color);
        }
        
        .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }
        
        .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--light-color);
        }
        /* Menu items */
        
        nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
        }
        
        nav ul li a,
        nav ul li button {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
            background: none;
            border: none;
            cursor: pointer;
        }

        nav ul li a::after,
        nav ul li button::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
        }

        nav ul li a:hover::after,
        nav ul li button:hover::after {
            width: 60%;
        }

        nav ul li a:hover,
        nav ul li button:hover {
            color: var(--primary-color);
        }
        /* Mobile menu with glass morphism */
        
        @media (max-width: 768px) {
            body {
                padding-top: 70px;
                /* Adjust for mobile navbar height */
            }
            nav {
                padding: 15px 5%;
            }
            .menu-toggle {
                display: flex;
            }
            nav ul {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: rgba(58, 44, 26, 0.9);
                backdrop-filter: blur(15px);
                -webkit-backdrop-filter: blur(15px);
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 30px;
                padding: 0;
                margin: 0;
                z-index: 999;
                /* Lower than toggle button */
                transition: var(--transition);
            }
            nav ul.show {
                display: flex;
                animation: fadeIn 0.4s ease forwards;
            }
            nav ul li a,
            nav ul li button {
                color: var(--light-color);
                font-size: 1.5rem;
                padding: 10px 25px;
            }
            nav ul li a::after,
            nav ul li button::after {
                background: var(--secondary-color);
            }
            nav ul li a:hover,
            nav ul li button:hover {
                color: var(--secondary-color);
            }
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        }
        /* Hero Section - Fixed height to fit viewport */
        
        .hero {
            height: 100vh;
            /* Full viewport height */
            background: url('${t}') center/cover no-repeat;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            transition: background-image 0.8s ease-in-out;
        }
        
        .hero-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(58, 44, 26, 0.3);
        }
        
        .image-selector {
            position: absolute;
            left: 30px;
            top: 50%;
            transform: translateY(-50%);
            display: flex;
            flex-direction: column;
            gap: 15px;
            z-index: 10;
        }
        
        .image-btn {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            border: 2px solid var(--light-color);
            background-size: cover;
            background-position: center;
            cursor: pointer;
            transition: var(--transition);
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
        }
        
        .image-btn:hover {
            transform: scale(1.1);
            border-color: var(--secondary-color);
        }
        
        .image-btn.active {
            border-color: var(--secondary-color);
            transform: scale(1.1);
            box-shadow: 0 0 0 3px rgba(199, 146, 43, 0.3);
        }
        
        .popup {
            background: rgba(255, 255, 255, 0.15);
            color: var(--light-color);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            padding: 30px;
            /* Increased padding for larger button */
            max-width: 450px;
            /* Slightly increased width */
            border-radius: 12px;
            display: flex;
            flex-direction: column;
            gap: 20px;
            /* Increased gap for larger button */
            z-index: 5;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.1);
            margin: 0 20px;
            border: 1px solid rgba(255, 255, 255, 0.18);
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
            transition: all 0.4s ease;
            position: absolute;
        }
        
        .popup.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .popup h1 {
            margin: 0;
            font-size: 2rem;
            /* Slightly increased font size */
            line-height: 1.2;
            font-family: 'Playfair Display', serif;
            font-weight: 700;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }
        
        .popup p {
            font-size: 1.05rem;
            /* Slightly increased font size */
            opacity: 0.9;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
        }
        
        .popup button {
            background: var(--secondary-color);
            border: none;
            padding: 16px 28px;
            /* Increased padding for larger button */
            border-radius: 8px;
            font-size: 1.1rem;
            /* Increased font size */
            cursor: pointer;
            color: var(--white);
            font-weight: 600;
            transition: var(--transition);
            align-self: flex-start;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            display: flex;
            align-items: center;
            gap: 12px;
            /* Increased gap for larger button */
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .popup button:hover {
            background: #dba12e;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        }
        
        .trigger {
            position: absolute;
            bottom: 40px;
            right: 40px;
            background: var(--accent-color);
            border: none;
            padding: 16px 28px;
            /* Increased padding for larger button */
            border-radius: 8px;
            font-size: 1.1rem;
            /* Increased font size */
            cursor: pointer;
            color: var(--light-color);
            font-weight: 600;
            z-index: 10;
            display: flex;
            align-items: center;
            gap: 12px;
            /* Increased gap for larger button */
            transition: var(--transition);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .trigger:hover {
            background: #9a7a42;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
        }
        
        @media (max-width: 768px) {
            .hero {
                height: calc(100vh - 70px);
                /* Adjust for mobile navbar height */
            }
            .image-selector {
                left: 15px;
            }
            .image-btn {
                width: 40px;
                height: 40px;
            }
            .trigger {
                bottom: 25px;
                right: 25px;
                padding: 14px 22px;
                /* Adjusted for mobile */
                font-size: 1rem;
                /* Adjusted for mobile */
            }
            .popup {
                max-width: 85%;
                padding: 25px;
                /* Adjusted for mobile */
            }
            .popup h1 {
                font-size: 1.7rem;
                /* Adjusted for mobile */
            }
            .popup p {
                font-size: 0.95rem;
                /* Adjusted for mobile */
            }
            .popup button {
                padding: 14px 22px;
                /* Adjusted for mobile */
                font-size: 1rem;
                /* Adjusted for mobile */
            }
        }
        
        footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
        }
        
        .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
        }
        
        .footer-column {
            flex: 1;
            min-width: 250px;
            margin-bottom: 30px;
        }
        
        .footer-column h3 {
            color: white;
            margin-bottom: 20px;
            font-size: 20px;
        }
        
        .footer-column ul {
            list-style: none;
        }
        
        .footer-column ul li {
            margin-bottom: 10px;
        }
        
        .footer-column button {
            color: #ddd;
            background: none;
            border: none;
            text-decoration: none;
            transition: var(--transition);
            cursor: pointer;
        }

        .footer-column button:hover {
            color: var(--secondary-color);
        }
        
        .social-links {
            display: flex;
            gap: 15px;
        }
        
        .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            text-align: center;
            line-height: 40px;
        }
        
        .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        `}),r.jsxs("div",{className:"hero",id:"hero",style:{backgroundImage:`url('${t}')`},children:[r.jsx("div",{className:"hero-overlay"}),r.jsxs("div",{className:"image-selector",children:[r.jsx("div",{className:`image-btn ${t==="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80"?"active":""}`,"data-image":"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80')"},onClick:()=>h("https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80")}),r.jsx("div",{className:`image-btn ${t==="https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg"?"active":""}`,"data-image":"https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg",style:{backgroundImage:"url('https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg')"},onClick:()=>h("https://i.pinimg.com/1200x/da/6e/6e/da6e6e1cbca87c7fb59e56ca905533c9.jpg")}),r.jsx("div",{className:`image-btn ${t==="https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg"?"active":""}`,"data-image":"https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg",style:{backgroundImage:"url('https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg')"},onClick:()=>h("https://i.pinimg.com/1200x/af/94/a4/af94a4695f5f04ecd4e510a79939d406.jpg")})]}),r.jsxs("div",{className:`popup ${s?"show":""}`,id:"popupBox",children:[r.jsxs("h1",{children:["Elegant Spaces,",r.jsx("br",{}),"Endless Possibilities"]}),r.jsx("p",{children:"Discover designs that inspire and elevate every corner for you. Our team creates warm, inviting spaces that feel like an extension of you."}),r.jsxs("button",{id:"faqButton",onClick:()=>n("faq"),children:[r.jsx("i",{className:"fas fa-pencil-alt"}),"FAQ'S"]})]}),r.jsxs("button",{className:"trigger",id:"openPopup",onClick:f,children:[r.jsx("i",{className:"fas fa-info-circle"})," Information"]})]})]})},tg=({setCurrentPage:n})=>(A.useEffect(()=>{function t(){const s=document.getElementById("bg-video"),l=document.getElementById("video-container");if(s&&l){const c=l.offsetWidth,u=l.offsetHeight,h=s.videoWidth/s.videoHeight;c/u>h?(s.style.width="100%",s.style.height="auto"):(s.style.width="auto",s.style.height="100%")}}window.addEventListener("load",t),window.addEventListener("resize",t);const a=document.getElementById("bg-video");return a&&a.addEventListener("loadedmetadata",t),()=>{window.removeEventListener("load",t),window.removeEventListener("resize",t),a&&a.removeEventListener("loadedmetadata",t)}},[]),r.jsxs("div",{children:[r.jsx("style",{children:`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body,
          html {
            height: 100%;
            width: 100%;
            font-family: 'Playfair Display', serif;
            color: white;
            // overflow: hidden;
          }

          #video-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: transparent;
  z-index: 1;
}

.content {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  
  display: flex;
  flex-direction: column;
  justify-content: center; /* vertical center */
  align-items: center;     /* horizontal center */
  
  text-align: center;
  padding: 20px;
  z-index: 2;
}



          #bg-video {
            position: absolute;
            top: 50%;
            left: 50%;
            min-width: 100%;
            min-height: 100%;
            width: auto;
            height: auto;
            transform: translateX(-50%) translateY(-50%);
            object-fit: cover;
            /* original brightness filter */
            filter: brightness(0.6);
          }


          h1 {
            font-size: 4rem;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: white;
            animation: fadeIn 2s ease-in-out;
            transition: transform 0.3s ease;
          }

          h1:hover {
            transform: scale(1.05);
          }

          p {
            font-size: 1.5rem;
            margin: 10px 0;
            color: white;
            opacity: 0;
            animation: slideUp 1.5s ease-in-out forwards;
            animation-delay: 0.5s;
          }

          .highlight {
            font-size: 2rem;
            font-style: italic;
            color: white;
            margin: 20px 0;
            opacity: 0;
            animation: slideUp 1.5s ease-in-out forwards;
            animation-delay: 1s;
          }

          .btn-container {
            margin-top: 40px;
            opacity: 0;
            animation: slideUp 1.5s ease-in-out forwards;
            animation-delay: 1.5s;
          }

          .explore-btn {
            position: relative;
            display: inline-block;
            padding: 18px 40px;
            font-size: 1.2rem;
            text-transform: uppercase;
            background: transparent;
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.8);
            border-radius: 0;
            cursor: pointer;
            transition: all 0.3s ease;
            overflow: hidden;
            letter-spacing: 2px;
            text-decoration: none;
          }

          .explore-btn:before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: all 0.5s ease;
          }

          .explore-btn:hover {
            background: rgba(205, 133, 63, 0.8);
            border-color: #cd853f;
            transform: translateY(-5px);
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          }

          .explore-btn:hover:before {
            left: 100%;
          }

          .explore-btn:after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.1);
            transform: scale(0, 1);
            transform-origin: right;
            transition: transform 0.3s ease;
            z-index: -1;
          }

          .explore-btn:hover:after {
            transform: scale(1, 1);
            transform-origin: left;
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes slideUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (max-width: 768px) {
            h1 {
              font-size: 2.5rem;
            }
            p {
              font-size: 1.2rem;
            }
            .highlight {
              font-size: 1.5rem;
            }
            .explore-btn {
              padding: 14px 30px;
              font-size: 1rem;
            }
          }
        `}),r.jsx("div",{id:"video-container",children:r.jsxs("video",{id:"bg-video",autoPlay:!0,muted:!0,loop:!0,playsInline:!0,children:[r.jsx("source",{src:"/welvideo.mp4",type:"video/mp4"}),"Your browser does not support the video tag."]})}),r.jsx("div",{className:"overlay"}),r.jsxs("div",{className:"content",children:[r.jsx("h1",{children:"Embark on Casaverse"}),r.jsx("p",{children:"Delighted to have you here, exploring the art of stunning interiors."}),r.jsx("p",{className:"highlight",children:'"Craft Your Oasis"'}),r.jsx("div",{className:"btn-container",children:r.jsx("button",{className:"explore-btn",onClick:()=>n("dashboard"),children:"JOIN US"})})]})]})),F1=({setCurrentPage:n})=>{const[t,a]=A.useState(0),[s,l]=A.useState([0,0,0,0]),c=["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=2070&q=80","https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2068&q=80","https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2069&q=80","https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=2070&q=80"];return A.useEffect(()=>{const u=setInterval(()=>{a(h=>(h+1)%c.length)},5e3);return()=>clearInterval(u)},[c.length]),A.useEffect(()=>{const u=document.querySelectorAll(".fade-in"),h=new IntersectionObserver(f=>{f.forEach(p=>{p.isIntersecting&&p.target.classList.add("visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return u.forEach(f=>h.observe(f)),()=>h.disconnect()},[]),A.useEffect(()=>{const u=[350,50,15,98],h=document.querySelector(".stats");if(!h)return;let f=!1,p=null;const x=()=>{const S=Math.round(125);let w=0;p=setInterval(()=>{w++,l(_=>{const k=[..._];return u.forEach((M,D)=>{const U=Math.min(w/S,1);k[D]=Math.floor(M*U)}),k}),w>=S&&clearInterval(p)},16)},b=new IntersectionObserver(y=>{y.forEach(j=>{j.isIntersecting&&!f&&(f=!0,x(),b.unobserve(h))})},{threshold:.4});return b.observe(h),()=>{b.disconnect(),p&&clearInterval(p)}},[]),A.useEffect(()=>{const u=()=>{const h=window.pageYOffset;document.querySelectorAll(".floating-element").forEach(p=>{const b=-(h*.5);p.style.transform=`translateY(${b}px) rotate(${h*.02}deg)`})};return window.addEventListener("scroll",u),()=>window.removeEventListener("scroll",u)},[]),r.jsxs("div",{className:"about-page page-enter-animation",children:[r.jsx("style",{children:`
        * {
          box-sizing: border-box;
        }

        :root {
          --primary-color: #7a4b2b;
          --secondary-color: #c7922b;
          --accent-color: #8a6d3b;
          --dark-color: #3a2c1a;
          --light-color: #f9f5f0;
          --text-color: #333;
          --white: #ffffff;
          --transition: all 0.3s ease;
        }

        .about-page {
          background: #f8f5f0;
          color: #8b4513;
          line-height: 1.6;
          overflow-x: hidden;
          padding-top: 80px; /* space for fixed navbar */
        }

        .about-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 20px 60px;
        }

        /* Hero */
        .about-hero {
          height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          color: white;
          padding: 0 20px;
          position: relative;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -2;
        }

        .interior-slideshow {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .interior-slide {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          transition: opacity 1.5s ease-in-out;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transform: scale(1.1);
          animation: zoomOut 15s linear infinite;
        }

        .interior-slide.active {
          opacity: 1;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            135deg,
            rgba(139, 69, 19, 0.7) 0%,
            rgba(205, 133, 63, 0.5) 100%
          );
          z-index: -1;
        }

        .floating-elements {
          position: absolute;
          width: 100%;
          height: 100%;
          z-index: -1;
        }

        .floating-element {
          position: absolute;
          background-size: contain;
          background-repeat: no-repeat;
          opacity: 0.1;
          filter: brightness(0) invert(1);
          animation: floatElement 20s infinite ease-in-out;
        }

        .element-1 {
          width: 120px;
          height: 120px;
          top: 15%;
          left: 10%;
          animation-delay: 0s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20,20 L80,20 L80,80 L20,80 Z" fill="white"/><rect x="30" y="30" width="40" height="40" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .element-2 {
          width: 80px;
          height: 80px;
          top: 25%;
          right: 15%;
          animation-delay: 5s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="white"/><circle cx="50" cy="50" r="25" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .element-3 {
          width: 100px;
          height: 100px;
          bottom: 20%;
          left: 15%;
          animation-delay: 10s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="50,10 90,50 50,90 10,50" fill="white"/><polygon points="50,25 75,50 50,75 25,50" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .element-4 {
          width: 90px;
          height: 90px;
          bottom: 30%;
          right: 10%;
          animation-delay: 15s;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M10,50 Q50,10 90,50 Q50,90 10,50 Z" fill="white"/><path d="M25,50 Q50,25 75,50 Q50,75 25,50 Z" fill="none" stroke="white" stroke-width="3"/></svg>');
        }

        .hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          background: rgba(139, 69, 19, 0.8);
          padding: 40px;
          border-radius: 15px;
          backdrop-filter: blur(5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        }

        .about-hero h1 {
          font-size: 4rem;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
          animation: fadeInDown 1s ease;
        }

        .about-hero p {
          font-size: 1.5rem;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
          animation: fadeInUp 1s ease;
        }

        /* Section base */
        .section {
  padding: 80px 5%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;    /* ensures heading centers */
  position: relative;
}


        .section-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          opacity: 0.03;
          background-image: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><g fill="%238b4513"><circle cx="20" cy="20" r="5"/><circle cx="50" cy="50" r="3"/><circle cx="80" cy="80" r="4"/><rect x="70" y="20" width="10" height="10"/><rect x="20" y="70" width="8" height="8"/><polygon points="90,10 95,20 85,20"/><polygon points="10,90 15,95 5,95"/></g></svg>');
        }

        .section-title {
  text-align: center;
  font-size: 2.5rem;
  margin: 0 auto 50px auto;
  color: #8b4513;
  position: relative;
  width: fit-content;      /* keeps underline centered tighter */
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 3px;
  background-color: #cd853f;
}


        /* Our Story Box */
        .our-story-box {
          background: linear-gradient(135deg, #8b4513 0%, #cd853f 100%);
          color: white;
          padding: 60px 40px;
          border-radius: 15px;
          margin-bottom: 80px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 15px 35px rgba(139, 69, 19, 0.3);
        }

        .our-story-box::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
        }

        .story-box-content {
          position: relative;
          z-index: 1;
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        .story-box-content h2 {
          font-size: 2.8rem;
          margin-bottom: 30px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .story-box-content p {
          font-size: 1.2rem;
          line-height: 1.8;
          margin-bottom: 25px;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .story-highlights {
          display: flex;
          justify-content: space-around;
          margin-top: 40px;
          flex-wrap: wrap;
          gap: 20px;
        }

        .story-highlight {
          flex: 1;
          min-width: 200px;
          text-align: center;
          padding: 20px;
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255,255,255,0.2);
        }

        .story-highlight i {
          font-size: 2.5rem;
          margin-bottom: 15px;
          color: #f4deb3;
        }

        .story-highlight h3 {
          font-size: 1.5rem;
          margin-bottom: 10px;
        }

        /* Stats */
        .stats {
          background-color: rgba(255,255,255,0.7);
          padding: 60px 5%;
          border-radius: 10px;
          margin-bottom: 80px;
          box-shadow: 0 5px 15px rgba(139,69,19,0.1);
          position: relative;
          overflow: hidden;
        }

        .stats::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(205,133,63,0.1) 0%, transparent 70%);
          animation: rotate 20s linear infinite;
          z-index: 0;
        }

        .stats-container {
          display: flex;
          justify-content: space-around;
          flex-wrap: wrap;
          gap: 30px;
          position: relative;
          z-index: 1;
        }

        .stat-item {
          text-align: center;
          flex: 1;
          min-width: 200px;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: bold;
          color: #cd853f;
          margin-bottom: 10px;
        }

        .stat-text {
          font-size: 1.2rem;
          color: #8b4513;
        }

        /* Values */
        .values {
          margin-bottom: 80px;
        }

        .values-container {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 30px;
        }

        .value-card {
          background-color: white;
          border-radius: 10px;
          padding: 30px;
          text-align: center;
          box-shadow: 0 5px 15px rgba(139,69,19,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .value-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(205,133,63,0.1),
            transparent
          );
          transition: left 0.5s ease;
        }

        .value-card:hover::before {
          left: 100%;
        }

        .value-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(139,69,19,0.2);
        }

        .value-icon {
          font-size: 3rem;
          color: #cd853f;
          margin-bottom: 20px;
        }

        .value-card h3 {
          font-size: 1.5rem;
          margin-bottom: 15px;
          color: #8b4513;
        }

        .value-card p {
          color: #5a3921;
        }

        /* Team */
        .team {
          margin-bottom: 80px;
        }

        .team-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}



        .team-member {
          background-color: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(139,69,19,0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          text-align: center;
          position: relative;
        }

        .team-member::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 5px;
          background: linear-gradient(90deg, #8b4513, #cd853f, #deb887);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s ease;
        }

        .team-member:hover::before {
          transform: scaleX(1);
        }

        .team-member:hover {
          transform: translateY(-10px);
          box-shadow: 0 15px 30px rgba(139,69,19,0.2);
        }

        .member-image {
          height: 250px;
          overflow: hidden;
          position: relative;
        }

        .member-image::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 40%;
          background: linear-gradient(transparent, rgba(139,69,19,0.1));
        }

        .member-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .team-member:hover .member-image img {
          transform: scale(1.1);
        }

        .member-info {
          padding: 20px;
        }

        .member-info h3 {
          font-size: 1.5rem;
          margin-bottom: 5px;
          color: #8b4513;
        }

        .member-info .role {
          color: #cd853f;
          font-weight: bold;
          margin-bottom: 10px;
        }

        .member-info p {
          color: #5a3921;
          margin-bottom: 15px;
        }

        .social-links-team {
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .social-links-team a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 35px;
          height: 35px;
          background-color: #f4deb3;
          color: #8b4513;
          border-radius: 50%;
          text-decoration: none;
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        .social-links-team a:hover {
          background-color: #cd853f;
          color: white;
        }

        /* Blog CTA */
        .blog-cta {
          padding: 100px 5%;
          text-align: center;
          color: white;
          border-radius: 10px;
          margin-bottom: 80px;
          position: relative;
          overflow: hidden;
        }

        .blog-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          background-image: url('https://i.pinimg.com/736x/3d/3b/1c/3d3b1c65eef7ce0c89ea4eae59cb3233.jpg');
          background-size: cover;
          background-position: center;
        }

        .blog-content {
          position: relative;
          z-index: 1;
          background-color: rgba(139, 69, 19, 0.7);
          padding: 40px;
          border-radius: 10px;
          max-width: 800px;
          margin: 0 auto;
        }

        .blog-cta h2 {
          font-size: 2.5rem;
          margin-bottom: 20px;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }

        .blog-cta p {
          font-size: 1.2rem;
          margin: 0 auto 30px;
          text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
        }

        .blog-button {
          display: inline-block;
          padding: 15px 30px;
          background-color: white;
          color: #8b4513;
          border-radius: 5px;
          font-size: 1.1rem;
          font-weight: bold;
          text-decoration: none;
          transition: background-color 0.3s ease, transform 0.3s ease;
          cursor: pointer;
        }

        .blog-button:hover {
          background-color: #f4deb3;
          transform: translateY(-3px);
        }

        /* Animations / fade-in */
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatElement {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(5deg); }
          66% { transform: translateY(10px) rotate(-5deg); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes zoomOut {
          0% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }

        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .fade-in.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Responsive */
        @media screen and (max-width: 1024px) {
          .values-container {
            grid-template-columns: repeat(2, 1fr);
          }
          .team-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media screen and (max-width: 768px) {
          .about-hero {
            height: 70vh;
          }
          .about-hero h1 {
            font-size: 2.5rem;
          }
          .about-hero p {
            font-size: 1.2rem;
          }
          .section-title {
            font-size: 2rem;
          }
          .stats-container {
            flex-direction: column;
            align-items: center;
          }
          .story-highlights {
            flex-direction: column;
          }
          .blog-content {
            padding: 20px;
          }
          .values-container {
            grid-template-columns: 1fr;
          }
          .team-container {
            grid-template-columns: 1fr;
          }
        }

        @media screen and (max-width: 576px) {
          .about-hero h1 {
            font-size: 2rem;
          }
          .blog-cta h2 {
            font-size: 2rem;
          }
          .floating-element {
            display: none;
          }
        }
          .page-enter-animation {
  opacity: 0;
  transform: translateY(40px);
  animation: pageEnter 1.2s ease-out forwards;
}

@keyframes pageEnter {
  0% {
    opacity: 0;
    transform: translateY(40px);
  }
  60% {
    opacity: 1;
    transform: translateY(0px);
  }
  100% {
    opacity: 1;
    transform: none;
  }
}

      `}),r.jsxs("section",{className:"about-hero",children:[r.jsx("div",{className:"hero-background",children:r.jsx("div",{className:"interior-slideshow",children:c.map((u,h)=>r.jsx("div",{className:`interior-slide ${h===t?"active":""}`,style:{backgroundImage:`url('${u}')`}},h))})}),r.jsx("div",{className:"hero-overlay"}),r.jsxs("div",{className:"floating-elements",children:[r.jsx("div",{className:"floating-element element-1"}),r.jsx("div",{className:"floating-element element-2"}),r.jsx("div",{className:"floating-element element-3"}),r.jsx("div",{className:"floating-element element-4"})]}),r.jsxs("div",{className:"hero-content",children:[r.jsx("h1",{children:"About Casaverse"}),r.jsx("p",{children:"Transforming spaces, creating experiences, and designing dreams since 2015"})]})]}),r.jsxs("div",{className:"about-container",children:[r.jsxs("section",{className:"section",children:[r.jsx("div",{className:"section-bg"}),r.jsx("div",{className:"our-story-box fade-in",children:r.jsxs("div",{className:"story-box-content",children:[r.jsx("h2",{children:"Our Story"}),r.jsx("p",{children:"Founded in 2015, Casaverse began as a small design studio with a big vision: to transform ordinary spaces into extraordinary experiences. Our journey started with a single project that captured the essence of our philosophy – that every space tells a story."}),r.jsx("p",{children:"Over the years, we've grown into a multidisciplinary design firm specializing in residential, commercial, and hospitality interiors. Our team of passionate designers, architects, and craftsmen work collaboratively to bring our clients' visions to life."}),r.jsx("p",{children:"At Casaverse, we believe that great design is not just about aesthetics; it's about creating environments that enhance lives, foster connections, and inspire those who inhabit them."}),r.jsxs("div",{className:"story-highlights",children:[r.jsxs("div",{className:"story-highlight",children:[r.jsx("i",{className:"fas fa-lightbulb"}),r.jsx("h3",{children:"Vision"}),r.jsx("p",{children:"Creating spaces that inspire and transform lives"})]}),r.jsxs("div",{className:"story-highlight",children:[r.jsx("i",{className:"fas fa-award"}),r.jsx("h3",{children:"Excellence"}),r.jsx("p",{children:"Over 350 successful projects completed"})]}),r.jsxs("div",{className:"story-highlight",children:[r.jsx("i",{className:"fas fa-users"}),r.jsx("h3",{children:"Community"}),r.jsx("p",{children:"98% client satisfaction rate"})]})]})]})})]}),r.jsxs("section",{className:"section",children:[r.jsx("div",{className:"section-bg"}),r.jsx("div",{className:"stats fade-in",children:r.jsxs("div",{className:"stats-container",children:[r.jsxs("div",{className:"stat-item",children:[r.jsx("div",{className:"stat-number",children:s[0]}),r.jsx("div",{className:"stat-text",children:"Projects Completed"})]}),r.jsxs("div",{className:"stat-item",children:[r.jsx("div",{className:"stat-number",children:s[1]}),r.jsx("div",{className:"stat-text",children:"Awards Won"})]}),r.jsxs("div",{className:"stat-item",children:[r.jsx("div",{className:"stat-number",children:s[2]}),r.jsx("div",{className:"stat-text",children:"Years Experience"})]}),r.jsxs("div",{className:"stat-item",children:[r.jsx("div",{className:"stat-number",children:s[3]}),r.jsx("div",{className:"stat-text",children:"Happy Clients"})]})]})})]}),r.jsxs("section",{className:"section values",children:[r.jsx("div",{className:"section-bg"}),r.jsx("h2",{className:"section-title",children:"Our Values"}),r.jsxs("div",{className:"values-container",children:[r.jsxs("div",{className:"value-card fade-in",children:[r.jsx("div",{className:"value-icon",children:r.jsx("i",{className:"fas fa-lightbulb"})}),r.jsx("h3",{children:"Innovation"}),r.jsx("p",{children:"We push boundaries and explore new possibilities in design, materials, and technology to create unique and forward-thinking spaces."})]}),r.jsxs("div",{className:"value-card fade-in",children:[r.jsx("div",{className:"value-icon",children:r.jsx("i",{className:"fas fa-heart"})}),r.jsx("h3",{children:"Passion"}),r.jsx("p",{children:"Our love for design drives everything we do. We approach each project with enthusiasm, dedication, and attention to detail."})]}),r.jsxs("div",{className:"value-card fade-in",children:[r.jsx("div",{className:"value-icon",children:r.jsx("i",{className:"fas fa-users"})}),r.jsx("h3",{children:"Collaboration"}),r.jsx("p",{children:"We believe the best results come from working closely with our clients, listening to their needs, and incorporating their vision."})]}),r.jsxs("div",{className:"value-card fade-in",children:[r.jsx("div",{className:"value-icon",children:r.jsx("i",{className:"fas fa-leaf"})}),r.jsx("h3",{children:"Sustainability"}),r.jsx("p",{children:"We prioritize eco-friendly materials and practices to create beautiful spaces that are also kind to our planet."})]})]})]}),r.jsxs("section",{className:"section team",children:[r.jsx("div",{className:"section-bg"}),r.jsx("h2",{className:"section-title",children:"Meet Our Team"}),r.jsxs("div",{className:"team-container",children:[r.jsxs("div",{className:"team-member fade-in",children:[r.jsx("div",{className:"member-image",children:r.jsx("img",{src:"https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",alt:"Elena Moretti"})}),r.jsxs("div",{className:"member-info",children:[r.jsx("h3",{children:"Elena Moretti"}),r.jsx("div",{className:"role",children:"Founder & CEO"}),r.jsx("p",{children:"With over 15 years in the industry, Elena leads our team with vision and passion for creating transformative spaces."}),r.jsxs("div",{className:"social-links-team",children:[r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-linkedin-in"})}),r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-twitter"})}),r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-instagram"})})]})]})]}),r.jsxs("div",{className:"team-member fade-in",children:[r.jsx("div",{className:"member-image",children:r.jsx("img",{src:"https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",alt:"Sofia Alvarez"})}),r.jsxs("div",{className:"member-info",children:[r.jsx("h3",{children:"Sofia Alvarez"}),r.jsx("div",{className:"role",children:"Creative Director"}),r.jsx("p",{children:"Sofia brings artistic vision and meticulous attention to detail to every project, ensuring each space tells a unique story."}),r.jsxs("div",{className:"social-links-team",children:[r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-linkedin-in"})}),r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-twitter"})}),r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-instagram"})})]})]})]}),r.jsxs("div",{className:"team-member fade-in",children:[r.jsx("div",{className:"member-image",children:r.jsx("img",{src:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",alt:"James Wilson"})}),r.jsxs("div",{className:"member-info",children:[r.jsx("h3",{children:"James Wilson"}),r.jsx("div",{className:"role",children:"Lead Architect"}),r.jsx("p",{children:"James combines technical expertise with creative problem-solving to design structurally sound and beautiful spaces."}),r.jsxs("div",{className:"social-links-team",children:[r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-linkedin-in"})}),r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-twitter"})}),r.jsx("a",{href:"#",children:r.jsx("i",{className:"fab fa-instagram"})})]})]})]})]})]}),r.jsx("section",{className:"section",children:r.jsxs("div",{className:"blog-cta fade-in",children:[r.jsx("div",{className:"blog-background"}),r.jsxs("div",{className:"blog-content",children:[r.jsx("h2",{children:"Explore Newest Trends"}),r.jsx("p",{children:"Discover design inspiration, industry trends, and expert tips in our regularly updated blog. From color psychology to sustainable materials, we share our knowledge to help you create beautiful spaces."}),r.jsx("button",{className:"blog-button",onClick:()=>n("industry-trends"),children:"Visit Latest Trends"})]})]})})]})]})},X1=({setCurrentPage:n})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        footer {
          background: linear-gradient(135deg, #5b3a23, var(--primary-color, #7a4b2b));
          color: #fff;
          padding: 60px 0 30px;
          position: relative;
          overflow: hidden;
        }

        footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--secondary-color, #c7922b), #f4deb3, var(--secondary-color, #c7922b));
          opacity: 0.8;
        }

        .footer-content {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 30px;
          max-width: 1400px;
          margin: 0 auto 40px auto;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .footer-column {
          flex: 1;
          min-width: 220px;
        }

        .footer-column h3 {
          color: #fff;
          margin-bottom: 18px;
          font-size: 1.1rem;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          position: relative;
        }

        .footer-column h3::after {
          content: '';
          display: block;
          width: 45px;
          height: 3px;
          border-radius: 999px;
          margin-top: 8px;
          background: var(--secondary-color, #c7922b);
        }

        .footer-column p {
          margin: 0;
          font-size: 0.95rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.85);
        }

        .footer-column ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-column ul li {
          margin-bottom: 10px;
        }

        /* Make quick-link buttons look like clean text links */
        .footer-link-btn {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          color: #ddd;
          cursor: pointer;
          text-align: left;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          position: relative;
          transition: color 0.25s ease, transform 0.25s ease;
        }

        .footer-link-btn::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -3px;
          width: 0;
          height: 2px;
          border-radius: 999px;
          background: var(--secondary-color, #c7922b);
          transition: width 0.25s ease;
        }

        .footer-link-btn:hover {
          color: var(--secondary-color, #c7922b);
          transform: translateX(2px);
        }

        .footer-link-btn:hover::after {
          width: 100%;
        }

        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .footer-contact-list i {
          margin-top: 3px;
          color: var(--secondary-color, #c7922b);
          min-width: 16px;
        }

        .social-links {
          display: flex;
          gap: 12px;
        }

        .social-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 50%;
          text-align: center;
          line-height: 1;
          transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .social-links a i {
          color: #fff;
          font-size: 0.9rem;
        }

        .social-links a:hover {
          background: var(--secondary-color, #c7922b);
          transform: translateY(-3px);
          box-shadow: 0 6px 14px rgba(0, 0, 0, 0.35);
        }

        .copyright {
          text-align: center;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.75);
          max-width: 1400px;
          margin: 0 auto;
          padding-inline: 20px;
        }

        @media (max-width: 768px) {
          footer {
            padding: 40px 0 25px;
          }

          .footer-content {
            flex-direction: column;
            gap: 25px;
          }

          .footer-column h3 {
            font-size: 1rem;
          }
        }
      `}),r.jsxs("footer",{children:[r.jsxs("div",{className:"footer-content",children:[r.jsxs("div",{className:"footer-column",children:[r.jsx("h3",{children:"CasaVerse"}),r.jsx("p",{children:"Transforming spaces into personalized sanctuaries that reflect your unique style and comfort."})]}),r.jsxs("div",{className:"footer-column",children:[r.jsx("h3",{children:"Quick Links"}),r.jsxs("ul",{children:[r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("home"),children:"Home"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("about"),children:"About"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("services"),children:"Services"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("offers"),children:"Offers"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("contact"),children:"Contact"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("design-gallery"),children:"Design Gallery"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("client-showcase"),children:"Client Showcase"})}),r.jsx("li",{children:r.jsx("button",{type:"button",className:"footer-link-btn",onClick:()=>n("reviews"),children:"Reviews"})})]})]}),r.jsxs("div",{className:"footer-column",children:[r.jsx("h3",{children:"Contact Us"}),r.jsxs("ul",{className:"footer-contact-list",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-map-marker-alt"}),r.jsx("span",{children:"CasaVerse, Sec-82, SAS Nagar, Punjab"})]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-phone"}),r.jsx("span",{children:"(+91) 98765*"})]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-envelope"}),r.jsx("span",{children:"contact@casaverse.com"})]})]})]}),r.jsxs("div",{className:"footer-column",children:[r.jsx("h3",{children:"Follow Us"}),r.jsxs("div",{className:"social-links",children:[r.jsx("a",{href:"#","aria-label":"Facebook",children:r.jsx("i",{className:"fab fa-facebook-f"})}),r.jsx("a",{href:"#","aria-label":"Instagram",children:r.jsx("i",{className:"fab fa-instagram"})}),r.jsx("a",{href:"#","aria-label":"Pinterest",children:r.jsx("i",{className:"fab fa-pinterest-p"})}),r.jsx("a",{href:"#","aria-label":"Houzz",children:r.jsx("i",{className:"fab fa-houzz"})})]})]})]}),r.jsx("div",{className:"copyright",children:r.jsx("p",{children:"© 2025 CasaVerse Interior Design. All rights reserved."})})]})]}),G1=({setCurrentPage:n})=>(A.useEffect(()=>{const t=document.getElementById("navbar"),a=()=>{window.scrollY>50?t.classList.add("scrolled"):t.classList.remove("scrolled")};window.addEventListener("scroll",a);const s=document.getElementById("mobile-menu"),l=document.getElementById("nav-menu");s.addEventListener("click",()=>{s.classList.toggle("active"),l.classList.toggle("show"),l.classList.contains("show")?document.body.style.overflow="hidden":document.body.style.overflow="auto"}),document.querySelectorAll("#nav-menu a").forEach(p=>{p.addEventListener("click",()=>{s.classList.remove("active"),l.classList.remove("show"),document.body.style.overflow="auto"})});const u=()=>{document.querySelectorAll(".animate").forEach(x=>{const b=x.getBoundingClientRect().top,y=window.innerHeight;b<y-100&&x.classList.add("animated")})};window.addEventListener("load",u),window.addEventListener("scroll",u),document.querySelectorAll(".service-card").forEach(p=>{p.addEventListener("mouseenter",()=>{p.style.zIndex="10"}),p.addEventListener("mouseleave",()=>{p.style.zIndex="1"})});const f=()=>{const p=window.pageYOffset,x=document.querySelector(".services-hero");x&&(x.style.backgroundPositionY=-(p*.2)+"px")};return window.addEventListener("scroll",f),()=>{window.removeEventListener("scroll",a),window.removeEventListener("load",u),window.removeEventListener("scroll",u),window.removeEventListener("scroll",f)}},[]),r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            --border-radius: 12px;
            --box-shadow: 0 10px 30px rgba(122, 75, 43, 0.15);
            --card-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          body {
            background-color: var(--light-color);
            color: var(--text-color);
            line-height: 1.6;
            overflow-x: hidden;
          }

          nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
          }

          nav.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
          }

          nav .logo {
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          }

          nav .logo span {
            color: var(--secondary-color);
          }

          nav .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
          }

          .menu-toggle {
            display: none;
            cursor: pointer;
            flex-direction: column;
            justify-content: space-between;
            width: 30px;
            height: 21px;
            position: relative;
            z-index: 1001;
          }

          .menu-toggle .bar {
            height: 3px;
            width: 100%;
            background-color: var(--primary-color);
            border-radius: 10px;
            transition: var(--transition);
            transform-origin: center;
          }

          .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
            background-color: var(--light-color);
          }

          .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
          }

          .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--light-color);
          }

          nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
          }

          nav ul li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
          }

          nav ul li a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
          }

          nav ul li a:hover::after {
            width: 60%;
          }

          nav ul li a:hover {
            color: var(--primary-color);
          }

          @media (max-width: 768px) {
            body {
              padding-top: 70px;
            }
            nav {
              padding: 15px 5%;
            }
            .menu-toggle {
              display: flex;
            }
            nav ul {
              display: none;
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100vh;
              background: rgba(58, 44, 26, 0.9);
              backdrop-filter: blur(15px);
              -webkit-backdrop-filter: blur(15px);
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 30px;
              padding: 0;
              margin: 0;
              z-index: 999;
              transition: var(--transition);
            }
            nav ul.show {
              display: flex;
              animation: fadeIn 0.4s ease forwards;
            }
            nav ul li a {
              color: var(--light-color);
              font-size: 1.5rem;
              padding: 10px 25px;
            }
            nav ul li a::after {
              background: var(--secondary-color);
            }
            nav ul li a:hover {
              color: var(--secondary-color);
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(-20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .services-hero {
            background: linear-gradient(135deg, rgba(122, 75, 43, 0.9) 0%, rgba(58, 44, 26, 0.8) 100%), url('https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTB8fGludGVyaW9yJTIwZGVzaWduJTIwc2VydmljZXN8ZW58MHx8MHx8&auto=format&fit=crop&w=1200&q=80') center/cover no-repeat;
            color: var(--white);
            padding: 150px 0 100px;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .services-hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1.5rem;
            letter-spacing: 1px;
            text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
          }

          .services-hero p {
            font-size: 1.2rem;
            max-width: 700px;
            margin: 0 auto 2.5rem;
            opacity: 0.9;
          }

          .services-container {
            padding: 100px 0;
            position: relative;
          }

          .services-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            margin-top: 50px;
          }

          .service-card {
            background: var(--white);
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--card-shadow);
            transition: var(--transition);
            position: relative;
            height: 400px;
            perspective: 1000px;
            cursor: pointer;
          }

          .service-card-inner {
            position: relative;
            width: 100%;
            height: 100%;
            transition: transform 0.8s;
            transform-style: preserve-3d;
          }

          .service-card:hover .service-card-inner {
            transform: rotateY(180deg);
          }

          .service-card-front,
          .service-card-back {
            position: absolute;
            width: 100%;
            height: 100%;
            -webkit-backface-visibility: hidden;
            backface-visibility: hidden;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            padding: 30px;
          }

          .service-card-front {
            background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
            color: var(--white);
          }

          .service-card-back {
            background: var(--white);
            color: var(--text-color);
            transform: rotateY(180deg);
            text-align: center;
          }

          .service-icon {
            font-size: 3.5rem;
            margin-bottom: 20px;
            color: var(--secondary-color);
            transition: var(--transition);
          }

          .service-card:hover .service-icon {
            transform: scale(1.2);
          }

          .service-title {
            font-size: 1.8rem;
            margin-bottom: 15px;
            font-weight: 700;
          }

          .service-description {
            font-size: 1rem;
            line-height: 1.6;
            margin-bottom: 20px;
          }

          .service-features {
            list-style: none;
            margin-bottom: 25px;
            text-align: left;
          }

          .service-features li {
            margin-bottom: 10px;
            display: flex;
            align-items: center;
          }

          .service-features li i {
            color: var(--secondary-color);
            margin-right: 10px;
          }

          .process-section {
            background: var(--dark-color);
            color: var(--white);
            padding: 100px 0;
            position: relative;
          }

          .process-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 40px;
            margin-top: 50px;
          }

          .process-step {
            flex: 1;
            min-width: 250px;
            max-width: 300px;
            text-align: center;
            position: relative;
            padding: 30px 20px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: var(--border-radius);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            transition: var(--transition);
          }

          .process-step:hover {
            transform: translateY(-10px);
            background: rgba(255, 255, 255, 0.1);
          }

          .process-number {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 60px;
            height: 60px;
            background: var(--secondary-color);
            color: var(--white);
            font-size: 1.5rem;
            font-weight: 700;
            border-radius: 50%;
            margin: 0 auto 20px;
            position: relative;
          }

          .process-number::after {
            content: '';
            position: absolute;
            width: 80px;
            height: 80px;
            border: 2px solid var(--secondary-color);
            border-radius: 50%;
            opacity: 0.3;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0% {
              transform: scale(0.8);
              opacity: 0.3;
            }
            50% {
              transform: scale(1.1);
              opacity: 0.1;
            }
            100% {
              transform: scale(0.8);
              opacity: 0.3;
            }
          }

          .cta-section {
            padding: 100px 0;
            text-align: center;
            background: linear-gradient(to right, var(--light-color), #f0e6d8);
          }

          .cta-content {
            max-width: 800px;
            margin: 0 auto;
          }

          footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
          }

          .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
          }

          .footer-column {
            flex: 1;
            min-width: 250px;
            margin-bottom: 30px;
          }

          .footer-column:first-child {
            margin-bottom: 30px;
          }

          .footer-column h3 {
            color: white;
            margin-bottom: 20px;
            font-size: 20px;
          }

          .footer-column ul {
            list-style: none;
          }

          .footer-column ul li {
            margin-bottom: 10px;
          }

          .footer-column a {
            color: #ddd;
            text-decoration: none;
            transition: var(--transition);
          }

          .footer-column a:hover {
            color: var(--secondary-color);
          }

          .social-links {
            display: flex;
            gap: 15px;
          }

          .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            text-align: center;
            line-height: 40px;
            transition: var(--transition);
          }

          .social-links a:hover {
            background: var(--secondary-color);
            transform: translateY(-5px);
          }

          .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }

          .btn {
            display: inline-block;
            background-color: var(--secondary-color);
            color: var(--white);
            padding: 15px 35px;
            border: none;
            border-radius: 30px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 4px 15px rgba(199, 146, 43, 0.3);
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 1rem;
            position: relative;
            overflow: hidden;
          }

          .btn:hover {
            background-color: var(--accent-color);
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.4);
          }

          .btn::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0));
            transform: rotate(30deg);
            transition: var(--transition);
          }

          .btn:hover::after {
            transform: rotate(30deg) translate(10%, 10%);
          }

          .section-title {
            text-align: center;
            margin-bottom: 3rem;
            position: relative;
            color: var(--primary-color);
            font-size: 2.5rem;
          }

          .section-title::after {
            content: '';
            display: block;
            width: 80px;
            height: 4px;
            background: var(--secondary-color);
            margin: 15px auto;
            border-radius: 2px;
          }

          .light-title {
            color: var(--white);
          }

          .light-title::after {
            background: var(--secondary-color);
          }

          @media (max-width: 968px) {
            .services-hero h1 {
              font-size: 2.8rem;
            }
            .services-grid {
              grid-template-columns: 1fr;
            }
            .process-container {
              flex-direction: column;
              align-items: center;
            }
          }

          @media (max-width: 768px) {
            .services-hero {
              padding: 120px 0 80px;
            }
            .services-hero h1 {
              font-size: 2.3rem;
            }
            .service-card {
              height: 350px;
            }
            .section-title {
              font-size: 2rem;
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
          }

          .animate.animated {
            opacity: 1;
            transform: translateY(0);
          }
        `}),r.jsx("section",{className:"services-hero",children:r.jsxs("div",{className:"container",children:[r.jsx("h1",{children:"Transform Your Space with Our Expert Services"}),r.jsx("p",{children:"Discover how Casaverse can bring your vision to life with our comprehensive interior design solutions tailored to your unique style and needs."}),r.jsx("a",{href:"#services",className:"btn",children:"Explore Our Services"})]})}),r.jsx("section",{className:"services-container",id:"services",children:r.jsxs("div",{className:"container",children:[r.jsx("h2",{className:"section-title",children:"Our Premium Services"}),r.jsxs("div",{className:"services-grid",children:[r.jsx("div",{className:"service-card animate",children:r.jsxs("div",{className:"service-card-inner",children:[r.jsxs("div",{className:"service-card-front",children:[r.jsx("div",{className:"service-icon",children:r.jsx("i",{className:"fas fa-couch"})}),r.jsx("h3",{className:"service-title",children:"Residential Design"}),r.jsx("p",{children:"Click to learn more"})]}),r.jsxs("div",{className:"service-card-back",children:[r.jsx("h3",{className:"service-title",children:"Residential Design"}),r.jsx("p",{className:"service-description",children:"Transform your home into a personalized sanctuary that reflects your unique style."}),r.jsxs("ul",{className:"service-features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Space planning & layout"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Furniture selection"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Color scheme development"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Lighting design"]})]}),r.jsx("a",{href:"#",className:"btn",style:{padding:"8px 35px"},children:"Learn More"})]})]})}),r.jsx("div",{className:"service-card animate",children:r.jsxs("div",{className:"service-card-inner",children:[r.jsxs("div",{className:"service-card-front",children:[r.jsx("div",{className:"service-icon",children:r.jsx("i",{className:"fas fa-building"})}),r.jsx("h3",{className:"service-title",children:"Commercial Design"}),r.jsx("p",{children:"Click to learn more"})]}),r.jsxs("div",{className:"service-card-back",children:[r.jsx("h3",{className:"service-title",children:"Commercial Design"}),r.jsx("p",{className:"service-description",children:"Create inspiring workspaces that boost productivity, reflect your brand identity."}),r.jsxs("ul",{className:"service-features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Office space planning"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Brand integration"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Ergonomic solutions"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Reception area design"]})]}),r.jsx("a",{href:"#",className:"btn",style:{padding:"8px 35px"},children:"Learn More"})]})]})}),r.jsx("div",{className:"service-card animate",children:r.jsxs("div",{className:"service-card-inner",children:[r.jsxs("div",{className:"service-card-front",children:[r.jsx("div",{className:"service-icon",children:r.jsx("i",{className:"fas fa-palette"})}),r.jsx("h3",{className:"service-title",children:"Color Consultation"}),r.jsx("p",{children:"Click to learn more"})]}),r.jsxs("div",{className:"service-card-back",children:[r.jsx("h3",{className:"service-title",children:"Color Consultation"}),r.jsx("p",{className:"service-description",children:"Choose the perfect color palette that enhances your space's mood."}),r.jsxs("ul",{className:"service-features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Color psychology analysis"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Paint selection"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Finish recommendations"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Whole-home color harmony"]})]}),r.jsx("a",{href:"#",className:"btn",style:{padding:"8px 35px"},children:"Learn More"})]})]})}),r.jsx("div",{className:"service-card animate",children:r.jsxs("div",{className:"service-card-inner",children:[r.jsxs("div",{className:"service-card-front",children:[r.jsx("div",{className:"service-icon",children:r.jsx("i",{className:"fas fa-ruler-combined"})}),r.jsx("h3",{className:"service-title",children:"Space Planning"}),r.jsx("p",{children:"Click to learn more"})]}),r.jsxs("div",{className:"service-card-back",children:[r.jsx("h3",{className:"service-title",children:"Space Planning"}),r.jsx("p",{className:"service-description",children:"Maximize your space's potential with intelligent layouts that improve flow."}),r.jsxs("ul",{className:"service-features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Furniture arrangement"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Traffic flow optimization"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Storage solutions"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," 3D layout visualization"]})]}),r.jsx("a",{href:"#",className:"btn",style:{padding:"8px 35px"},children:"Learn More"})]})]})}),r.jsx("div",{className:"service-card animate",children:r.jsxs("div",{className:"service-card-inner",children:[r.jsxs("div",{className:"service-card-front",children:[r.jsx("div",{className:"service-icon",children:r.jsx("i",{className:"fas fa-lightbulb"})}),r.jsx("h3",{className:"service-title",children:"Lighting Design"}),r.jsx("p",{children:"Click to learn more"})]}),r.jsxs("div",{className:"service-card-back",children:[r.jsx("h3",{className:"service-title",children:"Lighting Design"}),r.jsx("p",{className:"service-description",children:"Illuminate your space with carefully planned lighting that enhances ambiance."}),r.jsxs("ul",{className:"service-features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Ambient lighting design"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Task lighting solutions"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Accent lighting features"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Energy-efficient options"]})]}),r.jsx("a",{href:"#",className:"btn",style:{padding:"8px 35px"},children:"Learn More"})]})]})}),r.jsx("div",{className:"service-card animate",children:r.jsxs("div",{className:"service-card-inner",children:[r.jsxs("div",{className:"service-card-front",children:[r.jsx("div",{className:"service-icon",children:r.jsx("i",{className:"fas fa-truck"})}),r.jsx("h3",{className:"service-title",children:"Project Management"}),r.jsx("p",{children:"Click to learn more"})]}),r.jsxs("div",{className:"service-card-back",children:[r.jsx("h3",{className:"service-title",children:"Project Management"}),r.jsx("p",{className:"service-description",children:"Let us handle the details from concept to completion for design experience."}),r.jsxs("ul",{className:"service-features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Contractor coordination"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Timeline management"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Budget oversight"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Quality control"]})]}),r.jsx("a",{href:"#",className:"btn",style:{padding:"8px 35px"},children:"Learn More"})]})]})})]})]})}),r.jsx("section",{className:"process-section",children:r.jsxs("div",{className:"container",children:[r.jsx("h2",{className:"section-title light-title",children:"Our Design Process"}),r.jsxs("div",{className:"process-container",children:[r.jsxs("div",{className:"process-step animate",children:[r.jsx("div",{className:"process-number",children:"1"}),r.jsx("h3",{children:"Consultation"}),r.jsx("p",{children:"We begin with an in-depth conversation to understand your vision, needs, and budget."})]}),r.jsxs("div",{className:"process-step animate",children:[r.jsx("div",{className:"process-number",children:"2"}),r.jsx("h3",{children:"Concept Development"}),r.jsx("p",{children:"Our team creates initial concepts and mood boards tailored to your preferences."})]}),r.jsxs("div",{className:"process-step animate",children:[r.jsx("div",{className:"process-number",children:"3"}),r.jsx("h3",{children:"Design Presentation"}),r.jsx("p",{children:"We present detailed designs, including floor plans, 3D renderings, and material samples."})]}),r.jsxs("div",{className:"process-step animate",children:[r.jsx("div",{className:"process-number",children:"4"}),r.jsx("h3",{children:"Implementation"}),r.jsx("p",{children:"We manage the entire process from procurement to installation, ensuring flawless execution."})]})]})]})}),r.jsx("section",{className:"cta-section",children:r.jsx("div",{className:"container",children:r.jsxs("div",{className:"cta-content",children:[r.jsx("h2",{className:"section-title",children:"Ready to Transform Your Space?"}),r.jsx("p",{children:"Schedule a free consultation with our design experts to discuss your project and how we can bring your vision to life."}),r.jsx("br",{}),r.jsx("br",{}),r.jsx("button",{className:"btn",onClick:()=>n("book-consultation"),children:"Book a Consultation"})]})})})]})),W1=({setCurrentPage:n})=>{const[t,a]=A.useState([]),[s,l]=A.useState(!1),c=[{id:1,title:"Cozy Living Room",description:"Warm colors and modern textures create an inviting atmosphere.",image:"https://i.pinimg.com/736x/0c/8d/0b/0c8d0b033f65203060ded0825c64b5f1.jpg",page:"design1"},{id:2,title:"Minimalist Kitchen",description:"Clean lines and neutral palette create a serene cooking environment.",image:"https://i.pinimg.com/1200x/74/07/2f/74072f14571da6ce248414d19a50d2b8.jpg",page:"design2"},{id:3,title:"Boho Bedroom",description:"Layered textiles and plants create a free-spirited retreat.",image:"https://i.pinimg.com/736x/d6/d5/a0/d6d5a0a0e8c82bfe1fea9de1f05823a9.jpg",page:"design3"},{id:4,title:"Modern Workspace",description:"Sleek desk design with natural light optimization.",image:"https://i.pinimg.com/1200x/f9/4d/62/f94d623fbf218669d7d9dce422f2088d.jpg",page:"design4"},{id:5,title:"Artistic Bathroom",description:"Bold tile patterns and pops of color turn it into art.",image:"https://i.pinimg.com/736x/91/79/58/917958fc3ef49b3182201058bafea502.jpg",page:"design5"},{id:6,title:"Elegant Dining",description:"Statement lighting and rich wood finishes add sophistication.",image:"https://i.pinimg.com/736x/21/5c/0f/215c0ff43a49987cbc16b21f5bbcb5a1.jpg",page:"design6"},{id:7,title:"Walk-in Closet",description:"Ample storage for clothes and accessories.",image:"https://i.pinimg.com/736x/1b/0d/fc/1b0dfc92d387815b67f120f353400e32.jpg",page:"design7"},{id:8,title:"Industrial Loft",description:"Exposed elements create an urban contemporary feel.",image:"https://i.pinimg.com/1200x/e0/f1/b8/e0f1b835e5634d38017725b3ab6f0ce0.jpg",page:"design8"},{id:9,title:"Home Temple",description:"Sacred peaceful sanctuary inside the home.",image:"https://i.pinimg.com/736x/b9/c1/52/b9c1528d5fe691dcf3f08105d1c94c44.jpg",page:"design9"}];A.useEffect(()=>{const b=JSON.parse(localStorage.getItem("casaverseFavorites"))||[];a(b)},[]);const u=(b,y,j)=>{if(!t.some(S=>S.id===b)){const S=[...t,{id:b,title:y,image:j}];a(S),localStorage.setItem("casaverseFavorites",JSON.stringify(S)),x(`${y} added to wishlist!`)}},h=b=>{const y=t.filter(j=>j.id!==b);a(y),localStorage.setItem("casaverseFavorites",JSON.stringify(y))},f=(b,y,j)=>{t.some(S=>S.id===b)?h(b):u(b,y,j)},p=()=>{t.length>0&&window.confirm("Clear your wishlist?")&&(a([]),localStorage.setItem("casaverseFavorites",JSON.stringify([])))},x=b=>{const y=document.createElement("div");y.style.cssText=`
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #2e82ff;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      z-index: 1000;
      animation: fadeIn 0.3s ease-out;
    `,y.textContent=b,document.body.appendChild(y),setTimeout(()=>{y.style.animation="fadeOut 0.3s ease-out",setTimeout(()=>y.remove(),300)},2500)};return r.jsx("div",{children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{children:[r.jsx("h1",{children:"Casaverse: Design Gallery"}),r.jsx("br",{}),r.jsx("p",{className:"subtitle",children:"Explore our curated collection of interior design inspirations."}),r.jsxs("button",{className:"wishlist-toggle",onClick:()=>l(!s),children:[r.jsx("i",{className:"fas fa-heart"}),"Wishlist ",r.jsx("span",{className:"wishlist-count",children:t.length})]})]}),r.jsx("div",{className:"designs-grid",children:c.map(b=>r.jsxs("div",{className:"design-card","data-id":b.id,children:[r.jsx("button",{className:`favorite-btn ${t.some(y=>y.id===b.id)?"active":""}`,onClick:()=>f(b.id,b.title,b.image),children:r.jsx("i",{className:"fas fa-heart"})}),r.jsxs("div",{className:"image-container",children:[r.jsx("img",{src:b.image,alt:b.title,className:"design-image"}),r.jsx("div",{className:"image-overlay",children:r.jsx("div",{className:"view-text",children:"View Project"})})]}),r.jsxs("div",{className:"card-content",children:[r.jsx("div",{className:"design-title",children:b.title}),r.jsx("p",{className:"design-desc",children:b.description}),r.jsx("button",{className:"card-btn",onClick:()=>n(`design-detail-${b.id}`),children:"Explore"})]})]},b.id))}),r.jsxs("div",{className:`wishlist-section ${s?"visible":""}`,children:[r.jsxs("div",{className:"wishlist-header",children:[r.jsx("h2",{className:"wishlist-title",children:"Your Wishlist"}),r.jsx("button",{className:"clear-wishlist",onClick:p,children:"Clear All"})]}),r.jsx("div",{className:"wishlist-grid",children:t.length===0?r.jsxs("div",{className:"empty-wishlist",children:[r.jsx("i",{className:"fas fa-heart"}),r.jsx("p",{children:"Your wishlist is empty"})]}):t.map(b=>r.jsxs("div",{className:"wishlist-item",children:[r.jsx("img",{src:b.image,alt:b.title,className:"wishlist-image"}),r.jsxs("div",{className:"wishlist-content",children:[r.jsx("div",{className:"wishlist-item-title",children:b.title}),r.jsx("button",{className:"remove-wishlist",onClick:()=>h(b.id),children:"Remove"})]})]},b.id))})]})]})})},Q1=()=>{const[n,t]=A.useState(!1),[a,s]=A.useState({name:"",email:"",subject:"",message:""}),[l,c]=A.useState({}),[u,h]=A.useState(!1),f=()=>{t(!n)},p=y=>{const{id:j,value:S}=y.target;s({...a,[j]:S}),l[j]&&c({...l,[j]:""})},x=()=>{const y={};return a.name.trim()||(y.name="Please enter your name"),(!a.email.trim()||!/^\S+@\S+\.\S+$/.test(a.email))&&(y.email="Please enter a valid email"),a.subject.trim()||(y.subject="Please enter a subject"),a.message.trim()||(y.message="Please enter your message"),c(y),Object.keys(y).length===0},b=y=>{y.preventDefault(),x()&&(h(!0),setTimeout(()=>{s({name:"",email:"",subject:"",message:""}),h(!1)},4e3))};return r.jsxs("div",{children:[r.jsx("div",{className:`menu-overlay ${n?"active":""}`,onClick:f}),r.jsxs("section",{className:"hero",children:[r.jsx("h1",{children:"Connect With Our Design Team"}),r.jsx("p",{children:"Have questions about our interior design services? Our team is ready to help you create your dream space."})]}),r.jsxs("section",{className:"contact",children:[r.jsxs("div",{className:"contact-info",children:[r.jsx("h2",{children:"Contact Information"}),r.jsxs("div",{className:"info-item",children:[r.jsx("i",{className:"fas fa-map-marker-alt"}),r.jsxs("div",{children:[r.jsx("p",{children:r.jsx("strong",{children:"Our Design Studio"})}),r.jsx("p",{children:"Casa Verse, Sector 82, SAS Nagar, Punjab, India"})]})]}),r.jsxs("div",{className:"info-item",children:[r.jsx("i",{className:"fas fa-envelope"}),r.jsxs("div",{children:[r.jsx("p",{children:r.jsx("strong",{children:"Email Address"})}),r.jsx("p",{children:"contact@casaverse.com"})]})]}),r.jsxs("div",{className:"info-item",children:[r.jsx("i",{className:"fas fa-phone"}),r.jsxs("div",{children:[r.jsx("p",{children:r.jsx("strong",{children:"Phone Number"})}),r.jsx("p",{children:"+91 98765 43210"})]})]}),r.jsxs("div",{className:"hours",children:[r.jsx("h3",{children:"Visiting Hours"}),r.jsxs("p",{children:[r.jsx("i",{className:"fas fa-clock"})," Mon - Fri: 10:00 AM – 7:00 PM"]}),r.jsxs("p",{children:[r.jsx("i",{className:"fas fa-clock"})," Sat: 11:00 AM – 5:00 PM"]}),r.jsxs("p",{children:[r.jsx("i",{className:"fas fa-clock"})," Sunday: Closed"]})]}),r.jsxs("div",{className:"contact-cards",children:[r.jsxs("div",{className:"contact-card",children:[r.jsx("i",{className:"fas fa-comments"}),r.jsx("h4",{children:"Live Chat Support"}),r.jsx("p",{children:"Chat with our design experts in real-time"})]}),r.jsxs("div",{className:"contact-card",children:[r.jsx("i",{className:"fas fa-calendar-check"}),r.jsx("h4",{children:"Book Appointment"}),r.jsx("p",{children:"Schedule a free consultation with our team"})]})]})]}),r.jsxs("form",{className:"contact-form",onSubmit:b,children:[r.jsx("h2",{children:"Send Us a Message"}),r.jsxs("div",{className:`form-group ${l.name?"error":""}`,children:[r.jsx("input",{type:"text",id:"name",placeholder:"Your Name",value:a.name,onChange:p,required:!0}),r.jsx("div",{className:"error-message",children:l.name})]}),r.jsxs("div",{className:`form-group ${l.email?"error":""}`,children:[r.jsx("input",{type:"email",id:"email",placeholder:"Your Email",value:a.email,onChange:p,required:!0}),r.jsx("div",{className:"error-message",children:l.email})]}),r.jsxs("div",{className:`form-group ${l.subject?"error":""}`,children:[r.jsx("input",{type:"text",id:"subject",placeholder:"Subject",value:a.subject,onChange:p,required:!0}),r.jsx("div",{className:"error-message",children:l.subject})]}),r.jsxs("div",{className:`form-group ${l.message?"error":""}`,children:[r.jsx("textarea",{id:"message",rows:"5",placeholder:"Your Message",value:a.message,onChange:p,required:!0}),r.jsx("div",{className:"error-message",children:l.message})]}),r.jsxs("button",{type:"submit",children:[r.jsx("i",{className:"fas fa-paper-plane"})," Send Message"]}),r.jsxs("div",{className:`success-message ${u?"active":""}`,children:[r.jsx("i",{className:"fas fa-check-circle"}),r.jsx("h3",{children:"Message Sent Successfully!"}),r.jsx("p",{children:"Thank you for contacting us. Our team will get back to you within 24 hours."})]})]}),r.jsx("div",{className:"map",children:r.jsx("iframe",{className:"map-frame",src:"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.518001669565!2d76.71712677636067!3d30.70487458615643!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fefa3a7a5e6a1%3A0x3e0d7d8a4c1e3b2e!2sSector%2082%2C%20Sahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab%20140308!5e0!3m2!1sen!2sin!4v1692296149502!5m2!1sen!2sin",style:{border:0},allowFullScreen:"",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"})})]}),r.jsx("div",{className:"divider"})]})},I1=()=>{const[n,t]=A.useState(!1),[a,s]=A.useState("all"),[l,c]=A.useState({name:"",email:"",service:"",rating:"",review:""}),[u,h]=A.useState(!1),[f,p]=A.useState({});A.useEffect(()=>{window.AOS&&window.AOS.init({duration:800,once:!0,offset:100});const w=document.getElementById("navbar"),_=()=>{w&&(window.scrollY>50?w.classList.add("scrolled"):w.classList.remove("scrolled"))};window.addEventListener("scroll",_);const k=document.getElementById("backToTop"),M=()=>{k&&(window.pageYOffset>300?k.classList.add("show"):k.classList.remove("show"))};return window.addEventListener("scroll",M),()=>{window.removeEventListener("scroll",_),window.removeEventListener("scroll",M)}},[]);const x=w=>{s(w)},b=w=>{c({...l,[w.target.name]:w.target.value})},y=w=>{w.preventDefault(),h(!0),c({name:"",email:"",service:"",rating:"",review:""}),setTimeout(()=>{h(!1)},5e3)},j=w=>{p({...f,[w]:!f[w]})},S=()=>{window.scrollTo({top:0,behavior:"smooth"})};return r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #d4af37;
            --light-color: #f9f5f0;
            --text-color: #333;
            --transition: all 0.3s ease;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Poppins', sans-serif;
            line-height: 1.6;
            color: var(--text-color);
            background: linear-gradient(135deg, var(--light-color) 0%, #e8e2d8 100%);
            overflow-x: hidden;
        }

        .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
        }

        .bg-shape {
            position: absolute;
            border-radius: 50%;
            background: rgba(212, 175, 55, 0.1);
            animation: float 15s infinite ease-in-out;
        }

        .shape-1 {
            width: 300px;
            height: 300px;
            top: 10%;
            left: 5%;
            animation-delay: 0s;
        }

        .shape-2 {
            width: 200px;
            height: 200px;
            top: 60%;
            left: 80%;
            animation-delay: 3s;
        }

        .shape-3 {
            width: 150px;
            height: 150px;
            top: 20%;
            left: 80%;
            animation-delay: 6s;
        }

        .shape-4 {
            width: 250px;
            height: 250px;
            top: 70%;
            left: 10%;
            animation-delay: 9s;
        }

        @keyframes float {
            0%, 100% {
                transform: translateY(0) rotate(0deg);
            }
            33% {
                transform: translateY(-20px) rotate(120deg);
            }
            66% {
                transform: translateY(10px) rotate(240deg);
            }
        }

        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
        }

        nav.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
        }

        nav .logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }

        nav .logo span {
            color: var(--secondary-color);
        }

        nav .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
        }

        .menu-toggle {
            display: none;
            cursor: pointer;
            flex-direction: column;
            justify-content: space-between;
            width: 30px;
            height: 21px;
            position: relative;
            z-index: 1001;
        }

        .menu-toggle .bar {
            height: 3px;
            width: 100%;
            background-color: var(--primary-color);
            border-radius: 10px;
            transition: var(--transition);
            transform-origin: center;
        }

        .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
            background-color: var(--light-color);
        }

        .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }

        .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--light-color);
        }

        nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
        }

        nav ul li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
        }

        nav ul li a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
        }

        nav ul li a:hover::after {
            width: 60%;
        }

        nav ul li a:hover {
            color: var(--primary-color);
        }

        @media (max-width: 768px) {
            body {
                padding-top: 70px;
            }
            nav {
                padding: 15px 5%;
            }
            .menu-toggle {
                display: flex;
            }
            nav ul {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: rgba(58, 44, 26, 0.9);
                backdrop-filter: blur(15px);
                -webkit-backdrop-filter: blur(15px);
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 30px;
                padding: 0;
                margin: 0;
                z-index: 999;
                transition: var(--transition);
            }
            nav ul.show {
                display: flex;
                animation: fadeIn 0.4s ease forwards;
            }
            nav ul li a {
                color: var(--light-color);
                font-size: 1.5rem;
                padding: 10px 25px;
            }
            nav ul li a::after {
                background: var(--secondary-color);
            }
            nav ul li a:hover {
                color: var(--secondary-color);
            }
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        }

        .main-content {
            padding-top: 100px;
            min-height: 100vh;
        }

        .reviews-header {
            text-align: center;
            padding: 60px 20px;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            margin: 20px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            position: relative;
            overflow: hidden;
        }

        .reviews-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            animation: shimmer 3s infinite;
        }

        @keyframes shimmer {
            0% {
                transform: translateX(-100%);
            }
            100% {
                transform: translateX(100%);
            }
        }

        .reviews-header h1 {
            font-family: 'Playfair Display', serif;
            font-size: 3em;
            color: var(--primary-color);
            margin-bottom: 20px;
            animation: fadeInUp 1s ease;
        }

        .reviews-header p {
            font-size: 1.2em;
            color: var(--text-color);
            max-width: 600px;
            margin: 0 auto;
            animation: fadeInUp 1s ease 0.2s both;
        }

        .stats-section {
            display: flex;
            justify-content: center;
            gap: 30px;
            padding: 40px 5%;
            flex-wrap: wrap;
        }

        .stat-card {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            border-radius: 15px;
            padding: 25px;
            text-align: center;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            min-width: 200px;
        }

        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .stat-number {
            font-size: 2.5em;
            font-weight: 700;
            color: var(--primary-color);
            margin-bottom: 10px;
        }

        .stat-label {
            color: var(--text-color);
            font-size: 1.1em;
        }

        .filter-section {
            text-align: center;
            padding: 20px 5%;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(5px);
        }

        .filter-buttons {
            display: flex;
            justify-content: center;
            gap: 15px;
            flex-wrap: wrap;
        }

        .filter-btn {
            background: var(--primary-color);
            color: var(--light-color);
            border: none;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            transition: var(--transition);
            font-weight: 500;
        }

        .filter-btn:hover,
        .filter-btn.active {
            background: var(--secondary-color);
            color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .reviews-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 30px;
            padding: 40px 5%;
        }

        .review-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(15px);
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 0.8s ease-out forwards;
            position: relative;
            overflow: hidden;
        }

        .review-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(122, 75, 43, 0.05) 0%, rgba(212, 175, 55, 0.05) 100%);
            opacity: 0;
            transition: var(--transition);
            z-index: 1;
        }

        .review-card:hover::before {
            opacity: 1;
        }

        .review-card:nth-child(1) {
            animation-delay: 0.1s;
        }

        .review-card:nth-child(2) {
            animation-delay: 0.2s;
        }

        .review-card:nth-child(3) {
            animation-delay: 0.3s;
        }

        .review-card:nth-child(4) {
            animation-delay: 0.4s;
        }

        .review-card:nth-child(5) {
            animation-delay: 0.5s;
        }

        .review-card:nth-child(6) {
            animation-delay: 0.6s;
        }

        .review-card:nth-child(7) {
            animation-delay: 0.7s;
        }

        .review-card:nth-child(8) {
            animation-delay: 0.8s;
        }

        @keyframes fadeInUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .review-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .review-header {
            display: flex;
            align-items: center;
            margin-bottom: 15px;
            position: relative;
            z-index: 2;
        }

        .review-avatar {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            margin-right: 15px;
            object-fit: cover;
            border: 2px solid var(--secondary-color);
            transition: var(--transition);
        }

        .review-card:hover .review-avatar {
            transform: scale(1.1);
        }

        .review-info h4 {
            font-family: 'Playfair Display', serif;
            color: var(--primary-color);
            margin-bottom: 5px;
            transition: var(--transition);
        }

        .review-card:hover .review-info h4 {
            color: var(--secondary-color);
        }

        .stars {
            color: var(--secondary-color);
            margin-bottom: 10px;
        }

        .review-text {
            color: var(--text-color);
            line-height: 1.6;
            position: relative;
            z-index: 2;
            max-height: 120px;
            overflow: hidden;
            transition: max-height 0.5s ease;
        }

        .review-text.expanded {
            max-height: 500px;
        }

        .read-more {
            color: var(--secondary-color);
            font-weight: 600;
            cursor: pointer;
            display: inline-block;
            margin-top: 10px;
            transition: var(--transition);
        }

        .read-more:hover {
            color: var(--primary-color);
        }

        .review-date {
            color: #888;
            font-size: 0.9em;
            margin-top: 10px;
            text-align: right;
        }

        .add-review-section {
            padding: 40px 5%;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            margin: 20px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            position: relative;
            overflow: hidden;
        }

        .add-review-section::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        }

        .add-review-section h2 {
            text-align: center;
            font-family: 'Playfair Display', serif;
            color: var(--primary-color);
            margin-bottom: 30px;
        }

        .review-form {
            max-width: 600px;
            margin: 0 auto;
        }

        .form-group {
            margin-bottom: 20px;
        }

        .form-group label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: var(--primary-color);
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: 100%;
            padding: 12px;
            border: 1px solid rgba(122, 75, 43, 0.2);
            border-radius: 8px;
            font-family: 'Poppins', sans-serif;
            transition: var(--transition);
            background: rgba(255, 255, 255, 0.8);
        }

        .form-group input:focus,
        .form-group textarea:focus,
        .form-group select:focus {
            outline: none;
            border-color: var(--secondary-color);
            box-shadow: 0 0 0 2px rgba(212, 175, 55, 0.2);
        }

        .rating-input {
            display: flex;
            flex-direction: row-reverse;
            gap: 5px;
        }

        .rating-input input[type="radio"] {
            display: none;
        }

        .rating-input label {
            font-size: 25px;
            color: #ddd;
            cursor: pointer;
            transition: var(--transition);
        }

        .rating-input input[type="radio"]:checked + label,
        .rating-input input[type="radio"]:checked ~ label,
        .rating-input label:hover,
        .rating-input label:hover ~ label {
            color: var(--secondary-color);
        }

        .submit-btn {
            background: var(--primary-color);
            color: var(--light-color);
            border: none;
            padding: 12px 30px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: 600;
            transition: var(--transition);
            display: block;
            margin: 0 auto;
        }

        .submit-btn:hover {
            background: var(--secondary-color);
            color: var(--primary-color);
            transform: translateY(-3px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .success-message {
            background: rgba(212, 175, 55, 0.1);
            border: 1px solid var(--secondary-color);
            border-radius: 8px;
            padding: 15px;
            margin-top: 20px;
            text-align: center;
            color: var(--primary-color);
            display: none;
        }

        .success-message.show {
            display: block;
        }

        .back-to-top {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--primary-color);
            color: var(--light-color);
            border: none;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition);
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(122, 75, 43, 0.6);
            animation: pulse 2s infinite;
        }

        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(122, 75, 43, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(122, 75, 43, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(122, 75, 43, 0);
            }
        }

        .back-to-top.show {
            opacity: 1;
            visibility: visible;
        }

        .back-to-top:hover {
            background: var(--secondary-color);
            color: var(--primary-color);
            transform: translateY(-5px);
        }

        footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
            position: relative;
        }

        .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
            padding: 0 5%;
        }

        .footer-column {
            flex: 1;
            min-width: 250px;
            margin-bottom: 30px;
        }

        .footer-column h3 {
            color: white;
            margin-bottom: 20px;
            font-size: 20px;
        }

        .footer-column ul {
            list-style: none;
        }

        .footer-column ul li {
            margin-bottom: 10px;
        }

        .footer-column a {
            color: #ddd;
            text-decoration: none;
            transition: var(--transition);
        }

        .footer-column a:hover {
            color: var(--secondary-color);
        }

        .social-links {
            display: flex;
            gap: 15px;
        }

        .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            text-align: center;
            line-height: 40px;
            color: white;
            font-size: 1.3em;
            transition: var(--transition);
        }

        .social-links a:hover {
            background: var(--secondary-color);
            transform: translateY(-5px);
        }

        .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            font-size: 0.95em;
            opacity: 0.9;
        }

        @media (max-width: 768px) {
            .reviews-header h1 {
                font-size: 2em;
            }
            .reviews-grid {
                grid-template-columns: 1fr;
                padding: 20px 5%;
            }
            .filter-buttons {
                flex-direction: column;
                align-items: center;
            }
            .review-card {
                padding: 20px;
            }
            .footer-content {
                flex-direction: column;
                gap: 25px;
            }
            .stats-section {
                flex-direction: column;
                align-items: center;
            }
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        `}),r.jsxs("div",{className:"animated-bg",children:[r.jsx("div",{className:"bg-shape shape-1"}),r.jsx("div",{className:"bg-shape shape-2"}),r.jsx("div",{className:"bg-shape shape-3"}),r.jsx("div",{className:"bg-shape shape-4"})]}),r.jsx("button",{className:"back-to-top",id:"backToTop",onClick:S,children:r.jsx("i",{className:"fas fa-arrow-up"})}),r.jsxs("div",{className:"main-content",children:[r.jsxs("div",{className:"reviews-header",children:[r.jsx("h1",{children:"Customer Reviews"}),r.jsx("p",{children:"Hear what our satisfied clients have to say about their transformative interior design experiences with CasaVerse."})]}),r.jsxs("div",{className:"stats-section",children:[r.jsxs("div",{className:"stat-card","data-aos":"fade-up","data-aos-delay":"100",children:[r.jsx("div",{className:"stat-number",children:"4.9"}),r.jsx("div",{className:"stat-label",children:"Average Rating"})]}),r.jsxs("div",{className:"stat-card","data-aos":"fade-up","data-aos-delay":"200",children:[r.jsx("div",{className:"stat-number",children:"250+"}),r.jsx("div",{className:"stat-label",children:"Happy Clients"})]}),r.jsxs("div",{className:"stat-card","data-aos":"fade-up","data-aos-delay":"300",children:[r.jsx("div",{className:"stat-number",children:"98%"}),r.jsx("div",{className:"stat-label",children:"Would Recommend"})]})]}),r.jsx("div",{className:"filter-section",children:r.jsxs("div",{className:"filter-buttons",children:[r.jsx("button",{className:`filter-btn ${a==="all"?"active":""}`,"data-filter":"all",onClick:()=>x("all"),children:"All Reviews"}),r.jsx("button",{className:`filter-btn ${a==="5"?"active":""}`,"data-filter":"5",onClick:()=>x("5"),children:"5 Stars"}),r.jsx("button",{className:`filter-btn ${a==="4"?"active":""}`,"data-filter":"4",onClick:()=>x("4"),children:"4 Stars"}),r.jsx("button",{className:`filter-btn ${a==="3"?"active":""}`,"data-filter":"3",onClick:()=>x("3"),children:"3 Stars & Below"})]})}),r.jsx("div",{className:"reviews-grid",id:"reviewsGrid",children:[{id:1,name:"Dilan Yagmur",avatar:"https://i.pinimg.com/736x/00/44/75/00447583f0468dd43d588e2939293f70.jpg",rating:5,text:"CasaVerse transformed our outdated living room into a modern sanctuary. Their attention to detail and creative vision exceeded our expectations. The team was professional and delivered on time! The transformation was so incredible that our friends and family can't believe it's the same space. We're thrilled with every aspect of the design process and final result.",date:"March 15, 2024"},{id:2,name:"Michael Chen",avatar:"https://i.pinimg.com/736x/c1/fb/8e/c1fb8eeec5172b1d3e12ce76ca4e2741.jpg",rating:5,text:"Working with CasaVerse was an absolute pleasure. They understood our aesthetic immediately and brought our vision to life. The quality of materials and craftsmanship is outstanding. Every detail was carefully considered, from the custom cabinetry to the lighting fixtures. The project management was seamless, and we felt supported throughout the entire process.",date:"February 28, 2024"},{id:3,name:"Hendey Ercel",avatar:"https://i.pinimg.com/736x/3d/e5/f0/3de5f0bc3ba5399047b9fb6d45b5c249.jpg",rating:4,text:"Great experience overall! The design team was creative and responsive. There was a slight delay in delivery, but they communicated well throughout the process. The final result was worth the wait. The color palette they suggested perfectly complemented our existing furniture, and the space feels both luxurious and comfortable.",date:"January 12, 2024"},{id:4,name:"Baris Baktas",avatar:"https://i.pinimg.com/736x/e2/ed/f0/e2edf0bcec0d3eae83a65e0560056665.jpg",rating:5,text:"I can't recommend CasaVerse enough! They transformed our entire home with such elegance and sophistication. The team was professional, creative, and truly listened to our needs. They managed to incorporate our family heirlooms into a modern design seamlessly. Every room now tells a story while maintaining a cohesive aesthetic throughout the house.",date:"December 5, 2023"},{id:5,name:"Jessica Williams",avatar:"https://i.pinimg.com/736x/21/fa/6b/21fa6b828b44aca77a79b4219c12371f.jpg",rating:4,text:"Beautiful work on our kitchen renovation. The designers were attentive to our budget and created a space that's both functional and stunning. Minor communication issues, but overall very satisfied. The custom island has become the heart of our home, and the lighting design makes the space feel warm and inviting at all times of day.",date:"November 18, 2023"},{id:6,name:"Robert Garcia",avatar:"https://i.pinimg.com/736x/69/ec/26/69ec26f892e2cb8ae6dfa88e22347001.jpg",rating:5,text:"CasaVerse exceeded all our expectations. They transformed our bland office space into an inspiring work environment. The team was professional, creative, and delivered ahead of schedule! The acoustic solutions they implemented have dramatically improved our focus, and the biophilic design elements have boosted team morale significantly.",date:"October 30, 2023"},{id:7,name:"Sophia Lee",avatar:"https://i.pinimg.com/736x/05/6f/16/056f16598bc68e81108968e7433f810b.jpg",rating:3,text:"The design was beautiful, but there were some delays in the project timeline. The final result was good, though not exactly what we had envisioned. Communication could have been better. However, the team did make efforts to address our concerns, and the quality of the finished work is commendable. We appreciate their willingness to make adjustments.",date:"September 22, 2023"},{id:8,name:"Olivia Martinez",avatar:"https://i.pinimg.com/736x/63/1e/d2/631ed257a95f91f5c7baa0bdfb6b9faa.jpg",rating:5,text:"Absolutely thrilled with our bedroom makeover! CasaVerse captured our style perfectly and created a serene retreat. The quality is exceptional and the team was wonderful to work with. The custom headboard and lighting create such a cozy atmosphere, and the walk-in closet organization system has completely transformed my morning routine. Worth every penny!",date:"August 15, 2023"}].filter(w=>a==="all"?!0:a==="3"?w.rating<=3:w.rating==a).map(w=>r.jsxs("div",{className:"review-card","data-rating":w.rating,children:[r.jsxs("div",{className:"review-header",children:[r.jsx("img",{src:w.avatar,alt:w.name,className:"review-avatar"}),r.jsxs("div",{className:"review-info",children:[r.jsx("h4",{children:w.name}),r.jsx("div",{className:"stars",children:[...Array(5)].map((_,k)=>r.jsx("i",{className:`fas fa-star ${k<w.rating?"":"far"}`},k))})]})]}),r.jsx("div",{className:`review-text ${f[w.id]?"expanded":""}`,children:r.jsx("p",{children:w.text})}),r.jsx("span",{className:"read-more",onClick:()=>j(w.id),children:f[w.id]?"Read Less":"Read More"}),r.jsx("div",{className:"review-date",children:w.date})]},w.id))}),r.jsxs("div",{className:"add-review-section",children:[r.jsx("h2",{children:"Share Your Experience"}),r.jsxs("form",{className:"review-form",id:"reviewForm",onSubmit:y,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"name",children:"Your Name"}),r.jsx("input",{type:"text",id:"name",name:"name",value:l.name,onChange:b,required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"email",children:"Email Address"}),r.jsx("input",{type:"email",id:"email",name:"email",value:l.email,onChange:b,required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"service",children:"Service Used"}),r.jsxs("select",{id:"service",name:"service",value:l.service,onChange:b,required:!0,children:[r.jsx("option",{value:"",children:"Select a service"}),r.jsx("option",{value:"residential",children:"Residential Design"}),r.jsx("option",{value:"commercial",children:"Commercial Design"}),r.jsx("option",{value:"renovation",children:"Renovation"}),r.jsx("option",{value:"consultation",children:"Design Consultation"})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{children:"Your Rating"}),r.jsx("div",{className:"rating-input",children:[5,4,3,2,1].map(w=>r.jsxs(hy.Fragment,{children:[r.jsx("input",{type:"radio",id:`star${w}`,name:"rating",value:w,checked:l.rating==w,onChange:b}),r.jsx("label",{htmlFor:`star${w}`,children:"★"})]},w))})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"review",children:"Your Review"}),r.jsx("textarea",{id:"review",name:"review",rows:"5",value:l.review,onChange:b,required:!0})]}),r.jsx("button",{type:"submit",className:"submit-btn",children:"Submit Review"}),r.jsx("div",{className:`success-message ${u?"show":""}`,children:"Thank you for your review! It will be published after moderation."})]})]})]})]})},Z1=()=>(A.useEffect(()=>{const n=document.getElementById("navbar"),t=()=>{window.scrollY>50?n.classList.add("scrolled"):n.classList.remove("scrolled")};window.addEventListener("scroll",t),document.querySelectorAll(".ribbon").forEach(c=>{c.addEventListener("mouseenter",()=>{c.style.transform="translateY(-10px)",c.style.boxShadow="0 30px 60px rgba(0, 0, 0, 0.15)"}),c.addEventListener("mouseleave",()=>{c.style.transform="translateY(0)",c.style.boxShadow="0 10px 30px rgba(122, 75, 43, 0.15)"})});const s=()=>{const c=window.pageYOffset,u=document.querySelector(".offers-hero");u&&(u.style.backgroundPositionY=-(c*.2)+"px")};window.addEventListener("scroll",s);const l=()=>{document.querySelectorAll(".ribbon").forEach((u,h)=>{const f=u.getBoundingClientRect().top,p=window.innerHeight;f<p-100&&(u.style.opacity="1",u.style.transform="translateX(0)")})};return document.querySelectorAll(".ribbon").forEach((c,u)=>{c.style.opacity="0",c.style.transition="opacity 0.8s ease, transform 0.8s ease",u%2===0?c.style.transform="translateX(-50px)":c.style.transform="translateX(50px)"}),window.addEventListener("load",l),window.addEventListener("scroll",l),()=>{window.removeEventListener("scroll",t),window.removeEventListener("scroll",s),window.removeEventListener("load",l),window.removeEventListener("scroll",l)}},[]),r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            --border-radius: 16px;
            --box-shadow: 0 10px 30px rgba(122, 75, 43, 0.15);
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          body {
            background: linear-gradient(135deg, #f9f5f0 0%, #f0e6d8 100%);
            color: var(--text-color);
            line-height: 1.6;
            overflow-x: hidden;
            min-height: 100vh;
          }

          nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
          }

          nav.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
          }

          nav .logo {
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          }

          nav .logo span {
            color: var(--secondary-color);
          }

          nav .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
          }

          nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
          }

          nav ul li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
          }

          nav ul li a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
          }

          nav ul li a:hover::after {
            width: 60%;
          }

          nav ul li a:hover {
            color: var(--primary-color);
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
          }

          .offers-hero {
            padding: 180px 0 100px;
            text-align: center;
            position: relative;
            overflow: hidden;
          }

          .hero-content {
            position: relative;
            z-index: 2;
          }

          .offers-hero h1 {
            font-size: 4rem;
            margin-bottom: 1.5rem;
            letter-spacing: 1px;
            color: var(--primary-color);
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
            font-weight: 800;
          }

          .offers-hero p {
            font-size: 1.3rem;
            max-width: 700px;
            margin: 0 auto 2.5rem;
            color: var(--dark-color);
          }

          .ribbon-offers {
            padding: 100px 0;
            position: relative;
          }

          .ribbon-container {
            position: relative;
            margin: 60px 0;
          }

          .ribbon {
            position: relative;
            padding: 40px;
            margin: 80px 0;
            background: var(--white);
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow);
            transition: var(--transition);
            overflow: hidden;
            display: flex;
            align-items: center;
            transform-style: preserve-3d;
          }

          .ribbon:nth-child(odd) {
            flex-direction: row-reverse;
            background: linear-gradient(to right, var(--white) 70%, rgba(122, 75, 43, 0.05));
          }

          .ribbon:nth-child(even) {
            background: linear-gradient(to left, var(--white) 70%, rgba(199, 146, 43, 0.05));
          }

          .ribbon-content {
            flex: 1;
            padding: 30px;
            z-index: 2;
          }

          .ribbon-title {
            font-size: 2.2rem;
            margin-bottom: 15px;
            color: var(--primary-color);
            position: relative;
            display: inline-block;
          }

          .ribbon-title::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 60px;
            height: 4px;
            background: var(--secondary-color);
            border-radius: 2px;
          }

          .ribbon-price {
            font-size: 2.8rem;
            font-weight: 800;
            margin: 20px 0;
            color: var(--secondary-color);
            display: flex;
            align-items: center;
          }

          .original-price {
            font-size: 1.5rem;
            text-decoration: line-through;
            opacity: 0.7;
            margin-left: 15px;
            color: var(--dark-color);
          }

          .ribbon-description {
            font-size: 1.1rem;
            line-height: 1.7;
            margin-bottom: 25px;
          }

          .ribbon-image {
            flex: 1;
            position: relative;
            overflow: hidden;
            border-radius: var(--border-radius);
            box-shadow: 0 10px 30px rgba(122, 75, 43, 0.15);
            transform: rotate(5deg);
            transition: var(--transition);
            height: 350px;
          }

          .ribbon:nth-child(odd) .ribbon-image {
            transform: rotate(-5deg);
          }

          .ribbon-image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: var(--transition);
          }

          .ribbon:hover .ribbon-image {
            transform: rotate(0) scale(1.05);
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
          }

          .ribbon:hover .ribbon-image img {
            transform: scale(1.1);
          }

          .offer-tag {
            position: absolute;
            top: 20px;
            right: 20px;
            background: var(--secondary-color);
            color: var(--white);
            padding: 10px 20px;
            border-radius: 30px;
            font-weight: 700;
            font-size: 1rem;
            box-shadow: 0 4px 15px rgba(199, 146, 43, 0.3);
            z-index: 3;
            animation: pulse 2s infinite;
          }

          @keyframes pulse {
            0% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.05);
            }
            100% {
              transform: scale(1);
            }
          }

          .ribbon:nth-child(odd) .offer-tag {
            right: auto;
            left: 20px;
          }

          .floating-elements {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            pointer-events: none;
            z-index: 1;
          }

          .floating-element {
            position: absolute;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--secondary-color), var(--accent-color));
            opacity: 0.1;
            animation: float 15s infinite ease-in-out;
          }

          .floating-element:nth-child(1) {
            top: 10%;
            left: 5%;
            width: 100px;
            height: 100px;
            animation-delay: 0s;
          }

          .floating-element:nth-child(2) {
            top: 70%;
            right: 10%;
            width: 60px;
            height: 60px;
            animation-delay: 2s;
          }

          .floating-element:nth-child(3) {
            bottom: 20%;
            left: 15%;
            width: 80px;
            height: 80px;
            animation-delay: 4s;
          }

          .floating-element:nth-child(4) {
            top: 30%;
            right: 5%;
            width: 70px;
            height: 70px;
            animation-delay: 6s;
          }

          @keyframes float {
            0% {
              transform: translateY(0) rotate(0deg);
            }
            33% {
              transform: translateY(-20px) rotate(120deg);
            }
            66% {
              transform: translateY(10px) rotate(240deg);
            }
            100% {
              transform: translateY(0) rotate(360deg);
            }
          }

          .cta-section {
            padding: 100px 0;
            text-align: center;
            background: linear-gradient(135deg, var(--primary-color) 0%, var(--dark-color) 100%);
            color: var(--white);
            position: relative;
            overflow: hidden;
          }

          .cta-content {
            max-width: 800px;
            margin: 0 auto;
            position: relative;
            z-index: 2;
          }

          .cta-title {
            font-size: 2.8rem;
            margin-bottom: 1.5rem;
          }

          .cta-text {
            font-size: 1.2rem;
            margin-bottom: 2.5rem;
            opacity: 0.9;
          }

          .btn {
            display: inline-block;
            background-color: var(--secondary-color);
            color: var(--white);
            padding: 15px 35px;
            border: none;
            border-radius: 30px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 4px 15px rgba(199, 146, 43, 0.3);
            text-transform: uppercase;
            letter-spacing: 1px;
            font-size: 1rem;
            position: relative;
            overflow: hidden;
          }

          .btn:hover {
            background-color: var(--accent-color);
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.4);
          }

          .btn::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0));
            transform: rotate(30deg);
            transition: var(--transition);
          }

          .btn:hover::after {
            transform: rotate(30deg) translate(10%, 10%);
          }

          @media (max-width: 968px) {
            .offers-hero h1 {
              font-size: 3rem;
            }
            .ribbon {
              flex-direction: column !important;
              text-align: center;
            }
            .ribbon-title::after {
              left: 50%;
              transform: translateX(-50%);
            }
            .ribbon-image {
              margin-top: 30px;
              width: 100%;
            }
            .ribbon:nth-child(odd) .offer-tag,
            .ribbon:nth-child(even) .offer-tag {
              left: 50%;
              right: auto;
              transform: translateX(-50%);
            }
          }

          @media (max-width: 768px) {
            .offers-hero {
              padding: 150px 0 80px;
            }
            .offers-hero h1 {
              font-size: 2.5rem;
            }
            .ribbon-title {
              font-size: 1.8rem;
            }
            .ribbon-price {
              font-size: 2.2rem;
            }
            .cta-title {
              font-size: 2.2rem;
            }
          }
        `}),r.jsx("section",{className:"offers-hero",children:r.jsx("div",{className:"container",children:r.jsxs("div",{className:"hero-content",children:[r.jsxs("h1",{children:["Exclusive ",r.jsx("span",{style:{color:"var(--secondary-color)"},children:"Design Offers"})]}),r.jsx("p",{children:"Discover our limited-time promotions and transform your space with our special interior design packages."}),r.jsx("a",{href:"#offers",className:"btn",children:"View Offers"})]})})}),r.jsx("section",{className:"ribbon-offers",id:"offers",children:r.jsxs("div",{className:"container",children:[r.jsx("h2",{style:{textAlign:"center",fontSize:"2.8rem",color:"var(--primary-color)",marginBottom:"2rem"},children:"Current Promotions"}),r.jsxs("div",{className:"ribbon-container",children:[r.jsxs("div",{className:"ribbon",children:[r.jsxs("div",{className:"floating-elements",children:[r.jsx("div",{className:"floating-element"}),r.jsx("div",{className:"floating-element"})]}),r.jsx("div",{className:"offer-tag",children:"Limited Time"}),r.jsxs("div",{className:"ribbon-content",children:[r.jsx("h3",{className:"ribbon-title",children:"Living Space Transformation"}),r.jsxs("div",{className:"ribbon-price",children:["Rs 1,50,000 ",r.jsx("span",{className:"original-price",children:"Rs 2,10,450"})]}),r.jsx("p",{className:"ribbon-description",children:"Completely redesign your living area with our premium package. Includes furniture selection, color consultation, and custom decor elements."}),r.jsx(li,{to:"/bookconsultation",className:"btn",children:"Claim Offer by booking us"})]}),r.jsx("div",{className:"ribbon-image",children:r.jsx("img",{src:"https://images.unsplash.com/photo-1540638349517-3abd5afc5847?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NzB8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=600&q=80",alt:"Living Room Design"})})]}),r.jsxs("div",{className:"ribbon",children:[r.jsxs("div",{className:"floating-elements",children:[r.jsx("div",{className:"floating-element"}),r.jsx("div",{className:"floating-element"})]}),r.jsx("div",{className:"offer-tag",children:"Popular"}),r.jsxs("div",{className:"ribbon-content",children:[r.jsx("h3",{className:"ribbon-title",children:"Kitchen Makeover Package"}),r.jsxs("div",{className:"ribbon-price",children:["Rs 2,40,000 ",r.jsx("span",{className:"original-price",children:"Rs 3,15,450"})]}),r.jsx("p",{className:"ribbon-description",children:"Transform your kitchen with our expert design service. Includes layout optimization, cabinet design, and premium material selection."}),r.jsx(li,{to:"/bookconsultation",className:"btn",children:"Claim Offer by booking us"})]}),r.jsx("div",{className:"ribbon-image",children:r.jsx("img",{src:"https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxzZWFyY2h8NjR8fGludGVyaW9yJTIwZGVzaWdufGVufDB8fDB8fA%3D%3D&auto=format&fit=crop&w=600&q=80",alt:"Kitchen Design"})})]}),r.jsxs("div",{className:"ribbon",children:[r.jsxs("div",{className:"floating-elements",children:[r.jsx("div",{className:"floating-element"}),r.jsx("div",{className:"floating-element"})]}),r.jsx("div",{className:"offer-tag",children:"New"}),r.jsxs("div",{className:"ribbon-content",children:[r.jsx("h3",{className:"ribbon-title",children:"Bedroom Sanctuary Design"}),r.jsxs("div",{className:"ribbon-price",children:["Rs 1,00000 ",r.jsx("span",{className:"original-price",children:"Rs 2,40,000"})]}),r.jsx("p",{className:"ribbon-description",children:"Create your dream bedroom retreat with our special package. Includes lighting design, textile selection, and custom storage solutions."}),r.jsx(li,{to:"/bookconsultation",className:"btn",children:"Claim Offer by booking us"})]}),r.jsx("div",{className:"ribbon-image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/70/68/d2/7068d265e955acadd225f74067b0e5a4.jpg",alt:"Bedroom Design"})})]})]})]})}),r.jsx("section",{className:"cta-section",children:r.jsx("div",{className:"container",children:r.jsxs("div",{className:"cta-content",children:[r.jsx("h2",{className:"cta-title",children:"Ready to Transform Your Space?"}),r.jsx("p",{className:"cta-text",children:"Contact us today to claim your special offer and begin your interior design journey with Casaverse."}),r.jsx(li,{to:"/contact",className:"btn",children:"Claim Your Offer Now"})]})})})]})),K1=()=>{const[n,t]=A.useState(!1),[a,s]=A.useState(!1),[l,c]=A.useState(""),[u,h]=A.useState(""),[f,p]=A.useState(!1);A.useEffect(()=>{const j=document.getElementById("navbar"),S=()=>{j&&(window.scrollY>50?j.classList.add("scrolled"):j.classList.remove("scrolled")),p(window.scrollY>300),_()};window.addEventListener("scroll",S);const w=document.querySelectorAll(".trend-card"),_=()=>{const k=window.innerHeight*.85;w.forEach((M,D)=>{M.getBoundingClientRect().top<k?setTimeout(()=>{M.classList.add("visible")},D*150):M.classList.remove("visible")})};return window.addEventListener("load",_),()=>{window.removeEventListener("scroll",S),window.removeEventListener("load",_)}},[]);const x=(j,S)=>{c(j),h(S),s(!0)},b=()=>{s(!1)},y=()=>{window.scrollTo({top:0,behavior:"smooth"})};return r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #d4af37;
            --light-color: #f9f5f0;
            --text-color: #333;
            --transition: all 0.3s ease;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Poppins', sans-serif;
            line-height: 1.6;
            color: var(--text-color);
            background: linear-gradient(135deg, #f9f5f0 0%, #e8e2d8 100%);
            overflow-x: hidden;
        }
        /* Animated Background */
        
        .animated-bg {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -1;
            overflow: hidden;
        }
        
        .bg-shape {
            position: absolute;
            border-radius: 50%;
            background: rgba(212, 175, 55, 0.1);
            animation: float 15s infinite ease-in-out;
        }
        
        .shape-1 {
            width: 300px;
            height: 300px;
            top: 10%;
            left: 5%;
            animation-delay: 0s;
        }
        
        .shape-2 {
            width: 200px;
            height: 200px;
            top: 60%;
            left: 80%;
            animation-delay: 3s;
        }
        
        .shape-3 {
            width: 150px;
            height: 150px;
            top: 20%;
            left: 80%;
            animation-delay: 6s;
        }
        
        .shape-4 {
            width: 250px;
            height: 250px;
            top: 70%;
            left: 10%;
            animation-delay: 9s;
        }
        
        @keyframes float {
            0%,
            100% {
                transform: translateY(0) rotate(0deg);
            }
            33% {
                transform: translateY(-20px) rotate(120deg);
            }
            66% {
                transform: translateY(10px) rotate(240deg);
            }
        }
        /* Navbar Styles */
        
        #navbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
        }
        
        #navbar.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
        }
        
        .logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        .logo span {
            color: var(--secondary-color);
        }
        
        .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
        }
        
        .menu-toggle {
            display: none;
            cursor: pointer;
            flex-direction: column;
            justify-content: space-between;
            width: 30px;
            height: 21px;
            position: relative;
            z-index: 1001;
        }
        
        .menu-toggle .bar {
            height: 3px;
            width: 100%;
            background-color: var(--primary-color);
            border-radius: 10px;
            transition: var(--transition);
            transform-origin: center;
        }
        
        .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
            background-color: var(--light-color);
        }
        
        .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
        }
        
        .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--light-color);
        }
        
        #nav-menu {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
        }
        
        #nav-menu li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
        }
        
        #nav-menu li a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
        }
        
        #nav-menu li a:hover::after {
            width: 60%;
        }
        
        #nav-menu li a:hover {
            color: var(--primary-color);
        }
        
        @media (max-width: 768px) {
            body {
                padding-top: 70px;
            }
            #navbar {
                padding: 15px 5%;
            }
            .menu-toggle {
                display: flex;
            }
            #nav-menu {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100vh;
                background: rgba(58, 44, 26, 0.9);
                backdrop-filter: blur(15px);
                -webkit-backdrop-filter: blur(15px);
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 30px;
                padding: 0;
                margin: 0;
                z-index: 999;
                transition: var(--transition);
            }
            #nav-menu.show {
                display: flex;
                animation: fadeIn 0.4s ease forwards;
            }
            #nav-menu li a {
                color: var(--light-color);
                font-size: 1.5rem;
                padding: 10px 25px;
            }
            #nav-menu li a::after {
                background: var(--secondary-color);
            }
            #nav-menu li a:hover {
                color: var(--secondary-color);
            }
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(-20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        }
        /* Main Content */
        
        .main-content {
            padding-top: 100px;
            min-height: 100vh;
        }
        
        .trends-header {
            text-align: center;
            padding: 60px 20px;
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(10px);
            margin: 20px;
            border-radius: 20px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            position: relative;
            overflow: hidden;
        }
        
        .trends-header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
            animation: shimmer 3s infinite;
        }
        
        @keyframes shimmer {
            0% {
                transform: translateX(-100%);
            }
            100% {
                transform: translateX(100%);
            }
        }
        
        .trends-header h1 {
            font-family: 'Playfair Display', serif;
            font-size: 3em;
            color: var(--primary-color);
            margin-bottom: 20px;
            animation: fadeInUp 1s ease;
        }
        
        .trends-header p {
            font-size: 1.2em;
            color: var(--text-color);
            max-width: 600px;
            margin: 0 auto;
            animation: fadeInUp 1s ease 0.2s both;
        }
        /* Enhanced Trends Grid with Masonry Layout */
        
        .trends-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 30px;
            padding: 40px 5%;
            grid-auto-flow: dense;
        }
        /* Enhanced Trend Card with Modern Animations */
        
        .trend-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(15px);
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            cursor: pointer;
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease;
            position: relative;
        }
        
        .trend-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(122, 75, 43, 0.1) 0%, rgba(212, 175, 55, 0.1) 100%);
            opacity: 0;
            transition: var(--transition);
            z-index: 1;
        }
        
        .trend-card:hover::before {
            opacity: 1;
        }
        
        .trend-card.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .trend-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
        }
        
        .trend-card img {
            width: 100%;
            height: 200px;
            object-fit: cover;
            transition: var(--transition);
        }
        
        .trend-card:hover img {
            transform: scale(1.05);
        }
        
        .trend-card-content {
            padding: 20px;
            position: relative;
            z-index: 2;
        }
        
        .trend-card h3 {
            font-family: 'Playfair Display', serif;
            font-size: 1.5em;
            color: var(--primary-color);
            margin-bottom: 10px;
            transition: var(--transition);
        }
        
        .trend-card:hover h3 {
            color: var(--secondary-color);
        }
        
        .trend-card p {
            color: var(--text-color);
            margin-bottom: 15px;
        }
        
        .trend-card .read-more {
            color: var(--secondary-color);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition);
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 5px;
        }
        
        .trend-card .read-more:hover {
            color: var(--primary-color);
            gap: 10px;
        }
        /* Modal Styles */
        
        .modal {
            display: ${a?"block":"none"};
            position: fixed;
            z-index: 2000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgba(0, 0, 0, 0.6);
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: white;
            margin: 10% auto;
            padding: 30px;
            border-radius: 15px;
            max-width: 600px;
            box-shadow: 0 8px 40px rgba(0, 0, 0, 0.3);
            position: relative;
            animation: slideUp 0.4s ease;
        }
        
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateY(50px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .close {
            color: #aaa;
            position: absolute;
            top: 15px;
            right: 25px;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
            transition: var(--transition);
        }
        
        .close:hover {
            color: var(--primary-color);
            transform: rotate(90deg);
        }
        /* Back to Top Button */
        
        #backToTop {
            display: ${f?"block":"none"};
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 12px 18px;
            font-size: 20px;
            cursor: pointer;
            border-radius: 50%;
            box-shadow: 0 4px 12px rgba(122, 75, 43, 0.6);
            z-index: 1200;
            transition: var(--transition);
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% {
                box-shadow: 0 0 0 0 rgba(122, 75, 43, 0.7);
            }
            70% {
                box-shadow: 0 0 0 10px rgba(122, 75, 43, 0);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(122, 75, 43, 0);
            }
        }
        
        #backToTop:hover {
            background: var(--secondary-color);
            transform: translateY(-5px);
        }
        /* Footer Styles */
        
        footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
            position: relative;
        }
        
        .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
            padding: 0 5%;
        }
        
        .footer-column {
            flex: 1;
            min-width: 250px;
            margin-bottom: 30px;
        }
        
        .footer-column h3 {
            color: white;
            margin-bottom: 20px;
            font-size: 20px;
        }
        
        .footer-column ul {
            list-style: none;
        }
        
        .footer-column ul li {
            margin-bottom: 10px;
        }
        
        .footer-column a {
            color: #ddd;
            text-decoration: none;
            transition: var(--transition);
        }
        
        .footer-column a:hover {
            color: var(--secondary-color);
        }
        
        .social-links {
            display: flex;
            gap: 15px;
        }
        
        .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            text-align: center;
            line-height: 40px;
            color: white;
            font-size: 1.3em;
            transition: var(--transition);
        }
        
        .social-links a:hover {
            background: var(--secondary-color);
            transform: translateY(-5px);
        }
        
        .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            font-size: 0.95em;
            opacity: .9;
        }
        /* Responsive */
        
        @media (max-width: 768px) {
            .trends-header h1 {
                font-size: 2em;
            }
            .trends-grid {
                grid-template-columns: 1fr;
                padding: 20px 5%;
            }
            .footer-content {
                flex-direction: column;
                gap: 25px;
            }
        }
        /* Animation Keyframes */
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        `}),r.jsxs("div",{className:"animated-bg",children:[r.jsx("div",{className:"bg-shape shape-1"}),r.jsx("div",{className:"bg-shape shape-2"}),r.jsx("div",{className:"bg-shape shape-3"}),r.jsx("div",{className:"bg-shape shape-4"})]}),r.jsxs("div",{className:"main-content",children:[r.jsxs("div",{className:"trends-header",children:[r.jsx("h1",{children:"Latest Industry Trends"}),r.jsx("p",{children:"Stay ahead of the curve with the most innovative and stylish trends shaping the world of interior design. From sustainable materials to smart home integrations, discover what's new and inspiring."})]}),r.jsxs("div",{className:"trends-grid",children:[r.jsxs("div",{className:"trend-card","data-modal-title":"Sustainable & Eco-Friendly Materials","data-modal-text":"Eco-design continues to dominate. Interior designers are opting for bamboo, recycled wood, jute, rattan, and low-VOC paints to combine beauty with sustainability. It's about creating mindful, timeless spaces that respect the environment.",children:[r.jsx("img",{src:"https://i.pinimg.com/736x/29/1c/81/291c814c237f586afa66fb1700800563.jpg",alt:"Sustainable Materials"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Sustainable & Eco-Friendly Materials"}),r.jsx("p",{children:"Embrace the shift towards greener living with bamboo, recycled wood, and low-VOC paints that are both beautiful and environmentally conscious."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Sustainable & Eco-Friendly Materials","Eco-design continues to dominate. Interior designers are opting for bamboo, recycled wood, jute, rattan, and low-VOC paints to combine beauty with sustainability. It's about creating mindful, timeless spaces that respect the environment."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Smart Home Integration","data-modal-text":"Smart interiors are at the forefront of modern living. Think voice-activated lighting, remote-controlled blinds, touchless switches, integrated sound, and security systems—all seamlessly blending with beautiful decor.",children:[r.jsx("img",{src:"https://i.pinimg.com/736x/e2/57/c3/e257c3a0208ba64028d7f1c5613b7a1f.jpg",alt:"Smart Homes"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Smart Home Integration"}),r.jsx("p",{children:"Seamlessly blend technology with design through voice-activated lighting, automated blinds, and integrated home systems for ultimate convenience."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Smart Home Integration","Smart interiors are at the forefront of modern living. Think voice-activated lighting, remote-controlled blinds, touchless switches, integrated sound, and security systems—all seamlessly blending with beautiful decor."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Minimalist Aesthetics","data-modal-text":"Minimalist interiors with clean lines, neutral palettes, and clever storage make rooms feel more open, peaceful, and functional—it's serenity and simplicity at their best.",children:[r.jsx("img",{src:"https://i.pinimg.com/1200x/7e/ef/ef/7eefefb5a2ad91513a146a91ef7026bb.jpg",alt:"Minimalist Designs"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Minimalist Aesthetics"}),r.jsx("p",{children:"Less is more with clean lines, neutral palettes, and multifunctional furniture that create serene, clutter-free spaces."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Minimalist Aesthetics","Minimalist interiors with clean lines, neutral palettes, and clever storage make rooms feel more open, peaceful, and functional—it's serenity and simplicity at their best."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Biophilic Design","data-modal-text":"Biophilic design draws on nature as a core inspiration—lush indoor gardens, plant walls, sunlight optimization, earth tones, and tactile natural materials greatly enhance well-being.",children:[r.jsx("img",{src:"https://i.pinimg.com/1200x/4f/56/33/4f56339f845b256365bf99ddb29e7ab4.jpg",alt:"Biophilic Design"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Biophilic Design"}),r.jsx("p",{children:"Bring nature indoors with indoor gardens, natural textures, and earthy tones to foster a connection with the environment."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Biophilic Design","Biophilic design draws on nature as a core inspiration—lush indoor gardens, plant walls, sunlight optimization, earth tones, and tactile natural materials greatly enhance well-being."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Bold Color Accents","data-modal-text":"Deep greens, ochre, mustard, teal, or burgundy—paired with neutrals—appear in 2025's trendiest rooms, adding depth, contrast, and personality to spaces.",children:[r.jsx("img",{src:"https://i.pinimg.com/1200x/3e/d4/39/3ed43992fba69cc64e48058ee7692b42.jpg",alt:"Bold Colors"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Bold Color Accents"}),r.jsx("p",{children:"Make a statement with vibrant hues like emerald green or mustard yellow used strategically to add personality and energy."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Bold Color Accents","Deep greens, ochre, mustard, teal, or burgundy—paired with neutrals—appear in 2025's trendiest rooms, adding depth, contrast, and personality to spaces."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Flexible & Multifunctional Spaces","data-modal-text":"Adaptive spaces are the future. Look for Murphy beds, modular sofas, mobile partitions—these allow rooms to quickly change function for work, play, or sleep.",children:[r.jsx("img",{src:"https://i.pinimg.com/736x/90/75/99/907599ff242b85880d0f31309ddd15d0.jpg",alt:"Flexible Spaces"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Flexible & Multifunctional Spaces"}),r.jsx("p",{children:"Adapt to modern lifestyles with convertible furniture and open layouts that can transform from work to leisure seamlessly."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Flexible & Multifunctional Spaces","Adaptive spaces are the future. Look for Murphy beds, modular sofas, mobile partitions—these allow rooms to quickly change function for work, play, or sleep."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Artisanal & Handcrafted Elements","data-modal-text":"There's a growing appreciation for unique, handcrafted pieces that tell a story. Artisanal ceramics, handwoven textiles, and custom-made furniture add character and authenticity to interiors, creating spaces that feel personal and curated.",children:[r.jsx("img",{src:"https://i.pinimg.com/736x/8b/40/c6/8b40c6dfcb7c5af2e12563aece035146.jpg",alt:"Artisanal Elements"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Artisanal & Handcrafted Elements"}),r.jsx("p",{children:"Add character and authenticity with unique, handcrafted pieces that tell a story and create personalized spaces."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Artisanal & Handcrafted Elements","There's a growing appreciation for unique, handcrafted pieces that tell a story. Artisanal ceramics, handwoven textiles, and custom-made furniture add character and authenticity to interiors, creating spaces that feel personal and curated."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]}),r.jsxs("div",{className:"trend-card","data-modal-title":"Wellness-Centric Design","data-modal-text":"Wellness is becoming central to interior design. Spaces are being created with mental and physical health in mind—incorporating elements like circadian lighting, air purification systems, meditation corners, and ergonomic furniture to promote overall well-being.",children:[r.jsx("img",{src:"https://i.pinimg.com/1200x/30/37/9d/30379d36a97c316723dd1505a4e45786.jpg",alt:"Wellness Design"}),r.jsxs("div",{className:"trend-card-content",children:[r.jsx("h3",{children:"Wellness-Centric Design"}),r.jsx("p",{children:"Create spaces that promote mental and physical well-being with circadian lighting, air purification, and ergonomic furniture."}),r.jsxs("a",{href:"#",className:"read-more",onClick:()=>x("Wellness-Centric Design","Wellness is becoming central to interior design. Spaces are being created with mental and physical health in mind—incorporating elements like circadian lighting, air purification systems, meditation corners, and ergonomic furniture to promote overall well-being."),children:["Read More ",r.jsx("i",{className:"fas fa-arrow-right"})]})]})]})]})]}),r.jsx("div",{className:"modal",style:{display:a?"block":"none"},children:r.jsxs("div",{className:"modal-content",children:[r.jsx("span",{className:"close",onClick:b,children:"×"}),r.jsx("h2",{children:l}),r.jsx("p",{children:u})]})}),r.jsx("button",{id:"backToTop",style:{display:f?"block":"none"},onClick:y,title:"Back to top",children:"↑"})]})},$1=()=>{const[n,t]=A.useState(!1),[a,s]=A.useState(!1),[l,c]=A.useState(0),[u,h]=A.useState({bhk:null,rooms:null,roomType:null}),[f,p]=A.useState({service:"",date:"",time:"",name:"",email:"",phone:"",message:""}),[x,b]=A.useState({}),[y,j]=A.useState(!1),S={1:5e5,2:8e5,3:12e5,4:16e5},w={standard:1,premium:1.5,luxury:2,deluxe:2.5};A.useEffect(()=>{const Q=()=>{s(window.scrollY>50)};return window.addEventListener("scroll",Q),()=>window.removeEventListener("scroll",Q)},[]);const _=(Q,J)=>{Q===1?h({...u,bhk:J}):Q===2?h({...u,rooms:J}):Q===3&&h({...u,roomType:J})},k=()=>{l<3&&c(l+1)},M=()=>{l>0&&c(l-1)},D=()=>{c(0),h({bhk:null,rooms:null,roomType:null})},U=()=>{if(u.bhk&&u.roomType){const Q=S[u.bhk],J=w[u.roomType];return Q*J}return 0},L=Q=>"₹"+Q.toLocaleString("en-IN"),X=Q=>{const{id:J,value:me}=Q.target;p({...f,[J]:me}),x[J]&&b({...x,[J]:""})},V=(Q,J)=>Q==="email"&&J?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(J)?"":"Please enter a valid email address":Q==="phone"&&J?/^[0-9]{10}$/.test(J)?"":"Please enter a valid phone number":["service","date","time","name","email","phone"].includes(Q)&&!J.trim()?`Please ${Q==="email"?"enter a valid email address":Q==="phone"?"enter a valid phone number":`select ${Q==="service"?"a service":Q==="date"?"a date":Q==="time"?"a time":"your "+Q}`}`:"",W=Q=>{Q.preventDefault();const J={};Object.keys(f).forEach(me=>{if(["service","date","time","name","email","phone"].includes(me)){const ke=V(me,f[me]);ke&&(J[me]=ke)}}),b(J),Object.keys(J).length===0&&j(!0)},K=()=>{if(!u.bhk)return[];const Q=Math.min(parseInt(u.bhk),4);return Array.from({length:Q},(J,me)=>me+1)},ie=U();return r.jsxs("div",{children:[r.jsx("section",{className:"hero",children:r.jsxs("div",{className:"container hero-content",children:[r.jsx("h1",{children:"Transform Your Space with Expert Guidance"}),r.jsx("p",{children:"Book a consultation with our interior design experts and bring your vision to life"}),r.jsx("a",{href:"#booking-section",className:"btn",children:"Book Now"})]})}),r.jsx("section",{className:"booking-process",children:r.jsxs("div",{className:"container",children:[r.jsx("h2",{className:"section-title",children:"How It Works"}),r.jsxs("div",{className:"steps",children:[r.jsxs("div",{className:"step",children:[r.jsx("div",{className:"step-number",children:"1"}),r.jsx("h3",{children:"Choose a Service"}),r.jsx("p",{children:"Select from our range of consultation options that fit your needs"})]}),r.jsxs("div",{className:"step",children:[r.jsx("div",{className:"step-number",children:"2"}),r.jsx("h3",{children:"Pick a Time"}),r.jsx("p",{children:"Select a date and time that works best for your schedule"})]}),r.jsxs("div",{className:"step",children:[r.jsx("div",{className:"step-number",children:"3"}),r.jsx("h3",{children:"Consult & Transform"}),r.jsx("p",{children:"Meet with our experts and start your transformation journey"})]})]})]})}),r.jsx("section",{className:"dual-section",id:"booking-section",children:r.jsxs("div",{className:"container",children:[r.jsx("h2",{className:"section-title",children:"Plan Your Project"}),r.jsxs("div",{className:"dual-columns-container",children:[r.jsx("div",{className:"dual-column",children:r.jsxs("div",{className:"calculator-container",children:[r.jsxs("div",{className:"calculator-header",children:[r.jsx("h1",{children:"Casa Verse Price Calculator"}),r.jsx("p",{children:"Estimate your project cost"})]}),r.jsxs("div",{className:"calculator-progress",children:[r.jsxs("div",{className:`progress-step ${l>=0?"active":""} ${l>0?"completed":""}`,children:[r.jsx("div",{className:"step-number",children:"1"}),r.jsx("div",{className:"step-label",children:"BHK Type"})]}),r.jsxs("div",{className:`progress-step ${l>=1?"active":""} ${l>1?"completed":""}`,children:[r.jsx("div",{className:"step-number",children:"2"}),r.jsx("div",{className:"step-label",children:"Rooms"})]}),r.jsxs("div",{className:`progress-step ${l>=2?"active":""} ${l>2?"completed":""}`,children:[r.jsx("div",{className:"step-number",children:"3"}),r.jsx("div",{className:"step-label",children:"Room Type"})]}),r.jsxs("div",{className:`progress-step ${l>=3?"active":""}`,children:[r.jsx("div",{className:"step-number",children:"4"}),r.jsx("div",{className:"step-label",children:"Estimate"})]})]}),r.jsxs("div",{className:"calculator-body",children:[r.jsxs("div",{className:`calculator-step ${l===0?"active":""}`,children:[r.jsx("h2",{className:"step-title",children:"Select BHK Type"}),r.jsx("div",{className:"options-vertical",children:[1,2,3,4,5].map(Q=>r.jsxs("div",{className:`option-card ${u.bhk==Q?"selected":""}`,onClick:()=>_(1,Q),children:[r.jsx("i",{className:"fas fa-home"}),r.jsxs("h3",{children:[Q," BHK"]})]},Q))})]}),r.jsxs("div",{className:`calculator-step ${l===1?"active":""}`,children:[r.jsx("h2",{className:"step-title",children:"Select Number of Rooms"}),r.jsx("div",{className:"options-vertical",children:K().map(Q=>r.jsxs("div",{className:`option-card ${u.rooms==Q?"selected":""}`,onClick:()=>_(2,Q),children:[r.jsx("i",{className:"fas fa-door-open"}),r.jsxs("h3",{children:[Q," Room",Q>1?"s":""]})]},Q))})]}),r.jsxs("div",{className:`calculator-step ${l===2?"active":""}`,children:[r.jsx("h2",{className:"step-title",children:"Select Room Types"}),r.jsx("div",{className:"options-vertical",children:Object.entries(w).map(([Q,J])=>r.jsxs("div",{className:`option-card ${u.roomType===Q?"selected":""}`,onClick:()=>_(3,Q),children:[r.jsx("i",{className:"fas fa-couch"}),r.jsx("h3",{children:Q.charAt(0).toUpperCase()+Q.slice(1)})]},Q))})]}),r.jsx("div",{className:`calculator-step ${l===3?"active":""}`,children:r.jsxs("div",{className:"result-container",children:[r.jsx("h2",{className:"result-title",children:"Your Estimated Price"}),r.jsx("div",{className:"price-display",children:L(ie)}),r.jsxs("div",{className:"price-breakdown",children:[r.jsx("h3",{children:"Price Breakdown"}),r.jsxs("div",{className:"breakdown-item",children:[r.jsxs("span",{children:["Base Price (",u.bhk," BHK):"]}),r.jsx("span",{children:L(S[u.bhk]||0)})]}),r.jsxs("div",{className:"breakdown-item",children:[r.jsx("span",{children:"Room Type Multiplier:"}),r.jsxs("span",{children:["x",w[u.roomType]||1]})]}),r.jsxs("div",{className:"breakdown-item",children:[r.jsx("span",{children:"Total Price:"}),r.jsx("span",{children:L(ie)})]})]}),r.jsx("button",{className:"calc-btn btn-restart",onClick:D,children:"Start Over"})]})})]}),r.jsxs("div",{className:"calculator-footer",children:[r.jsx("button",{className:"calc-btn btn-prev",onClick:M,disabled:l===0,children:"Previous"}),l<3&&r.jsx("button",{className:"calc-btn btn-next",onClick:k,disabled:l===0&&!u.bhk||l===1&&!u.rooms||l===2&&!u.roomType,children:"Next"})]})]})}),r.jsx("div",{className:"dual-column",children:r.jsxs("div",{className:"booking-form-container",children:[r.jsx("h2",{className:"section-title",children:"Book Your Consultation"}),y?r.jsxs("div",{className:"form-success",children:[r.jsx("i",{className:"fas fa-check-circle"}),r.jsx("h3",{children:"Thank You for Your Booking!"}),r.jsx("p",{children:"We have received your consultation request and will contact you shortly to confirm your appointment."})]}):r.jsxs("form",{onSubmit:W,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"service",children:"Select Service *"}),r.jsxs("select",{className:`form-control ${x.service?"error":""}`,id:"service",value:f.service,onChange:X,required:!0,children:[r.jsx("option",{value:"",children:"-- Please choose a service --"}),r.jsx("option",{value:"initial",children:"Initial Design Consultation - $150"}),r.jsx("option",{value:"full",children:"Full Room Design Package - $500"}),r.jsx("option",{value:"refresh",children:"Design Review & Refresh - $300"})]}),r.jsx("div",{className:"error-message",children:x.service})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"date",children:"Preferred Date *"}),r.jsx("input",{type:"date",className:`form-control ${x.date?"error":""}`,id:"date",value:f.date,onChange:X,min:new Date().toISOString().split("T")[0],required:!0}),r.jsx("div",{className:"error-message",children:x.date})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"time",children:"Preferred Time *"}),r.jsxs("select",{className:`form-control ${x.time?"error":""}`,id:"time",value:f.time,onChange:X,required:!0,children:[r.jsx("option",{value:"",children:"-- Select a time --"}),r.jsx("option",{value:"9:00",children:"9:00 AM"}),r.jsx("option",{value:"10:30",children:"10:30 AM"}),r.jsx("option",{value:"12:00",children:"12:00 PM"}),r.jsx("option",{value:"14:00",children:"2:00 PM"}),r.jsx("option",{value:"15:30",children:"3:30 PM"}),r.jsx("option",{value:"17:00",children:"5:00 PM"})]}),r.jsx("div",{className:"error-message",children:x.time})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"name",children:"Your Name *"}),r.jsx("input",{type:"text",className:`form-control ${x.name?"error":""}`,id:"name",placeholder:"Enter your full name",value:f.name,onChange:X,required:!0}),r.jsx("div",{className:"error-message",children:x.name})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"email",children:"Email Address *"}),r.jsx("input",{type:"email",className:`form-control ${x.email?"error":""}`,id:"email",placeholder:"Enter your email",value:f.email,onChange:X,required:!0}),r.jsx("div",{className:"error-message",children:x.email})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"phone",children:"Phone Number *"}),r.jsx("input",{type:"tel",className:`form-control ${x.phone?"error":""}`,id:"phone",placeholder:"Enter your phone number",value:f.phone,onChange:X,required:!0}),r.jsx("div",{className:"error-message",children:x.phone})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{htmlFor:"message",children:"Special Requests or Notes"}),r.jsx("textarea",{className:"form-control",id:"message",rows:"4",placeholder:"Tell us about your project or any specific requirements",value:f.message,onChange:X})]}),r.jsx("button",{type:"submit",className:"btn btn-block",children:"Book Consultation"})]})]})})]})]})})]})},J1=()=>{const[n,t]=A.useState(0),[a,s]=A.useState(0),[l,c]=A.useState([]),u=A.useRef(null),h=[{id:1,title:"Modern Luxury Apartment",category:"Residential",image:"https://i.pinimg.com/1200x/73/f4/fc/73f4fc255b81c47a77f2af814e4a01d5.jpg",description:"A complete transformation of a downtown apartment into a modern luxury living space with custom furniture and smart home integration."},{id:2,title:"Cozy Family Home",category:"Residential",image:"https://i.pinimg.com/1200x/3a/a4/1c/3aa41c32393ae538c7a2ccde1a28a57e.jpg",description:"Warm and inviting family home design with functional spaces for both adults and children, featuring custom storage solutions."},{id:3,title:"Tech Startup Office",category:"Commercial",image:"https://i.pinimg.com/736x/2e/58/de/2e58de034e9bcfe75ebb236502b2b536.jpg",description:"Creative office space designed to foster collaboration and innovation, with flexible workspaces and modern amenities."},{id:4,title:"Boutique Hotel Lobby",category:"Hospitality",image:"https://i.pinimg.com/1200x/27/3f/d1/273fd144bbd2335c683c15464eba5107.jpg",description:"Elegant and welcoming hotel lobby design that creates a memorable first impression for guests with custom lighting and furniture."},{id:5,title:"Minimalist Retail Store",category:"Commercial",image:"https://i.pinimg.com/736x/17/f1/23/17f123e2f78ec72c9bd8832f13129eba.jpg",description:"Clean and minimalist retail space designed to showcase products while providing an enjoyable shopping experience."},{id:6,title:"Executive Conference Room",category:"Commercial",image:"https://i.pinimg.com/736x/fc/83/c3/fc83c3a1897c75a6305759a3f7ce7ef2.jpg",description:"Professional and technology-enabled conference room designed for executive meetings and client presentations."}],f=[{text:'"Casaverse transformed our outdated living space into a modern, functional, and beautiful area that we love spending time in. Their attention to detail and creative solutions exceeded our expectations."',author:"Sarah Johnson",role:"Residential Client"},{text:'"The office redesign by Casaverse has significantly improved our work environment. Our employees are happier and more productive, and clients are consistently impressed with our space."',author:"Michael Thompson",role:"CEO, Tech Innovations"},{text:'"Working with Casaverse on our restaurant redesign was a fantastic experience. They captured our vision perfectly and created an atmosphere that keeps customers coming back."',author:"Elena Rodriguez",role:"Owner, Bella Cucina"}],p=()=>{let w=250,_=330;return window.innerWidth<=968&&(w=220,_=300),window.innerWidth<=768&&(w=200,_=270),window.innerWidth<=600&&(w=180,_=240),{cardW:w,cardH:_}},x=()=>{if(!u.current)return;const w=u.current,{cardW:_,cardH:k}=p(),M=w.offsetWidth,D=w.offsetHeight,U=h.length,L=Math.PI*2/U,X=_/2/Math.sin(L/2)+20;let V=80;window.innerWidth<=600&&(V=40);const W=Math.max(X,Math.min(M,D)*.35),K=M/2,ie=D/2+V,Q=h.map((J,me)=>{const ke=me/U*Math.PI*2,de=K+W*Math.cos(ke),B=ie+W*Math.sin(ke);return{left:`${de-_/2}px`,top:`${B-k/2}px`,width:`${_}px`,height:`${k}px`,zIndex:me===n?"10":"1",transform:""}});c(Q)};A.useEffect(()=>{const w=document.getElementById("navbar"),_=()=>{window.scrollY>50?w.classList.add("scrolled"):w.classList.remove("scrolled")};window.addEventListener("scroll",_);const k=document.getElementById("mobile-menu"),M=document.getElementById("nav-menu");k.addEventListener("click",()=>{k.classList.toggle("active"),M.classList.toggle("show"),document.body.style.overflow=M.classList.contains("show")?"hidden":"auto"}),document.querySelectorAll("#nav-menu a").forEach(X=>{X.addEventListener("click",()=>{k.classList.remove("active"),M.classList.remove("show"),document.body.style.overflow="auto"})});const D=setInterval(()=>{s(X=>(X+1)%f.length)},3e3);setTimeout(x,100);const U=()=>x();window.addEventListener("resize",U);const L=X=>{X.key==="ArrowLeft"?y():X.key==="ArrowRight"&&b()};return window.addEventListener("keydown",L),()=>{window.removeEventListener("scroll",_),window.removeEventListener("resize",U),window.removeEventListener("keydown",L),clearInterval(D)}},[f.length,n]);const b=()=>{t(w=>w+1>=h.length?0:w+1)},y=()=>{t(w=>w-1<0?h.length-1:w-1)},j=w=>{t(w)},S=w=>{s(w)};return r.jsxs("div",{children:[r.jsx("div",{className:"decorative-circle circle-1"}),r.jsx("div",{className:"decorative-circle circle-2"}),r.jsxs("div",{className:"container",children:[r.jsx("h1",{className:"page-title",children:"Our Client Showcase"}),r.jsx("p",{className:"page-subtitle",children:"Explore our carefully curated selection of interior design projects. Click on any project to learn more."}),r.jsx("div",{className:"showcase-wrapper",children:r.jsx("div",{className:"showcase-container",id:"showcaseContainer",ref:u,children:h.map((w,_)=>r.jsxs("div",{className:`showcase-item ${_===n?"active floating":""}`,onClick:()=>j(_),style:l[_]||{},children:[r.jsx("img",{src:w.image,alt:w.title,className:"showcase-img"}),r.jsxs("div",{className:"showcase-overlay",children:[r.jsx("h3",{className:"showcase-title",children:w.title}),r.jsx("span",{className:"showcase-category",children:w.category}),r.jsx("p",{className:"showcase-desc",children:w.description})]})]},w.id))})}),r.jsxs("div",{className:"showcase-controls",children:[r.jsx("button",{className:"control-btn",onClick:y,children:r.jsx("i",{className:"fas fa-arrow-left"})}),r.jsx("button",{className:"control-btn",onClick:b,children:r.jsx("i",{className:"fas fa-arrow-right"})})]}),r.jsxs("div",{className:"testimonials",children:[r.jsx("h2",{className:"testimonials-title",children:"What Our Clients Say"}),r.jsxs("div",{className:"testimonial-slider",children:[f.map((w,_)=>r.jsxs("div",{className:`testimonial ${_===a?"active":""}`,children:[r.jsx("p",{className:"testimonial-text",children:w.text}),r.jsx("div",{className:"testimonial-author",children:w.author}),r.jsx("div",{className:"testimonial-role",children:w.role})]},_)),r.jsx("div",{className:"testimonial-nav",children:f.map((w,_)=>r.jsx("button",{className:`testimonial-btn ${_===a?"active":""}`,onClick:()=>S(_)},_))})]})]}),r.jsxs("div",{className:"cta-section",children:[r.jsx("h2",{className:"cta-title",children:"Ready to Transform Your Space?"}),r.jsx("p",{className:"cta-text",children:"Let us bring our expertise and creativity to your next interior design project. Schedule a consultation with our team to discuss your vision and how we can help bring it to life."}),r.jsx(li,{to:"/book-consultation",className:"btn",children:"Schedule a Consultation"})]})]})]})},e2=()=>{const[n,t]=A.useState(""),[a,s]=A.useState(null),l=[{category:"Services & Process",icon:"fas fa-box",items:[{question:"What interior design services do you offer?",answer:"We offer a comprehensive range of services including residential design, commercial spaces, color consultation, furniture selection, space planning, 3D visualization, and project management. Each project is tailored to your specific needs and vision."},{question:"How does the design process work?",answer:"Our process begins with an initial consultation to understand your vision and requirements. We then develop a concept, create detailed designs, present them for your feedback, and once approved, we assist with implementation and sourcing of materials and furnishings."},{question:"Do you work with contractors and architects?",answer:"Yes, we collaborate with a network of trusted contractors, architects, and craftsmen to ensure your project is executed seamlessly. We can manage these relationships on your behalf or work with your existing team."}]},{category:"Pricing & Packages",icon:"fas fa-dollar-sign",items:[{question:"What are your pricing structures?",answer:"We offer flexible pricing options including flat fee packages, hourly rates, and percentage-based pricing for larger projects. During our initial consultation, we'll recommend the best approach for your specific needs and provide a detailed estimate."},{question:"Do you offer free consultations?",answer:"Yes, we offer a complimentary 30-minute initial consultation either virtually or in-person to discuss your project, understand your needs, and determine if we're a good fit for your vision."},{question:"What is included in your design packages?",answer:"Our packages typically include concept development, floor plans, color schemes, material selection, furniture recommendations, lighting plans, and access to trade discounts. Higher-tier packages include 3D renderings and project management services."}]},{category:"Timeline & Scheduling",icon:"fas fa-clock",items:[{question:"How long does a typical project take?",answer:"Project timelines vary based on scope and complexity. A single room refresh may take 2-4 weeks, while a full home renovation can take 3-6 months. We'll provide a detailed timeline during the planning phase and keep you updated throughout the process."},{question:"How far in advance should I book your services?",answer:"We recommend booking 4-8 weeks in advance, especially for larger projects. However, we sometimes have availability for smaller consultations with shorter notice. Feel free to contact us to check our current availability."}]},{category:"Style & Customization",icon:"fas fa-palette",items:[{question:"Can you work with my existing furniture?",answer:"Absolutely! We love incorporating cherished pieces into new designs. During our consultation, we'll assess your existing furniture and recommend how to best integrate it with new elements for a cohesive look."},{question:"What if I'm not sure about my style preferences?",answer:"Many clients come to us unsure of their style preferences. We have a structured process to help you discover your design aesthetic through questionnaires, inspiration boards, and samples. We'll guide you toward a style that reflects your personality and meets your functional needs."}]}],c=f=>{s(a===f?null:f)},u=(f,p)=>{if(!p)return f;const x=new RegExp(`(${p})`,"gi");return f.replace(x,'<span class="highlight">$1</span>')},h=l.map(f=>({...f,items:f.items.filter(p=>p.question.toLowerCase().includes(n.toLowerCase())||p.answer.toLowerCase().includes(n.toLowerCase()))})).filter(f=>f.items.length>0);return A.useEffect(()=>{const f=()=>{document.querySelectorAll(".animate-fadeIn").forEach(S=>{const w=S.getBoundingClientRect().top,_=window.innerHeight;w<_-100&&(S.style.opacity="1",S.style.transform="translateY(0)")})};document.querySelectorAll(".animate-fadeIn").forEach(j=>{j.style.opacity="0",j.style.transform="translateY(20px)",j.style.transition="opacity 0.5s ease, transform 0.5s ease"}),window.addEventListener("load",f),window.addEventListener("scroll",f);const p=document.getElementById("navbar"),x=()=>{window.scrollY>50?p.classList.add("scrolled"):p.classList.remove("scrolled")};window.addEventListener("scroll",x);const b=document.getElementById("mobile-menu"),y=document.getElementById("nav-menu");return b.addEventListener("click",()=>{b.classList.toggle("active"),y.classList.toggle("show"),document.body.style.overflow=y.classList.contains("show")?"hidden":"auto"}),document.querySelectorAll("#nav-menu a").forEach(j=>{j.addEventListener("click",()=>{b.classList.remove("active"),y.classList.remove("show"),document.body.style.overflow="auto"})}),()=>{window.removeEventListener("load",f),window.removeEventListener("scroll",f),window.removeEventListener("scroll",x)}},[]),r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.3s ease;
            --border-radius: 8px;
            --box-shadow: 0 4px 12px rgba(122, 75, 43, 0.15);
          }

          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }

          body {
            background-color: var(--light-color);
            color: var(--text-color);
            line-height: 1.6;
            overflow-x: hidden;
            padding-top: 80px;
          }

          nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 20px 5%;
            background: rgba(249, 245, 240, 0.9);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: fixed;
            width: 100%;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 15px rgba(122, 75, 43, 0.1);
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
            transition: var(--transition);
          }

          nav.scrolled {
            padding: 15px 5%;
            background: rgba(249, 245, 240, 0.95);
            box-shadow: 0 4px 20px rgba(122, 75, 43, 0.15);
          }

          nav .logo {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 1.8em;
            font-weight: 700;
            letter-spacing: 1px;
            color: var(--primary-color);
            display: flex;
            align-items: center;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
          }

          nav .logo span {
            color: var(--secondary-color);
          }

          nav .logo i {
            margin-right: 10px;
            font-size: 1.2rem;
          }

          .menu-toggle {
            display: none;
            cursor: pointer;
            flex-direction: column;
            justify-content: space-between;
            width: 30px;
            height: 21px;
            position: relative;
            z-index: 1001;
          }

          .menu-toggle .bar {
            height: 3px;
            width: 100%;
            background-color: var(--primary-color);
            border-radius: 10px;
            transition: var(--transition);
            transform-origin: center;
          }

          .menu-toggle.active .bar:nth-child(1) {
            transform: translateY(9px) rotate(45deg);
            background-color: var(--white);
          }

          .menu-toggle.active .bar:nth-child(2) {
            opacity: 0;
          }

          .menu-toggle.active .bar:nth-child(3) {
            transform: translateY(-9px) rotate(-45deg);
            background-color: var(--white);
          }

          nav ul {
            list-style: none;
            display: flex;
            gap: 20px;
            margin: 0;
            padding: 0;
          }

          nav ul li a {
            text-decoration: none;
            color: var(--text-color);
            font-weight: 500;
            font-size: 1rem;
            padding: 8px 15px;
            border-radius: 6px;
            transition: var(--transition);
            position: relative;
          }

          nav ul li a::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 0;
            height: 2px;
            background: var(--secondary-color);
            transition: var(--transition);
          }

          nav ul li a:hover::after {
            width: 60%;
          }

          nav ul li a:hover {
            color: var(--primary-color);
          }

          @media (max-width: 768px) {
            body {
              padding-top: 70px;
            }
            nav {
              padding: 15px 5%;
            }
            .menu-toggle {
              display: flex;
            }
            nav ul {
              display: none;
              position: fixed;
              top: 0;
              left: 0;
              width: 100%;
              height: 100vh;
              background: rgba(58, 44, 26, 0.9);
              backdrop-filter: blur(15px);
              -webkit-backdrop-filter: blur(15px);
              flex-direction: column;
              align-items: center;
              justify-content: center;
              gap: 30px;
              padding: 0;
              margin: 0;
              z-index: 999;
              transition: var(--transition);
            }
            nav ul.show {
              display: flex;
              animation: fadeIn 0.4s ease forwards;
            }
            nav ul li a {
              color: var(--white);
              font-size: 1.5rem;
              padding: 10px 25px;
            }
            nav ul li a::after {
              background: var(--secondary-color);
            }
            nav ul li a:hover {
              color: var(--secondary-color);
            }
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(-20px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          }

          .container {
            max-width: 1200px;
            margin: 2rem auto;
            padding: 0 20px;
          }

          .page-title {
            text-align: center;
            margin-bottom: 3rem;
            position: relative;
            color: var(--primary-color);
            font-size: 2.5rem;
          }

          .page-title::after {
            content: '';
            display: block;
            width: 80px;
            height: 4px;
            background: var(--secondary-color);
            margin: 10px auto;
            border-radius: 2px;
          }

          .search-container {
            max-width: 600px;
            margin: 0 auto 3rem;
            position: relative;
          }

          .search-box {
            width: 100%;
            padding: 15px 20px;
            border: 2px solid var(--primary-color);
            border-radius: var(--border-radius);
            font-size: 1rem;
            background-color: var(--white);
            transition: var(--transition);
            box-shadow: var(--box-shadow);
          }

          .search-box:focus {
            outline: none;
            border-color: var(--secondary-color);
            box-shadow: 0 0 0 3px rgba(199, 146, 43, 0.3);
          }

          .faq-container {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            margin-bottom: 3rem;
          }

          .faq-category {
            background-color: var(--white);
            border-radius: var(--border-radius);
            box-shadow: var(--box-shadow);
            padding: 1.5rem;
            margin-bottom: 1rem;
          }

          .category-title {
            color: var(--primary-color);
            margin-bottom: 1.5rem;
            padding-bottom: 0.5rem;
            border-bottom: 2px solid var(--light-color);
            display: flex;
            align-items: center;
          }

          .category-title i {
            margin-right: 10px;
            color: var(--secondary-color);
          }

          .faq-item {
            margin-bottom: 1rem;
            border-radius: var(--border-radius);
            overflow: hidden;
            transition: var(--transition);
          }

          .faq-question {
            background-color: var(--light-color);
            color: var(--dark-color);
            padding: 1rem 1.5rem;
            cursor: pointer;
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-weight: 600;
            transition: var(--transition);
          }

          .faq-question:hover {
            background-color: rgba(122, 75, 43, 0.1);
          }

          .faq-question i {
            transition: var(--transition);
          }

          .faq-answer {
            background-color: var(--white);
            padding: 0;
            max-height: 0;
            overflow: hidden;
            transition: var(--transition);
          }

          .faq-answer-content {
            padding: 1.5rem;
          }

          .faq-item.active .faq-question {
            background-color: var(--primary-color);
            color: var(--white);
          }

          .faq-item.active .faq-question i {
            transform: rotate(180deg);
          }

          .faq-item.active .faq-answer {
            max-height: 500px;
            border-left: 3px solid var(--secondary-color);
          }

          .contact-section {
            background: linear-gradient(to right, var(--primary-color), var(--accent-color));
            padding: 3rem 2rem;
            border-radius: var(--border-radius);
            color: var(--white);
            text-align: center;
            margin-bottom: 2rem;
          }

          .contact-section h2 {
            margin-bottom: 1.5rem;
          }

          .btn {
            display: inline-block;
            background-color: var(--secondary-color);
            color: var(--white);
            padding: 12px 25px;
            border: none;
            border-radius: var(--border-radius);
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }

          .btn:hover {
            background-color: var(--accent-color);
            transform: translateY(-2px);
            box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.5s ease forwards;
          }

          .decorative-element {
            position: absolute;
            width: 200px;
            height: 200px;
            background: rgba(199, 146, 43, 0.1);
            border-radius: 50%;
            z-index: -1;
          }

          .decor-1 {
            top: 10%;
            left: -100px;
          }

          .decor-2 {
            bottom: 20%;
            right: -100px;
          }

          .highlight {
            background-color: rgba(199, 146, 43, 0.3);
            padding: 2px 0;
            border-radius: 3px;
          }

          @media (min-width: 768px) {
            .faq-container {
              grid-template-columns: repeat(2, 1fr);
            }
            .page-title {
              font-size: 2.5rem;
            }
          }

          footer {
            background: var(--primary-color);
            color: white;
            padding: 60px 0 30px;
          }

          .footer-content {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            margin-bottom: 40px;
          }

          .footer-column {
            flex: 1;
            min-width: 250px;
            margin-bottom: 30px;
          }

          .footer-column h3 {
            color: white;
            margin-bottom: 20px;
            font-size: 20px;
          }

          .footer-column ul {
            list-style: none;
          }

          .footer-column ul li {
            margin-bottom: 10px;
          }

          .footer-column a {
            color: #ddd;
            text-decoration: none;
            transition: var(--transition);
          }

          .footer-column a:hover {
            color: var(--secondary-color);
          }

          .social-links {
            display: flex;
            gap: 15px;
          }

          .social-links a {
            display: inline-block;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            text-align: center;
            line-height: 40px;
          }

          .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }
        `}),r.jsx("div",{className:"decorative-element decor-1"}),r.jsx("div",{className:"decorative-element decor-2"}),r.jsxs("div",{className:"container",children:[r.jsx("h1",{className:"page-title",children:"Frequently Asked Questions"}),r.jsx("div",{className:"search-container",children:r.jsx("input",{type:"text",className:"search-box",placeholder:"Search for questions or topics...",value:n,onChange:f=>t(f.target.value)})}),r.jsx("div",{className:"faq-container",children:h.map((f,p)=>r.jsxs("div",{className:"faq-category",children:[r.jsxs("h2",{className:"category-title",children:[r.jsx("i",{className:f.icon})," ",f.category]}),f.items.map((x,b)=>{const y=`${p}-${b}`;return r.jsxs("div",{className:`faq-item animate-fadeIn ${a===y?"active":""}`,children:[r.jsxs("div",{className:"faq-question",onClick:()=>c(y),children:[r.jsx("span",{dangerouslySetInnerHTML:{__html:u(x.question,n)}}),r.jsx("i",{className:"fas fa-chevron-down"})]}),r.jsx("div",{className:"faq-answer",children:r.jsx("div",{className:"faq-answer-content",dangerouslySetInnerHTML:{__html:u(x.answer,n)}})})]},b)})]},p))}),r.jsxs("div",{className:"contact-section",children:[r.jsx("h2",{children:"Still have questions?"}),r.jsx("p",{children:"Get in touch with our team for personalized assistance with your interior design project."}),r.jsx(li,{to:"/contact",className:"btn",children:"Contact us"})]})]})]})},t2=({setCurrentPage:n})=>{const[t,a]=A.useState(!1),[s,l]=A.useState({password:!1,confirmPassword:!1,loginPassword:!1}),[c,u]=A.useState({username:"",email:"",password:"",confirmPassword:"",phone:"",loginEmail:"",loginPassword:""}),[h,f]=A.useState({}),p=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/,x=/^(?=.*[A-Z])(?=.*[!@#$%^&])(?!.*\s).{8,}$/,b=/^[0-9]{10}$/,y=k=>{const{id:M,value:D}=k.target;u({...c,[M]:D}),j(M,D)},j=(k,M)=>{let D="";k==="username"?D=M.trim()===""?"Username is required":"":k==="email"?D=M.match(p)?"":"Enter a valid email":k==="password"?D=M.match(x)?"":"Password must be at least 8 characters, start with a capital letter, include a special character, and must not contain spaces":k==="confirmPassword"?M===""?D="":M!==c.password?D="Passwords do not match":D="Passwords match":k==="phone"?D=M.match(b)?"":"Enter 10 digit number":k==="loginEmail"?D=M.match(p)?"":"Enter a valid email":k==="loginPassword"&&(D=M.match(x)?"":"Password must be at least 8 characters, start with a capital letter, include a special character, and must not contain spaces"),f({...h,[k]:D})},S=k=>{l({...s,[k]:!s[k]})},w=k=>{a(k)},_=(k,M)=>{k.preventDefault(),M?c.username.trim()!==""&&c.email.match(p)&&c.password.match(x)&&c.confirmPassword===c.password&&c.phone.match(b)?(alert("Sign Up Successful!"),n("user-dashboard")):alert("Please fix the errors before submitting"):c.loginEmail.match(p)&&c.loginPassword.match(x)?(alert("Login Successful!"),n("user-dashboard")):alert("Please enter valid login credentials")};return r.jsxs("div",{style:{height:"100vh",display:"flex",fontFamily:"'Nunito', sans-serif",background:"#faf7f2",overflow:"hidden"},children:[r.jsx("div",{style:{width:"50%",position:"relative",overflow:"hidden"},children:r.jsxs("div",{style:{width:"100%",height:"100%",position:"absolute",top:0,left:0},children:[r.jsx("div",{style:{width:"100%",height:"100%",position:"absolute",opacity:0,animation:"fade 16s infinite"},children:r.jsx("video",{autoPlay:!0,muted:!0,loop:!0,style:{width:"100%",height:"100%",objectFit:"cover"},children:r.jsx("source",{src:"/loginani.mp4",type:"video/mp4"})})}),r.jsx("div",{style:{width:"100%",height:"100%",position:"absolute",opacity:0,animation:"fade 16s infinite",animationDelay:"4s"},children:r.jsx("video",{autoPlay:!0,muted:!0,loop:!0,style:{width:"100%",height:"100%",objectFit:"cover"},children:r.jsx("source",{src:"/moon.mp4",type:"video/mp4"})})}),r.jsx("div",{style:{width:"100%",height:"100%",position:"absolute",opacity:0,animation:"fade 16s infinite",animationDelay:"8s"},children:r.jsx("video",{autoPlay:!0,muted:!0,loop:!0,style:{width:"100%",height:"100%",objectFit:"cover"},children:r.jsx("source",{src:"/flower.mp4",type:"video/mp4"})})}),r.jsx("div",{style:{width:"100%",height:"100%",position:"absolute",opacity:0,animation:"fade 16s infinite",animationDelay:"12s"},children:r.jsx("video",{autoPlay:!0,muted:!0,loop:!0,style:{width:"100%",height:"100%",objectFit:"cover"},children:r.jsx("source",{src:"/foreign.mp4",type:"video/mp4"})})})]})}),r.jsx("div",{style:{width:"50%",display:"flex",justifyContent:"center",alignItems:"center",background:"linear-gradient(135deg, #fdf9f3 0%, #f8f1e4 100%)",padding:"20px"},children:r.jsxs("div",{style:{width:"85%",maxWidth:"450px",background:"#ffffff",padding:"40px 35px",borderRadius:"20px",boxShadow:"0 10px 30px rgba(143, 110, 78, 0.12)",textAlign:"center"},children:[r.jsx("h1",{style:{fontSize:"2rem",fontWeight:800,marginBottom:"15px",color:"#7e5c3c",animation:"bounce 2s ease-in-out infinite"},children:t?"Welcome Back":"Join Casaverse"}),r.jsxs("div",{style:{display:"flex",background:"#f3e9dd",borderRadius:"12px",padding:"6px",marginBottom:"30px",position:"relative"},children:[r.jsx("div",{style:{position:"absolute",top:"6px",left:t?"50%":"0",width:"50%",height:"calc(100% - 12px)",background:"#ffffff",borderRadius:"10px",boxShadow:"0 4px 10px rgba(126, 92, 60, 0.15)",transition:"all 0.4s ease",zIndex:0}}),r.jsx("button",{style:{flex:1,background:"none",border:"none",fontSize:"1rem",color:t?"#a78a6d":"#7e5c3c",cursor:"pointer",padding:"12px 20px",fontWeight:600,zIndex:1,position:"relative"},onClick:()=>w(!1),children:"Sign Up"}),r.jsx("button",{style:{flex:1,background:"none",border:"none",fontSize:"1rem",color:t?"#7e5c3c":"#a78a6d",cursor:"pointer",padding:"12px 20px",fontWeight:600,zIndex:1,position:"relative"},onClick:()=>w(!0),children:"Login"})]}),t?r.jsxs("form",{onSubmit:k=>_(k,!1),children:[r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:"email",id:"loginEmail",required:!0,placeholder:" ",value:c.loginEmail,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"loginEmail",style:{position:"absolute",top:c.loginEmail?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.loginEmail?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.loginEmail?"#fff":"none",padding:c.loginEmail?"0 5px":"0",borderRadius:c.loginEmail?"5px":"0"},children:"Email Address"}),r.jsx("i",{className:"fa fa-envelope",style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"default"}}),r.jsx("div",{style:{color:"red",fontSize:"0.8rem",marginTop:"3px"},children:h.loginEmail})]}),r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:s.loginPassword?"text":"password",id:"loginPassword",required:!0,placeholder:" ",value:c.loginPassword,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"loginPassword",style:{position:"absolute",top:c.loginPassword?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.loginPassword?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.loginPassword?"#fff":"none",padding:c.loginPassword?"0 5px":"0",borderRadius:c.loginPassword?"5px":"0"},children:"Password"}),r.jsx("i",{className:`fa ${s.loginPassword?"fa-eye-slash":"fa-eye"}`,style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"pointer"},onClick:()=>S("loginPassword")}),r.jsx("div",{style:{color:"red",fontSize:"0.8rem",marginTop:"3px"},children:h.loginPassword})]}),r.jsx("button",{type:"submit",style:{width:"100%",padding:"16px",fontSize:"1.1rem",background:"linear-gradient(to right, #9f8359, #7e5c3c)",color:"#fff",border:"none",borderRadius:"12px",cursor:"pointer",transition:"0.3s ease",fontWeight:600,marginTop:"10px"},children:"Sign In"})]}):r.jsxs("form",{onSubmit:k=>_(k,!0),children:[r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:"text",id:"username",required:!0,placeholder:" ",value:c.username,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"username",style:{position:"absolute",top:c.username?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.username?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.username?"#fff":"none",padding:c.username?"0 5px":"0",borderRadius:c.username?"5px":"0"},children:"Your Name"}),r.jsx("i",{className:"fa fa-user",style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"default"}}),r.jsx("div",{style:{color:"red",fontSize:"0.8rem",marginTop:"3px"},children:h.username})]}),r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:"email",id:"email",required:!0,placeholder:" ",value:c.email,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"email",style:{position:"absolute",top:c.email?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.email?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.email?"#fff":"none",padding:c.email?"0 5px":"0",borderRadius:c.email?"5px":"0"},children:"Email Address"}),r.jsx("i",{className:"fa fa-envelope",style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"default"}}),r.jsx("div",{style:{color:"red",fontSize:"0.8rem",marginTop:"3px"},children:h.email})]}),r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:s.password?"text":"password",id:"password",required:!0,placeholder:" ",value:c.password,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"password",style:{position:"absolute",top:c.password?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.password?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.password?"#fff":"none",padding:c.password?"0 5px":"0",borderRadius:c.password?"5px":"0"},children:"Create Password"}),r.jsx("i",{className:`fa ${s.password?"fa-eye-slash":"fa-eye"}`,style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"pointer"},onClick:()=>S("password")}),r.jsx("div",{style:{color:"red",fontSize:"0.8rem",marginTop:"3px"},children:h.password})]}),r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:s.confirmPassword?"text":"password",id:"confirmPassword",required:!0,placeholder:" ",value:c.confirmPassword,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"confirmPassword",style:{position:"absolute",top:c.confirmPassword?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.confirmPassword?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.confirmPassword?"#fff":"none",padding:c.confirmPassword?"0 5px":"0",borderRadius:c.confirmPassword?"5px":"0"},children:"Confirm Password"}),r.jsx("i",{className:`fa ${s.confirmPassword?"fa-eye-slash":"fa-eye"}`,style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"pointer"},onClick:()=>S("confirmPassword")}),r.jsx("div",{style:{color:h.confirmPassword==="Passwords match"?"green":"red",fontSize:"0.8rem",marginTop:"3px"},children:h.confirmPassword})]}),r.jsxs("div",{style:{position:"relative",marginBottom:"25px",textAlign:"left"},children:[r.jsx("input",{type:"tel",id:"phone",required:!0,placeholder:" ",value:c.phone,onChange:y,style:{width:"100%",padding:"16px 45px 16px 20px",fontSize:"1rem",border:"2px solid #e8daca",borderRadius:"12px",background:"#fdfaf7",color:"#7e5c3c",animation:"pulse 2s ease-in-out infinite",transition:"all 0.3s ease"}}),r.jsx("label",{htmlFor:"phone",style:{position:"absolute",top:c.phone?"-8px":"16px",left:"20px",color:"#a78a6d",fontSize:c.phone?"0.8rem":"1rem",pointerEvents:"none",transition:"0.3s ease",background:c.phone?"#fff":"none",padding:c.phone?"0 5px":"0",borderRadius:c.phone?"5px":"0"},children:"Phone Number"}),r.jsx("i",{className:"fa fa-phone",style:{position:"absolute",top:"50%",right:"15px",transform:"translateY(-50%)",color:"#a78a6d",fontSize:"1rem",cursor:"default"}}),r.jsx("div",{style:{color:"red",fontSize:"0.8rem",marginTop:"3px"},children:h.phone})]}),r.jsx("button",{type:"submit",style:{width:"100%",padding:"16px",fontSize:"1.1rem",background:"linear-gradient(to right, #9f8359, #7e5c3c)",color:"#fff",border:"none",borderRadius:"12px",cursor:"pointer",transition:"0.3s ease",fontWeight:600,marginTop:"10px"},children:"Step to Casaverse"})]})]})}),r.jsx("style",{children:`
          @keyframes fade {
            0% { opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { opacity: 0; }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px) scale(1.1); }
          }
          @keyframes pulse {
            0% { box-shadow: 0 0 0px rgba(194, 162, 126, 0.3); }
            50% { box-shadow: 0 0 12px rgba(194, 162, 126, 0.6); }
            100% { box-shadow: 0 0 0px rgba(194, 162, 126, 0.3); }
          }
          @media (max-width: 992px) {
            div[style*="display: flex"] {
              flex-direction: column;
            }
            div[style*="width: 50%"]:first-child, div[style*="width: 50%"]:last-child {
              width: 100%;
            }
            div[style*="width: 50%"]:first-child {
              height: 40vh;
            }
            div[style*="width: 50%"]:last-child {
              height: 60vh;
            }
          }
        `})]})},i2=({setCurrentPage:n})=>(A.useEffect(()=>{document.querySelectorAll(".dashboard-card").forEach(a=>{a.addEventListener("mouseenter",function(){this.style.transform="translateY(-6px) scale(1.01)"}),a.addEventListener("mouseleave",function(){this.style.transform="translateY(0) scale(1)"})})},[]),r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.3s ease;
          }
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          }
          
          body {
            background: linear-gradient(135deg, var(--light-color) 0%, #f0e6d6 100%);
            color: var(--text-color);
            min-height: 100vh;
            overflow-x: hidden;
            position: relative;
          }
          
          .background-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -2;
            overflow: hidden;
          }
          
          .bg-image {
            position: absolute;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            opacity: 0.25;
          }
          
          .bg-1 {
            background-image: url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80');
          }
          
          .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(249, 245, 240, 0.9) 0%, rgba(240, 230, 214, 0.85) 100%);
            z-index: -1;
          }
          
          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            min-height: 100vh;
          }
          
          .logo {
            display: flex;
            align-items: center;
            justify-content: center;  /* center like 2nd image */
            margin-bottom: 1rem;
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--dark-color);
          }
          
          .logo i {
            margin-right: 8px;
            color: var(--secondary-color);
          }
          
          .logo span {
            color: var(--secondary-color);
            margin-left: 2px;
          }

          /* HEADER ONLY FOR THIS PAGE  */
          header.dashboard-header {
            display: block;          /* override global flex header */
            text-align: center;
            margin-bottom: 3rem;
            max-width: 800px;
          }
          
          header.dashboard-header h1 {
            font-size: 2.8rem;
            margin-bottom: 1rem;
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            position: relative;
            display: inline-block;
          }
          
          header.dashboard-header h1::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 120px;
            height: 4px;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            border-radius: 2px;
          }
          
          header.dashboard-header .subtitle {
            font-size: 1.2rem;
            color: var(--primary-color);
            margin-top: 1rem;
            line-height: 1.6;
          }
          
          .dashboard-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: flex-start;
            gap: 2rem;
            width: 100%;
          }
          
          /* ===== CARDS ===== */
          .dashboard-card {
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            border-radius: 20px;
            padding: 1.8rem 2.1rem;
            width: 100%;
            max-width: 500px;
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
            transition: var(--transition);
            position: relative;
            overflow: hidden;
            border: 1px solid rgba(255, 255, 255, 0.3);

            display: flex;
            flex-direction: column;
            justify-content: flex-start;
            gap: 1.2rem;
            height: auto;
            min-height: 0;
          }
          
          .dashboard-card:hover {
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
          }
          
          .dashboard-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
          }
          
          .user-dashboard::before {
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
          }
          
          .designer-dashboard::before {
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
          }
          
          .card-header {
            display: flex;
            align-items: center;
            margin-bottom: 0.8rem;
          }
          
          .card-icon {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 1rem;
            font-size: 1.8rem;
            color: white;
          }
          
          .user-dashboard .card-icon {
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
          }
          
          .designer-dashboard .card-icon {
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
          }
          
          .card-title {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--dark-color);
          }
          
          .card-subtitle {
            color: var(--primary-color);
            font-size: 1rem;
            margin-bottom: 0.6rem;
            font-style: italic;
          }
          
          .features {
            list-style: none;
            margin-bottom: 0.8rem;
          }
          
          .features li {
            padding: 0.55rem 0;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            display: flex;
            align-items: center;
          }
          
          .features li:last-child {
            border-bottom: none;
          }
          
          .features li i {
            margin-right: 10px;
            color: var(--secondary-color);
            font-size: 0.9rem;
          }

          .btn {
            display: inline-block;
            padding: 0.9rem 1.8rem;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 1.05rem;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-align: center;
            text-transform: uppercase;
            text-decoration: none;
            box-shadow: 0 5px 15px rgba(199, 146, 43, 0.4);
            width: 100%;
            position: relative;
            overflow: hidden;
            margin-top: 0.3rem;
          }
          
          .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.6);
          }
          
          .user-dashboard .btn {
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
            box-shadow: 0 5px 15px rgba(138, 109, 59, 0.4);
          }
          
          .user-dashboard .btn:hover {
            box-shadow: 0 8px 20px rgba(138, 109, 59, 0.6);
          }
          
          .designer-dashboard .btn {
            background: linear-gradient(45deg, var(--dark-color), var(--primary-color));
            box-shadow: 0 5px 15px rgba(58, 44, 26, 0.4);
          }
          
          .designer-dashboard .btn:hover {
            box-shadow: 0 8px 20px rgba(58, 44, 26, 0.6);
          }
          
          .floating-elements {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            z-index: -1;
            pointer-events: none;
          }
          
          .floating-element {
            position: absolute;
            width: 40px;
            height: 40px;
            background-size: contain;
            background-repeat: no-repeat;
            opacity: 0.7;
          }
          
          .element-1 {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%237a4b2b"><path d="M21 9V7c0-1.65-1.35-3-3-3H6C4.35 4 3 5.35 3 7v2c-1.65 0-3 1.35-3 3v5c0 1.65 1.35 3 3 3h18c1.65 0 3-1.35 3-3v-5c0-1.65-1.35-3-3-3zM5 7c0-.55.45-1 1-1h12c.55 0 1 .45 1 1v2.78c-.61.55-1 1.34-1 2.22v2H6v-2c0-.88-.39-1.67-1-2.22V7zm17 10c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1v-5c0-.55.45-1 1-1s1 .45 1 1v4h16v-4c0-.55.45-1 1-1s1 .45 1 1v5z"/></svg>');
            top: 20%;
            left: 5%;
            animation: float 15s infinite ease-in-out;
          }
          
          .element-2 {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23c7922b"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm0 16c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7z"/><circle cx="12" cy="12" r="2.5"/></svg>');
            top: 70%;
            right: 10%;
            animation: float 12s infinite ease-in-out reverse;
          }
          
          .element-3 {
            background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%238a6d3b"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>');
            top: 40%;
            right: 5%;
            animation: float 18s infinite ease-in-out;
          }
          
          @keyframes float {
            0%, 100% {
              transform: translateY(0) rotate(0deg);
            }
            50% {
              transform: translateY(-20px) rotate(10deg);
            }
          }
          
          footer {
            margin-top: 3rem;
            text-align: center;
            color: var(--primary-color);
            font-size: 0.9rem;
            padding: 1rem;
          }
          
          @media (max-width: 768px) {
            .dashboard-container {
              flex-direction: column;
              align-items: center;
            }
            .dashboard-card {
              padding: 1.6rem 1.7rem;
            }
            header.dashboard-header h1 {
              font-size: 2.2rem;
            }
          }

          /* SHOW FOOTER + BG FIXES */
          footer {
            background: transparent !important;
            color: #3a2c1a !important;
            font-weight: 600;
          }

          body {
            background: none !important;
          }

          .background-container {
            z-index: -1 !important;
          }

          .bg-image {
            display: block !important;
            opacity: 0.3 !important;
          }

          .overlay {
            display: block !important;
            opacity: 0.9 !important;
          }
        `}),r.jsxs("div",{className:"background-container",children:[r.jsx("div",{className:"bg-image bg-1"}),r.jsx("div",{className:"overlay"})]}),r.jsxs("div",{className:"floating-elements",children:[r.jsx("div",{className:"floating-element element-1"}),r.jsx("div",{className:"floating-element element-2"}),r.jsx("div",{className:"floating-element element-3"})]}),r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"logo",children:[r.jsx("i",{className:"fas fa-home"}),"Casa",r.jsx("span",{children:"Verse"})]}),r.jsxs("header",{className:"dashboard-header",children:[r.jsx("h1",{children:"Choose Your Dashboard"}),r.jsx("p",{className:"subtitle",children:"Select the dashboard that fits your role and start your interior design journey"})]}),r.jsxs("div",{className:"dashboard-container",children:[r.jsxs("div",{className:"dashboard-card user-dashboard",children:[r.jsxs("div",{className:"card-header",children:[r.jsx("div",{className:"card-icon",children:r.jsx("i",{className:"fas fa-home"})}),r.jsx("h2",{className:"card-title",children:"User Dashboard"})]}),r.jsx("p",{className:"card-subtitle",children:"For homeowners and design enthusiasts"}),r.jsxs("ul",{className:"features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Browse curated interior design ideas"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Estimate your project budget with AI tools"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Connect with professional designers"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Save and organize your favorite designs"]})]}),r.jsx("button",{className:"btn user-btn",onClick:()=>n("login"),children:"ENTER USER DASHBOARD"})]}),r.jsxs("div",{className:"dashboard-card designer-dashboard",children:[r.jsxs("div",{className:"card-header",children:[r.jsx("div",{className:"card-icon",children:r.jsx("i",{className:"fas fa-pencil-alt"})}),r.jsx("h2",{className:"card-title",children:"Designer Dashboard"})]}),r.jsx("p",{className:"card-subtitle",children:"For interior designers and architects"}),r.jsxs("ul",{className:"features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Showcase your portfolio and projects"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Manage client inquiries and projects"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Track analytics and engagement"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check"})," Build your design brand"]})]}),r.jsx("button",{className:"btn designer-btn",onClick:()=>n("designer-login"),children:"ENTER DESIGNER DASHBOARD"})]})]}),r.jsx("footer",{children:r.jsx("p",{children:"© 2025 CasaVerse. All rights reserved. | Transforming spaces, inspiring lives."})})]})]})),a2=({setCurrentPage:n})=>{const[t,a]=A.useState("signup"),[s,l]=A.useState({name:"",email:"",specialty:"",password:"",confirmPassword:""}),[c,u]=A.useState({email:"",password:""}),[h,f]=A.useState(""),[p,x]=A.useState({}),[b,y]=A.useState(0),[j,S]=A.useState(!1),[w,_]=A.useState(""),k=Z=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Z),M=Z=>/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(Z),D=Z=>Z.length===0?0:Z.length<6?1:Z.length<8?2:M(Z)?3:2,U=Z=>{const ne=D(Z);y(ne)},L=(Z,ne)=>{x(E=>({...E,[Z]:ne}))},X=Z=>{x(ne=>({...ne,[Z]:""}))},V=()=>{x({})},W=Z=>{a(Z),S(!1),V(),Z==="signup"?l({name:"",email:"",specialty:"",password:"",confirmPassword:""}):Z==="login"?u({email:"",password:""}):Z==="forgot"&&f("")},K=Z=>{const{name:ne,value:E}=Z.target;l(P=>({...P,[ne]:E})),ne==="password"&&U(E),X(ne)},ie=Z=>{const{name:ne,value:E}=Z.target;switch(ne){case"name":E.trim().length<2&&L("name","Name must be at least 2 characters");break;case"email":k(E)||L("email","Please enter a valid email address");break;case"specialty":E===""&&L("specialty","Please select your design specialty");break;case"password":M(E)||L("password","Password must be at least 8 characters with uppercase, lowercase, and number");break;case"confirmPassword":E!==s.password&&L("confirmPassword","Passwords do not match");break}},Q=Z=>{Z.preventDefault();let ne=!0;s.name.trim().length<2&&(L("name","Name must be at least 2 characters"),ne=!1),k(s.email)||(L("email","Please enter a valid email address"),ne=!1),s.specialty===""&&(L("specialty","Please select your design specialty"),ne=!1),M(s.password)||(L("password","Password must be at least 8 characters with uppercase, lowercase, and number"),ne=!1),s.confirmPassword!==s.password&&(L("confirmPassword","Passwords do not match"),ne=!1),document.getElementById("agree-terms").checked||(L("terms","You must agree to the terms and conditions"),ne=!1),ne&&(console.log("Signup attempt:",s),_("Your designer account has been created successfully! Welcome to CasaVerse."),S(!0),a("success"))},J=Z=>{const{name:ne,value:E}=Z.target;u(P=>({...P,[ne]:E})),X(ne)},me=Z=>{Z.preventDefault();let ne=!0;k(c.email)||(L("login-email","Please enter a valid email address"),ne=!1),c.password.length===0&&(L("login-password","Please enter your password"),ne=!1),ne&&(console.log("Login attempt:",c),_("Login successful! Redirecting to your designer dashboard..."),S(!0),a("success"),setTimeout(()=>{n("designer-dashboard")},2e3))},ke=Z=>{if(Z.preventDefault(),!k(h)){L("forgot-email","Please enter a valid email address");return}console.log("Password reset requested for:",h),_("Password reset link sent to your email!"),S(!0),a("success")},de=()=>{n("dashboard")},B=Z=>{alert(`${Z} login would be implemented here`)},I=()=>b===0?"":b===1?"strength-weak":b===2?"strength-medium":"strength-strong",ae=w.includes("Login successful");return r.jsxs("div",{children:[r.jsx("style",{children:`
        :root {
          --primary-color: #7a4b2b;
          --secondary-color: #c7922b;
          --accent-color: #8a6d3b;
          --dark-color: #3a2c1a;
          --light-color: #f9f5f0;
          --text-color: #333;
          --white: #ffffff;
          --error-color: #e74c3c;
          --success-color: #27ae60;
        }
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
          background: var(--light-color);
          color: var(--text-color);
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow-x: hidden;
        }
        
        .container {
          display: flex;
          width: 100%;
          max-width: 1200px;
          min-height: 700px;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
          margin: 2rem;
        }
        
        .designer-side {
          flex: 1;
          background: url('https://i.pinimg.com/736x/db/95/21/db95211d87e3c41c8fd996c470d9aff1.jpg');
          background-size: cover;
          background-position: center;
          color: white;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        
        .designer-side::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.4);
        }
        
        .logo {
          display: flex;
          align-items: center;
          margin-bottom: 2rem;
          font-size: 1.8rem;
          font-weight: 700;
          z-index: 1;
        }
        
        .logo i {
          margin-right: 10px;
          color: var(--secondary-color);
        }
        
        .logo span {
          color: var(--secondary-color);
        }
        
        .designer-side h1 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          z-index: 1;
        }
        
        .designer-side p {
          font-size: 1.1rem;
          margin-bottom: 2rem;
          opacity: 0.9;
          z-index: 1;
        }
        
        .features {
          list-style: none;
          margin-top: 2rem;
          z-index: 1;
        }
        
        .features li {
          padding: 0.8rem 0;
          display: flex;
          align-items: center;
        }
        
        .features li i {
          margin-right: 10px;
          color: var(--secondary-color);
          font-size: 1.2rem;
        }
        
        .auth-side {
          flex: 1;
          padding: 3rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }
        
        .form-container {
          width: 100%;
          max-width: 400px;
          margin: 0 auto;
        }
        
        .form-toggle {
          display: flex;
          margin-bottom: 2rem;
          background: rgba(122, 75, 43, 0.1);
          border-radius: 50px;
          padding: 5px;
        }
        
        .toggle-btn {
          flex: 1;
          padding: 0.8rem 1rem;
          text-align: center;
          background: transparent;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          color: var(--primary-color);
        }
        
        .toggle-btn.active {
          background: var(--primary-color);
          color: white;
        }
        
        .form-title {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          color: var(--dark-color);
          text-align: center;
        }
        
        .social-login {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        
        .social-btn {
          flex: 1;
          padding: 0.8rem;
          border: 1px solid rgba(122, 75, 43, 0.2);
          border-radius: 10px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          cursor: pointer;
          font-weight: 500;
        }
        
        .divider {
          text-align: center;
          margin: 1.5rem 0;
          position: relative;
          color: var(--accent-color);
        }
        
        .divider::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 0;
          width: 45%;
          height: 1px;
          background: rgba(122, 75, 43, 0.2);
        }
        
        .divider::after {
          content: '';
          position: absolute;
          top: 50%;
          right: 0;
          width: 45%;
          height: 1px;
          background: rgba(122, 75, 43, 0.2);
        }
        
        .form-group {
          margin-bottom: 1.5rem;
          position: relative;
        }
        
        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--dark-color);
        }
        
        .input-with-icon {
          position: relative;
        }
        
        .form-input {
          width: 100%;
          padding: 1rem 1rem 1rem 3rem;
          border: 1px solid rgba(122, 75, 43, 0.2);
          border-radius: 10px;
          font-size: 1rem;
          background: white;
        }
        
        .form-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }
        
        .form-input.error {
          border-color: var(--error-color);
        }
        
        .form-input.success {
          border-color: var(--success-color);
        }
        
        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--accent-color);
        }
        
        .error-message {
          color: var(--error-color);
          font-size: 0.8rem;
          margin-top: 0.3rem;
        }
        
        .checkbox-group {
          display: flex;
          align-items: center;
          margin-bottom: 1.5rem;
        }
        
        .checkbox-group input {
          margin-right: 0.5rem;
        }
        
        .checkbox-group label {
          font-size: 0.9rem;
          color: var(--primary-color);
        }
        
        .checkbox-group label a {
          color: var(--secondary-color);
          text-decoration: none;
        }
        
        .forgot-password {
          text-align: right;
          margin-bottom: 1.5rem;
        }
        
        .forgot-password a {
          color: var(--primary-color);
          text-decoration: none;
          font-size: 0.9rem;
        }
        
        .submit-btn {
          width: 100%;
          padding: 1rem;
          background: var(--primary-color);
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
        }
        
        .submit-btn:disabled {
          background: #cccccc;
          cursor: not-allowed;
        }
        
        .form-footer {
          text-align: center;
          margin-top: 2rem;
          color: var(--primary-color);
        }
        
        .form-footer a {
          color: var(--secondary-color);
          text-decoration: none;
          font-weight: 600;
        }
        
        .form-page {
          display: none;
        }
        
        .form-page.active {
          display: block;
        }
        
        /* SUCCESS STATE – nicer UI/UX */
        .success-message {
          display: none;
          text-align: center;
          padding: 2.5rem 2rem;
          border-radius: 20px;
          margin-top: 1rem;
          background: linear-gradient(135deg, #fdf7f0, #f2e1ce);
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.08);
          position: relative;
          overflow: hidden;
          animation: popIn 0.45s ease-out;
        }
        
        .success-message::before {
          content: '';
          position: absolute;
          width: 180%;
          height: 180%;
          top: -40%;
          left: -40%;
          background: radial-gradient(circle at top, rgba(199,146,43,0.25), transparent 55%);
          opacity: 0.8;
          pointer-events: none;
        }
        
        .success-message.active {
          display: block;
        }
        
        .success-message i {
          font-size: 3rem;
          color: var(--secondary-color);
          margin-bottom: 1rem;
          z-index: 1;
          position: relative;
        }
        
        .success-message h3 {
          margin-bottom: 0.3rem;
          color: var(--dark-color);
          position: relative;
          z-index: 1;
        }
        
        .success-main-text {
          margin-bottom: 0.5rem;
          color: var(--primary-color);
          font-size: 0.95rem;
          position: relative;
          z-index: 1;
        }
        
        .success-subtext {
          font-size: 0.85rem;
          margin-bottom: 1.2rem;
          opacity: 0.8;
          position: relative;
          z-index: 1;
        }
        
        .loading-bar {
          width: 100%;
          height: 4px;
          border-radius: 999px;
          background: rgba(122, 75, 43, 0.15);
          overflow: hidden;
          margin-top: 0.5rem;
          position: relative;
          z-index: 1;
        }
        
        .loading-bar-inner {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, var(--secondary-color), var(--primary-color));
          animation: loadingProgress 2s forwards;
        }
        
        @keyframes loadingProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
        
        @keyframes popIn {
          0% {
            opacity: 0;
            transform: translateY(10px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        .password-strength {
          margin-top: 0.5rem;
          height: 4px;
          border-radius: 2px;
          background: #e0e0e0;
          overflow: hidden;
        }
        
        .strength-bar {
          height: 100%;
          width: 0%;
          transition: width 0.3s;
        }
        
        .strength-weak {
          background: var(--error-color);
          width: 33%;
        }
        
        .strength-medium {
          background: #f39c12;
          width: 66%;
        }
        
        .strength-strong {
          background: var(--success-color);
          width: 100%;
        }
        
        @media (max-width: 900px) {
          .container {
            flex-direction: column;
            margin: 1rem;
          }
          .designer-side {
            padding: 2rem;
          }
          .auth-side {
            padding: 2rem;
          }
        }
        
        @media (max-width: 480px) {
          .social-login {
            flex-direction: column;
          }
          .designer-side h1 {
            font-size: 2rem;
          }
        }
      `}),r.jsxs("div",{className:"container",children:[r.jsxs("div",{className:"designer-side",children:[r.jsxs("div",{className:"logo",children:[r.jsx("i",{className:"fas fa-home"}),"Casa ",r.jsx("span",{children:"Verse"})]}),r.jsx("h1",{children:"Designer Portal"}),r.jsx("p",{children:"Join our exclusive community of professional interior designers and architects. Showcase your portfolio, connect with premium clients, and grow your design business."}),r.jsxs("ul",{className:"features",children:[r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check-circle"})," Showcase your portfolio to thousands of potential clients"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check-circle"})," Manage projects and client communications in one place"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check-circle"})," Get discovered through our premium designer directory"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check-circle"})," Access exclusive design resources and tools"]}),r.jsxs("li",{children:[r.jsx("i",{className:"fas fa-check-circle"})," Receive premium project leads matching your expertise"]})]})]}),r.jsx("div",{className:"auth-side",children:r.jsxs("div",{className:"form-container",children:[r.jsxs("div",{className:"form-toggle",children:[r.jsx("button",{className:`toggle-btn ${t==="signup"?"active":""}`,onClick:()=>W("signup"),children:"Sign Up"}),r.jsx("button",{className:`toggle-btn ${t==="login"?"active":""}`,onClick:()=>W("login"),children:"Login"})]}),t==="signup"&&r.jsxs("div",{className:"form-page active",children:[r.jsx("h2",{className:"form-title",children:"Join CasaVerse"}),r.jsxs("div",{className:"social-login",children:[r.jsxs("button",{className:"social-btn",onClick:()=>B("Google"),children:[r.jsx("i",{className:"fab fa-google"})," Google"]}),r.jsxs("button",{className:"social-btn",onClick:()=>B("LinkedIn"),children:[r.jsx("i",{className:"fab fa-linkedin-in"})," LinkedIn"]})]}),r.jsx("div",{className:"divider",children:"or sign up with email"}),r.jsxs("form",{onSubmit:Q,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"signup-name",children:"Full Name"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-user input-icon"}),r.jsx("input",{type:"text",id:"signup-name",name:"name",className:`form-input ${p.name?"error":""}`,placeholder:"Your full name",value:s.name,onChange:K,onBlur:ie,required:!0})]}),p.name&&r.jsx("div",{className:"error-message",children:p.name})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"signup-email",children:"Email Address"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-envelope input-icon"}),r.jsx("input",{type:"email",id:"signup-email",name:"email",className:`form-input ${p.email?"error":""}`,placeholder:"your@email.com",value:s.email,onChange:K,onBlur:ie,required:!0})]}),p.email&&r.jsx("div",{className:"error-message",children:p.email})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"signup-specialty",children:"Design Specialty"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-pencil-ruler input-icon"}),r.jsxs("select",{id:"signup-specialty",name:"specialty",className:`form-input ${p.specialty?"error":""}`,value:s.specialty,onChange:K,onBlur:ie,required:!0,children:[r.jsx("option",{value:"",children:"Select your specialty"}),r.jsx("option",{value:"residential",children:"Residential Interior Design"}),r.jsx("option",{value:"commercial",children:"Commercial Interior Design"}),r.jsx("option",{value:"hospitality",children:"Hospitality Design"}),r.jsx("option",{value:"office",children:"Office Design"}),r.jsx("option",{value:"sustainable",children:"Sustainable Design"}),r.jsx("option",{value:"other",children:"Other"})]})]}),p.specialty&&r.jsx("div",{className:"error-message",children:p.specialty})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"signup-password",children:"Password"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-lock input-icon"}),r.jsx("input",{type:"password",id:"signup-password",name:"password",className:`form-input ${p.password?"error":""}`,placeholder:"Create a password",value:s.password,onChange:K,onBlur:ie,required:!0})]}),r.jsx("div",{className:"password-strength",children:r.jsx("div",{className:`strength-bar ${I()}`})}),p.password&&r.jsx("div",{className:"error-message",children:p.password})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"signup-confirm",children:"Confirm Password"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-lock input-icon"}),r.jsx("input",{type:"password",id:"signup-confirm",name:"confirmPassword",className:`form-input ${p.confirmPassword?"error":""}`,placeholder:"Confirm your password",value:s.confirmPassword,onChange:K,onBlur:ie,required:!0})]}),p.confirmPassword&&r.jsx("div",{className:"error-message",children:p.confirmPassword})]}),r.jsxs("div",{className:"checkbox-group",children:[r.jsx("input",{type:"checkbox",id:"agree-terms"}),r.jsxs("label",{htmlFor:"agree-terms",children:["I agree to the ",r.jsx("a",{href:"#",children:"Terms of Service"})," and ",r.jsx("a",{href:"#",children:"Privacy Policy"})]})]}),p.terms&&r.jsx("div",{className:"error-message",children:p.terms}),r.jsx("button",{type:"submit",className:"submit-btn",children:"Create Designer Account"})]}),r.jsxs("div",{className:"form-footer",children:["Already have an account? ",r.jsx("a",{href:"#",onClick:Z=>{Z.preventDefault(),W("login")},children:"Login here"})]})]}),t==="login"&&r.jsxs("div",{className:"form-page active",children:[r.jsx("h2",{className:"form-title",children:"Welcome Back"}),r.jsxs("div",{className:"social-login",children:[r.jsxs("button",{className:"social-btn",onClick:()=>B("Google"),children:[r.jsx("i",{className:"fab fa-google"})," Google"]}),r.jsxs("button",{className:"social-btn",onClick:()=>B("LinkedIn"),children:[r.jsx("i",{className:"fab fa-linkedin-in"})," LinkedIn"]})]}),r.jsx("div",{className:"divider",children:"or continue with email"}),r.jsxs("form",{onSubmit:me,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"login-email",children:"Email Address"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-envelope input-icon"}),r.jsx("input",{type:"email",id:"login-email",name:"email",className:`form-input ${p["login-email"]?"error":""}`,placeholder:"your@email.com",value:c.email,onChange:J,required:!0})]}),p["login-email"]&&r.jsx("div",{className:"error-message",children:p["login-email"]})]}),r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"login-password",children:"Password"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-lock input-icon"}),r.jsx("input",{type:"password",id:"login-password",name:"password",className:`form-input ${p["login-password"]?"error":""}`,placeholder:"Your password",value:c.password,onChange:J,required:!0})]}),p["login-password"]&&r.jsx("div",{className:"error-message",children:p["login-password"]})]}),r.jsxs("div",{className:"checkbox-group",children:[r.jsx("input",{type:"checkbox",id:"remember-me"}),r.jsx("label",{htmlFor:"remember-me",children:"Remember me"})]}),r.jsx("div",{className:"forgot-password",children:r.jsx("a",{href:"#",onClick:Z=>{Z.preventDefault(),W("forgot")},children:"Forgot your password?"})}),r.jsx("button",{type:"submit",className:"submit-btn",children:"Login to Dashboard"})]}),r.jsxs("div",{className:"form-footer",children:["Don't have an account? ",r.jsx("a",{href:"#",onClick:Z=>{Z.preventDefault(),W("signup")},children:"Sign up here"})]})]}),t==="forgot"&&r.jsxs("div",{className:"form-page active",children:[r.jsx("h2",{className:"form-title",children:"Reset Password"}),r.jsx("p",{style:{textAlign:"center",marginBottom:"1.5rem",color:"var(--primary-color)"},children:"Enter your email address and we'll send you a link to reset your password."}),r.jsxs("form",{onSubmit:ke,children:[r.jsxs("div",{className:"form-group",children:[r.jsx("label",{className:"form-label",htmlFor:"forgot-email",children:"Email Address"}),r.jsxs("div",{className:"input-with-icon",children:[r.jsx("i",{className:"fas fa-envelope input-icon"}),r.jsx("input",{type:"email",id:"forgot-email",className:`form-input ${p["forgot-email"]?"error":""}`,placeholder:"your@email.com",value:h,onChange:Z=>f(Z.target.value),required:!0})]}),p["forgot-email"]&&r.jsx("div",{className:"error-message",children:p["forgot-email"]})]}),r.jsx("button",{type:"submit",className:"submit-btn",children:"Send Reset Link"})]}),r.jsxs("div",{className:"form-footer",children:["Remember your password? ",r.jsx("a",{href:"#",onClick:Z=>{Z.preventDefault(),W("login")},children:"Back to login"})]})]}),j&&r.jsxs("div",{className:"success-message active",children:[r.jsx("i",{className:"fas fa-check-circle"}),r.jsx("h3",{children:ae?"Welcome back, Designer!":"Success!"}),r.jsx("p",{className:"success-main-text",children:w}),ae&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"success-subtext",children:"Setting up your designer workspace..."}),r.jsx("div",{className:"loading-bar",children:r.jsx("div",{className:"loading-bar-inner"})})]}),!ae&&r.jsx("button",{className:"submit-btn",onClick:de,style:{marginTop:"1rem"},children:"Continue to Dashboard"})]})]})})]})]})};/*!
 * @kurkle/color v0.3.4
 * https://github.com/kurkle/color#readme
 * (c) 2024 Jukka Kurkela
 * Released under the MIT License
 */function ho(n){return n+.5|0}const ha=(n,t,a)=>Math.max(Math.min(n,a),t);function Gs(n){return ha(ho(n*2.55),0,255)}function ga(n){return ha(ho(n*255),0,255)}function Ti(n){return ha(ho(n/2.55)/100,0,1)}function ig(n){return ha(ho(n*100),0,100)}const Zt={0:0,1:1,2:2,3:3,4:4,5:5,6:6,7:7,8:8,9:9,A:10,B:11,C:12,D:13,E:14,F:15,a:10,b:11,c:12,d:13,e:14,f:15},au=[..."0123456789ABCDEF"],n2=n=>au[n&15],s2=n=>au[(n&240)>>4]+au[n&15],Dl=n=>(n&240)>>4===(n&15),o2=n=>Dl(n.r)&&Dl(n.g)&&Dl(n.b)&&Dl(n.a);function l2(n){var t=n.length,a;return n[0]==="#"&&(t===4||t===5?a={r:255&Zt[n[1]]*17,g:255&Zt[n[2]]*17,b:255&Zt[n[3]]*17,a:t===5?Zt[n[4]]*17:255}:(t===7||t===9)&&(a={r:Zt[n[1]]<<4|Zt[n[2]],g:Zt[n[3]]<<4|Zt[n[4]],b:Zt[n[5]]<<4|Zt[n[6]],a:t===9?Zt[n[7]]<<4|Zt[n[8]]:255})),a}const r2=(n,t)=>n<255?t(n):"";function c2(n){var t=o2(n)?n2:s2;return n?"#"+t(n.r)+t(n.g)+t(n.b)+r2(n.a,t):void 0}const d2=/^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/;function q0(n,t,a){const s=t*Math.min(a,1-a),l=(c,u=(c+n/30)%12)=>a-s*Math.max(Math.min(u-3,9-u,1),-1);return[l(0),l(8),l(4)]}function u2(n,t,a){const s=(l,c=(l+n/60)%6)=>a-a*t*Math.max(Math.min(c,4-c,1),0);return[s(5),s(3),s(1)]}function h2(n,t,a){const s=q0(n,1,.5);let l;for(t+a>1&&(l=1/(t+a),t*=l,a*=l),l=0;l<3;l++)s[l]*=1-t-a,s[l]+=t;return s}function f2(n,t,a,s,l){return n===l?(t-a)/s+(t<a?6:0):t===l?(a-n)/s+2:(n-t)/s+4}function ju(n){const a=n.r/255,s=n.g/255,l=n.b/255,c=Math.max(a,s,l),u=Math.min(a,s,l),h=(c+u)/2;let f,p,x;return c!==u&&(x=c-u,p=h>.5?x/(2-c-u):x/(c+u),f=f2(a,s,l,x,c),f=f*60+.5),[f|0,p||0,h]}function wu(n,t,a,s){return(Array.isArray(t)?n(t[0],t[1],t[2]):n(t,a,s)).map(ga)}function Nu(n,t,a){return wu(q0,n,t,a)}function m2(n,t,a){return wu(h2,n,t,a)}function p2(n,t,a){return wu(u2,n,t,a)}function V0(n){return(n%360+360)%360}function g2(n){const t=d2.exec(n);let a=255,s;if(!t)return;t[5]!==s&&(a=t[6]?Gs(+t[5]):ga(+t[5]));const l=V0(+t[2]),c=+t[3]/100,u=+t[4]/100;return t[1]==="hwb"?s=m2(l,c,u):t[1]==="hsv"?s=p2(l,c,u):s=Nu(l,c,u),{r:s[0],g:s[1],b:s[2],a}}function x2(n,t){var a=ju(n);a[0]=V0(a[0]+t),a=Nu(a),n.r=a[0],n.g=a[1],n.b=a[2]}function b2(n){if(!n)return;const t=ju(n),a=t[0],s=ig(t[1]),l=ig(t[2]);return n.a<255?`hsla(${a}, ${s}%, ${l}%, ${Ti(n.a)})`:`hsl(${a}, ${s}%, ${l}%)`}const ag={x:"dark",Z:"light",Y:"re",X:"blu",W:"gr",V:"medium",U:"slate",A:"ee",T:"ol",S:"or",B:"ra",C:"lateg",D:"ights",R:"in",Q:"turquois",E:"hi",P:"ro",O:"al",N:"le",M:"de",L:"yello",F:"en",K:"ch",G:"arks",H:"ea",I:"ightg",J:"wh"},ng={OiceXe:"f0f8ff",antiquewEte:"faebd7",aqua:"ffff",aquamarRe:"7fffd4",azuY:"f0ffff",beige:"f5f5dc",bisque:"ffe4c4",black:"0",blanKedOmond:"ffebcd",Xe:"ff",XeviTet:"8a2be2",bPwn:"a52a2a",burlywood:"deb887",caMtXe:"5f9ea0",KartYuse:"7fff00",KocTate:"d2691e",cSO:"ff7f50",cSnflowerXe:"6495ed",cSnsilk:"fff8dc",crimson:"dc143c",cyan:"ffff",xXe:"8b",xcyan:"8b8b",xgTMnPd:"b8860b",xWay:"a9a9a9",xgYF:"6400",xgYy:"a9a9a9",xkhaki:"bdb76b",xmagFta:"8b008b",xTivegYF:"556b2f",xSange:"ff8c00",xScEd:"9932cc",xYd:"8b0000",xsOmon:"e9967a",xsHgYF:"8fbc8f",xUXe:"483d8b",xUWay:"2f4f4f",xUgYy:"2f4f4f",xQe:"ced1",xviTet:"9400d3",dAppRk:"ff1493",dApskyXe:"bfff",dimWay:"696969",dimgYy:"696969",dodgerXe:"1e90ff",fiYbrick:"b22222",flSOwEte:"fffaf0",foYstWAn:"228b22",fuKsia:"ff00ff",gaRsbSo:"dcdcdc",ghostwEte:"f8f8ff",gTd:"ffd700",gTMnPd:"daa520",Way:"808080",gYF:"8000",gYFLw:"adff2f",gYy:"808080",honeyMw:"f0fff0",hotpRk:"ff69b4",RdianYd:"cd5c5c",Rdigo:"4b0082",ivSy:"fffff0",khaki:"f0e68c",lavFMr:"e6e6fa",lavFMrXsh:"fff0f5",lawngYF:"7cfc00",NmoncEffon:"fffacd",ZXe:"add8e6",ZcSO:"f08080",Zcyan:"e0ffff",ZgTMnPdLw:"fafad2",ZWay:"d3d3d3",ZgYF:"90ee90",ZgYy:"d3d3d3",ZpRk:"ffb6c1",ZsOmon:"ffa07a",ZsHgYF:"20b2aa",ZskyXe:"87cefa",ZUWay:"778899",ZUgYy:"778899",ZstAlXe:"b0c4de",ZLw:"ffffe0",lime:"ff00",limegYF:"32cd32",lRF:"faf0e6",magFta:"ff00ff",maPon:"800000",VaquamarRe:"66cdaa",VXe:"cd",VScEd:"ba55d3",VpurpN:"9370db",VsHgYF:"3cb371",VUXe:"7b68ee",VsprRggYF:"fa9a",VQe:"48d1cc",VviTetYd:"c71585",midnightXe:"191970",mRtcYam:"f5fffa",mistyPse:"ffe4e1",moccasR:"ffe4b5",navajowEte:"ffdead",navy:"80",Tdlace:"fdf5e6",Tive:"808000",TivedBb:"6b8e23",Sange:"ffa500",SangeYd:"ff4500",ScEd:"da70d6",pOegTMnPd:"eee8aa",pOegYF:"98fb98",pOeQe:"afeeee",pOeviTetYd:"db7093",papayawEp:"ffefd5",pHKpuff:"ffdab9",peru:"cd853f",pRk:"ffc0cb",plum:"dda0dd",powMrXe:"b0e0e6",purpN:"800080",YbeccapurpN:"663399",Yd:"ff0000",Psybrown:"bc8f8f",PyOXe:"4169e1",saddNbPwn:"8b4513",sOmon:"fa8072",sandybPwn:"f4a460",sHgYF:"2e8b57",sHshell:"fff5ee",siFna:"a0522d",silver:"c0c0c0",skyXe:"87ceeb",UXe:"6a5acd",UWay:"708090",UgYy:"708090",snow:"fffafa",sprRggYF:"ff7f",stAlXe:"4682b4",tan:"d2b48c",teO:"8080",tEstN:"d8bfd8",tomato:"ff6347",Qe:"40e0d0",viTet:"ee82ee",JHt:"f5deb3",wEte:"ffffff",wEtesmoke:"f5f5f5",Lw:"ffff00",LwgYF:"9acd32"};function v2(){const n={},t=Object.keys(ng),a=Object.keys(ag);let s,l,c,u,h;for(s=0;s<t.length;s++){for(u=h=t[s],l=0;l<a.length;l++)c=a[l],h=h.replace(c,ag[c]);c=parseInt(ng[u],16),n[h]=[c>>16&255,c>>8&255,c&255]}return n}let Ol;function y2(n){Ol||(Ol=v2(),Ol.transparent=[0,0,0,0]);const t=Ol[n.toLowerCase()];return t&&{r:t[0],g:t[1],b:t[2],a:t.length===4?t[3]:255}}const j2=/^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/;function w2(n){const t=j2.exec(n);let a=255,s,l,c;if(t){if(t[7]!==s){const u=+t[7];a=t[8]?Gs(u):ha(u*255,0,255)}return s=+t[1],l=+t[3],c=+t[5],s=255&(t[2]?Gs(s):ha(s,0,255)),l=255&(t[4]?Gs(l):ha(l,0,255)),c=255&(t[6]?Gs(c):ha(c,0,255)),{r:s,g:l,b:c,a}}}function N2(n){return n&&(n.a<255?`rgba(${n.r}, ${n.g}, ${n.b}, ${Ti(n.a)})`:`rgb(${n.r}, ${n.g}, ${n.b})`)}const qd=n=>n<=.0031308?n*12.92:Math.pow(n,1/2.4)*1.055-.055,Ln=n=>n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4);function S2(n,t,a){const s=Ln(Ti(n.r)),l=Ln(Ti(n.g)),c=Ln(Ti(n.b));return{r:ga(qd(s+a*(Ln(Ti(t.r))-s))),g:ga(qd(l+a*(Ln(Ti(t.g))-l))),b:ga(qd(c+a*(Ln(Ti(t.b))-c))),a:n.a+a*(t.a-n.a)}}function Rl(n,t,a){if(n){let s=ju(n);s[t]=Math.max(0,Math.min(s[t]+s[t]*a,t===0?360:1)),s=Nu(s),n.r=s[0],n.g=s[1],n.b=s[2]}}function P0(n,t){return n&&Object.assign(t||{},n)}function sg(n){var t={r:0,g:0,b:0,a:255};return Array.isArray(n)?n.length>=3&&(t={r:n[0],g:n[1],b:n[2],a:255},n.length>3&&(t.a=ga(n[3]))):(t=P0(n,{r:0,g:0,b:0,a:1}),t.a=ga(t.a)),t}function _2(n){return n.charAt(0)==="r"?w2(n):g2(n)}class to{constructor(t){if(t instanceof to)return t;const a=typeof t;let s;a==="object"?s=sg(t):a==="string"&&(s=l2(t)||y2(t)||_2(t)),this._rgb=s,this._valid=!!s}get valid(){return this._valid}get rgb(){var t=P0(this._rgb);return t&&(t.a=Ti(t.a)),t}set rgb(t){this._rgb=sg(t)}rgbString(){return this._valid?N2(this._rgb):void 0}hexString(){return this._valid?c2(this._rgb):void 0}hslString(){return this._valid?b2(this._rgb):void 0}mix(t,a){if(t){const s=this.rgb,l=t.rgb;let c;const u=a===c?.5:a,h=2*u-1,f=s.a-l.a,p=((h*f===-1?h:(h+f)/(1+h*f))+1)/2;c=1-p,s.r=255&p*s.r+c*l.r+.5,s.g=255&p*s.g+c*l.g+.5,s.b=255&p*s.b+c*l.b+.5,s.a=u*s.a+(1-u)*l.a,this.rgb=s}return this}interpolate(t,a){return t&&(this._rgb=S2(this._rgb,t._rgb,a)),this}clone(){return new to(this.rgb)}alpha(t){return this._rgb.a=ga(t),this}clearer(t){const a=this._rgb;return a.a*=1-t,this}greyscale(){const t=this._rgb,a=ho(t.r*.3+t.g*.59+t.b*.11);return t.r=t.g=t.b=a,this}opaquer(t){const a=this._rgb;return a.a*=1+t,this}negate(){const t=this._rgb;return t.r=255-t.r,t.g=255-t.g,t.b=255-t.b,this}lighten(t){return Rl(this._rgb,2,t),this}darken(t){return Rl(this._rgb,2,-t),this}saturate(t){return Rl(this._rgb,1,t),this}desaturate(t){return Rl(this._rgb,1,-t),this}rotate(t){return x2(this._rgb,t),this}}/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */function Ei(){}const k2=(()=>{let n=0;return()=>n++})();function be(n){return n==null}function Pe(n){if(Array.isArray&&Array.isArray(n))return!0;const t=Object.prototype.toString.call(n);return t.slice(0,7)==="[object"&&t.slice(-6)==="Array]"}function je(n){return n!==null&&Object.prototype.toString.call(n)==="[object Object]"}function Qe(n){return(typeof n=="number"||n instanceof Number)&&isFinite(+n)}function Yt(n,t){return Qe(n)?n:t}function he(n,t){return typeof n>"u"?t:n}const C2=(n,t)=>typeof n=="string"&&n.endsWith("%")?parseFloat(n)/100:+n/t,F0=(n,t)=>typeof n=="string"&&n.endsWith("%")?parseFloat(n)/100*t:+n;function He(n,t,a){if(n&&typeof n.call=="function")return n.apply(a,t)}function Ae(n,t,a,s){let l,c,u;if(Pe(n))for(c=n.length,l=0;l<c;l++)t.call(a,n[l],l);else if(je(n))for(u=Object.keys(n),c=u.length,l=0;l<c;l++)t.call(a,n[u[l]],u[l])}function Kl(n,t){let a,s,l,c;if(!n||!t||n.length!==t.length)return!1;for(a=0,s=n.length;a<s;++a)if(l=n[a],c=t[a],l.datasetIndex!==c.datasetIndex||l.index!==c.index)return!1;return!0}function $l(n){if(Pe(n))return n.map($l);if(je(n)){const t=Object.create(null),a=Object.keys(n),s=a.length;let l=0;for(;l<s;++l)t[a[l]]=$l(n[a[l]]);return t}return n}function X0(n){return["__proto__","prototype","constructor"].indexOf(n)===-1}function M2(n,t,a,s){if(!X0(n))return;const l=t[n],c=a[n];je(l)&&je(c)?io(l,c,s):t[n]=$l(c)}function io(n,t,a){const s=Pe(t)?t:[t],l=s.length;if(!je(n))return n;a=a||{};const c=a.merger||M2;let u;for(let h=0;h<l;++h){if(u=s[h],!je(u))continue;const f=Object.keys(u);for(let p=0,x=f.length;p<x;++p)c(f[p],n,u,a)}return n}function Zs(n,t){return io(n,t,{merger:E2})}function E2(n,t,a){if(!X0(n))return;const s=t[n],l=a[n];je(s)&&je(l)?Zs(s,l):Object.prototype.hasOwnProperty.call(t,n)||(t[n]=$l(l))}const og={"":n=>n,x:n=>n.x,y:n=>n.y};function z2(n){const t=n.split("."),a=[];let s="";for(const l of t)s+=l,s.endsWith("\\")?s=s.slice(0,-1)+".":(a.push(s),s="");return a}function A2(n){const t=z2(n);return a=>{for(const s of t){if(s==="")break;a=a&&a[s]}return a}}function xa(n,t){return(og[t]||(og[t]=A2(t)))(n)}function Su(n){return n.charAt(0).toUpperCase()+n.slice(1)}const ao=n=>typeof n<"u",ba=n=>typeof n=="function",lg=(n,t)=>{if(n.size!==t.size)return!1;for(const a of n)if(!t.has(a))return!1;return!0};function T2(n){return n.type==="mouseup"||n.type==="click"||n.type==="contextmenu"}const _e=Math.PI,qe=2*_e,D2=qe+_e,Jl=Number.POSITIVE_INFINITY,O2=_e/180,$e=_e/2,Ua=_e/4,rg=_e*2/3,fa=Math.log10,ri=Math.sign;function Ks(n,t,a){return Math.abs(n-t)<a}function cg(n){const t=Math.round(n);n=Ks(n,t,n/1e3)?t:n;const a=Math.pow(10,Math.floor(fa(n))),s=n/a;return(s<=1?1:s<=2?2:s<=5?5:10)*a}function R2(n){const t=[],a=Math.sqrt(n);let s;for(s=1;s<a;s++)n%s===0&&(t.push(s),t.push(n/s));return a===(a|0)&&t.push(a),t.sort((l,c)=>l-c).pop(),t}function L2(n){return typeof n=="symbol"||typeof n=="object"&&n!==null&&!(Symbol.toPrimitive in n||"toString"in n||"valueOf"in n)}function Un(n){return!L2(n)&&!isNaN(parseFloat(n))&&isFinite(n)}function B2(n,t){const a=Math.round(n);return a-t<=n&&a+t>=n}function G0(n,t,a){let s,l,c;for(s=0,l=n.length;s<l;s++)c=n[s][a],isNaN(c)||(t.min=Math.min(t.min,c),t.max=Math.max(t.max,c))}function ei(n){return n*(_e/180)}function _u(n){return n*(180/_e)}function dg(n){if(!Qe(n))return;let t=1,a=0;for(;Math.round(n*t)/t!==n;)t*=10,a++;return a}function W0(n,t){const a=t.x-n.x,s=t.y-n.y,l=Math.sqrt(a*a+s*s);let c=Math.atan2(s,a);return c<-.5*_e&&(c+=qe),{angle:c,distance:l}}function nu(n,t){return Math.sqrt(Math.pow(t.x-n.x,2)+Math.pow(t.y-n.y,2))}function H2(n,t){return(n-t+D2)%qe-_e}function pt(n){return(n%qe+qe)%qe}function no(n,t,a,s){const l=pt(n),c=pt(t),u=pt(a),h=pt(c-l),f=pt(u-l),p=pt(l-c),x=pt(l-u);return l===c||l===u||s&&c===u||h>f&&p<x}function lt(n,t,a){return Math.max(t,Math.min(a,n))}function Y2(n){return lt(n,-32768,32767)}function Di(n,t,a,s=1e-6){return n>=Math.min(t,a)-s&&n<=Math.max(t,a)+s}function ku(n,t,a){a=a||(u=>n[u]<t);let s=n.length-1,l=0,c;for(;s-l>1;)c=l+s>>1,a(c)?l=c:s=c;return{lo:l,hi:s}}const Oi=(n,t,a,s)=>ku(n,a,s?l=>{const c=n[l][t];return c<a||c===a&&n[l+1][t]===a}:l=>n[l][t]<a),U2=(n,t,a)=>ku(n,a,s=>n[s][t]>=a);function q2(n,t,a){let s=0,l=n.length;for(;s<l&&n[s]<t;)s++;for(;l>s&&n[l-1]>a;)l--;return s>0||l<n.length?n.slice(s,l):n}const Q0=["push","pop","shift","splice","unshift"];function V2(n,t){if(n._chartjs){n._chartjs.listeners.push(t);return}Object.defineProperty(n,"_chartjs",{configurable:!0,enumerable:!1,value:{listeners:[t]}}),Q0.forEach(a=>{const s="_onData"+Su(a),l=n[a];Object.defineProperty(n,a,{configurable:!0,enumerable:!1,value(...c){const u=l.apply(this,c);return n._chartjs.listeners.forEach(h=>{typeof h[s]=="function"&&h[s](...c)}),u}})})}function ug(n,t){const a=n._chartjs;if(!a)return;const s=a.listeners,l=s.indexOf(t);l!==-1&&s.splice(l,1),!(s.length>0)&&(Q0.forEach(c=>{delete n[c]}),delete n._chartjs)}function I0(n){const t=new Set(n);return t.size===n.length?n:Array.from(t)}const Z0=(function(){return typeof window>"u"?function(n){return n()}:window.requestAnimationFrame})();function K0(n,t){let a=[],s=!1;return function(...l){a=l,s||(s=!0,Z0.call(window,()=>{s=!1,n.apply(t,a)}))}}function P2(n,t){let a;return function(...s){return t?(clearTimeout(a),a=setTimeout(n,t,s)):n.apply(this,s),t}}const Cu=n=>n==="start"?"left":n==="end"?"right":"center",mt=(n,t,a)=>n==="start"?t:n==="end"?a:(t+a)/2,F2=(n,t,a,s)=>n===(s?"left":"right")?a:n==="center"?(t+a)/2:t;function $0(n,t,a){const s=t.length;let l=0,c=s;if(n._sorted){const{iScale:u,vScale:h,_parsed:f}=n,p=n.dataset&&n.dataset.options?n.dataset.options.spanGaps:null,x=u.axis,{min:b,max:y,minDefined:j,maxDefined:S}=u.getUserBounds();if(j){if(l=Math.min(Oi(f,x,b).lo,a?s:Oi(t,x,u.getPixelForValue(b)).lo),p){const w=f.slice(0,l+1).reverse().findIndex(_=>!be(_[h.axis]));l-=Math.max(0,w)}l=lt(l,0,s-1)}if(S){let w=Math.max(Oi(f,u.axis,y,!0).hi+1,a?0:Oi(t,x,u.getPixelForValue(y),!0).hi+1);if(p){const _=f.slice(w-1).findIndex(k=>!be(k[h.axis]));w+=Math.max(0,_)}c=lt(w,l,s)-l}else c=s-l}return{start:l,count:c}}function J0(n){const{xScale:t,yScale:a,_scaleRanges:s}=n,l={xmin:t.min,xmax:t.max,ymin:a.min,ymax:a.max};if(!s)return n._scaleRanges=l,!0;const c=s.xmin!==t.min||s.xmax!==t.max||s.ymin!==a.min||s.ymax!==a.max;return Object.assign(s,l),c}const Ll=n=>n===0||n===1,hg=(n,t,a)=>-(Math.pow(2,10*(n-=1))*Math.sin((n-t)*qe/a)),fg=(n,t,a)=>Math.pow(2,-10*n)*Math.sin((n-t)*qe/a)+1,$s={linear:n=>n,easeInQuad:n=>n*n,easeOutQuad:n=>-n*(n-2),easeInOutQuad:n=>(n/=.5)<1?.5*n*n:-.5*(--n*(n-2)-1),easeInCubic:n=>n*n*n,easeOutCubic:n=>(n-=1)*n*n+1,easeInOutCubic:n=>(n/=.5)<1?.5*n*n*n:.5*((n-=2)*n*n+2),easeInQuart:n=>n*n*n*n,easeOutQuart:n=>-((n-=1)*n*n*n-1),easeInOutQuart:n=>(n/=.5)<1?.5*n*n*n*n:-.5*((n-=2)*n*n*n-2),easeInQuint:n=>n*n*n*n*n,easeOutQuint:n=>(n-=1)*n*n*n*n+1,easeInOutQuint:n=>(n/=.5)<1?.5*n*n*n*n*n:.5*((n-=2)*n*n*n*n+2),easeInSine:n=>-Math.cos(n*$e)+1,easeOutSine:n=>Math.sin(n*$e),easeInOutSine:n=>-.5*(Math.cos(_e*n)-1),easeInExpo:n=>n===0?0:Math.pow(2,10*(n-1)),easeOutExpo:n=>n===1?1:-Math.pow(2,-10*n)+1,easeInOutExpo:n=>Ll(n)?n:n<.5?.5*Math.pow(2,10*(n*2-1)):.5*(-Math.pow(2,-10*(n*2-1))+2),easeInCirc:n=>n>=1?n:-(Math.sqrt(1-n*n)-1),easeOutCirc:n=>Math.sqrt(1-(n-=1)*n),easeInOutCirc:n=>(n/=.5)<1?-.5*(Math.sqrt(1-n*n)-1):.5*(Math.sqrt(1-(n-=2)*n)+1),easeInElastic:n=>Ll(n)?n:hg(n,.075,.3),easeOutElastic:n=>Ll(n)?n:fg(n,.075,.3),easeInOutElastic(n){return Ll(n)?n:n<.5?.5*hg(n*2,.1125,.45):.5+.5*fg(n*2-1,.1125,.45)},easeInBack(n){return n*n*((1.70158+1)*n-1.70158)},easeOutBack(n){return(n-=1)*n*((1.70158+1)*n+1.70158)+1},easeInOutBack(n){let t=1.70158;return(n/=.5)<1?.5*(n*n*(((t*=1.525)+1)*n-t)):.5*((n-=2)*n*(((t*=1.525)+1)*n+t)+2)},easeInBounce:n=>1-$s.easeOutBounce(1-n),easeOutBounce(n){return n<1/2.75?7.5625*n*n:n<2/2.75?7.5625*(n-=1.5/2.75)*n+.75:n<2.5/2.75?7.5625*(n-=2.25/2.75)*n+.9375:7.5625*(n-=2.625/2.75)*n+.984375},easeInOutBounce:n=>n<.5?$s.easeInBounce(n*2)*.5:$s.easeOutBounce(n*2-1)*.5+.5};function Mu(n){if(n&&typeof n=="object"){const t=n.toString();return t==="[object CanvasPattern]"||t==="[object CanvasGradient]"}return!1}function mg(n){return Mu(n)?n:new to(n)}function Vd(n){return Mu(n)?n:new to(n).saturate(.5).darken(.1).hexString()}const X2=["x","y","borderWidth","radius","tension"],G2=["color","borderColor","backgroundColor"];function W2(n){n.set("animation",{delay:void 0,duration:1e3,easing:"easeOutQuart",fn:void 0,from:void 0,loop:void 0,to:void 0,type:void 0}),n.describe("animation",{_fallback:!1,_indexable:!1,_scriptable:t=>t!=="onProgress"&&t!=="onComplete"&&t!=="fn"}),n.set("animations",{colors:{type:"color",properties:G2},numbers:{type:"number",properties:X2}}),n.describe("animations",{_fallback:"animation"}),n.set("transitions",{active:{animation:{duration:400}},resize:{animation:{duration:0}},show:{animations:{colors:{from:"transparent"},visible:{type:"boolean",duration:0}}},hide:{animations:{colors:{to:"transparent"},visible:{type:"boolean",easing:"linear",fn:t=>t|0}}}})}function Q2(n){n.set("layout",{autoPadding:!0,padding:{top:0,right:0,bottom:0,left:0}})}const pg=new Map;function I2(n,t){t=t||{};const a=n+JSON.stringify(t);let s=pg.get(a);return s||(s=new Intl.NumberFormat(n,t),pg.set(a,s)),s}function fo(n,t,a){return I2(t,a).format(n)}const ex={values(n){return Pe(n)?n:""+n},numeric(n,t,a){if(n===0)return"0";const s=this.chart.options.locale;let l,c=n;if(a.length>1){const p=Math.max(Math.abs(a[0].value),Math.abs(a[a.length-1].value));(p<1e-4||p>1e15)&&(l="scientific"),c=Z2(n,a)}const u=fa(Math.abs(c)),h=isNaN(u)?1:Math.max(Math.min(-1*Math.floor(u),20),0),f={notation:l,minimumFractionDigits:h,maximumFractionDigits:h};return Object.assign(f,this.options.ticks.format),fo(n,s,f)},logarithmic(n,t,a){if(n===0)return"0";const s=a[t].significand||n/Math.pow(10,Math.floor(fa(n)));return[1,2,3,5,10,15].includes(s)||t>.8*a.length?ex.numeric.call(this,n,t,a):""}};function Z2(n,t){let a=t.length>3?t[2].value-t[1].value:t[1].value-t[0].value;return Math.abs(a)>=1&&n!==Math.floor(n)&&(a=n-Math.floor(n)),a}var lr={formatters:ex};function K2(n){n.set("scale",{display:!0,offset:!1,reverse:!1,beginAtZero:!1,bounds:"ticks",clip:!0,grace:0,grid:{display:!0,lineWidth:1,drawOnChartArea:!0,drawTicks:!0,tickLength:8,tickWidth:(t,a)=>a.lineWidth,tickColor:(t,a)=>a.color,offset:!1},border:{display:!0,dash:[],dashOffset:0,width:1},title:{display:!1,text:"",padding:{top:4,bottom:4}},ticks:{minRotation:0,maxRotation:50,mirror:!1,textStrokeWidth:0,textStrokeColor:"",padding:3,display:!0,autoSkip:!0,autoSkipPadding:3,labelOffset:0,callback:lr.formatters.values,minor:{},major:{},align:"center",crossAlign:"near",showLabelBackdrop:!1,backdropColor:"rgba(255, 255, 255, 0.75)",backdropPadding:2}}),n.route("scale.ticks","color","","color"),n.route("scale.grid","color","","borderColor"),n.route("scale.border","color","","borderColor"),n.route("scale.title","color","","color"),n.describe("scale",{_fallback:!1,_scriptable:t=>!t.startsWith("before")&&!t.startsWith("after")&&t!=="callback"&&t!=="parser",_indexable:t=>t!=="borderDash"&&t!=="tickBorderDash"&&t!=="dash"}),n.describe("scales",{_fallback:"scale"}),n.describe("scale.ticks",{_scriptable:t=>t!=="backdropPadding"&&t!=="callback",_indexable:t=>t!=="backdropPadding"})}const Qa=Object.create(null),su=Object.create(null);function Js(n,t){if(!t)return n;const a=t.split(".");for(let s=0,l=a.length;s<l;++s){const c=a[s];n=n[c]||(n[c]=Object.create(null))}return n}function Pd(n,t,a){return typeof t=="string"?io(Js(n,t),a):io(Js(n,""),t)}class $2{constructor(t,a){this.animation=void 0,this.backgroundColor="rgba(0,0,0,0.1)",this.borderColor="rgba(0,0,0,0.1)",this.color="#666",this.datasets={},this.devicePixelRatio=s=>s.chart.platform.getDevicePixelRatio(),this.elements={},this.events=["mousemove","mouseout","click","touchstart","touchmove"],this.font={family:"'Helvetica Neue', 'Helvetica', 'Arial', sans-serif",size:12,style:"normal",lineHeight:1.2,weight:null},this.hover={},this.hoverBackgroundColor=(s,l)=>Vd(l.backgroundColor),this.hoverBorderColor=(s,l)=>Vd(l.borderColor),this.hoverColor=(s,l)=>Vd(l.color),this.indexAxis="x",this.interaction={mode:"nearest",intersect:!0,includeInvisible:!1},this.maintainAspectRatio=!0,this.onHover=null,this.onClick=null,this.parsing=!0,this.plugins={},this.responsive=!0,this.scale=void 0,this.scales={},this.showLine=!0,this.drawActiveElementsOnTop=!0,this.describe(t),this.apply(a)}set(t,a){return Pd(this,t,a)}get(t){return Js(this,t)}describe(t,a){return Pd(su,t,a)}override(t,a){return Pd(Qa,t,a)}route(t,a,s,l){const c=Js(this,t),u=Js(this,s),h="_"+a;Object.defineProperties(c,{[h]:{value:c[a],writable:!0},[a]:{enumerable:!0,get(){const f=this[h],p=u[l];return je(f)?Object.assign({},p,f):he(f,p)},set(f){this[h]=f}}})}apply(t){t.forEach(a=>a(this))}}var Fe=new $2({_scriptable:n=>!n.startsWith("on"),_indexable:n=>n!=="events",hover:{_fallback:"interaction"},interaction:{_scriptable:!1,_indexable:!1}},[W2,Q2,K2]);function J2(n){return!n||be(n.size)||be(n.family)?null:(n.style?n.style+" ":"")+(n.weight?n.weight+" ":"")+n.size+"px "+n.family}function er(n,t,a,s,l){let c=t[l];return c||(c=t[l]=n.measureText(l).width,a.push(l)),c>s&&(s=c),s}function ej(n,t,a,s){s=s||{};let l=s.data=s.data||{},c=s.garbageCollect=s.garbageCollect||[];s.font!==t&&(l=s.data={},c=s.garbageCollect=[],s.font=t),n.save(),n.font=t;let u=0;const h=a.length;let f,p,x,b,y;for(f=0;f<h;f++)if(b=a[f],b!=null&&!Pe(b))u=er(n,l,c,u,b);else if(Pe(b))for(p=0,x=b.length;p<x;p++)y=b[p],y!=null&&!Pe(y)&&(u=er(n,l,c,u,y));n.restore();const j=c.length/2;if(j>a.length){for(f=0;f<j;f++)delete l[c[f]];c.splice(0,j)}return u}function qa(n,t,a){const s=n.currentDevicePixelRatio,l=a!==0?Math.max(a/2,.5):0;return Math.round((t-l)*s)/s+l}function gg(n,t){!t&&!n||(t=t||n.getContext("2d"),t.save(),t.resetTransform(),t.clearRect(0,0,n.width,n.height),t.restore())}function ou(n,t,a,s){tx(n,t,a,s,null)}function tx(n,t,a,s,l){let c,u,h,f,p,x,b,y;const j=t.pointStyle,S=t.rotation,w=t.radius;let _=(S||0)*O2;if(j&&typeof j=="object"&&(c=j.toString(),c==="[object HTMLImageElement]"||c==="[object HTMLCanvasElement]")){n.save(),n.translate(a,s),n.rotate(_),n.drawImage(j,-j.width/2,-j.height/2,j.width,j.height),n.restore();return}if(!(isNaN(w)||w<=0)){switch(n.beginPath(),j){default:l?n.ellipse(a,s,l/2,w,0,0,qe):n.arc(a,s,w,0,qe),n.closePath();break;case"triangle":x=l?l/2:w,n.moveTo(a+Math.sin(_)*x,s-Math.cos(_)*w),_+=rg,n.lineTo(a+Math.sin(_)*x,s-Math.cos(_)*w),_+=rg,n.lineTo(a+Math.sin(_)*x,s-Math.cos(_)*w),n.closePath();break;case"rectRounded":p=w*.516,f=w-p,u=Math.cos(_+Ua)*f,b=Math.cos(_+Ua)*(l?l/2-p:f),h=Math.sin(_+Ua)*f,y=Math.sin(_+Ua)*(l?l/2-p:f),n.arc(a-b,s-h,p,_-_e,_-$e),n.arc(a+y,s-u,p,_-$e,_),n.arc(a+b,s+h,p,_,_+$e),n.arc(a-y,s+u,p,_+$e,_+_e),n.closePath();break;case"rect":if(!S){f=Math.SQRT1_2*w,x=l?l/2:f,n.rect(a-x,s-f,2*x,2*f);break}_+=Ua;case"rectRot":b=Math.cos(_)*(l?l/2:w),u=Math.cos(_)*w,h=Math.sin(_)*w,y=Math.sin(_)*(l?l/2:w),n.moveTo(a-b,s-h),n.lineTo(a+y,s-u),n.lineTo(a+b,s+h),n.lineTo(a-y,s+u),n.closePath();break;case"crossRot":_+=Ua;case"cross":b=Math.cos(_)*(l?l/2:w),u=Math.cos(_)*w,h=Math.sin(_)*w,y=Math.sin(_)*(l?l/2:w),n.moveTo(a-b,s-h),n.lineTo(a+b,s+h),n.moveTo(a+y,s-u),n.lineTo(a-y,s+u);break;case"star":b=Math.cos(_)*(l?l/2:w),u=Math.cos(_)*w,h=Math.sin(_)*w,y=Math.sin(_)*(l?l/2:w),n.moveTo(a-b,s-h),n.lineTo(a+b,s+h),n.moveTo(a+y,s-u),n.lineTo(a-y,s+u),_+=Ua,b=Math.cos(_)*(l?l/2:w),u=Math.cos(_)*w,h=Math.sin(_)*w,y=Math.sin(_)*(l?l/2:w),n.moveTo(a-b,s-h),n.lineTo(a+b,s+h),n.moveTo(a+y,s-u),n.lineTo(a-y,s+u);break;case"line":u=l?l/2:Math.cos(_)*w,h=Math.sin(_)*w,n.moveTo(a-u,s-h),n.lineTo(a+u,s+h);break;case"dash":n.moveTo(a,s),n.lineTo(a+Math.cos(_)*(l?l/2:w),s+Math.sin(_)*w);break;case!1:n.closePath();break}n.fill(),t.borderWidth>0&&n.stroke()}}function Ri(n,t,a){return a=a||.5,!t||n&&n.x>t.left-a&&n.x<t.right+a&&n.y>t.top-a&&n.y<t.bottom+a}function rr(n,t){n.save(),n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),n.clip()}function cr(n){n.restore()}function tj(n,t,a,s,l){if(!t)return n.lineTo(a.x,a.y);if(l==="middle"){const c=(t.x+a.x)/2;n.lineTo(c,t.y),n.lineTo(c,a.y)}else l==="after"!=!!s?n.lineTo(t.x,a.y):n.lineTo(a.x,t.y);n.lineTo(a.x,a.y)}function ij(n,t,a,s){if(!t)return n.lineTo(a.x,a.y);n.bezierCurveTo(s?t.cp1x:t.cp2x,s?t.cp1y:t.cp2y,s?a.cp2x:a.cp1x,s?a.cp2y:a.cp1y,a.x,a.y)}function aj(n,t){t.translation&&n.translate(t.translation[0],t.translation[1]),be(t.rotation)||n.rotate(t.rotation),t.color&&(n.fillStyle=t.color),t.textAlign&&(n.textAlign=t.textAlign),t.textBaseline&&(n.textBaseline=t.textBaseline)}function nj(n,t,a,s,l){if(l.strikethrough||l.underline){const c=n.measureText(s),u=t-c.actualBoundingBoxLeft,h=t+c.actualBoundingBoxRight,f=a-c.actualBoundingBoxAscent,p=a+c.actualBoundingBoxDescent,x=l.strikethrough?(f+p)/2:p;n.strokeStyle=n.fillStyle,n.beginPath(),n.lineWidth=l.decorationWidth||2,n.moveTo(u,x),n.lineTo(h,x),n.stroke()}}function sj(n,t){const a=n.fillStyle;n.fillStyle=t.color,n.fillRect(t.left,t.top,t.width,t.height),n.fillStyle=a}function Ia(n,t,a,s,l,c={}){const u=Pe(t)?t:[t],h=c.strokeWidth>0&&c.strokeColor!=="";let f,p;for(n.save(),n.font=l.string,aj(n,c),f=0;f<u.length;++f)p=u[f],c.backdrop&&sj(n,c.backdrop),h&&(c.strokeColor&&(n.strokeStyle=c.strokeColor),be(c.strokeWidth)||(n.lineWidth=c.strokeWidth),n.strokeText(p,a,s,c.maxWidth)),n.fillText(p,a,s,c.maxWidth),nj(n,a,s,p,c),s+=Number(l.lineHeight);n.restore()}function so(n,t){const{x:a,y:s,w:l,h:c,radius:u}=t;n.arc(a+u.topLeft,s+u.topLeft,u.topLeft,1.5*_e,_e,!0),n.lineTo(a,s+c-u.bottomLeft),n.arc(a+u.bottomLeft,s+c-u.bottomLeft,u.bottomLeft,_e,$e,!0),n.lineTo(a+l-u.bottomRight,s+c),n.arc(a+l-u.bottomRight,s+c-u.bottomRight,u.bottomRight,$e,0,!0),n.lineTo(a+l,s+u.topRight),n.arc(a+l-u.topRight,s+u.topRight,u.topRight,0,-$e,!0),n.lineTo(a+u.topLeft,s)}const oj=/^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/,lj=/^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/;function rj(n,t){const a=(""+n).match(oj);if(!a||a[1]==="normal")return t*1.2;switch(n=+a[2],a[3]){case"px":return n;case"%":n/=100;break}return t*n}const cj=n=>+n||0;function Eu(n,t){const a={},s=je(t),l=s?Object.keys(t):t,c=je(n)?s?u=>he(n[u],n[t[u]]):u=>n[u]:()=>n;for(const u of l)a[u]=cj(c(u));return a}function ix(n){return Eu(n,{top:"y",right:"x",bottom:"y",left:"x"})}function Ga(n){return Eu(n,["topLeft","topRight","bottomLeft","bottomRight"])}function xt(n){const t=ix(n);return t.width=t.left+t.right,t.height=t.top+t.bottom,t}function nt(n,t){n=n||{},t=t||Fe.font;let a=he(n.size,t.size);typeof a=="string"&&(a=parseInt(a,10));let s=he(n.style,t.style);s&&!(""+s).match(lj)&&(console.warn('Invalid font style specified: "'+s+'"'),s=void 0);const l={family:he(n.family,t.family),lineHeight:rj(he(n.lineHeight,t.lineHeight),a),size:a,style:s,weight:he(n.weight,t.weight),string:""};return l.string=J2(l),l}function Ws(n,t,a,s){let l,c,u;for(l=0,c=n.length;l<c;++l)if(u=n[l],u!==void 0&&u!==void 0)return u}function dj(n,t,a){const{min:s,max:l}=n,c=F0(t,(l-s)/2),u=(h,f)=>a&&h===0?0:h+f;return{min:u(s,-Math.abs(c)),max:u(l,c)}}function va(n,t){return Object.assign(Object.create(n),t)}function zu(n,t=[""],a,s,l=()=>n[0]){const c=a||n;typeof s>"u"&&(s=ox("_fallback",n));const u={[Symbol.toStringTag]:"Object",_cacheable:!0,_scopes:n,_rootScopes:c,_fallback:s,_getTarget:l,override:h=>zu([h,...n],t,c,s)};return new Proxy(u,{deleteProperty(h,f){return delete h[f],delete h._keys,delete n[0][f],!0},get(h,f){return nx(h,f,()=>bj(f,t,n,h))},getOwnPropertyDescriptor(h,f){return Reflect.getOwnPropertyDescriptor(h._scopes[0],f)},getPrototypeOf(){return Reflect.getPrototypeOf(n[0])},has(h,f){return bg(h).includes(f)},ownKeys(h){return bg(h)},set(h,f,p){const x=h._storage||(h._storage=l());return h[f]=x[f]=p,delete h._keys,!0}})}function qn(n,t,a,s){const l={_cacheable:!1,_proxy:n,_context:t,_subProxy:a,_stack:new Set,_descriptors:ax(n,s),setContext:c=>qn(n,c,a,s),override:c=>qn(n.override(c),t,a,s)};return new Proxy(l,{deleteProperty(c,u){return delete c[u],delete n[u],!0},get(c,u,h){return nx(c,u,()=>hj(c,u,h))},getOwnPropertyDescriptor(c,u){return c._descriptors.allKeys?Reflect.has(n,u)?{enumerable:!0,configurable:!0}:void 0:Reflect.getOwnPropertyDescriptor(n,u)},getPrototypeOf(){return Reflect.getPrototypeOf(n)},has(c,u){return Reflect.has(n,u)},ownKeys(){return Reflect.ownKeys(n)},set(c,u,h){return n[u]=h,delete c[u],!0}})}function ax(n,t={scriptable:!0,indexable:!0}){const{_scriptable:a=t.scriptable,_indexable:s=t.indexable,_allKeys:l=t.allKeys}=n;return{allKeys:l,scriptable:a,indexable:s,isScriptable:ba(a)?a:()=>a,isIndexable:ba(s)?s:()=>s}}const uj=(n,t)=>n?n+Su(t):t,Au=(n,t)=>je(t)&&n!=="adapters"&&(Object.getPrototypeOf(t)===null||t.constructor===Object);function nx(n,t,a){if(Object.prototype.hasOwnProperty.call(n,t)||t==="constructor")return n[t];const s=a();return n[t]=s,s}function hj(n,t,a){const{_proxy:s,_context:l,_subProxy:c,_descriptors:u}=n;let h=s[t];return ba(h)&&u.isScriptable(t)&&(h=fj(t,h,n,a)),Pe(h)&&h.length&&(h=mj(t,h,n,u.isIndexable)),Au(t,h)&&(h=qn(h,l,c&&c[t],u)),h}function fj(n,t,a,s){const{_proxy:l,_context:c,_subProxy:u,_stack:h}=a;if(h.has(n))throw new Error("Recursion detected: "+Array.from(h).join("->")+"->"+n);h.add(n);let f=t(c,u||s);return h.delete(n),Au(n,f)&&(f=Tu(l._scopes,l,n,f)),f}function mj(n,t,a,s){const{_proxy:l,_context:c,_subProxy:u,_descriptors:h}=a;if(typeof c.index<"u"&&s(n))return t[c.index%t.length];if(je(t[0])){const f=t,p=l._scopes.filter(x=>x!==f);t=[];for(const x of f){const b=Tu(p,l,n,x);t.push(qn(b,c,u&&u[n],h))}}return t}function sx(n,t,a){return ba(n)?n(t,a):n}const pj=(n,t)=>n===!0?t:typeof n=="string"?xa(t,n):void 0;function gj(n,t,a,s,l){for(const c of t){const u=pj(a,c);if(u){n.add(u);const h=sx(u._fallback,a,l);if(typeof h<"u"&&h!==a&&h!==s)return h}else if(u===!1&&typeof s<"u"&&a!==s)return null}return!1}function Tu(n,t,a,s){const l=t._rootScopes,c=sx(t._fallback,a,s),u=[...n,...l],h=new Set;h.add(s);let f=xg(h,u,a,c||a,s);return f===null||typeof c<"u"&&c!==a&&(f=xg(h,u,c,f,s),f===null)?!1:zu(Array.from(h),[""],l,c,()=>xj(t,a,s))}function xg(n,t,a,s,l){for(;a;)a=gj(n,t,a,s,l);return a}function xj(n,t,a){const s=n._getTarget();t in s||(s[t]={});const l=s[t];return Pe(l)&&je(a)?a:l||{}}function bj(n,t,a,s){let l;for(const c of t)if(l=ox(uj(c,n),a),typeof l<"u")return Au(n,l)?Tu(a,s,n,l):l}function ox(n,t){for(const a of t){if(!a)continue;const s=a[n];if(typeof s<"u")return s}}function bg(n){let t=n._keys;return t||(t=n._keys=vj(n._scopes)),t}function vj(n){const t=new Set;for(const a of n)for(const s of Object.keys(a).filter(l=>!l.startsWith("_")))t.add(s);return Array.from(t)}function lx(n,t,a,s){const{iScale:l}=n,{key:c="r"}=this._parsing,u=new Array(s);let h,f,p,x;for(h=0,f=s;h<f;++h)p=h+a,x=t[p],u[h]={r:l.parse(xa(x,c),p)};return u}const yj=Number.EPSILON||1e-14,Vn=(n,t)=>t<n.length&&!n[t].skip&&n[t],rx=n=>n==="x"?"y":"x";function jj(n,t,a,s){const l=n.skip?t:n,c=t,u=a.skip?t:a,h=nu(c,l),f=nu(u,c);let p=h/(h+f),x=f/(h+f);p=isNaN(p)?0:p,x=isNaN(x)?0:x;const b=s*p,y=s*x;return{previous:{x:c.x-b*(u.x-l.x),y:c.y-b*(u.y-l.y)},next:{x:c.x+y*(u.x-l.x),y:c.y+y*(u.y-l.y)}}}function wj(n,t,a){const s=n.length;let l,c,u,h,f,p=Vn(n,0);for(let x=0;x<s-1;++x)if(f=p,p=Vn(n,x+1),!(!f||!p)){if(Ks(t[x],0,yj)){a[x]=a[x+1]=0;continue}l=a[x]/t[x],c=a[x+1]/t[x],h=Math.pow(l,2)+Math.pow(c,2),!(h<=9)&&(u=3/Math.sqrt(h),a[x]=l*u*t[x],a[x+1]=c*u*t[x])}}function Nj(n,t,a="x"){const s=rx(a),l=n.length;let c,u,h,f=Vn(n,0);for(let p=0;p<l;++p){if(u=h,h=f,f=Vn(n,p+1),!h)continue;const x=h[a],b=h[s];u&&(c=(x-u[a])/3,h[`cp1${a}`]=x-c,h[`cp1${s}`]=b-c*t[p]),f&&(c=(f[a]-x)/3,h[`cp2${a}`]=x+c,h[`cp2${s}`]=b+c*t[p])}}function Sj(n,t="x"){const a=rx(t),s=n.length,l=Array(s).fill(0),c=Array(s);let u,h,f,p=Vn(n,0);for(u=0;u<s;++u)if(h=f,f=p,p=Vn(n,u+1),!!f){if(p){const x=p[t]-f[t];l[u]=x!==0?(p[a]-f[a])/x:0}c[u]=h?p?ri(l[u-1])!==ri(l[u])?0:(l[u-1]+l[u])/2:l[u-1]:l[u]}wj(n,l,c),Nj(n,c,t)}function Bl(n,t,a){return Math.max(Math.min(n,a),t)}function _j(n,t){let a,s,l,c,u,h=Ri(n[0],t);for(a=0,s=n.length;a<s;++a)u=c,c=h,h=a<s-1&&Ri(n[a+1],t),c&&(l=n[a],u&&(l.cp1x=Bl(l.cp1x,t.left,t.right),l.cp1y=Bl(l.cp1y,t.top,t.bottom)),h&&(l.cp2x=Bl(l.cp2x,t.left,t.right),l.cp2y=Bl(l.cp2y,t.top,t.bottom)))}function kj(n,t,a,s,l){let c,u,h,f;if(t.spanGaps&&(n=n.filter(p=>!p.skip)),t.cubicInterpolationMode==="monotone")Sj(n,l);else{let p=s?n[n.length-1]:n[0];for(c=0,u=n.length;c<u;++c)h=n[c],f=jj(p,h,n[Math.min(c+1,u-(s?0:1))%u],t.tension),h.cp1x=f.previous.x,h.cp1y=f.previous.y,h.cp2x=f.next.x,h.cp2y=f.next.y,p=h}t.capBezierPoints&&_j(n,a)}function Du(){return typeof window<"u"&&typeof document<"u"}function Ou(n){let t=n.parentNode;return t&&t.toString()==="[object ShadowRoot]"&&(t=t.host),t}function tr(n,t,a){let s;return typeof n=="string"?(s=parseInt(n,10),n.indexOf("%")!==-1&&(s=s/100*t.parentNode[a])):s=n,s}const dr=n=>n.ownerDocument.defaultView.getComputedStyle(n,null);function Cj(n,t){return dr(n).getPropertyValue(t)}const Mj=["top","right","bottom","left"];function Wa(n,t,a){const s={};a=a?"-"+a:"";for(let l=0;l<4;l++){const c=Mj[l];s[c]=parseFloat(n[t+"-"+c+a])||0}return s.width=s.left+s.right,s.height=s.top+s.bottom,s}const Ej=(n,t,a)=>(n>0||t>0)&&(!a||!a.shadowRoot);function zj(n,t){const a=n.touches,s=a&&a.length?a[0]:n,{offsetX:l,offsetY:c}=s;let u=!1,h,f;if(Ej(l,c,n.target))h=l,f=c;else{const p=t.getBoundingClientRect();h=s.clientX-p.left,f=s.clientY-p.top,u=!0}return{x:h,y:f,box:u}}function Fa(n,t){if("native"in n)return n;const{canvas:a,currentDevicePixelRatio:s}=t,l=dr(a),c=l.boxSizing==="border-box",u=Wa(l,"padding"),h=Wa(l,"border","width"),{x:f,y:p,box:x}=zj(n,a),b=u.left+(x&&h.left),y=u.top+(x&&h.top);let{width:j,height:S}=t;return c&&(j-=u.width+h.width,S-=u.height+h.height),{x:Math.round((f-b)/j*a.width/s),y:Math.round((p-y)/S*a.height/s)}}function Aj(n,t,a){let s,l;if(t===void 0||a===void 0){const c=n&&Ou(n);if(!c)t=n.clientWidth,a=n.clientHeight;else{const u=c.getBoundingClientRect(),h=dr(c),f=Wa(h,"border","width"),p=Wa(h,"padding");t=u.width-p.width-f.width,a=u.height-p.height-f.height,s=tr(h.maxWidth,c,"clientWidth"),l=tr(h.maxHeight,c,"clientHeight")}}return{width:t,height:a,maxWidth:s||Jl,maxHeight:l||Jl}}const ma=n=>Math.round(n*10)/10;function Tj(n,t,a,s){const l=dr(n),c=Wa(l,"margin"),u=tr(l.maxWidth,n,"clientWidth")||Jl,h=tr(l.maxHeight,n,"clientHeight")||Jl,f=Aj(n,t,a);let{width:p,height:x}=f;if(l.boxSizing==="content-box"){const y=Wa(l,"border","width"),j=Wa(l,"padding");p-=j.width+y.width,x-=j.height+y.height}return p=Math.max(0,p-c.width),x=Math.max(0,s?p/s:x-c.height),p=ma(Math.min(p,u,f.maxWidth)),x=ma(Math.min(x,h,f.maxHeight)),p&&!x&&(x=ma(p/2)),(t!==void 0||a!==void 0)&&s&&f.height&&x>f.height&&(x=f.height,p=ma(Math.floor(x*s))),{width:p,height:x}}function vg(n,t,a){const s=t||1,l=ma(n.height*s),c=ma(n.width*s);n.height=ma(n.height),n.width=ma(n.width);const u=n.canvas;return u.style&&(a||!u.style.height&&!u.style.width)&&(u.style.height=`${n.height}px`,u.style.width=`${n.width}px`),n.currentDevicePixelRatio!==s||u.height!==l||u.width!==c?(n.currentDevicePixelRatio=s,u.height=l,u.width=c,n.ctx.setTransform(s,0,0,s,0,0),!0):!1}const Dj=(function(){let n=!1;try{const t={get passive(){return n=!0,!1}};Du()&&(window.addEventListener("test",null,t),window.removeEventListener("test",null,t))}catch{}return n})();function yg(n,t){const a=Cj(n,t),s=a&&a.match(/^(\d+)(\.\d+)?px$/);return s?+s[1]:void 0}function Xa(n,t,a,s){return{x:n.x+a*(t.x-n.x),y:n.y+a*(t.y-n.y)}}function Oj(n,t,a,s){return{x:n.x+a*(t.x-n.x),y:s==="middle"?a<.5?n.y:t.y:s==="after"?a<1?n.y:t.y:a>0?t.y:n.y}}function Rj(n,t,a,s){const l={x:n.cp2x,y:n.cp2y},c={x:t.cp1x,y:t.cp1y},u=Xa(n,l,a),h=Xa(l,c,a),f=Xa(c,t,a),p=Xa(u,h,a),x=Xa(h,f,a);return Xa(p,x,a)}const Lj=function(n,t){return{x(a){return n+n+t-a},setWidth(a){t=a},textAlign(a){return a==="center"?a:a==="right"?"left":"right"},xPlus(a,s){return a-s},leftForLtr(a,s){return a-s}}},Bj=function(){return{x(n){return n},setWidth(n){},textAlign(n){return n},xPlus(n,t){return n+t},leftForLtr(n,t){return n}}};function Yn(n,t,a){return n?Lj(t,a):Bj()}function cx(n,t){let a,s;(t==="ltr"||t==="rtl")&&(a=n.canvas.style,s=[a.getPropertyValue("direction"),a.getPropertyPriority("direction")],a.setProperty("direction",t,"important"),n.prevTextDirection=s)}function dx(n,t){t!==void 0&&(delete n.prevTextDirection,n.canvas.style.setProperty("direction",t[0],t[1]))}function ux(n){return n==="angle"?{between:no,compare:H2,normalize:pt}:{between:Di,compare:(t,a)=>t-a,normalize:t=>t}}function jg({start:n,end:t,count:a,loop:s,style:l}){return{start:n%a,end:t%a,loop:s&&(t-n+1)%a===0,style:l}}function Hj(n,t,a){const{property:s,start:l,end:c}=a,{between:u,normalize:h}=ux(s),f=t.length;let{start:p,end:x,loop:b}=n,y,j;if(b){for(p+=f,x+=f,y=0,j=f;y<j&&u(h(t[p%f][s]),l,c);++y)p--,x--;p%=f,x%=f}return x<p&&(x+=f),{start:p,end:x,loop:b,style:n.style}}function hx(n,t,a){if(!a)return[n];const{property:s,start:l,end:c}=a,u=t.length,{compare:h,between:f,normalize:p}=ux(s),{start:x,end:b,loop:y,style:j}=Hj(n,t,a),S=[];let w=!1,_=null,k,M,D;const U=()=>f(l,D,k)&&h(l,D)!==0,L=()=>h(c,k)===0||f(c,D,k),X=()=>w||U(),V=()=>!w||L();for(let W=x,K=x;W<=b;++W)M=t[W%u],!M.skip&&(k=p(M[s]),k!==D&&(w=f(k,l,c),_===null&&X()&&(_=h(k,l)===0?W:K),_!==null&&V()&&(S.push(jg({start:_,end:W,loop:y,count:u,style:j})),_=null),K=W,D=k));return _!==null&&S.push(jg({start:_,end:b,loop:y,count:u,style:j})),S}function fx(n,t){const a=[],s=n.segments;for(let l=0;l<s.length;l++){const c=hx(s[l],n.points,t);c.length&&a.push(...c)}return a}function Yj(n,t,a,s){let l=0,c=t-1;if(a&&!s)for(;l<t&&!n[l].skip;)l++;for(;l<t&&n[l].skip;)l++;for(l%=t,a&&(c+=l);c>l&&n[c%t].skip;)c--;return c%=t,{start:l,end:c}}function Uj(n,t,a,s){const l=n.length,c=[];let u=t,h=n[t],f;for(f=t+1;f<=a;++f){const p=n[f%l];p.skip||p.stop?h.skip||(s=!1,c.push({start:t%l,end:(f-1)%l,loop:s}),t=u=p.stop?f:null):(u=f,h.skip&&(t=f)),h=p}return u!==null&&c.push({start:t%l,end:u%l,loop:s}),c}function qj(n,t){const a=n.points,s=n.options.spanGaps,l=a.length;if(!l)return[];const c=!!n._loop,{start:u,end:h}=Yj(a,l,c,s);if(s===!0)return wg(n,[{start:u,end:h,loop:c}],a,t);const f=h<u?h+l:h,p=!!n._fullLoop&&u===0&&h===l-1;return wg(n,Uj(a,u,f,p),a,t)}function wg(n,t,a,s){return!s||!s.setContext||!a?t:Vj(n,t,a,s)}function Vj(n,t,a,s){const l=n._chart.getContext(),c=Ng(n.options),{_datasetIndex:u,options:{spanGaps:h}}=n,f=a.length,p=[];let x=c,b=t[0].start,y=b;function j(S,w,_,k){const M=h?-1:1;if(S!==w){for(S+=f;a[S%f].skip;)S-=M;for(;a[w%f].skip;)w+=M;S%f!==w%f&&(p.push({start:S%f,end:w%f,loop:_,style:k}),x=k,b=w%f)}}for(const S of t){b=h?b:S.start;let w=a[b%f],_;for(y=b+1;y<=S.end;y++){const k=a[y%f];_=Ng(s.setContext(va(l,{type:"segment",p0:w,p1:k,p0DataIndex:(y-1)%f,p1DataIndex:y%f,datasetIndex:u}))),Pj(_,x)&&j(b,y-1,S.loop,x),w=k,x=_}b<y-1&&j(b,y-1,S.loop,x)}return p}function Ng(n){return{backgroundColor:n.backgroundColor,borderCapStyle:n.borderCapStyle,borderDash:n.borderDash,borderDashOffset:n.borderDashOffset,borderJoinStyle:n.borderJoinStyle,borderWidth:n.borderWidth,borderColor:n.borderColor}}function Pj(n,t){if(!t)return!1;const a=[],s=function(l,c){return Mu(c)?(a.includes(c)||a.push(c),a.indexOf(c)):c};return JSON.stringify(n,s)!==JSON.stringify(t,s)}function Hl(n,t,a){return n.options.clip?n[a]:t[a]}function Fj(n,t){const{xScale:a,yScale:s}=n;return a&&s?{left:Hl(a,t,"left"),right:Hl(a,t,"right"),top:Hl(s,t,"top"),bottom:Hl(s,t,"bottom")}:t}function mx(n,t){const a=t._clip;if(a.disabled)return!1;const s=Fj(t,n.chartArea);return{left:a.left===!1?0:s.left-(a.left===!0?0:a.left),right:a.right===!1?n.width:s.right+(a.right===!0?0:a.right),top:a.top===!1?0:s.top-(a.top===!0?0:a.top),bottom:a.bottom===!1?n.height:s.bottom+(a.bottom===!0?0:a.bottom)}}/*!
 * Chart.js v4.5.1
 * https://www.chartjs.org
 * (c) 2025 Chart.js Contributors
 * Released under the MIT License
 */class Xj{constructor(){this._request=null,this._charts=new Map,this._running=!1,this._lastDate=void 0}_notify(t,a,s,l){const c=a.listeners[l],u=a.duration;c.forEach(h=>h({chart:t,initial:a.initial,numSteps:u,currentStep:Math.min(s-a.start,u)}))}_refresh(){this._request||(this._running=!0,this._request=Z0.call(window,()=>{this._update(),this._request=null,this._running&&this._refresh()}))}_update(t=Date.now()){let a=0;this._charts.forEach((s,l)=>{if(!s.running||!s.items.length)return;const c=s.items;let u=c.length-1,h=!1,f;for(;u>=0;--u)f=c[u],f._active?(f._total>s.duration&&(s.duration=f._total),f.tick(t),h=!0):(c[u]=c[c.length-1],c.pop());h&&(l.draw(),this._notify(l,s,t,"progress")),c.length||(s.running=!1,this._notify(l,s,t,"complete"),s.initial=!1),a+=c.length}),this._lastDate=t,a===0&&(this._running=!1)}_getAnims(t){const a=this._charts;let s=a.get(t);return s||(s={running:!1,initial:!0,items:[],listeners:{complete:[],progress:[]}},a.set(t,s)),s}listen(t,a,s){this._getAnims(t).listeners[a].push(s)}add(t,a){!a||!a.length||this._getAnims(t).items.push(...a)}has(t){return this._getAnims(t).items.length>0}start(t){const a=this._charts.get(t);a&&(a.running=!0,a.start=Date.now(),a.duration=a.items.reduce((s,l)=>Math.max(s,l._duration),0),this._refresh())}running(t){if(!this._running)return!1;const a=this._charts.get(t);return!(!a||!a.running||!a.items.length)}stop(t){const a=this._charts.get(t);if(!a||!a.items.length)return;const s=a.items;let l=s.length-1;for(;l>=0;--l)s[l].cancel();a.items=[],this._notify(t,a,Date.now(),"complete")}remove(t){return this._charts.delete(t)}}var zi=new Xj;const Sg="transparent",Gj={boolean(n,t,a){return a>.5?t:n},color(n,t,a){const s=mg(n||Sg),l=s.valid&&mg(t||Sg);return l&&l.valid?l.mix(s,a).hexString():t},number(n,t,a){return n+(t-n)*a}};class Wj{constructor(t,a,s,l){const c=a[s];l=Ws([t.to,l,c,t.from]);const u=Ws([t.from,c,l]);this._active=!0,this._fn=t.fn||Gj[t.type||typeof u],this._easing=$s[t.easing]||$s.linear,this._start=Math.floor(Date.now()+(t.delay||0)),this._duration=this._total=Math.floor(t.duration),this._loop=!!t.loop,this._target=a,this._prop=s,this._from=u,this._to=l,this._promises=void 0}active(){return this._active}update(t,a,s){if(this._active){this._notify(!1);const l=this._target[this._prop],c=s-this._start,u=this._duration-c;this._start=s,this._duration=Math.floor(Math.max(u,t.duration)),this._total+=c,this._loop=!!t.loop,this._to=Ws([t.to,a,l,t.from]),this._from=Ws([t.from,l,a])}}cancel(){this._active&&(this.tick(Date.now()),this._active=!1,this._notify(!1))}tick(t){const a=t-this._start,s=this._duration,l=this._prop,c=this._from,u=this._loop,h=this._to;let f;if(this._active=c!==h&&(u||a<s),!this._active){this._target[l]=h,this._notify(!0);return}if(a<0){this._target[l]=c;return}f=a/s%2,f=u&&f>1?2-f:f,f=this._easing(Math.min(1,Math.max(0,f))),this._target[l]=this._fn(c,h,f)}wait(){const t=this._promises||(this._promises=[]);return new Promise((a,s)=>{t.push({res:a,rej:s})})}_notify(t){const a=t?"res":"rej",s=this._promises||[];for(let l=0;l<s.length;l++)s[l][a]()}}class px{constructor(t,a){this._chart=t,this._properties=new Map,this.configure(a)}configure(t){if(!je(t))return;const a=Object.keys(Fe.animation),s=this._properties;Object.getOwnPropertyNames(t).forEach(l=>{const c=t[l];if(!je(c))return;const u={};for(const h of a)u[h]=c[h];(Pe(c.properties)&&c.properties||[l]).forEach(h=>{(h===l||!s.has(h))&&s.set(h,u)})})}_animateOptions(t,a){const s=a.options,l=Ij(t,s);if(!l)return[];const c=this._createAnimations(l,s);return s.$shared&&Qj(t.options.$animations,s).then(()=>{t.options=s},()=>{}),c}_createAnimations(t,a){const s=this._properties,l=[],c=t.$animations||(t.$animations={}),u=Object.keys(a),h=Date.now();let f;for(f=u.length-1;f>=0;--f){const p=u[f];if(p.charAt(0)==="$")continue;if(p==="options"){l.push(...this._animateOptions(t,a));continue}const x=a[p];let b=c[p];const y=s.get(p);if(b)if(y&&b.active()){b.update(y,x,h);continue}else b.cancel();if(!y||!y.duration){t[p]=x;continue}c[p]=b=new Wj(y,t,p,x),l.push(b)}return l}update(t,a){if(this._properties.size===0){Object.assign(t,a);return}const s=this._createAnimations(t,a);if(s.length)return zi.add(this._chart,s),!0}}function Qj(n,t){const a=[],s=Object.keys(t);for(let l=0;l<s.length;l++){const c=n[s[l]];c&&c.active()&&a.push(c.wait())}return Promise.all(a)}function Ij(n,t){if(!t)return;let a=n.options;if(!a){n.options=t;return}return a.$shared&&(n.options=a=Object.assign({},a,{$shared:!1,$animations:{}})),a}function _g(n,t){const a=n&&n.options||{},s=a.reverse,l=a.min===void 0?t:0,c=a.max===void 0?t:0;return{start:s?c:l,end:s?l:c}}function Zj(n,t,a){if(a===!1)return!1;const s=_g(n,a),l=_g(t,a);return{top:l.end,right:s.end,bottom:l.start,left:s.start}}function Kj(n){let t,a,s,l;return je(n)?(t=n.top,a=n.right,s=n.bottom,l=n.left):t=a=s=l=n,{top:t,right:a,bottom:s,left:l,disabled:n===!1}}function gx(n,t){const a=[],s=n._getSortedDatasetMetas(t);let l,c;for(l=0,c=s.length;l<c;++l)a.push(s[l].index);return a}function kg(n,t,a,s={}){const l=n.keys,c=s.mode==="single";let u,h,f,p;if(t===null)return;let x=!1;for(u=0,h=l.length;u<h;++u){if(f=+l[u],f===a){if(x=!0,s.all)continue;break}p=n.values[f],Qe(p)&&(c||t===0||ri(t)===ri(p))&&(t+=p)}return!x&&!s.all?0:t}function $j(n,t){const{iScale:a,vScale:s}=t,l=a.axis==="x"?"x":"y",c=s.axis==="x"?"x":"y",u=Object.keys(n),h=new Array(u.length);let f,p,x;for(f=0,p=u.length;f<p;++f)x=u[f],h[f]={[l]:x,[c]:n[x]};return h}function Fd(n,t){const a=n&&n.options.stacked;return a||a===void 0&&t.stack!==void 0}function Jj(n,t,a){return`${n.id}.${t.id}.${a.stack||a.type}`}function ew(n){const{min:t,max:a,minDefined:s,maxDefined:l}=n.getUserBounds();return{min:s?t:Number.NEGATIVE_INFINITY,max:l?a:Number.POSITIVE_INFINITY}}function tw(n,t,a){const s=n[t]||(n[t]={});return s[a]||(s[a]={})}function Cg(n,t,a,s){for(const l of t.getMatchingVisibleMetas(s).reverse()){const c=n[l.index];if(a&&c>0||!a&&c<0)return l.index}return null}function Mg(n,t){const{chart:a,_cachedMeta:s}=n,l=a._stacks||(a._stacks={}),{iScale:c,vScale:u,index:h}=s,f=c.axis,p=u.axis,x=Jj(c,u,s),b=t.length;let y;for(let j=0;j<b;++j){const S=t[j],{[f]:w,[p]:_}=S,k=S._stacks||(S._stacks={});y=k[p]=tw(l,x,w),y[h]=_,y._top=Cg(y,u,!0,s.type),y._bottom=Cg(y,u,!1,s.type);const M=y._visualValues||(y._visualValues={});M[h]=_}}function Xd(n,t){const a=n.scales;return Object.keys(a).filter(s=>a[s].axis===t).shift()}function iw(n,t){return va(n,{active:!1,dataset:void 0,datasetIndex:t,index:t,mode:"default",type:"dataset"})}function aw(n,t,a){return va(n,{active:!1,dataIndex:t,parsed:void 0,raw:void 0,element:a,index:t,mode:"default",type:"data"})}function qs(n,t){const a=n.controller.index,s=n.vScale&&n.vScale.axis;if(s){t=t||n._parsed;for(const l of t){const c=l._stacks;if(!c||c[s]===void 0||c[s][a]===void 0)return;delete c[s][a],c[s]._visualValues!==void 0&&c[s]._visualValues[a]!==void 0&&delete c[s]._visualValues[a]}}}const Gd=n=>n==="reset"||n==="none",Eg=(n,t)=>t?n:Object.assign({},n),nw=(n,t,a)=>n&&!t.hidden&&t._stacked&&{keys:gx(a,!0),values:null};class ya{static defaults={};static datasetElementType=null;static dataElementType=null;constructor(t,a){this.chart=t,this._ctx=t.ctx,this.index=a,this._cachedDataOpts={},this._cachedMeta=this.getMeta(),this._type=this._cachedMeta.type,this.options=void 0,this._parsing=!1,this._data=void 0,this._objectData=void 0,this._sharedOptions=void 0,this._drawStart=void 0,this._drawCount=void 0,this.enableOptionSharing=!1,this.supportsDecimation=!1,this.$context=void 0,this._syncList=[],this.datasetElementType=new.target.datasetElementType,this.dataElementType=new.target.dataElementType,this.initialize()}initialize(){const t=this._cachedMeta;this.configure(),this.linkScales(),t._stacked=Fd(t.vScale,t),this.addElements(),this.options.fill&&!this.chart.isPluginEnabled("filler")&&console.warn("Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options")}updateIndex(t){this.index!==t&&qs(this._cachedMeta),this.index=t}linkScales(){const t=this.chart,a=this._cachedMeta,s=this.getDataset(),l=(b,y,j,S)=>b==="x"?y:b==="r"?S:j,c=a.xAxisID=he(s.xAxisID,Xd(t,"x")),u=a.yAxisID=he(s.yAxisID,Xd(t,"y")),h=a.rAxisID=he(s.rAxisID,Xd(t,"r")),f=a.indexAxis,p=a.iAxisID=l(f,c,u,h),x=a.vAxisID=l(f,u,c,h);a.xScale=this.getScaleForId(c),a.yScale=this.getScaleForId(u),a.rScale=this.getScaleForId(h),a.iScale=this.getScaleForId(p),a.vScale=this.getScaleForId(x)}getDataset(){return this.chart.data.datasets[this.index]}getMeta(){return this.chart.getDatasetMeta(this.index)}getScaleForId(t){return this.chart.scales[t]}_getOtherScale(t){const a=this._cachedMeta;return t===a.iScale?a.vScale:a.iScale}reset(){this._update("reset")}_destroy(){const t=this._cachedMeta;this._data&&ug(this._data,this),t._stacked&&qs(t)}_dataCheck(){const t=this.getDataset(),a=t.data||(t.data=[]),s=this._data;if(je(a)){const l=this._cachedMeta;this._data=$j(a,l)}else if(s!==a){if(s){ug(s,this);const l=this._cachedMeta;qs(l),l._parsed=[]}a&&Object.isExtensible(a)&&V2(a,this),this._syncList=[],this._data=a}}addElements(){const t=this._cachedMeta;this._dataCheck(),this.datasetElementType&&(t.dataset=new this.datasetElementType)}buildOrUpdateElements(t){const a=this._cachedMeta,s=this.getDataset();let l=!1;this._dataCheck();const c=a._stacked;a._stacked=Fd(a.vScale,a),a.stack!==s.stack&&(l=!0,qs(a),a.stack=s.stack),this._resyncElements(t),(l||c!==a._stacked)&&(Mg(this,a._parsed),a._stacked=Fd(a.vScale,a))}configure(){const t=this.chart.config,a=t.datasetScopeKeys(this._type),s=t.getOptionScopes(this.getDataset(),a,!0);this.options=t.createResolver(s,this.getContext()),this._parsing=this.options.parsing,this._cachedDataOpts={}}parse(t,a){const{_cachedMeta:s,_data:l}=this,{iScale:c,_stacked:u}=s,h=c.axis;let f=t===0&&a===l.length?!0:s._sorted,p=t>0&&s._parsed[t-1],x,b,y;if(this._parsing===!1)s._parsed=l,s._sorted=!0,y=l;else{Pe(l[t])?y=this.parseArrayData(s,l,t,a):je(l[t])?y=this.parseObjectData(s,l,t,a):y=this.parsePrimitiveData(s,l,t,a);const j=()=>b[h]===null||p&&b[h]<p[h];for(x=0;x<a;++x)s._parsed[x+t]=b=y[x],f&&(j()&&(f=!1),p=b);s._sorted=f}u&&Mg(this,y)}parsePrimitiveData(t,a,s,l){const{iScale:c,vScale:u}=t,h=c.axis,f=u.axis,p=c.getLabels(),x=c===u,b=new Array(l);let y,j,S;for(y=0,j=l;y<j;++y)S=y+s,b[y]={[h]:x||c.parse(p[S],S),[f]:u.parse(a[S],S)};return b}parseArrayData(t,a,s,l){const{xScale:c,yScale:u}=t,h=new Array(l);let f,p,x,b;for(f=0,p=l;f<p;++f)x=f+s,b=a[x],h[f]={x:c.parse(b[0],x),y:u.parse(b[1],x)};return h}parseObjectData(t,a,s,l){const{xScale:c,yScale:u}=t,{xAxisKey:h="x",yAxisKey:f="y"}=this._parsing,p=new Array(l);let x,b,y,j;for(x=0,b=l;x<b;++x)y=x+s,j=a[y],p[x]={x:c.parse(xa(j,h),y),y:u.parse(xa(j,f),y)};return p}getParsed(t){return this._cachedMeta._parsed[t]}getDataElement(t){return this._cachedMeta.data[t]}applyStack(t,a,s){const l=this.chart,c=this._cachedMeta,u=a[t.axis],h={keys:gx(l,!0),values:a._stacks[t.axis]._visualValues};return kg(h,u,c.index,{mode:s})}updateRangeFromParsed(t,a,s,l){const c=s[a.axis];let u=c===null?NaN:c;const h=l&&s._stacks[a.axis];l&&h&&(l.values=h,u=kg(l,c,this._cachedMeta.index)),t.min=Math.min(t.min,u),t.max=Math.max(t.max,u)}getMinMax(t,a){const s=this._cachedMeta,l=s._parsed,c=s._sorted&&t===s.iScale,u=l.length,h=this._getOtherScale(t),f=nw(a,s,this.chart),p={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY},{min:x,max:b}=ew(h);let y,j;function S(){j=l[y];const w=j[h.axis];return!Qe(j[t.axis])||x>w||b<w}for(y=0;y<u&&!(!S()&&(this.updateRangeFromParsed(p,t,j,f),c));++y);if(c){for(y=u-1;y>=0;--y)if(!S()){this.updateRangeFromParsed(p,t,j,f);break}}return p}getAllParsedValues(t){const a=this._cachedMeta._parsed,s=[];let l,c,u;for(l=0,c=a.length;l<c;++l)u=a[l][t.axis],Qe(u)&&s.push(u);return s}getMaxOverflow(){return!1}getLabelAndValue(t){const a=this._cachedMeta,s=a.iScale,l=a.vScale,c=this.getParsed(t);return{label:s?""+s.getLabelForValue(c[s.axis]):"",value:l?""+l.getLabelForValue(c[l.axis]):""}}_update(t){const a=this._cachedMeta;this.update(t||"default"),a._clip=Kj(he(this.options.clip,Zj(a.xScale,a.yScale,this.getMaxOverflow())))}update(t){}draw(){const t=this._ctx,a=this.chart,s=this._cachedMeta,l=s.data||[],c=a.chartArea,u=[],h=this._drawStart||0,f=this._drawCount||l.length-h,p=this.options.drawActiveElementsOnTop;let x;for(s.dataset&&s.dataset.draw(t,c,h,f),x=h;x<h+f;++x){const b=l[x];b.hidden||(b.active&&p?u.push(b):b.draw(t,c))}for(x=0;x<u.length;++x)u[x].draw(t,c)}getStyle(t,a){const s=a?"active":"default";return t===void 0&&this._cachedMeta.dataset?this.resolveDatasetElementOptions(s):this.resolveDataElementOptions(t||0,s)}getContext(t,a,s){const l=this.getDataset();let c;if(t>=0&&t<this._cachedMeta.data.length){const u=this._cachedMeta.data[t];c=u.$context||(u.$context=aw(this.getContext(),t,u)),c.parsed=this.getParsed(t),c.raw=l.data[t],c.index=c.dataIndex=t}else c=this.$context||(this.$context=iw(this.chart.getContext(),this.index)),c.dataset=l,c.index=c.datasetIndex=this.index;return c.active=!!a,c.mode=s,c}resolveDatasetElementOptions(t){return this._resolveElementOptions(this.datasetElementType.id,t)}resolveDataElementOptions(t,a){return this._resolveElementOptions(this.dataElementType.id,a,t)}_resolveElementOptions(t,a="default",s){const l=a==="active",c=this._cachedDataOpts,u=t+"-"+a,h=c[u],f=this.enableOptionSharing&&ao(s);if(h)return Eg(h,f);const p=this.chart.config,x=p.datasetElementScopeKeys(this._type,t),b=l?[`${t}Hover`,"hover",t,""]:[t,""],y=p.getOptionScopes(this.getDataset(),x),j=Object.keys(Fe.elements[t]),S=()=>this.getContext(s,l,a),w=p.resolveNamedOptions(y,j,S,b);return w.$shared&&(w.$shared=f,c[u]=Object.freeze(Eg(w,f))),w}_resolveAnimations(t,a,s){const l=this.chart,c=this._cachedDataOpts,u=`animation-${a}`,h=c[u];if(h)return h;let f;if(l.options.animation!==!1){const x=this.chart.config,b=x.datasetAnimationScopeKeys(this._type,a),y=x.getOptionScopes(this.getDataset(),b);f=x.createResolver(y,this.getContext(t,s,a))}const p=new px(l,f&&f.animations);return f&&f._cacheable&&(c[u]=Object.freeze(p)),p}getSharedOptions(t){if(t.$shared)return this._sharedOptions||(this._sharedOptions=Object.assign({},t))}includeOptions(t,a){return!a||Gd(t)||this.chart._animationsDisabled}_getSharedOptions(t,a){const s=this.resolveDataElementOptions(t,a),l=this._sharedOptions,c=this.getSharedOptions(s),u=this.includeOptions(a,c)||c!==l;return this.updateSharedOptions(c,a,s),{sharedOptions:c,includeOptions:u}}updateElement(t,a,s,l){Gd(l)?Object.assign(t,s):this._resolveAnimations(a,l).update(t,s)}updateSharedOptions(t,a,s){t&&!Gd(a)&&this._resolveAnimations(void 0,a).update(t,s)}_setStyle(t,a,s,l){t.active=l;const c=this.getStyle(a,l);this._resolveAnimations(a,s,l).update(t,{options:!l&&this.getSharedOptions(c)||c})}removeHoverStyle(t,a,s){this._setStyle(t,s,"active",!1)}setHoverStyle(t,a,s){this._setStyle(t,s,"active",!0)}_removeDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!1)}_setDatasetHoverStyle(){const t=this._cachedMeta.dataset;t&&this._setStyle(t,void 0,"active",!0)}_resyncElements(t){const a=this._data,s=this._cachedMeta.data;for(const[h,f,p]of this._syncList)this[h](f,p);this._syncList=[];const l=s.length,c=a.length,u=Math.min(c,l);u&&this.parse(0,u),c>l?this._insertElements(l,c-l,t):c<l&&this._removeElements(c,l-c)}_insertElements(t,a,s=!0){const l=this._cachedMeta,c=l.data,u=t+a;let h;const f=p=>{for(p.length+=a,h=p.length-1;h>=u;h--)p[h]=p[h-a]};for(f(c),h=t;h<u;++h)c[h]=new this.dataElementType;this._parsing&&f(l._parsed),this.parse(t,a),s&&this.updateElements(c,t,a,"reset")}updateElements(t,a,s,l){}_removeElements(t,a){const s=this._cachedMeta;if(this._parsing){const l=s._parsed.splice(t,a);s._stacked&&qs(s,l)}s.data.splice(t,a)}_sync(t){if(this._parsing)this._syncList.push(t);else{const[a,s,l]=t;this[a](s,l)}this.chart._dataChanges.push([this.index,...t])}_onDataPush(){const t=arguments.length;this._sync(["_insertElements",this.getDataset().data.length-t,t])}_onDataPop(){this._sync(["_removeElements",this._cachedMeta.data.length-1,1])}_onDataShift(){this._sync(["_removeElements",0,1])}_onDataSplice(t,a){a&&this._sync(["_removeElements",t,a]);const s=arguments.length-2;s&&this._sync(["_insertElements",t,s])}_onDataUnshift(){this._sync(["_insertElements",0,arguments.length])}}function sw(n,t){if(!n._cache.$bar){const a=n.getMatchingVisibleMetas(t);let s=[];for(let l=0,c=a.length;l<c;l++)s=s.concat(a[l].controller.getAllParsedValues(n));n._cache.$bar=I0(s.sort((l,c)=>l-c))}return n._cache.$bar}function ow(n){const t=n.iScale,a=sw(t,n.type);let s=t._length,l,c,u,h;const f=()=>{u===32767||u===-32768||(ao(h)&&(s=Math.min(s,Math.abs(u-h)||s)),h=u)};for(l=0,c=a.length;l<c;++l)u=t.getPixelForValue(a[l]),f();for(h=void 0,l=0,c=t.ticks.length;l<c;++l)u=t.getPixelForTick(l),f();return s}function lw(n,t,a,s){const l=a.barThickness;let c,u;return be(l)?(c=t.min*a.categoryPercentage,u=a.barPercentage):(c=l*s,u=1),{chunk:c/s,ratio:u,start:t.pixels[n]-c/2}}function rw(n,t,a,s){const l=t.pixels,c=l[n];let u=n>0?l[n-1]:null,h=n<l.length-1?l[n+1]:null;const f=a.categoryPercentage;u===null&&(u=c-(h===null?t.end-t.start:h-c)),h===null&&(h=c+c-u);const p=c-(c-Math.min(u,h))/2*f;return{chunk:Math.abs(h-u)/2*f/s,ratio:a.barPercentage,start:p}}function cw(n,t,a,s){const l=a.parse(n[0],s),c=a.parse(n[1],s),u=Math.min(l,c),h=Math.max(l,c);let f=u,p=h;Math.abs(u)>Math.abs(h)&&(f=h,p=u),t[a.axis]=p,t._custom={barStart:f,barEnd:p,start:l,end:c,min:u,max:h}}function xx(n,t,a,s){return Pe(n)?cw(n,t,a,s):t[a.axis]=a.parse(n,s),t}function zg(n,t,a,s){const l=n.iScale,c=n.vScale,u=l.getLabels(),h=l===c,f=[];let p,x,b,y;for(p=a,x=a+s;p<x;++p)y=t[p],b={},b[l.axis]=h||l.parse(u[p],p),f.push(xx(y,b,c,p));return f}function Wd(n){return n&&n.barStart!==void 0&&n.barEnd!==void 0}function dw(n,t,a){return n!==0?ri(n):(t.isHorizontal()?1:-1)*(t.min>=a?1:-1)}function uw(n){let t,a,s,l,c;return n.horizontal?(t=n.base>n.x,a="left",s="right"):(t=n.base<n.y,a="bottom",s="top"),t?(l="end",c="start"):(l="start",c="end"),{start:a,end:s,reverse:t,top:l,bottom:c}}function hw(n,t,a,s){let l=t.borderSkipped;const c={};if(!l){n.borderSkipped=c;return}if(l===!0){n.borderSkipped={top:!0,right:!0,bottom:!0,left:!0};return}const{start:u,end:h,reverse:f,top:p,bottom:x}=uw(n);l==="middle"&&a&&(n.enableBorderRadius=!0,(a._top||0)===s?l=p:(a._bottom||0)===s?l=x:(c[Ag(x,u,h,f)]=!0,l=p)),c[Ag(l,u,h,f)]=!0,n.borderSkipped=c}function Ag(n,t,a,s){return s?(n=fw(n,t,a),n=Tg(n,a,t)):n=Tg(n,t,a),n}function fw(n,t,a){return n===t?a:n===a?t:n}function Tg(n,t,a){return n==="start"?t:n==="end"?a:n}function mw(n,{inflateAmount:t},a){n.inflateAmount=t==="auto"?a===1?.33:0:t}class pw extends ya{static id="bar";static defaults={datasetElementType:!1,dataElementType:"bar",categoryPercentage:.8,barPercentage:.9,grouped:!0,animations:{numbers:{type:"number",properties:["x","y","base","width","height"]}}};static overrides={scales:{_index_:{type:"category",offset:!0,grid:{offset:!0}},_value_:{type:"linear",beginAtZero:!0}}};parsePrimitiveData(t,a,s,l){return zg(t,a,s,l)}parseArrayData(t,a,s,l){return zg(t,a,s,l)}parseObjectData(t,a,s,l){const{iScale:c,vScale:u}=t,{xAxisKey:h="x",yAxisKey:f="y"}=this._parsing,p=c.axis==="x"?h:f,x=u.axis==="x"?h:f,b=[];let y,j,S,w;for(y=s,j=s+l;y<j;++y)w=a[y],S={},S[c.axis]=c.parse(xa(w,p),y),b.push(xx(xa(w,x),S,u,y));return b}updateRangeFromParsed(t,a,s,l){super.updateRangeFromParsed(t,a,s,l);const c=s._custom;c&&a===this._cachedMeta.vScale&&(t.min=Math.min(t.min,c.min),t.max=Math.max(t.max,c.max))}getMaxOverflow(){return 0}getLabelAndValue(t){const a=this._cachedMeta,{iScale:s,vScale:l}=a,c=this.getParsed(t),u=c._custom,h=Wd(u)?"["+u.start+", "+u.end+"]":""+l.getLabelForValue(c[l.axis]);return{label:""+s.getLabelForValue(c[s.axis]),value:h}}initialize(){this.enableOptionSharing=!0,super.initialize();const t=this._cachedMeta;t.stack=this.getDataset().stack}update(t){const a=this._cachedMeta;this.updateElements(a.data,0,a.data.length,t)}updateElements(t,a,s,l){const c=l==="reset",{index:u,_cachedMeta:{vScale:h}}=this,f=h.getBasePixel(),p=h.isHorizontal(),x=this._getRuler(),{sharedOptions:b,includeOptions:y}=this._getSharedOptions(a,l);for(let j=a;j<a+s;j++){const S=this.getParsed(j),w=c||be(S[h.axis])?{base:f,head:f}:this._calculateBarValuePixels(j),_=this._calculateBarIndexPixels(j,x),k=(S._stacks||{})[h.axis],M={horizontal:p,base:w.base,enableBorderRadius:!k||Wd(S._custom)||u===k._top||u===k._bottom,x:p?w.head:_.center,y:p?_.center:w.head,height:p?_.size:Math.abs(w.size),width:p?Math.abs(w.size):_.size};y&&(M.options=b||this.resolveDataElementOptions(j,t[j].active?"active":l));const D=M.options||t[j].options;hw(M,D,k,u),mw(M,D,x.ratio),this.updateElement(t[j],j,M,l)}}_getStacks(t,a){const{iScale:s}=this._cachedMeta,l=s.getMatchingVisibleMetas(this._type).filter(x=>x.controller.options.grouped),c=s.options.stacked,u=[],h=this._cachedMeta.controller.getParsed(a),f=h&&h[s.axis],p=x=>{const b=x._parsed.find(j=>j[s.axis]===f),y=b&&b[x.vScale.axis];if(be(y)||isNaN(y))return!0};for(const x of l)if(!(a!==void 0&&p(x))&&((c===!1||u.indexOf(x.stack)===-1||c===void 0&&x.stack===void 0)&&u.push(x.stack),x.index===t))break;return u.length||u.push(void 0),u}_getStackCount(t){return this._getStacks(void 0,t).length}_getAxisCount(){return this._getAxis().length}getFirstScaleIdForIndexAxis(){const t=this.chart.scales,a=this.chart.options.indexAxis;return Object.keys(t).filter(s=>t[s].axis===a).shift()}_getAxis(){const t={},a=this.getFirstScaleIdForIndexAxis();for(const s of this.chart.data.datasets)t[he(this.chart.options.indexAxis==="x"?s.xAxisID:s.yAxisID,a)]=!0;return Object.keys(t)}_getStackIndex(t,a,s){const l=this._getStacks(t,s),c=a!==void 0?l.indexOf(a):-1;return c===-1?l.length-1:c}_getRuler(){const t=this.options,a=this._cachedMeta,s=a.iScale,l=[];let c,u;for(c=0,u=a.data.length;c<u;++c)l.push(s.getPixelForValue(this.getParsed(c)[s.axis],c));const h=t.barThickness;return{min:h||ow(a),pixels:l,start:s._startPixel,end:s._endPixel,stackCount:this._getStackCount(),scale:s,grouped:t.grouped,ratio:h?1:t.categoryPercentage*t.barPercentage}}_calculateBarValuePixels(t){const{_cachedMeta:{vScale:a,_stacked:s,index:l},options:{base:c,minBarLength:u}}=this,h=c||0,f=this.getParsed(t),p=f._custom,x=Wd(p);let b=f[a.axis],y=0,j=s?this.applyStack(a,f,s):b,S,w;j!==b&&(y=j-b,j=b),x&&(b=p.barStart,j=p.barEnd-p.barStart,b!==0&&ri(b)!==ri(p.barEnd)&&(y=0),y+=b);const _=!be(c)&&!x?c:y;let k=a.getPixelForValue(_);if(this.chart.getDataVisibility(t)?S=a.getPixelForValue(y+j):S=k,w=S-k,Math.abs(w)<u){w=dw(w,a,h)*u,b===h&&(k-=w/2);const M=a.getPixelForDecimal(0),D=a.getPixelForDecimal(1),U=Math.min(M,D),L=Math.max(M,D);k=Math.max(Math.min(k,L),U),S=k+w,s&&!x&&(f._stacks[a.axis]._visualValues[l]=a.getValueForPixel(S)-a.getValueForPixel(k))}if(k===a.getPixelForValue(h)){const M=ri(w)*a.getLineWidthForValue(h)/2;k+=M,w-=M}return{size:w,base:k,head:S,center:S+w/2}}_calculateBarIndexPixels(t,a){const s=a.scale,l=this.options,c=l.skipNull,u=he(l.maxBarThickness,1/0);let h,f;const p=this._getAxisCount();if(a.grouped){const x=c?this._getStackCount(t):a.stackCount,b=l.barThickness==="flex"?rw(t,a,l,x*p):lw(t,a,l,x*p),y=this.chart.options.indexAxis==="x"?this.getDataset().xAxisID:this.getDataset().yAxisID,j=this._getAxis().indexOf(he(y,this.getFirstScaleIdForIndexAxis())),S=this._getStackIndex(this.index,this._cachedMeta.stack,c?t:void 0)+j;h=b.start+b.chunk*S+b.chunk/2,f=Math.min(u,b.chunk*b.ratio)}else h=s.getPixelForValue(this.getParsed(t)[s.axis],t),f=Math.min(u,a.min*a.ratio);return{base:h-f/2,head:h+f/2,center:h,size:f}}draw(){const t=this._cachedMeta,a=t.vScale,s=t.data,l=s.length;let c=0;for(;c<l;++c)this.getParsed(c)[a.axis]!==null&&!s[c].hidden&&s[c].draw(this._ctx)}}class gw extends ya{static id="bubble";static defaults={datasetElementType:!1,dataElementType:"point",animations:{numbers:{type:"number",properties:["x","y","borderWidth","radius"]}}};static overrides={scales:{x:{type:"linear"},y:{type:"linear"}}};initialize(){this.enableOptionSharing=!0,super.initialize()}parsePrimitiveData(t,a,s,l){const c=super.parsePrimitiveData(t,a,s,l);for(let u=0;u<c.length;u++)c[u]._custom=this.resolveDataElementOptions(u+s).radius;return c}parseArrayData(t,a,s,l){const c=super.parseArrayData(t,a,s,l);for(let u=0;u<c.length;u++){const h=a[s+u];c[u]._custom=he(h[2],this.resolveDataElementOptions(u+s).radius)}return c}parseObjectData(t,a,s,l){const c=super.parseObjectData(t,a,s,l);for(let u=0;u<c.length;u++){const h=a[s+u];c[u]._custom=he(h&&h.r&&+h.r,this.resolveDataElementOptions(u+s).radius)}return c}getMaxOverflow(){const t=this._cachedMeta.data;let a=0;for(let s=t.length-1;s>=0;--s)a=Math.max(a,t[s].size(this.resolveDataElementOptions(s))/2);return a>0&&a}getLabelAndValue(t){const a=this._cachedMeta,s=this.chart.data.labels||[],{xScale:l,yScale:c}=a,u=this.getParsed(t),h=l.getLabelForValue(u.x),f=c.getLabelForValue(u.y),p=u._custom;return{label:s[t]||"",value:"("+h+", "+f+(p?", "+p:"")+")"}}update(t){const a=this._cachedMeta.data;this.updateElements(a,0,a.length,t)}updateElements(t,a,s,l){const c=l==="reset",{iScale:u,vScale:h}=this._cachedMeta,{sharedOptions:f,includeOptions:p}=this._getSharedOptions(a,l),x=u.axis,b=h.axis;for(let y=a;y<a+s;y++){const j=t[y],S=!c&&this.getParsed(y),w={},_=w[x]=c?u.getPixelForDecimal(.5):u.getPixelForValue(S[x]),k=w[b]=c?h.getBasePixel():h.getPixelForValue(S[b]);w.skip=isNaN(_)||isNaN(k),p&&(w.options=f||this.resolveDataElementOptions(y,j.active?"active":l),c&&(w.options.radius=0)),this.updateElement(j,y,w,l)}}resolveDataElementOptions(t,a){const s=this.getParsed(t);let l=super.resolveDataElementOptions(t,a);l.$shared&&(l=Object.assign({},l,{$shared:!1}));const c=l.radius;return a!=="active"&&(l.radius=0),l.radius+=he(s&&s._custom,c),l}}function xw(n,t,a){let s=1,l=1,c=0,u=0;if(t<qe){const h=n,f=h+t,p=Math.cos(h),x=Math.sin(h),b=Math.cos(f),y=Math.sin(f),j=(D,U,L)=>no(D,h,f,!0)?1:Math.max(U,U*a,L,L*a),S=(D,U,L)=>no(D,h,f,!0)?-1:Math.min(U,U*a,L,L*a),w=j(0,p,b),_=j($e,x,y),k=S(_e,p,b),M=S(_e+$e,x,y);s=(w-k)/2,l=(_-M)/2,c=-(w+k)/2,u=-(_+M)/2}return{ratioX:s,ratioY:l,offsetX:c,offsetY:u}}class Ru extends ya{static id="doughnut";static defaults={datasetElementType:!1,dataElementType:"arc",animation:{animateRotate:!0,animateScale:!1},animations:{numbers:{type:"number",properties:["circumference","endAngle","innerRadius","outerRadius","startAngle","x","y","offset","borderWidth","spacing"]}},cutout:"50%",rotation:0,circumference:360,radius:"100%",spacing:0,indexAxis:"r"};static descriptors={_scriptable:t=>t!=="spacing",_indexable:t=>t!=="spacing"&&!t.startsWith("borderDash")&&!t.startsWith("hoverBorderDash")};static overrides={aspectRatio:1,plugins:{legend:{labels:{generateLabels(t){const a=t.data,{labels:{pointStyle:s,textAlign:l,color:c,useBorderRadius:u,borderRadius:h}}=t.legend.options;return a.labels.length&&a.datasets.length?a.labels.map((f,p)=>{const b=t.getDatasetMeta(0).controller.getStyle(p);return{text:f,fillStyle:b.backgroundColor,fontColor:c,hidden:!t.getDataVisibility(p),lineDash:b.borderDash,lineDashOffset:b.borderDashOffset,lineJoin:b.borderJoinStyle,lineWidth:b.borderWidth,strokeStyle:b.borderColor,textAlign:l,pointStyle:s,borderRadius:u&&(h||b.borderRadius),index:p}}):[]}},onClick(t,a,s){s.chart.toggleDataVisibility(a.index),s.chart.update()}}}};constructor(t,a){super(t,a),this.enableOptionSharing=!0,this.innerRadius=void 0,this.outerRadius=void 0,this.offsetX=void 0,this.offsetY=void 0}linkScales(){}parse(t,a){const s=this.getDataset().data,l=this._cachedMeta;if(this._parsing===!1)l._parsed=s;else{let c=f=>+s[f];if(je(s[t])){const{key:f="value"}=this._parsing;c=p=>+xa(s[p],f)}let u,h;for(u=t,h=t+a;u<h;++u)l._parsed[u]=c(u)}}_getRotation(){return ei(this.options.rotation-90)}_getCircumference(){return ei(this.options.circumference)}_getRotationExtents(){let t=qe,a=-qe;for(let s=0;s<this.chart.data.datasets.length;++s)if(this.chart.isDatasetVisible(s)&&this.chart.getDatasetMeta(s).type===this._type){const l=this.chart.getDatasetMeta(s).controller,c=l._getRotation(),u=l._getCircumference();t=Math.min(t,c),a=Math.max(a,c+u)}return{rotation:t,circumference:a-t}}update(t){const a=this.chart,{chartArea:s}=a,l=this._cachedMeta,c=l.data,u=this.getMaxBorderWidth()+this.getMaxOffset(c)+this.options.spacing,h=Math.max((Math.min(s.width,s.height)-u)/2,0),f=Math.min(C2(this.options.cutout,h),1),p=this._getRingWeight(this.index),{circumference:x,rotation:b}=this._getRotationExtents(),{ratioX:y,ratioY:j,offsetX:S,offsetY:w}=xw(b,x,f),_=(s.width-u)/y,k=(s.height-u)/j,M=Math.max(Math.min(_,k)/2,0),D=F0(this.options.radius,M),U=Math.max(D*f,0),L=(D-U)/this._getVisibleDatasetWeightTotal();this.offsetX=S*D,this.offsetY=w*D,l.total=this.calculateTotal(),this.outerRadius=D-L*this._getRingWeightOffset(this.index),this.innerRadius=Math.max(this.outerRadius-L*p,0),this.updateElements(c,0,c.length,t)}_circumference(t,a){const s=this.options,l=this._cachedMeta,c=this._getCircumference();return a&&s.animation.animateRotate||!this.chart.getDataVisibility(t)||l._parsed[t]===null||l.data[t].hidden?0:this.calculateCircumference(l._parsed[t]*c/qe)}updateElements(t,a,s,l){const c=l==="reset",u=this.chart,h=u.chartArea,p=u.options.animation,x=(h.left+h.right)/2,b=(h.top+h.bottom)/2,y=c&&p.animateScale,j=y?0:this.innerRadius,S=y?0:this.outerRadius,{sharedOptions:w,includeOptions:_}=this._getSharedOptions(a,l);let k=this._getRotation(),M;for(M=0;M<a;++M)k+=this._circumference(M,c);for(M=a;M<a+s;++M){const D=this._circumference(M,c),U=t[M],L={x:x+this.offsetX,y:b+this.offsetY,startAngle:k,endAngle:k+D,circumference:D,outerRadius:S,innerRadius:j};_&&(L.options=w||this.resolveDataElementOptions(M,U.active?"active":l)),k+=D,this.updateElement(U,M,L,l)}}calculateTotal(){const t=this._cachedMeta,a=t.data;let s=0,l;for(l=0;l<a.length;l++){const c=t._parsed[l];c!==null&&!isNaN(c)&&this.chart.getDataVisibility(l)&&!a[l].hidden&&(s+=Math.abs(c))}return s}calculateCircumference(t){const a=this._cachedMeta.total;return a>0&&!isNaN(t)?qe*(Math.abs(t)/a):0}getLabelAndValue(t){const a=this._cachedMeta,s=this.chart,l=s.data.labels||[],c=fo(a._parsed[t],s.options.locale);return{label:l[t]||"",value:c}}getMaxBorderWidth(t){let a=0;const s=this.chart;let l,c,u,h,f;if(!t){for(l=0,c=s.data.datasets.length;l<c;++l)if(s.isDatasetVisible(l)){u=s.getDatasetMeta(l),t=u.data,h=u.controller;break}}if(!t)return 0;for(l=0,c=t.length;l<c;++l)f=h.resolveDataElementOptions(l),f.borderAlign!=="inner"&&(a=Math.max(a,f.borderWidth||0,f.hoverBorderWidth||0));return a}getMaxOffset(t){let a=0;for(let s=0,l=t.length;s<l;++s){const c=this.resolveDataElementOptions(s);a=Math.max(a,c.offset||0,c.hoverOffset||0)}return a}_getRingWeightOffset(t){let a=0;for(let s=0;s<t;++s)this.chart.isDatasetVisible(s)&&(a+=this._getRingWeight(s));return a}_getRingWeight(t){return Math.max(he(this.chart.data.datasets[t].weight,1),0)}_getVisibleDatasetWeightTotal(){return this._getRingWeightOffset(this.chart.data.datasets.length)||1}}class bw extends ya{static id="line";static defaults={datasetElementType:"line",dataElementType:"point",showLine:!0,spanGaps:!1};static overrides={scales:{_index_:{type:"category"},_value_:{type:"linear"}}};initialize(){this.enableOptionSharing=!0,this.supportsDecimation=!0,super.initialize()}update(t){const a=this._cachedMeta,{dataset:s,data:l=[],_dataset:c}=a,u=this.chart._animationsDisabled;let{start:h,count:f}=$0(a,l,u);this._drawStart=h,this._drawCount=f,J0(a)&&(h=0,f=l.length),s._chart=this.chart,s._datasetIndex=this.index,s._decimated=!!c._decimated,s.points=l;const p=this.resolveDatasetElementOptions(t);this.options.showLine||(p.borderWidth=0),p.segment=this.options.segment,this.updateElement(s,void 0,{animated:!u,options:p},t),this.updateElements(l,h,f,t)}updateElements(t,a,s,l){const c=l==="reset",{iScale:u,vScale:h,_stacked:f,_dataset:p}=this._cachedMeta,{sharedOptions:x,includeOptions:b}=this._getSharedOptions(a,l),y=u.axis,j=h.axis,{spanGaps:S,segment:w}=this.options,_=Un(S)?S:Number.POSITIVE_INFINITY,k=this.chart._animationsDisabled||c||l==="none",M=a+s,D=t.length;let U=a>0&&this.getParsed(a-1);for(let L=0;L<D;++L){const X=t[L],V=k?X:{};if(L<a||L>=M){V.skip=!0;continue}const W=this.getParsed(L),K=be(W[j]),ie=V[y]=u.getPixelForValue(W[y],L),Q=V[j]=c||K?h.getBasePixel():h.getPixelForValue(f?this.applyStack(h,W,f):W[j],L);V.skip=isNaN(ie)||isNaN(Q)||K,V.stop=L>0&&Math.abs(W[y]-U[y])>_,w&&(V.parsed=W,V.raw=p.data[L]),b&&(V.options=x||this.resolveDataElementOptions(L,X.active?"active":l)),k||this.updateElement(X,L,V,l),U=W}}getMaxOverflow(){const t=this._cachedMeta,a=t.dataset,s=a.options&&a.options.borderWidth||0,l=t.data||[];if(!l.length)return s;const c=l[0].size(this.resolveDataElementOptions(0)),u=l[l.length-1].size(this.resolveDataElementOptions(l.length-1));return Math.max(s,c,u)/2}draw(){const t=this._cachedMeta;t.dataset.updateControlPoints(this.chart.chartArea,t.iScale.axis),super.draw()}}class bx extends ya{static id="polarArea";static defaults={dataElementType:"arc",animation:{animateRotate:!0,animateScale:!0},animations:{numbers:{type:"number",properties:["x","y","startAngle","endAngle","innerRadius","outerRadius"]}},indexAxis:"r",startAngle:0};static overrides={aspectRatio:1,plugins:{legend:{labels:{generateLabels(t){const a=t.data;if(a.labels.length&&a.datasets.length){const{labels:{pointStyle:s,color:l}}=t.legend.options;return a.labels.map((c,u)=>{const f=t.getDatasetMeta(0).controller.getStyle(u);return{text:c,fillStyle:f.backgroundColor,strokeStyle:f.borderColor,fontColor:l,lineWidth:f.borderWidth,pointStyle:s,hidden:!t.getDataVisibility(u),index:u}})}return[]}},onClick(t,a,s){s.chart.toggleDataVisibility(a.index),s.chart.update()}}},scales:{r:{type:"radialLinear",angleLines:{display:!1},beginAtZero:!0,grid:{circular:!0},pointLabels:{display:!1},startAngle:0}}};constructor(t,a){super(t,a),this.innerRadius=void 0,this.outerRadius=void 0}getLabelAndValue(t){const a=this._cachedMeta,s=this.chart,l=s.data.labels||[],c=fo(a._parsed[t].r,s.options.locale);return{label:l[t]||"",value:c}}parseObjectData(t,a,s,l){return lx.bind(this)(t,a,s,l)}update(t){const a=this._cachedMeta.data;this._updateRadius(),this.updateElements(a,0,a.length,t)}getMinMax(){const t=this._cachedMeta,a={min:Number.POSITIVE_INFINITY,max:Number.NEGATIVE_INFINITY};return t.data.forEach((s,l)=>{const c=this.getParsed(l).r;!isNaN(c)&&this.chart.getDataVisibility(l)&&(c<a.min&&(a.min=c),c>a.max&&(a.max=c))}),a}_updateRadius(){const t=this.chart,a=t.chartArea,s=t.options,l=Math.min(a.right-a.left,a.bottom-a.top),c=Math.max(l/2,0),u=Math.max(s.cutoutPercentage?c/100*s.cutoutPercentage:1,0),h=(c-u)/t.getVisibleDatasetCount();this.outerRadius=c-h*this.index,this.innerRadius=this.outerRadius-h}updateElements(t,a,s,l){const c=l==="reset",u=this.chart,f=u.options.animation,p=this._cachedMeta.rScale,x=p.xCenter,b=p.yCenter,y=p.getIndexAngle(0)-.5*_e;let j=y,S;const w=360/this.countVisibleElements();for(S=0;S<a;++S)j+=this._computeAngle(S,l,w);for(S=a;S<a+s;S++){const _=t[S];let k=j,M=j+this._computeAngle(S,l,w),D=u.getDataVisibility(S)?p.getDistanceFromCenterForValue(this.getParsed(S).r):0;j=M,c&&(f.animateScale&&(D=0),f.animateRotate&&(k=M=y));const U={x,y:b,innerRadius:0,outerRadius:D,startAngle:k,endAngle:M,options:this.resolveDataElementOptions(S,_.active?"active":l)};this.updateElement(_,S,U,l)}}countVisibleElements(){const t=this._cachedMeta;let a=0;return t.data.forEach((s,l)=>{!isNaN(this.getParsed(l).r)&&this.chart.getDataVisibility(l)&&a++}),a}_computeAngle(t,a,s){return this.chart.getDataVisibility(t)?ei(this.resolveDataElementOptions(t,a).angle||s):0}}class vw extends Ru{static id="pie";static defaults={cutout:0,rotation:0,circumference:360,radius:"100%"}}class yw extends ya{static id="radar";static defaults={datasetElementType:"line",dataElementType:"point",indexAxis:"r",showLine:!0,elements:{line:{fill:"start"}}};static overrides={aspectRatio:1,scales:{r:{type:"radialLinear"}}};getLabelAndValue(t){const a=this._cachedMeta.vScale,s=this.getParsed(t);return{label:a.getLabels()[t],value:""+a.getLabelForValue(s[a.axis])}}parseObjectData(t,a,s,l){return lx.bind(this)(t,a,s,l)}update(t){const a=this._cachedMeta,s=a.dataset,l=a.data||[],c=a.iScale.getLabels();if(s.points=l,t!=="resize"){const u=this.resolveDatasetElementOptions(t);this.options.showLine||(u.borderWidth=0);const h={_loop:!0,_fullLoop:c.length===l.length,options:u};this.updateElement(s,void 0,h,t)}this.updateElements(l,0,l.length,t)}updateElements(t,a,s,l){const c=this._cachedMeta.rScale,u=l==="reset";for(let h=a;h<a+s;h++){const f=t[h],p=this.resolveDataElementOptions(h,f.active?"active":l),x=c.getPointPositionForValue(h,this.getParsed(h).r),b=u?c.xCenter:x.x,y=u?c.yCenter:x.y,j={x:b,y,angle:x.angle,skip:isNaN(b)||isNaN(y),options:p};this.updateElement(f,h,j,l)}}}class jw extends ya{static id="scatter";static defaults={datasetElementType:!1,dataElementType:"point",showLine:!1,fill:!1};static overrides={interaction:{mode:"point"},scales:{x:{type:"linear"},y:{type:"linear"}}};getLabelAndValue(t){const a=this._cachedMeta,s=this.chart.data.labels||[],{xScale:l,yScale:c}=a,u=this.getParsed(t),h=l.getLabelForValue(u.x),f=c.getLabelForValue(u.y);return{label:s[t]||"",value:"("+h+", "+f+")"}}update(t){const a=this._cachedMeta,{data:s=[]}=a,l=this.chart._animationsDisabled;let{start:c,count:u}=$0(a,s,l);if(this._drawStart=c,this._drawCount=u,J0(a)&&(c=0,u=s.length),this.options.showLine){this.datasetElementType||this.addElements();const{dataset:h,_dataset:f}=a;h._chart=this.chart,h._datasetIndex=this.index,h._decimated=!!f._decimated,h.points=s;const p=this.resolveDatasetElementOptions(t);p.segment=this.options.segment,this.updateElement(h,void 0,{animated:!l,options:p},t)}else this.datasetElementType&&(delete a.dataset,this.datasetElementType=!1);this.updateElements(s,c,u,t)}addElements(){const{showLine:t}=this.options;!this.datasetElementType&&t&&(this.datasetElementType=this.chart.registry.getElement("line")),super.addElements()}updateElements(t,a,s,l){const c=l==="reset",{iScale:u,vScale:h,_stacked:f,_dataset:p}=this._cachedMeta,x=this.resolveDataElementOptions(a,l),b=this.getSharedOptions(x),y=this.includeOptions(l,b),j=u.axis,S=h.axis,{spanGaps:w,segment:_}=this.options,k=Un(w)?w:Number.POSITIVE_INFINITY,M=this.chart._animationsDisabled||c||l==="none";let D=a>0&&this.getParsed(a-1);for(let U=a;U<a+s;++U){const L=t[U],X=this.getParsed(U),V=M?L:{},W=be(X[S]),K=V[j]=u.getPixelForValue(X[j],U),ie=V[S]=c||W?h.getBasePixel():h.getPixelForValue(f?this.applyStack(h,X,f):X[S],U);V.skip=isNaN(K)||isNaN(ie)||W,V.stop=U>0&&Math.abs(X[j]-D[j])>k,_&&(V.parsed=X,V.raw=p.data[U]),y&&(V.options=b||this.resolveDataElementOptions(U,L.active?"active":l)),M||this.updateElement(L,U,V,l),D=X}this.updateSharedOptions(b,l,x)}getMaxOverflow(){const t=this._cachedMeta,a=t.data||[];if(!this.options.showLine){let h=0;for(let f=a.length-1;f>=0;--f)h=Math.max(h,a[f].size(this.resolveDataElementOptions(f))/2);return h>0&&h}const s=t.dataset,l=s.options&&s.options.borderWidth||0;if(!a.length)return l;const c=a[0].size(this.resolveDataElementOptions(0)),u=a[a.length-1].size(this.resolveDataElementOptions(a.length-1));return Math.max(l,c,u)/2}}var ww=Object.freeze({__proto__:null,BarController:pw,BubbleController:gw,DoughnutController:Ru,LineController:bw,PieController:vw,PolarAreaController:bx,RadarController:yw,ScatterController:jw});function Va(){throw new Error("This method is not implemented: Check that a complete date adapter is provided.")}class Lu{static override(t){Object.assign(Lu.prototype,t)}options;constructor(t){this.options=t||{}}init(){}formats(){return Va()}parse(){return Va()}format(){return Va()}add(){return Va()}diff(){return Va()}startOf(){return Va()}endOf(){return Va()}}var Nw={_date:Lu};function Sw(n,t,a,s){const{controller:l,data:c,_sorted:u}=n,h=l._cachedMeta.iScale,f=n.dataset&&n.dataset.options?n.dataset.options.spanGaps:null;if(h&&t===h.axis&&t!=="r"&&u&&c.length){const p=h._reversePixels?U2:Oi;if(s){if(l._sharedOptions){const x=c[0],b=typeof x.getRange=="function"&&x.getRange(t);if(b){const y=p(c,t,a-b),j=p(c,t,a+b);return{lo:y.lo,hi:j.hi}}}}else{const x=p(c,t,a);if(f){const{vScale:b}=l._cachedMeta,{_parsed:y}=n,j=y.slice(0,x.lo+1).reverse().findIndex(w=>!be(w[b.axis]));x.lo-=Math.max(0,j);const S=y.slice(x.hi).findIndex(w=>!be(w[b.axis]));x.hi+=Math.max(0,S)}return x}}return{lo:0,hi:c.length-1}}function ur(n,t,a,s,l){const c=n.getSortedVisibleDatasetMetas(),u=a[t];for(let h=0,f=c.length;h<f;++h){const{index:p,data:x}=c[h],{lo:b,hi:y}=Sw(c[h],t,u,l);for(let j=b;j<=y;++j){const S=x[j];S.skip||s(S,p,j)}}}function _w(n){const t=n.indexOf("x")!==-1,a=n.indexOf("y")!==-1;return function(s,l){const c=t?Math.abs(s.x-l.x):0,u=a?Math.abs(s.y-l.y):0;return Math.sqrt(Math.pow(c,2)+Math.pow(u,2))}}function Qd(n,t,a,s,l){const c=[];return!l&&!n.isPointInArea(t)||ur(n,a,t,function(h,f,p){!l&&!Ri(h,n.chartArea,0)||h.inRange(t.x,t.y,s)&&c.push({element:h,datasetIndex:f,index:p})},!0),c}function kw(n,t,a,s){let l=[];function c(u,h,f){const{startAngle:p,endAngle:x}=u.getProps(["startAngle","endAngle"],s),{angle:b}=W0(u,{x:t.x,y:t.y});no(b,p,x)&&l.push({element:u,datasetIndex:h,index:f})}return ur(n,a,t,c),l}function Cw(n,t,a,s,l,c){let u=[];const h=_w(a);let f=Number.POSITIVE_INFINITY;function p(x,b,y){const j=x.inRange(t.x,t.y,l);if(s&&!j)return;const S=x.getCenterPoint(l);if(!(!!c||n.isPointInArea(S))&&!j)return;const _=h(t,S);_<f?(u=[{element:x,datasetIndex:b,index:y}],f=_):_===f&&u.push({element:x,datasetIndex:b,index:y})}return ur(n,a,t,p),u}function Id(n,t,a,s,l,c){return!c&&!n.isPointInArea(t)?[]:a==="r"&&!s?kw(n,t,a,l):Cw(n,t,a,s,l,c)}function Dg(n,t,a,s,l){const c=[],u=a==="x"?"inXRange":"inYRange";let h=!1;return ur(n,a,t,(f,p,x)=>{f[u]&&f[u](t[a],l)&&(c.push({element:f,datasetIndex:p,index:x}),h=h||f.inRange(t.x,t.y,l))}),s&&!h?[]:c}var Mw={modes:{index(n,t,a,s){const l=Fa(t,n),c=a.axis||"x",u=a.includeInvisible||!1,h=a.intersect?Qd(n,l,c,s,u):Id(n,l,c,!1,s,u),f=[];return h.length?(n.getSortedVisibleDatasetMetas().forEach(p=>{const x=h[0].index,b=p.data[x];b&&!b.skip&&f.push({element:b,datasetIndex:p.index,index:x})}),f):[]},dataset(n,t,a,s){const l=Fa(t,n),c=a.axis||"xy",u=a.includeInvisible||!1;let h=a.intersect?Qd(n,l,c,s,u):Id(n,l,c,!1,s,u);if(h.length>0){const f=h[0].datasetIndex,p=n.getDatasetMeta(f).data;h=[];for(let x=0;x<p.length;++x)h.push({element:p[x],datasetIndex:f,index:x})}return h},point(n,t,a,s){const l=Fa(t,n),c=a.axis||"xy",u=a.includeInvisible||!1;return Qd(n,l,c,s,u)},nearest(n,t,a,s){const l=Fa(t,n),c=a.axis||"xy",u=a.includeInvisible||!1;return Id(n,l,c,a.intersect,s,u)},x(n,t,a,s){const l=Fa(t,n);return Dg(n,l,"x",a.intersect,s)},y(n,t,a,s){const l=Fa(t,n);return Dg(n,l,"y",a.intersect,s)}}};const vx=["left","top","right","bottom"];function Vs(n,t){return n.filter(a=>a.pos===t)}function Og(n,t){return n.filter(a=>vx.indexOf(a.pos)===-1&&a.box.axis===t)}function Ps(n,t){return n.sort((a,s)=>{const l=t?s:a,c=t?a:s;return l.weight===c.weight?l.index-c.index:l.weight-c.weight})}function Ew(n){const t=[];let a,s,l,c,u,h;for(a=0,s=(n||[]).length;a<s;++a)l=n[a],{position:c,options:{stack:u,stackWeight:h=1}}=l,t.push({index:a,box:l,pos:c,horizontal:l.isHorizontal(),weight:l.weight,stack:u&&c+u,stackWeight:h});return t}function zw(n){const t={};for(const a of n){const{stack:s,pos:l,stackWeight:c}=a;if(!s||!vx.includes(l))continue;const u=t[s]||(t[s]={count:0,placed:0,weight:0,size:0});u.count++,u.weight+=c}return t}function Aw(n,t){const a=zw(n),{vBoxMaxWidth:s,hBoxMaxHeight:l}=t;let c,u,h;for(c=0,u=n.length;c<u;++c){h=n[c];const{fullSize:f}=h.box,p=a[h.stack],x=p&&h.stackWeight/p.weight;h.horizontal?(h.width=x?x*s:f&&t.availableWidth,h.height=l):(h.width=s,h.height=x?x*l:f&&t.availableHeight)}return a}function Tw(n){const t=Ew(n),a=Ps(t.filter(p=>p.box.fullSize),!0),s=Ps(Vs(t,"left"),!0),l=Ps(Vs(t,"right")),c=Ps(Vs(t,"top"),!0),u=Ps(Vs(t,"bottom")),h=Og(t,"x"),f=Og(t,"y");return{fullSize:a,leftAndTop:s.concat(c),rightAndBottom:l.concat(f).concat(u).concat(h),chartArea:Vs(t,"chartArea"),vertical:s.concat(l).concat(f),horizontal:c.concat(u).concat(h)}}function Rg(n,t,a,s){return Math.max(n[a],t[a])+Math.max(n[s],t[s])}function yx(n,t){n.top=Math.max(n.top,t.top),n.left=Math.max(n.left,t.left),n.bottom=Math.max(n.bottom,t.bottom),n.right=Math.max(n.right,t.right)}function Dw(n,t,a,s){const{pos:l,box:c}=a,u=n.maxPadding;if(!je(l)){a.size&&(n[l]-=a.size);const b=s[a.stack]||{size:0,count:1};b.size=Math.max(b.size,a.horizontal?c.height:c.width),a.size=b.size/b.count,n[l]+=a.size}c.getPadding&&yx(u,c.getPadding());const h=Math.max(0,t.outerWidth-Rg(u,n,"left","right")),f=Math.max(0,t.outerHeight-Rg(u,n,"top","bottom")),p=h!==n.w,x=f!==n.h;return n.w=h,n.h=f,a.horizontal?{same:p,other:x}:{same:x,other:p}}function Ow(n){const t=n.maxPadding;function a(s){const l=Math.max(t[s]-n[s],0);return n[s]+=l,l}n.y+=a("top"),n.x+=a("left"),a("right"),a("bottom")}function Rw(n,t){const a=t.maxPadding;function s(l){const c={left:0,top:0,right:0,bottom:0};return l.forEach(u=>{c[u]=Math.max(t[u],a[u])}),c}return s(n?["left","right"]:["top","bottom"])}function Qs(n,t,a,s){const l=[];let c,u,h,f,p,x;for(c=0,u=n.length,p=0;c<u;++c){h=n[c],f=h.box,f.update(h.width||t.w,h.height||t.h,Rw(h.horizontal,t));const{same:b,other:y}=Dw(t,a,h,s);p|=b&&l.length,x=x||y,f.fullSize||l.push(h)}return p&&Qs(l,t,a,s)||x}function Yl(n,t,a,s,l){n.top=a,n.left=t,n.right=t+s,n.bottom=a+l,n.width=s,n.height=l}function Lg(n,t,a,s){const l=a.padding;let{x:c,y:u}=t;for(const h of n){const f=h.box,p=s[h.stack]||{placed:0,weight:1},x=h.stackWeight/p.weight||1;if(h.horizontal){const b=t.w*x,y=p.size||f.height;ao(p.start)&&(u=p.start),f.fullSize?Yl(f,l.left,u,a.outerWidth-l.right-l.left,y):Yl(f,t.left+p.placed,u,b,y),p.start=u,p.placed+=b,u=f.bottom}else{const b=t.h*x,y=p.size||f.width;ao(p.start)&&(c=p.start),f.fullSize?Yl(f,c,l.top,y,a.outerHeight-l.bottom-l.top):Yl(f,c,t.top+p.placed,y,b),p.start=c,p.placed+=b,c=f.right}}t.x=c,t.y=u}var gt={addBox(n,t){n.boxes||(n.boxes=[]),t.fullSize=t.fullSize||!1,t.position=t.position||"top",t.weight=t.weight||0,t._layers=t._layers||function(){return[{z:0,draw(a){t.draw(a)}}]},n.boxes.push(t)},removeBox(n,t){const a=n.boxes?n.boxes.indexOf(t):-1;a!==-1&&n.boxes.splice(a,1)},configure(n,t,a){t.fullSize=a.fullSize,t.position=a.position,t.weight=a.weight},update(n,t,a,s){if(!n)return;const l=xt(n.options.layout.padding),c=Math.max(t-l.width,0),u=Math.max(a-l.height,0),h=Tw(n.boxes),f=h.vertical,p=h.horizontal;Ae(n.boxes,w=>{typeof w.beforeLayout=="function"&&w.beforeLayout()});const x=f.reduce((w,_)=>_.box.options&&_.box.options.display===!1?w:w+1,0)||1,b=Object.freeze({outerWidth:t,outerHeight:a,padding:l,availableWidth:c,availableHeight:u,vBoxMaxWidth:c/2/x,hBoxMaxHeight:u/2}),y=Object.assign({},l);yx(y,xt(s));const j=Object.assign({maxPadding:y,w:c,h:u,x:l.left,y:l.top},l),S=Aw(f.concat(p),b);Qs(h.fullSize,j,b,S),Qs(f,j,b,S),Qs(p,j,b,S)&&Qs(f,j,b,S),Ow(j),Lg(h.leftAndTop,j,b,S),j.x+=j.w,j.y+=j.h,Lg(h.rightAndBottom,j,b,S),n.chartArea={left:j.left,top:j.top,right:j.left+j.w,bottom:j.top+j.h,height:j.h,width:j.w},Ae(h.chartArea,w=>{const _=w.box;Object.assign(_,n.chartArea),_.update(j.w,j.h,{left:0,top:0,right:0,bottom:0})})}};class jx{acquireContext(t,a){}releaseContext(t){return!1}addEventListener(t,a,s){}removeEventListener(t,a,s){}getDevicePixelRatio(){return 1}getMaximumSize(t,a,s,l){return a=Math.max(0,a||t.width),s=s||t.height,{width:a,height:Math.max(0,l?Math.floor(a/l):s)}}isAttached(t){return!0}updateConfig(t){}}class Lw extends jx{acquireContext(t){return t&&t.getContext&&t.getContext("2d")||null}updateConfig(t){t.options.animation=!1}}const Ql="$chartjs",Bw={touchstart:"mousedown",touchmove:"mousemove",touchend:"mouseup",pointerenter:"mouseenter",pointerdown:"mousedown",pointermove:"mousemove",pointerup:"mouseup",pointerleave:"mouseout",pointerout:"mouseout"},Bg=n=>n===null||n==="";function Hw(n,t){const a=n.style,s=n.getAttribute("height"),l=n.getAttribute("width");if(n[Ql]={initial:{height:s,width:l,style:{display:a.display,height:a.height,width:a.width}}},a.display=a.display||"block",a.boxSizing=a.boxSizing||"border-box",Bg(l)){const c=yg(n,"width");c!==void 0&&(n.width=c)}if(Bg(s))if(n.style.height==="")n.height=n.width/(t||2);else{const c=yg(n,"height");c!==void 0&&(n.height=c)}return n}const wx=Dj?{passive:!0}:!1;function Yw(n,t,a){n&&n.addEventListener(t,a,wx)}function Uw(n,t,a){n&&n.canvas&&n.canvas.removeEventListener(t,a,wx)}function qw(n,t){const a=Bw[n.type]||n.type,{x:s,y:l}=Fa(n,t);return{type:a,chart:t,native:n,x:s!==void 0?s:null,y:l!==void 0?l:null}}function ir(n,t){for(const a of n)if(a===t||a.contains(t))return!0}function Vw(n,t,a){const s=n.canvas,l=new MutationObserver(c=>{let u=!1;for(const h of c)u=u||ir(h.addedNodes,s),u=u&&!ir(h.removedNodes,s);u&&a()});return l.observe(document,{childList:!0,subtree:!0}),l}function Pw(n,t,a){const s=n.canvas,l=new MutationObserver(c=>{let u=!1;for(const h of c)u=u||ir(h.removedNodes,s),u=u&&!ir(h.addedNodes,s);u&&a()});return l.observe(document,{childList:!0,subtree:!0}),l}const oo=new Map;let Hg=0;function Nx(){const n=window.devicePixelRatio;n!==Hg&&(Hg=n,oo.forEach((t,a)=>{a.currentDevicePixelRatio!==n&&t()}))}function Fw(n,t){oo.size||window.addEventListener("resize",Nx),oo.set(n,t)}function Xw(n){oo.delete(n),oo.size||window.removeEventListener("resize",Nx)}function Gw(n,t,a){const s=n.canvas,l=s&&Ou(s);if(!l)return;const c=K0((h,f)=>{const p=l.clientWidth;a(h,f),p<l.clientWidth&&a()},window),u=new ResizeObserver(h=>{const f=h[0],p=f.contentRect.width,x=f.contentRect.height;p===0&&x===0||c(p,x)});return u.observe(l),Fw(n,c),u}function Zd(n,t,a){a&&a.disconnect(),t==="resize"&&Xw(n)}function Ww(n,t,a){const s=n.canvas,l=K0(c=>{n.ctx!==null&&a(qw(c,n))},n);return Yw(s,t,l),l}class Qw extends jx{acquireContext(t,a){const s=t&&t.getContext&&t.getContext("2d");return s&&s.canvas===t?(Hw(t,a),s):null}releaseContext(t){const a=t.canvas;if(!a[Ql])return!1;const s=a[Ql].initial;["height","width"].forEach(c=>{const u=s[c];be(u)?a.removeAttribute(c):a.setAttribute(c,u)});const l=s.style||{};return Object.keys(l).forEach(c=>{a.style[c]=l[c]}),a.width=a.width,delete a[Ql],!0}addEventListener(t,a,s){this.removeEventListener(t,a);const l=t.$proxies||(t.$proxies={}),u={attach:Vw,detach:Pw,resize:Gw}[a]||Ww;l[a]=u(t,a,s)}removeEventListener(t,a){const s=t.$proxies||(t.$proxies={}),l=s[a];if(!l)return;({attach:Zd,detach:Zd,resize:Zd}[a]||Uw)(t,a,l),s[a]=void 0}getDevicePixelRatio(){return window.devicePixelRatio}getMaximumSize(t,a,s,l){return Tj(t,a,s,l)}isAttached(t){const a=t&&Ou(t);return!!(a&&a.isConnected)}}function Iw(n){return!Du()||typeof OffscreenCanvas<"u"&&n instanceof OffscreenCanvas?Lw:Qw}class Ui{static defaults={};static defaultRoutes=void 0;x;y;active=!1;options;$animations;tooltipPosition(t){const{x:a,y:s}=this.getProps(["x","y"],t);return{x:a,y:s}}hasValue(){return Un(this.x)&&Un(this.y)}getProps(t,a){const s=this.$animations;if(!a||!s)return this;const l={};return t.forEach(c=>{l[c]=s[c]&&s[c].active()?s[c]._to:this[c]}),l}}function Zw(n,t){const a=n.options.ticks,s=Kw(n),l=Math.min(a.maxTicksLimit||s,s),c=a.major.enabled?Jw(t):[],u=c.length,h=c[0],f=c[u-1],p=[];if(u>l)return e5(t,p,c,u/l),p;const x=$w(c,t,l);if(u>0){let b,y;const j=u>1?Math.round((f-h)/(u-1)):null;for(Ul(t,p,x,be(j)?0:h-j,h),b=0,y=u-1;b<y;b++)Ul(t,p,x,c[b],c[b+1]);return Ul(t,p,x,f,be(j)?t.length:f+j),p}return Ul(t,p,x),p}function Kw(n){const t=n.options.offset,a=n._tickSize(),s=n._length/a+(t?0:1),l=n._maxLength/a;return Math.floor(Math.min(s,l))}function $w(n,t,a){const s=t5(n),l=t.length/a;if(!s)return Math.max(l,1);const c=R2(s);for(let u=0,h=c.length-1;u<h;u++){const f=c[u];if(f>l)return f}return Math.max(l,1)}function Jw(n){const t=[];let a,s;for(a=0,s=n.length;a<s;a++)n[a].major&&t.push(a);return t}function e5(n,t,a,s){let l=0,c=a[0],u;for(s=Math.ceil(s),u=0;u<n.length;u++)u===c&&(t.push(n[u]),l++,c=a[l*s])}function Ul(n,t,a,s,l){const c=he(s,0),u=Math.min(he(l,n.length),n.length);let h=0,f,p,x;for(a=Math.ceil(a),l&&(f=l-s,a=f/Math.floor(f/a)),x=c;x<0;)h++,x=Math.round(c+h*a);for(p=Math.max(c,0);p<u;p++)p===x&&(t.push(n[p]),h++,x=Math.round(c+h*a))}function t5(n){const t=n.length;let a,s;if(t<2)return!1;for(s=n[0],a=1;a<t;++a)if(n[a]-n[a-1]!==s)return!1;return s}const i5=n=>n==="left"?"right":n==="right"?"left":n,Yg=(n,t,a)=>t==="top"||t==="left"?n[t]+a:n[t]-a,Ug=(n,t)=>Math.min(t||n,n);function qg(n,t){const a=[],s=n.length/t,l=n.length;let c=0;for(;c<l;c+=s)a.push(n[Math.floor(c)]);return a}function a5(n,t,a){const s=n.ticks.length,l=Math.min(t,s-1),c=n._startPixel,u=n._endPixel,h=1e-6;let f=n.getPixelForTick(l),p;if(!(a&&(s===1?p=Math.max(f-c,u-f):t===0?p=(n.getPixelForTick(1)-f)/2:p=(f-n.getPixelForTick(l-1))/2,f+=l<t?p:-p,f<c-h||f>u+h)))return f}function n5(n,t){Ae(n,a=>{const s=a.gc,l=s.length/2;let c;if(l>t){for(c=0;c<l;++c)delete a.data[s[c]];s.splice(0,l)}})}function Fs(n){return n.drawTicks?n.tickLength:0}function Vg(n,t){if(!n.display)return 0;const a=nt(n.font,t),s=xt(n.padding);return(Pe(n.text)?n.text.length:1)*a.lineHeight+s.height}function s5(n,t){return va(n,{scale:t,type:"scale"})}function o5(n,t,a){return va(n,{tick:a,index:t,type:"tick"})}function l5(n,t,a){let s=Cu(n);return(a&&t!=="right"||!a&&t==="right")&&(s=i5(s)),s}function r5(n,t,a,s){const{top:l,left:c,bottom:u,right:h,chart:f}=n,{chartArea:p,scales:x}=f;let b=0,y,j,S;const w=u-l,_=h-c;if(n.isHorizontal()){if(j=mt(s,c,h),je(a)){const k=Object.keys(a)[0],M=a[k];S=x[k].getPixelForValue(M)+w-t}else a==="center"?S=(p.bottom+p.top)/2+w-t:S=Yg(n,a,t);y=h-c}else{if(je(a)){const k=Object.keys(a)[0],M=a[k];j=x[k].getPixelForValue(M)-_+t}else a==="center"?j=(p.left+p.right)/2-_+t:j=Yg(n,a,t);S=mt(s,u,l),b=a==="left"?-$e:$e}return{titleX:j,titleY:S,maxWidth:y,rotation:b}}class Za extends Ui{constructor(t){super(),this.id=t.id,this.type=t.type,this.options=void 0,this.ctx=t.ctx,this.chart=t.chart,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this._margins={left:0,right:0,top:0,bottom:0},this.maxWidth=void 0,this.maxHeight=void 0,this.paddingTop=void 0,this.paddingBottom=void 0,this.paddingLeft=void 0,this.paddingRight=void 0,this.axis=void 0,this.labelRotation=void 0,this.min=void 0,this.max=void 0,this._range=void 0,this.ticks=[],this._gridLineItems=null,this._labelItems=null,this._labelSizes=null,this._length=0,this._maxLength=0,this._longestTextCache={},this._startPixel=void 0,this._endPixel=void 0,this._reversePixels=!1,this._userMax=void 0,this._userMin=void 0,this._suggestedMax=void 0,this._suggestedMin=void 0,this._ticksLength=0,this._borderValue=0,this._cache={},this._dataLimitsCached=!1,this.$context=void 0}init(t){this.options=t.setContext(this.getContext()),this.axis=t.axis,this._userMin=this.parse(t.min),this._userMax=this.parse(t.max),this._suggestedMin=this.parse(t.suggestedMin),this._suggestedMax=this.parse(t.suggestedMax)}parse(t,a){return t}getUserBounds(){let{_userMin:t,_userMax:a,_suggestedMin:s,_suggestedMax:l}=this;return t=Yt(t,Number.POSITIVE_INFINITY),a=Yt(a,Number.NEGATIVE_INFINITY),s=Yt(s,Number.POSITIVE_INFINITY),l=Yt(l,Number.NEGATIVE_INFINITY),{min:Yt(t,s),max:Yt(a,l),minDefined:Qe(t),maxDefined:Qe(a)}}getMinMax(t){let{min:a,max:s,minDefined:l,maxDefined:c}=this.getUserBounds(),u;if(l&&c)return{min:a,max:s};const h=this.getMatchingVisibleMetas();for(let f=0,p=h.length;f<p;++f)u=h[f].controller.getMinMax(this,t),l||(a=Math.min(a,u.min)),c||(s=Math.max(s,u.max));return a=c&&a>s?s:a,s=l&&a>s?a:s,{min:Yt(a,Yt(s,a)),max:Yt(s,Yt(a,s))}}getPadding(){return{left:this.paddingLeft||0,top:this.paddingTop||0,right:this.paddingRight||0,bottom:this.paddingBottom||0}}getTicks(){return this.ticks}getLabels(){const t=this.chart.data;return this.options.labels||(this.isHorizontal()?t.xLabels:t.yLabels)||t.labels||[]}getLabelItems(t=this.chart.chartArea){return this._labelItems||(this._labelItems=this._computeLabelItems(t))}beforeLayout(){this._cache={},this._dataLimitsCached=!1}beforeUpdate(){He(this.options.beforeUpdate,[this])}update(t,a,s){const{beginAtZero:l,grace:c,ticks:u}=this.options,h=u.sampleSize;this.beforeUpdate(),this.maxWidth=t,this.maxHeight=a,this._margins=s=Object.assign({left:0,right:0,top:0,bottom:0},s),this.ticks=null,this._labelSizes=null,this._gridLineItems=null,this._labelItems=null,this.beforeSetDimensions(),this.setDimensions(),this.afterSetDimensions(),this._maxLength=this.isHorizontal()?this.width+s.left+s.right:this.height+s.top+s.bottom,this._dataLimitsCached||(this.beforeDataLimits(),this.determineDataLimits(),this.afterDataLimits(),this._range=dj(this,c,l),this._dataLimitsCached=!0),this.beforeBuildTicks(),this.ticks=this.buildTicks()||[],this.afterBuildTicks();const f=h<this.ticks.length;this._convertTicksToLabels(f?qg(this.ticks,h):this.ticks),this.configure(),this.beforeCalculateLabelRotation(),this.calculateLabelRotation(),this.afterCalculateLabelRotation(),u.display&&(u.autoSkip||u.source==="auto")&&(this.ticks=Zw(this,this.ticks),this._labelSizes=null,this.afterAutoSkip()),f&&this._convertTicksToLabels(this.ticks),this.beforeFit(),this.fit(),this.afterFit(),this.afterUpdate()}configure(){let t=this.options.reverse,a,s;this.isHorizontal()?(a=this.left,s=this.right):(a=this.top,s=this.bottom,t=!t),this._startPixel=a,this._endPixel=s,this._reversePixels=t,this._length=s-a,this._alignToPixels=this.options.alignToPixels}afterUpdate(){He(this.options.afterUpdate,[this])}beforeSetDimensions(){He(this.options.beforeSetDimensions,[this])}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=0,this.right=this.width):(this.height=this.maxHeight,this.top=0,this.bottom=this.height),this.paddingLeft=0,this.paddingTop=0,this.paddingRight=0,this.paddingBottom=0}afterSetDimensions(){He(this.options.afterSetDimensions,[this])}_callHooks(t){this.chart.notifyPlugins(t,this.getContext()),He(this.options[t],[this])}beforeDataLimits(){this._callHooks("beforeDataLimits")}determineDataLimits(){}afterDataLimits(){this._callHooks("afterDataLimits")}beforeBuildTicks(){this._callHooks("beforeBuildTicks")}buildTicks(){return[]}afterBuildTicks(){this._callHooks("afterBuildTicks")}beforeTickToLabelConversion(){He(this.options.beforeTickToLabelConversion,[this])}generateTickLabels(t){const a=this.options.ticks;let s,l,c;for(s=0,l=t.length;s<l;s++)c=t[s],c.label=He(a.callback,[c.value,s,t],this)}afterTickToLabelConversion(){He(this.options.afterTickToLabelConversion,[this])}beforeCalculateLabelRotation(){He(this.options.beforeCalculateLabelRotation,[this])}calculateLabelRotation(){const t=this.options,a=t.ticks,s=Ug(this.ticks.length,t.ticks.maxTicksLimit),l=a.minRotation||0,c=a.maxRotation;let u=l,h,f,p;if(!this._isVisible()||!a.display||l>=c||s<=1||!this.isHorizontal()){this.labelRotation=l;return}const x=this._getLabelSizes(),b=x.widest.width,y=x.highest.height,j=lt(this.chart.width-b,0,this.maxWidth);h=t.offset?this.maxWidth/s:j/(s-1),b+6>h&&(h=j/(s-(t.offset?.5:1)),f=this.maxHeight-Fs(t.grid)-a.padding-Vg(t.title,this.chart.options.font),p=Math.sqrt(b*b+y*y),u=_u(Math.min(Math.asin(lt((x.highest.height+6)/h,-1,1)),Math.asin(lt(f/p,-1,1))-Math.asin(lt(y/p,-1,1)))),u=Math.max(l,Math.min(c,u))),this.labelRotation=u}afterCalculateLabelRotation(){He(this.options.afterCalculateLabelRotation,[this])}afterAutoSkip(){}beforeFit(){He(this.options.beforeFit,[this])}fit(){const t={width:0,height:0},{chart:a,options:{ticks:s,title:l,grid:c}}=this,u=this._isVisible(),h=this.isHorizontal();if(u){const f=Vg(l,a.options.font);if(h?(t.width=this.maxWidth,t.height=Fs(c)+f):(t.height=this.maxHeight,t.width=Fs(c)+f),s.display&&this.ticks.length){const{first:p,last:x,widest:b,highest:y}=this._getLabelSizes(),j=s.padding*2,S=ei(this.labelRotation),w=Math.cos(S),_=Math.sin(S);if(h){const k=s.mirror?0:_*b.width+w*y.height;t.height=Math.min(this.maxHeight,t.height+k+j)}else{const k=s.mirror?0:w*b.width+_*y.height;t.width=Math.min(this.maxWidth,t.width+k+j)}this._calculatePadding(p,x,_,w)}}this._handleMargins(),h?(this.width=this._length=a.width-this._margins.left-this._margins.right,this.height=t.height):(this.width=t.width,this.height=this._length=a.height-this._margins.top-this._margins.bottom)}_calculatePadding(t,a,s,l){const{ticks:{align:c,padding:u},position:h}=this.options,f=this.labelRotation!==0,p=h!=="top"&&this.axis==="x";if(this.isHorizontal()){const x=this.getPixelForTick(0)-this.left,b=this.right-this.getPixelForTick(this.ticks.length-1);let y=0,j=0;f?p?(y=l*t.width,j=s*a.height):(y=s*t.height,j=l*a.width):c==="start"?j=a.width:c==="end"?y=t.width:c!=="inner"&&(y=t.width/2,j=a.width/2),this.paddingLeft=Math.max((y-x+u)*this.width/(this.width-x),0),this.paddingRight=Math.max((j-b+u)*this.width/(this.width-b),0)}else{let x=a.height/2,b=t.height/2;c==="start"?(x=0,b=t.height):c==="end"&&(x=a.height,b=0),this.paddingTop=x+u,this.paddingBottom=b+u}}_handleMargins(){this._margins&&(this._margins.left=Math.max(this.paddingLeft,this._margins.left),this._margins.top=Math.max(this.paddingTop,this._margins.top),this._margins.right=Math.max(this.paddingRight,this._margins.right),this._margins.bottom=Math.max(this.paddingBottom,this._margins.bottom))}afterFit(){He(this.options.afterFit,[this])}isHorizontal(){const{axis:t,position:a}=this.options;return a==="top"||a==="bottom"||t==="x"}isFullSize(){return this.options.fullSize}_convertTicksToLabels(t){this.beforeTickToLabelConversion(),this.generateTickLabels(t);let a,s;for(a=0,s=t.length;a<s;a++)be(t[a].label)&&(t.splice(a,1),s--,a--);this.afterTickToLabelConversion()}_getLabelSizes(){let t=this._labelSizes;if(!t){const a=this.options.ticks.sampleSize;let s=this.ticks;a<s.length&&(s=qg(s,a)),this._labelSizes=t=this._computeLabelSizes(s,s.length,this.options.ticks.maxTicksLimit)}return t}_computeLabelSizes(t,a,s){const{ctx:l,_longestTextCache:c}=this,u=[],h=[],f=Math.floor(a/Ug(a,s));let p=0,x=0,b,y,j,S,w,_,k,M,D,U,L;for(b=0;b<a;b+=f){if(S=t[b].label,w=this._resolveTickFontOptions(b),l.font=_=w.string,k=c[_]=c[_]||{data:{},gc:[]},M=w.lineHeight,D=U=0,!be(S)&&!Pe(S))D=er(l,k.data,k.gc,D,S),U=M;else if(Pe(S))for(y=0,j=S.length;y<j;++y)L=S[y],!be(L)&&!Pe(L)&&(D=er(l,k.data,k.gc,D,L),U+=M);u.push(D),h.push(U),p=Math.max(D,p),x=Math.max(U,x)}n5(c,a);const X=u.indexOf(p),V=h.indexOf(x),W=K=>({width:u[K]||0,height:h[K]||0});return{first:W(0),last:W(a-1),widest:W(X),highest:W(V),widths:u,heights:h}}getLabelForValue(t){return t}getPixelForValue(t,a){return NaN}getValueForPixel(t){}getPixelForTick(t){const a=this.ticks;return t<0||t>a.length-1?null:this.getPixelForValue(a[t].value)}getPixelForDecimal(t){this._reversePixels&&(t=1-t);const a=this._startPixel+t*this._length;return Y2(this._alignToPixels?qa(this.chart,a,0):a)}getDecimalForPixel(t){const a=(t-this._startPixel)/this._length;return this._reversePixels?1-a:a}getBasePixel(){return this.getPixelForValue(this.getBaseValue())}getBaseValue(){const{min:t,max:a}=this;return t<0&&a<0?a:t>0&&a>0?t:0}getContext(t){const a=this.ticks||[];if(t>=0&&t<a.length){const s=a[t];return s.$context||(s.$context=o5(this.getContext(),t,s))}return this.$context||(this.$context=s5(this.chart.getContext(),this))}_tickSize(){const t=this.options.ticks,a=ei(this.labelRotation),s=Math.abs(Math.cos(a)),l=Math.abs(Math.sin(a)),c=this._getLabelSizes(),u=t.autoSkipPadding||0,h=c?c.widest.width+u:0,f=c?c.highest.height+u:0;return this.isHorizontal()?f*s>h*l?h/s:f/l:f*l<h*s?f/s:h/l}_isVisible(){const t=this.options.display;return t!=="auto"?!!t:this.getMatchingVisibleMetas().length>0}_computeGridLineItems(t){const a=this.axis,s=this.chart,l=this.options,{grid:c,position:u,border:h}=l,f=c.offset,p=this.isHorizontal(),b=this.ticks.length+(f?1:0),y=Fs(c),j=[],S=h.setContext(this.getContext()),w=S.display?S.width:0,_=w/2,k=function(B){return qa(s,B,w)};let M,D,U,L,X,V,W,K,ie,Q,J,me;if(u==="top")M=k(this.bottom),V=this.bottom-y,K=M-_,Q=k(t.top)+_,me=t.bottom;else if(u==="bottom")M=k(this.top),Q=t.top,me=k(t.bottom)-_,V=M+_,K=this.top+y;else if(u==="left")M=k(this.right),X=this.right-y,W=M-_,ie=k(t.left)+_,J=t.right;else if(u==="right")M=k(this.left),ie=t.left,J=k(t.right)-_,X=M+_,W=this.left+y;else if(a==="x"){if(u==="center")M=k((t.top+t.bottom)/2+.5);else if(je(u)){const B=Object.keys(u)[0],I=u[B];M=k(this.chart.scales[B].getPixelForValue(I))}Q=t.top,me=t.bottom,V=M+_,K=V+y}else if(a==="y"){if(u==="center")M=k((t.left+t.right)/2);else if(je(u)){const B=Object.keys(u)[0],I=u[B];M=k(this.chart.scales[B].getPixelForValue(I))}X=M-_,W=X-y,ie=t.left,J=t.right}const ke=he(l.ticks.maxTicksLimit,b),de=Math.max(1,Math.ceil(b/ke));for(D=0;D<b;D+=de){const B=this.getContext(D),I=c.setContext(B),ae=h.setContext(B),Z=I.lineWidth,ne=I.color,E=ae.dash||[],P=ae.dashOffset,$=I.tickWidth,ee=I.tickColor,re=I.tickBorderDash||[],ce=I.tickBorderDashOffset;U=a5(this,D,f),U!==void 0&&(L=qa(s,U,Z),p?X=W=ie=J=L:V=K=Q=me=L,j.push({tx1:X,ty1:V,tx2:W,ty2:K,x1:ie,y1:Q,x2:J,y2:me,width:Z,color:ne,borderDash:E,borderDashOffset:P,tickWidth:$,tickColor:ee,tickBorderDash:re,tickBorderDashOffset:ce}))}return this._ticksLength=b,this._borderValue=M,j}_computeLabelItems(t){const a=this.axis,s=this.options,{position:l,ticks:c}=s,u=this.isHorizontal(),h=this.ticks,{align:f,crossAlign:p,padding:x,mirror:b}=c,y=Fs(s.grid),j=y+x,S=b?-x:j,w=-ei(this.labelRotation),_=[];let k,M,D,U,L,X,V,W,K,ie,Q,J,me="middle";if(l==="top")X=this.bottom-S,V=this._getXAxisLabelAlignment();else if(l==="bottom")X=this.top+S,V=this._getXAxisLabelAlignment();else if(l==="left"){const de=this._getYAxisLabelAlignment(y);V=de.textAlign,L=de.x}else if(l==="right"){const de=this._getYAxisLabelAlignment(y);V=de.textAlign,L=de.x}else if(a==="x"){if(l==="center")X=(t.top+t.bottom)/2+j;else if(je(l)){const de=Object.keys(l)[0],B=l[de];X=this.chart.scales[de].getPixelForValue(B)+j}V=this._getXAxisLabelAlignment()}else if(a==="y"){if(l==="center")L=(t.left+t.right)/2-j;else if(je(l)){const de=Object.keys(l)[0],B=l[de];L=this.chart.scales[de].getPixelForValue(B)}V=this._getYAxisLabelAlignment(y).textAlign}a==="y"&&(f==="start"?me="top":f==="end"&&(me="bottom"));const ke=this._getLabelSizes();for(k=0,M=h.length;k<M;++k){D=h[k],U=D.label;const de=c.setContext(this.getContext(k));W=this.getPixelForTick(k)+c.labelOffset,K=this._resolveTickFontOptions(k),ie=K.lineHeight,Q=Pe(U)?U.length:1;const B=Q/2,I=de.color,ae=de.textStrokeColor,Z=de.textStrokeWidth;let ne=V;u?(L=W,V==="inner"&&(k===M-1?ne=this.options.reverse?"left":"right":k===0?ne=this.options.reverse?"right":"left":ne="center"),l==="top"?p==="near"||w!==0?J=-Q*ie+ie/2:p==="center"?J=-ke.highest.height/2-B*ie+ie:J=-ke.highest.height+ie/2:p==="near"||w!==0?J=ie/2:p==="center"?J=ke.highest.height/2-B*ie:J=ke.highest.height-Q*ie,b&&(J*=-1),w!==0&&!de.showLabelBackdrop&&(L+=ie/2*Math.sin(w))):(X=W,J=(1-Q)*ie/2);let E;if(de.showLabelBackdrop){const P=xt(de.backdropPadding),$=ke.heights[k],ee=ke.widths[k];let re=J-P.top,ce=0-P.left;switch(me){case"middle":re-=$/2;break;case"bottom":re-=$;break}switch(V){case"center":ce-=ee/2;break;case"right":ce-=ee;break;case"inner":k===M-1?ce-=ee:k>0&&(ce-=ee/2);break}E={left:ce,top:re,width:ee+P.width,height:$+P.height,color:de.backdropColor}}_.push({label:U,font:K,textOffset:J,options:{rotation:w,color:I,strokeColor:ae,strokeWidth:Z,textAlign:ne,textBaseline:me,translation:[L,X],backdrop:E}})}return _}_getXAxisLabelAlignment(){const{position:t,ticks:a}=this.options;if(-ei(this.labelRotation))return t==="top"?"left":"right";let l="center";return a.align==="start"?l="left":a.align==="end"?l="right":a.align==="inner"&&(l="inner"),l}_getYAxisLabelAlignment(t){const{position:a,ticks:{crossAlign:s,mirror:l,padding:c}}=this.options,u=this._getLabelSizes(),h=t+c,f=u.widest.width;let p,x;return a==="left"?l?(x=this.right+c,s==="near"?p="left":s==="center"?(p="center",x+=f/2):(p="right",x+=f)):(x=this.right-h,s==="near"?p="right":s==="center"?(p="center",x-=f/2):(p="left",x=this.left)):a==="right"?l?(x=this.left+c,s==="near"?p="right":s==="center"?(p="center",x-=f/2):(p="left",x-=f)):(x=this.left+h,s==="near"?p="left":s==="center"?(p="center",x+=f/2):(p="right",x=this.right)):p="right",{textAlign:p,x}}_computeLabelArea(){if(this.options.ticks.mirror)return;const t=this.chart,a=this.options.position;if(a==="left"||a==="right")return{top:0,left:this.left,bottom:t.height,right:this.right};if(a==="top"||a==="bottom")return{top:this.top,left:0,bottom:this.bottom,right:t.width}}drawBackground(){const{ctx:t,options:{backgroundColor:a},left:s,top:l,width:c,height:u}=this;a&&(t.save(),t.fillStyle=a,t.fillRect(s,l,c,u),t.restore())}getLineWidthForValue(t){const a=this.options.grid;if(!this._isVisible()||!a.display)return 0;const l=this.ticks.findIndex(c=>c.value===t);return l>=0?a.setContext(this.getContext(l)).lineWidth:0}drawGrid(t){const a=this.options.grid,s=this.ctx,l=this._gridLineItems||(this._gridLineItems=this._computeGridLineItems(t));let c,u;const h=(f,p,x)=>{!x.width||!x.color||(s.save(),s.lineWidth=x.width,s.strokeStyle=x.color,s.setLineDash(x.borderDash||[]),s.lineDashOffset=x.borderDashOffset,s.beginPath(),s.moveTo(f.x,f.y),s.lineTo(p.x,p.y),s.stroke(),s.restore())};if(a.display)for(c=0,u=l.length;c<u;++c){const f=l[c];a.drawOnChartArea&&h({x:f.x1,y:f.y1},{x:f.x2,y:f.y2},f),a.drawTicks&&h({x:f.tx1,y:f.ty1},{x:f.tx2,y:f.ty2},{color:f.tickColor,width:f.tickWidth,borderDash:f.tickBorderDash,borderDashOffset:f.tickBorderDashOffset})}}drawBorder(){const{chart:t,ctx:a,options:{border:s,grid:l}}=this,c=s.setContext(this.getContext()),u=s.display?c.width:0;if(!u)return;const h=l.setContext(this.getContext(0)).lineWidth,f=this._borderValue;let p,x,b,y;this.isHorizontal()?(p=qa(t,this.left,u)-u/2,x=qa(t,this.right,h)+h/2,b=y=f):(b=qa(t,this.top,u)-u/2,y=qa(t,this.bottom,h)+h/2,p=x=f),a.save(),a.lineWidth=c.width,a.strokeStyle=c.color,a.beginPath(),a.moveTo(p,b),a.lineTo(x,y),a.stroke(),a.restore()}drawLabels(t){if(!this.options.ticks.display)return;const s=this.ctx,l=this._computeLabelArea();l&&rr(s,l);const c=this.getLabelItems(t);for(const u of c){const h=u.options,f=u.font,p=u.label,x=u.textOffset;Ia(s,p,0,x,f,h)}l&&cr(s)}drawTitle(){const{ctx:t,options:{position:a,title:s,reverse:l}}=this;if(!s.display)return;const c=nt(s.font),u=xt(s.padding),h=s.align;let f=c.lineHeight/2;a==="bottom"||a==="center"||je(a)?(f+=u.bottom,Pe(s.text)&&(f+=c.lineHeight*(s.text.length-1))):f+=u.top;const{titleX:p,titleY:x,maxWidth:b,rotation:y}=r5(this,f,a,h);Ia(t,s.text,0,0,c,{color:s.color,maxWidth:b,rotation:y,textAlign:l5(h,a,l),textBaseline:"middle",translation:[p,x]})}draw(t){this._isVisible()&&(this.drawBackground(),this.drawGrid(t),this.drawBorder(),this.drawTitle(),this.drawLabels(t))}_layers(){const t=this.options,a=t.ticks&&t.ticks.z||0,s=he(t.grid&&t.grid.z,-1),l=he(t.border&&t.border.z,0);return!this._isVisible()||this.draw!==Za.prototype.draw?[{z:a,draw:c=>{this.draw(c)}}]:[{z:s,draw:c=>{this.drawBackground(),this.drawGrid(c),this.drawTitle()}},{z:l,draw:()=>{this.drawBorder()}},{z:a,draw:c=>{this.drawLabels(c)}}]}getMatchingVisibleMetas(t){const a=this.chart.getSortedVisibleDatasetMetas(),s=this.axis+"AxisID",l=[];let c,u;for(c=0,u=a.length;c<u;++c){const h=a[c];h[s]===this.id&&(!t||h.type===t)&&l.push(h)}return l}_resolveTickFontOptions(t){const a=this.options.ticks.setContext(this.getContext(t));return nt(a.font)}_maxDigits(){const t=this._resolveTickFontOptions(0).lineHeight;return(this.isHorizontal()?this.width:this.height)/t}}class ql{constructor(t,a,s){this.type=t,this.scope=a,this.override=s,this.items=Object.create(null)}isForType(t){return Object.prototype.isPrototypeOf.call(this.type.prototype,t.prototype)}register(t){const a=Object.getPrototypeOf(t);let s;u5(a)&&(s=this.register(a));const l=this.items,c=t.id,u=this.scope+"."+c;if(!c)throw new Error("class does not have id: "+t);return c in l||(l[c]=t,c5(t,u,s),this.override&&Fe.override(t.id,t.overrides)),u}get(t){return this.items[t]}unregister(t){const a=this.items,s=t.id,l=this.scope;s in a&&delete a[s],l&&s in Fe[l]&&(delete Fe[l][s],this.override&&delete Qa[s])}}function c5(n,t,a){const s=io(Object.create(null),[a?Fe.get(a):{},Fe.get(t),n.defaults]);Fe.set(t,s),n.defaultRoutes&&d5(t,n.defaultRoutes),n.descriptors&&Fe.describe(t,n.descriptors)}function d5(n,t){Object.keys(t).forEach(a=>{const s=a.split("."),l=s.pop(),c=[n].concat(s).join("."),u=t[a].split("."),h=u.pop(),f=u.join(".");Fe.route(c,l,f,h)})}function u5(n){return"id"in n&&"defaults"in n}class h5{constructor(){this.controllers=new ql(ya,"datasets",!0),this.elements=new ql(Ui,"elements"),this.plugins=new ql(Object,"plugins"),this.scales=new ql(Za,"scales"),this._typedRegistries=[this.controllers,this.scales,this.elements]}add(...t){this._each("register",t)}remove(...t){this._each("unregister",t)}addControllers(...t){this._each("register",t,this.controllers)}addElements(...t){this._each("register",t,this.elements)}addPlugins(...t){this._each("register",t,this.plugins)}addScales(...t){this._each("register",t,this.scales)}getController(t){return this._get(t,this.controllers,"controller")}getElement(t){return this._get(t,this.elements,"element")}getPlugin(t){return this._get(t,this.plugins,"plugin")}getScale(t){return this._get(t,this.scales,"scale")}removeControllers(...t){this._each("unregister",t,this.controllers)}removeElements(...t){this._each("unregister",t,this.elements)}removePlugins(...t){this._each("unregister",t,this.plugins)}removeScales(...t){this._each("unregister",t,this.scales)}_each(t,a,s){[...a].forEach(l=>{const c=s||this._getRegistryForType(l);s||c.isForType(l)||c===this.plugins&&l.id?this._exec(t,c,l):Ae(l,u=>{const h=s||this._getRegistryForType(u);this._exec(t,h,u)})})}_exec(t,a,s){const l=Su(t);He(s["before"+l],[],s),a[t](s),He(s["after"+l],[],s)}_getRegistryForType(t){for(let a=0;a<this._typedRegistries.length;a++){const s=this._typedRegistries[a];if(s.isForType(t))return s}return this.plugins}_get(t,a,s){const l=a.get(t);if(l===void 0)throw new Error('"'+t+'" is not a registered '+s+".");return l}}var oi=new h5;class f5{constructor(){this._init=void 0}notify(t,a,s,l){if(a==="beforeInit"&&(this._init=this._createDescriptors(t,!0),this._notify(this._init,t,"install")),this._init===void 0)return;const c=l?this._descriptors(t).filter(l):this._descriptors(t),u=this._notify(c,t,a,s);return a==="afterDestroy"&&(this._notify(c,t,"stop"),this._notify(this._init,t,"uninstall"),this._init=void 0),u}_notify(t,a,s,l){l=l||{};for(const c of t){const u=c.plugin,h=u[s],f=[a,l,c.options];if(He(h,f,u)===!1&&l.cancelable)return!1}return!0}invalidate(){be(this._cache)||(this._oldCache=this._cache,this._cache=void 0)}_descriptors(t){if(this._cache)return this._cache;const a=this._cache=this._createDescriptors(t);return this._notifyStateChanges(t),a}_createDescriptors(t,a){const s=t&&t.config,l=he(s.options&&s.options.plugins,{}),c=m5(s);return l===!1&&!a?[]:g5(t,c,l,a)}_notifyStateChanges(t){const a=this._oldCache||[],s=this._cache,l=(c,u)=>c.filter(h=>!u.some(f=>h.plugin.id===f.plugin.id));this._notify(l(a,s),t,"stop"),this._notify(l(s,a),t,"start")}}function m5(n){const t={},a=[],s=Object.keys(oi.plugins.items);for(let c=0;c<s.length;c++)a.push(oi.getPlugin(s[c]));const l=n.plugins||[];for(let c=0;c<l.length;c++){const u=l[c];a.indexOf(u)===-1&&(a.push(u),t[u.id]=!0)}return{plugins:a,localIds:t}}function p5(n,t){return!t&&n===!1?null:n===!0?{}:n}function g5(n,{plugins:t,localIds:a},s,l){const c=[],u=n.getContext();for(const h of t){const f=h.id,p=p5(s[f],l);p!==null&&c.push({plugin:h,options:x5(n.config,{plugin:h,local:a[f]},p,u)})}return c}function x5(n,{plugin:t,local:a},s,l){const c=n.pluginScopeKeys(t),u=n.getOptionScopes(s,c);return a&&t.defaults&&u.push(t.defaults),n.createResolver(u,l,[""],{scriptable:!1,indexable:!1,allKeys:!0})}function lu(n,t){const a=Fe.datasets[n]||{};return((t.datasets||{})[n]||{}).indexAxis||t.indexAxis||a.indexAxis||"x"}function b5(n,t){let a=n;return n==="_index_"?a=t:n==="_value_"&&(a=t==="x"?"y":"x"),a}function v5(n,t){return n===t?"_index_":"_value_"}function Pg(n){if(n==="x"||n==="y"||n==="r")return n}function y5(n){if(n==="top"||n==="bottom")return"x";if(n==="left"||n==="right")return"y"}function ru(n,...t){if(Pg(n))return n;for(const a of t){const s=a.axis||y5(a.position)||n.length>1&&Pg(n[0].toLowerCase());if(s)return s}throw new Error(`Cannot determine type of '${n}' axis. Please provide 'axis' or 'position' option.`)}function Fg(n,t,a){if(a[t+"AxisID"]===n)return{axis:t}}function j5(n,t){if(t.data&&t.data.datasets){const a=t.data.datasets.filter(s=>s.xAxisID===n||s.yAxisID===n);if(a.length)return Fg(n,"x",a[0])||Fg(n,"y",a[0])}return{}}function w5(n,t){const a=Qa[n.type]||{scales:{}},s=t.scales||{},l=lu(n.type,t),c=Object.create(null);return Object.keys(s).forEach(u=>{const h=s[u];if(!je(h))return console.error(`Invalid scale configuration for scale: ${u}`);if(h._proxy)return console.warn(`Ignoring resolver passed as options for scale: ${u}`);const f=ru(u,h,j5(u,n),Fe.scales[h.type]),p=v5(f,l),x=a.scales||{};c[u]=Zs(Object.create(null),[{axis:f},h,x[f],x[p]])}),n.data.datasets.forEach(u=>{const h=u.type||n.type,f=u.indexAxis||lu(h,t),x=(Qa[h]||{}).scales||{};Object.keys(x).forEach(b=>{const y=b5(b,f),j=u[y+"AxisID"]||y;c[j]=c[j]||Object.create(null),Zs(c[j],[{axis:y},s[j],x[b]])})}),Object.keys(c).forEach(u=>{const h=c[u];Zs(h,[Fe.scales[h.type],Fe.scale])}),c}function Sx(n){const t=n.options||(n.options={});t.plugins=he(t.plugins,{}),t.scales=w5(n,t)}function _x(n){return n=n||{},n.datasets=n.datasets||[],n.labels=n.labels||[],n}function N5(n){return n=n||{},n.data=_x(n.data),Sx(n),n}const Xg=new Map,kx=new Set;function Vl(n,t){let a=Xg.get(n);return a||(a=t(),Xg.set(n,a),kx.add(a)),a}const Xs=(n,t,a)=>{const s=xa(t,a);s!==void 0&&n.add(s)};class S5{constructor(t){this._config=N5(t),this._scopeCache=new Map,this._resolverCache=new Map}get platform(){return this._config.platform}get type(){return this._config.type}set type(t){this._config.type=t}get data(){return this._config.data}set data(t){this._config.data=_x(t)}get options(){return this._config.options}set options(t){this._config.options=t}get plugins(){return this._config.plugins}update(){const t=this._config;this.clearCache(),Sx(t)}clearCache(){this._scopeCache.clear(),this._resolverCache.clear()}datasetScopeKeys(t){return Vl(t,()=>[[`datasets.${t}`,""]])}datasetAnimationScopeKeys(t,a){return Vl(`${t}.transition.${a}`,()=>[[`datasets.${t}.transitions.${a}`,`transitions.${a}`],[`datasets.${t}`,""]])}datasetElementScopeKeys(t,a){return Vl(`${t}-${a}`,()=>[[`datasets.${t}.elements.${a}`,`datasets.${t}`,`elements.${a}`,""]])}pluginScopeKeys(t){const a=t.id,s=this.type;return Vl(`${s}-plugin-${a}`,()=>[[`plugins.${a}`,...t.additionalOptionScopes||[]]])}_cachedScopes(t,a){const s=this._scopeCache;let l=s.get(t);return(!l||a)&&(l=new Map,s.set(t,l)),l}getOptionScopes(t,a,s){const{options:l,type:c}=this,u=this._cachedScopes(t,s),h=u.get(a);if(h)return h;const f=new Set;a.forEach(x=>{t&&(f.add(t),x.forEach(b=>Xs(f,t,b))),x.forEach(b=>Xs(f,l,b)),x.forEach(b=>Xs(f,Qa[c]||{},b)),x.forEach(b=>Xs(f,Fe,b)),x.forEach(b=>Xs(f,su,b))});const p=Array.from(f);return p.length===0&&p.push(Object.create(null)),kx.has(a)&&u.set(a,p),p}chartOptionScopes(){const{options:t,type:a}=this;return[t,Qa[a]||{},Fe.datasets[a]||{},{type:a},Fe,su]}resolveNamedOptions(t,a,s,l=[""]){const c={$shared:!0},{resolver:u,subPrefixes:h}=Gg(this._resolverCache,t,l);let f=u;if(k5(u,a)){c.$shared=!1,s=ba(s)?s():s;const p=this.createResolver(t,s,h);f=qn(u,s,p)}for(const p of a)c[p]=f[p];return c}createResolver(t,a,s=[""],l){const{resolver:c}=Gg(this._resolverCache,t,s);return je(a)?qn(c,a,void 0,l):c}}function Gg(n,t,a){let s=n.get(t);s||(s=new Map,n.set(t,s));const l=a.join();let c=s.get(l);return c||(c={resolver:zu(t,a),subPrefixes:a.filter(h=>!h.toLowerCase().includes("hover"))},s.set(l,c)),c}const _5=n=>je(n)&&Object.getOwnPropertyNames(n).some(t=>ba(n[t]));function k5(n,t){const{isScriptable:a,isIndexable:s}=ax(n);for(const l of t){const c=a(l),u=s(l),h=(u||c)&&n[l];if(c&&(ba(h)||_5(h))||u&&Pe(h))return!0}return!1}var C5="4.5.1";const M5=["top","bottom","left","right","chartArea"];function Wg(n,t){return n==="top"||n==="bottom"||M5.indexOf(n)===-1&&t==="x"}function Qg(n,t){return function(a,s){return a[n]===s[n]?a[t]-s[t]:a[n]-s[n]}}function Ig(n){const t=n.chart,a=t.options.animation;t.notifyPlugins("afterRender"),He(a&&a.onComplete,[n],t)}function E5(n){const t=n.chart,a=t.options.animation;He(a&&a.onProgress,[n],t)}function Cx(n){return Du()&&typeof n=="string"?n=document.getElementById(n):n&&n.length&&(n=n[0]),n&&n.canvas&&(n=n.canvas),n}const Il={},Zg=n=>{const t=Cx(n);return Object.values(Il).filter(a=>a.canvas===t).pop()};function z5(n,t,a){const s=Object.keys(n);for(const l of s){const c=+l;if(c>=t){const u=n[l];delete n[l],(a>0||c>t)&&(n[c+a]=u)}}}function A5(n,t,a,s){return!a||n.type==="mouseout"?null:s?t:n}class Hn{static defaults=Fe;static instances=Il;static overrides=Qa;static registry=oi;static version=C5;static getChart=Zg;static register(...t){oi.add(...t),Kg()}static unregister(...t){oi.remove(...t),Kg()}constructor(t,a){const s=this.config=new S5(a),l=Cx(t),c=Zg(l);if(c)throw new Error("Canvas is already in use. Chart with ID '"+c.id+"' must be destroyed before the canvas with ID '"+c.canvas.id+"' can be reused.");const u=s.createResolver(s.chartOptionScopes(),this.getContext());this.platform=new(s.platform||Iw(l)),this.platform.updateConfig(s);const h=this.platform.acquireContext(l,u.aspectRatio),f=h&&h.canvas,p=f&&f.height,x=f&&f.width;if(this.id=k2(),this.ctx=h,this.canvas=f,this.width=x,this.height=p,this._options=u,this._aspectRatio=this.aspectRatio,this._layers=[],this._metasets=[],this._stacks=void 0,this.boxes=[],this.currentDevicePixelRatio=void 0,this.chartArea=void 0,this._active=[],this._lastEvent=void 0,this._listeners={},this._responsiveListeners=void 0,this._sortedMetasets=[],this.scales={},this._plugins=new f5,this.$proxies={},this._hiddenIndices={},this.attached=!1,this._animationsDisabled=void 0,this.$context=void 0,this._doResize=P2(b=>this.update(b),u.resizeDelay||0),this._dataChanges=[],Il[this.id]=this,!h||!f){console.error("Failed to create chart: can't acquire context from the given item");return}zi.listen(this,"complete",Ig),zi.listen(this,"progress",E5),this._initialize(),this.attached&&this.update()}get aspectRatio(){const{options:{aspectRatio:t,maintainAspectRatio:a},width:s,height:l,_aspectRatio:c}=this;return be(t)?a&&c?c:l?s/l:null:t}get data(){return this.config.data}set data(t){this.config.data=t}get options(){return this._options}set options(t){this.config.options=t}get registry(){return oi}_initialize(){return this.notifyPlugins("beforeInit"),this.options.responsive?this.resize():vg(this,this.options.devicePixelRatio),this.bindEvents(),this.notifyPlugins("afterInit"),this}clear(){return gg(this.canvas,this.ctx),this}stop(){return zi.stop(this),this}resize(t,a){zi.running(this)?this._resizeBeforeDraw={width:t,height:a}:this._resize(t,a)}_resize(t,a){const s=this.options,l=this.canvas,c=s.maintainAspectRatio&&this.aspectRatio,u=this.platform.getMaximumSize(l,t,a,c),h=s.devicePixelRatio||this.platform.getDevicePixelRatio(),f=this.width?"resize":"attach";this.width=u.width,this.height=u.height,this._aspectRatio=this.aspectRatio,vg(this,h,!0)&&(this.notifyPlugins("resize",{size:u}),He(s.onResize,[this,u],this),this.attached&&this._doResize(f)&&this.render())}ensureScalesHaveIDs(){const a=this.options.scales||{};Ae(a,(s,l)=>{s.id=l})}buildOrUpdateScales(){const t=this.options,a=t.scales,s=this.scales,l=Object.keys(s).reduce((u,h)=>(u[h]=!1,u),{});let c=[];a&&(c=c.concat(Object.keys(a).map(u=>{const h=a[u],f=ru(u,h),p=f==="r",x=f==="x";return{options:h,dposition:p?"chartArea":x?"bottom":"left",dtype:p?"radialLinear":x?"category":"linear"}}))),Ae(c,u=>{const h=u.options,f=h.id,p=ru(f,h),x=he(h.type,u.dtype);(h.position===void 0||Wg(h.position,p)!==Wg(u.dposition))&&(h.position=u.dposition),l[f]=!0;let b=null;if(f in s&&s[f].type===x)b=s[f];else{const y=oi.getScale(x);b=new y({id:f,type:x,ctx:this.ctx,chart:this}),s[b.id]=b}b.init(h,t)}),Ae(l,(u,h)=>{u||delete s[h]}),Ae(s,u=>{gt.configure(this,u,u.options),gt.addBox(this,u)})}_updateMetasets(){const t=this._metasets,a=this.data.datasets.length,s=t.length;if(t.sort((l,c)=>l.index-c.index),s>a){for(let l=a;l<s;++l)this._destroyDatasetMeta(l);t.splice(a,s-a)}this._sortedMetasets=t.slice(0).sort(Qg("order","index"))}_removeUnreferencedMetasets(){const{_metasets:t,data:{datasets:a}}=this;t.length>a.length&&delete this._stacks,t.forEach((s,l)=>{a.filter(c=>c===s._dataset).length===0&&this._destroyDatasetMeta(l)})}buildOrUpdateControllers(){const t=[],a=this.data.datasets;let s,l;for(this._removeUnreferencedMetasets(),s=0,l=a.length;s<l;s++){const c=a[s];let u=this.getDatasetMeta(s);const h=c.type||this.config.type;if(u.type&&u.type!==h&&(this._destroyDatasetMeta(s),u=this.getDatasetMeta(s)),u.type=h,u.indexAxis=c.indexAxis||lu(h,this.options),u.order=c.order||0,u.index=s,u.label=""+c.label,u.visible=this.isDatasetVisible(s),u.controller)u.controller.updateIndex(s),u.controller.linkScales();else{const f=oi.getController(h),{datasetElementType:p,dataElementType:x}=Fe.datasets[h];Object.assign(f,{dataElementType:oi.getElement(x),datasetElementType:p&&oi.getElement(p)}),u.controller=new f(this,s),t.push(u.controller)}}return this._updateMetasets(),t}_resetElements(){Ae(this.data.datasets,(t,a)=>{this.getDatasetMeta(a).controller.reset()},this)}reset(){this._resetElements(),this.notifyPlugins("reset")}update(t){const a=this.config;a.update();const s=this._options=a.createResolver(a.chartOptionScopes(),this.getContext()),l=this._animationsDisabled=!s.animation;if(this._updateScales(),this._checkEventBindings(),this._updateHiddenIndices(),this._plugins.invalidate(),this.notifyPlugins("beforeUpdate",{mode:t,cancelable:!0})===!1)return;const c=this.buildOrUpdateControllers();this.notifyPlugins("beforeElementsUpdate");let u=0;for(let p=0,x=this.data.datasets.length;p<x;p++){const{controller:b}=this.getDatasetMeta(p),y=!l&&c.indexOf(b)===-1;b.buildOrUpdateElements(y),u=Math.max(+b.getMaxOverflow(),u)}u=this._minPadding=s.layout.autoPadding?u:0,this._updateLayout(u),l||Ae(c,p=>{p.reset()}),this._updateDatasets(t),this.notifyPlugins("afterUpdate",{mode:t}),this._layers.sort(Qg("z","_idx"));const{_active:h,_lastEvent:f}=this;f?this._eventHandler(f,!0):h.length&&this._updateHoverStyles(h,h,!0),this.render()}_updateScales(){Ae(this.scales,t=>{gt.removeBox(this,t)}),this.ensureScalesHaveIDs(),this.buildOrUpdateScales()}_checkEventBindings(){const t=this.options,a=new Set(Object.keys(this._listeners)),s=new Set(t.events);(!lg(a,s)||!!this._responsiveListeners!==t.responsive)&&(this.unbindEvents(),this.bindEvents())}_updateHiddenIndices(){const{_hiddenIndices:t}=this,a=this._getUniformDataChanges()||[];for(const{method:s,start:l,count:c}of a){const u=s==="_removeElements"?-c:c;z5(t,l,u)}}_getUniformDataChanges(){const t=this._dataChanges;if(!t||!t.length)return;this._dataChanges=[];const a=this.data.datasets.length,s=c=>new Set(t.filter(u=>u[0]===c).map((u,h)=>h+","+u.splice(1).join(","))),l=s(0);for(let c=1;c<a;c++)if(!lg(l,s(c)))return;return Array.from(l).map(c=>c.split(",")).map(c=>({method:c[1],start:+c[2],count:+c[3]}))}_updateLayout(t){if(this.notifyPlugins("beforeLayout",{cancelable:!0})===!1)return;gt.update(this,this.width,this.height,t);const a=this.chartArea,s=a.width<=0||a.height<=0;this._layers=[],Ae(this.boxes,l=>{s&&l.position==="chartArea"||(l.configure&&l.configure(),this._layers.push(...l._layers()))},this),this._layers.forEach((l,c)=>{l._idx=c}),this.notifyPlugins("afterLayout")}_updateDatasets(t){if(this.notifyPlugins("beforeDatasetsUpdate",{mode:t,cancelable:!0})!==!1){for(let a=0,s=this.data.datasets.length;a<s;++a)this.getDatasetMeta(a).controller.configure();for(let a=0,s=this.data.datasets.length;a<s;++a)this._updateDataset(a,ba(t)?t({datasetIndex:a}):t);this.notifyPlugins("afterDatasetsUpdate",{mode:t})}}_updateDataset(t,a){const s=this.getDatasetMeta(t),l={meta:s,index:t,mode:a,cancelable:!0};this.notifyPlugins("beforeDatasetUpdate",l)!==!1&&(s.controller._update(a),l.cancelable=!1,this.notifyPlugins("afterDatasetUpdate",l))}render(){this.notifyPlugins("beforeRender",{cancelable:!0})!==!1&&(zi.has(this)?this.attached&&!zi.running(this)&&zi.start(this):(this.draw(),Ig({chart:this})))}draw(){let t;if(this._resizeBeforeDraw){const{width:s,height:l}=this._resizeBeforeDraw;this._resizeBeforeDraw=null,this._resize(s,l)}if(this.clear(),this.width<=0||this.height<=0||this.notifyPlugins("beforeDraw",{cancelable:!0})===!1)return;const a=this._layers;for(t=0;t<a.length&&a[t].z<=0;++t)a[t].draw(this.chartArea);for(this._drawDatasets();t<a.length;++t)a[t].draw(this.chartArea);this.notifyPlugins("afterDraw")}_getSortedDatasetMetas(t){const a=this._sortedMetasets,s=[];let l,c;for(l=0,c=a.length;l<c;++l){const u=a[l];(!t||u.visible)&&s.push(u)}return s}getSortedVisibleDatasetMetas(){return this._getSortedDatasetMetas(!0)}_drawDatasets(){if(this.notifyPlugins("beforeDatasetsDraw",{cancelable:!0})===!1)return;const t=this.getSortedVisibleDatasetMetas();for(let a=t.length-1;a>=0;--a)this._drawDataset(t[a]);this.notifyPlugins("afterDatasetsDraw")}_drawDataset(t){const a=this.ctx,s={meta:t,index:t.index,cancelable:!0},l=mx(this,t);this.notifyPlugins("beforeDatasetDraw",s)!==!1&&(l&&rr(a,l),t.controller.draw(),l&&cr(a),s.cancelable=!1,this.notifyPlugins("afterDatasetDraw",s))}isPointInArea(t){return Ri(t,this.chartArea,this._minPadding)}getElementsAtEventForMode(t,a,s,l){const c=Mw.modes[a];return typeof c=="function"?c(this,t,s,l):[]}getDatasetMeta(t){const a=this.data.datasets[t],s=this._metasets;let l=s.filter(c=>c&&c._dataset===a).pop();return l||(l={type:null,data:[],dataset:null,controller:null,hidden:null,xAxisID:null,yAxisID:null,order:a&&a.order||0,index:t,_dataset:a,_parsed:[],_sorted:!1},s.push(l)),l}getContext(){return this.$context||(this.$context=va(null,{chart:this,type:"chart"}))}getVisibleDatasetCount(){return this.getSortedVisibleDatasetMetas().length}isDatasetVisible(t){const a=this.data.datasets[t];if(!a)return!1;const s=this.getDatasetMeta(t);return typeof s.hidden=="boolean"?!s.hidden:!a.hidden}setDatasetVisibility(t,a){const s=this.getDatasetMeta(t);s.hidden=!a}toggleDataVisibility(t){this._hiddenIndices[t]=!this._hiddenIndices[t]}getDataVisibility(t){return!this._hiddenIndices[t]}_updateVisibility(t,a,s){const l=s?"show":"hide",c=this.getDatasetMeta(t),u=c.controller._resolveAnimations(void 0,l);ao(a)?(c.data[a].hidden=!s,this.update()):(this.setDatasetVisibility(t,s),u.update(c,{visible:s}),this.update(h=>h.datasetIndex===t?l:void 0))}hide(t,a){this._updateVisibility(t,a,!1)}show(t,a){this._updateVisibility(t,a,!0)}_destroyDatasetMeta(t){const a=this._metasets[t];a&&a.controller&&a.controller._destroy(),delete this._metasets[t]}_stop(){let t,a;for(this.stop(),zi.remove(this),t=0,a=this.data.datasets.length;t<a;++t)this._destroyDatasetMeta(t)}destroy(){this.notifyPlugins("beforeDestroy");const{canvas:t,ctx:a}=this;this._stop(),this.config.clearCache(),t&&(this.unbindEvents(),gg(t,a),this.platform.releaseContext(a),this.canvas=null,this.ctx=null),delete Il[this.id],this.notifyPlugins("afterDestroy")}toBase64Image(...t){return this.canvas.toDataURL(...t)}bindEvents(){this.bindUserEvents(),this.options.responsive?this.bindResponsiveEvents():this.attached=!0}bindUserEvents(){const t=this._listeners,a=this.platform,s=(c,u)=>{a.addEventListener(this,c,u),t[c]=u},l=(c,u,h)=>{c.offsetX=u,c.offsetY=h,this._eventHandler(c)};Ae(this.options.events,c=>s(c,l))}bindResponsiveEvents(){this._responsiveListeners||(this._responsiveListeners={});const t=this._responsiveListeners,a=this.platform,s=(f,p)=>{a.addEventListener(this,f,p),t[f]=p},l=(f,p)=>{t[f]&&(a.removeEventListener(this,f,p),delete t[f])},c=(f,p)=>{this.canvas&&this.resize(f,p)};let u;const h=()=>{l("attach",h),this.attached=!0,this.resize(),s("resize",c),s("detach",u)};u=()=>{this.attached=!1,l("resize",c),this._stop(),this._resize(0,0),s("attach",h)},a.isAttached(this.canvas)?h():u()}unbindEvents(){Ae(this._listeners,(t,a)=>{this.platform.removeEventListener(this,a,t)}),this._listeners={},Ae(this._responsiveListeners,(t,a)=>{this.platform.removeEventListener(this,a,t)}),this._responsiveListeners=void 0}updateHoverStyle(t,a,s){const l=s?"set":"remove";let c,u,h,f;for(a==="dataset"&&(c=this.getDatasetMeta(t[0].datasetIndex),c.controller["_"+l+"DatasetHoverStyle"]()),h=0,f=t.length;h<f;++h){u=t[h];const p=u&&this.getDatasetMeta(u.datasetIndex).controller;p&&p[l+"HoverStyle"](u.element,u.datasetIndex,u.index)}}getActiveElements(){return this._active||[]}setActiveElements(t){const a=this._active||[],s=t.map(({datasetIndex:c,index:u})=>{const h=this.getDatasetMeta(c);if(!h)throw new Error("No dataset found at index "+c);return{datasetIndex:c,element:h.data[u],index:u}});!Kl(s,a)&&(this._active=s,this._lastEvent=null,this._updateHoverStyles(s,a))}notifyPlugins(t,a,s){return this._plugins.notify(this,t,a,s)}isPluginEnabled(t){return this._plugins._cache.filter(a=>a.plugin.id===t).length===1}_updateHoverStyles(t,a,s){const l=this.options.hover,c=(f,p)=>f.filter(x=>!p.some(b=>x.datasetIndex===b.datasetIndex&&x.index===b.index)),u=c(a,t),h=s?t:c(t,a);u.length&&this.updateHoverStyle(u,l.mode,!1),h.length&&l.mode&&this.updateHoverStyle(h,l.mode,!0)}_eventHandler(t,a){const s={event:t,replay:a,cancelable:!0,inChartArea:this.isPointInArea(t)},l=u=>(u.options.events||this.options.events).includes(t.native.type);if(this.notifyPlugins("beforeEvent",s,l)===!1)return;const c=this._handleEvent(t,a,s.inChartArea);return s.cancelable=!1,this.notifyPlugins("afterEvent",s,l),(c||s.changed)&&this.render(),this}_handleEvent(t,a,s){const{_active:l=[],options:c}=this,u=a,h=this._getActiveElements(t,l,s,u),f=T2(t),p=A5(t,this._lastEvent,s,f);s&&(this._lastEvent=null,He(c.onHover,[t,h,this],this),f&&He(c.onClick,[t,h,this],this));const x=!Kl(h,l);return(x||a)&&(this._active=h,this._updateHoverStyles(h,l,a)),this._lastEvent=p,x}_getActiveElements(t,a,s,l){if(t.type==="mouseout")return[];if(!s)return a;const c=this.options.hover;return this.getElementsAtEventForMode(t,c.mode,c,l)}}function Kg(){return Ae(Hn.instances,n=>n._plugins.invalidate())}function T5(n,t,a){const{startAngle:s,x:l,y:c,outerRadius:u,innerRadius:h,options:f}=t,{borderWidth:p,borderJoinStyle:x}=f,b=Math.min(p/u,pt(s-a));if(n.beginPath(),n.arc(l,c,u-p/2,s+b/2,a-b/2),h>0){const y=Math.min(p/h,pt(s-a));n.arc(l,c,h+p/2,a-y/2,s+y/2,!0)}else{const y=Math.min(p/2,u*pt(s-a));if(x==="round")n.arc(l,c,y,a-_e/2,s+_e/2,!0);else if(x==="bevel"){const j=2*y*y,S=-j*Math.cos(a+_e/2)+l,w=-j*Math.sin(a+_e/2)+c,_=j*Math.cos(s+_e/2)+l,k=j*Math.sin(s+_e/2)+c;n.lineTo(S,w),n.lineTo(_,k)}}n.closePath(),n.moveTo(0,0),n.rect(0,0,n.canvas.width,n.canvas.height),n.clip("evenodd")}function D5(n,t,a){const{startAngle:s,pixelMargin:l,x:c,y:u,outerRadius:h,innerRadius:f}=t;let p=l/h;n.beginPath(),n.arc(c,u,h,s-p,a+p),f>l?(p=l/f,n.arc(c,u,f,a+p,s-p,!0)):n.arc(c,u,l,a+$e,s-$e),n.closePath(),n.clip()}function O5(n){return Eu(n,["outerStart","outerEnd","innerStart","innerEnd"])}function R5(n,t,a,s){const l=O5(n.options.borderRadius),c=(a-t)/2,u=Math.min(c,s*t/2),h=f=>{const p=(a-Math.min(c,f))*s/2;return lt(f,0,Math.min(c,p))};return{outerStart:h(l.outerStart),outerEnd:h(l.outerEnd),innerStart:lt(l.innerStart,0,u),innerEnd:lt(l.innerEnd,0,u)}}function Bn(n,t,a,s){return{x:a+n*Math.cos(t),y:s+n*Math.sin(t)}}function ar(n,t,a,s,l,c){const{x:u,y:h,startAngle:f,pixelMargin:p,innerRadius:x}=t,b=Math.max(t.outerRadius+s+a-p,0),y=x>0?x+s+a+p:0;let j=0;const S=l-f;if(s){const de=x>0?x-s:0,B=b>0?b-s:0,I=(de+B)/2,ae=I!==0?S*I/(I+s):S;j=(S-ae)/2}const w=Math.max(.001,S*b-a/_e)/b,_=(S-w)/2,k=f+_+j,M=l-_-j,{outerStart:D,outerEnd:U,innerStart:L,innerEnd:X}=R5(t,y,b,M-k),V=b-D,W=b-U,K=k+D/V,ie=M-U/W,Q=y+L,J=y+X,me=k+L/Q,ke=M-X/J;if(n.beginPath(),c){const de=(K+ie)/2;if(n.arc(u,h,b,K,de),n.arc(u,h,b,de,ie),U>0){const Z=Bn(W,ie,u,h);n.arc(Z.x,Z.y,U,ie,M+$e)}const B=Bn(J,M,u,h);if(n.lineTo(B.x,B.y),X>0){const Z=Bn(J,ke,u,h);n.arc(Z.x,Z.y,X,M+$e,ke+Math.PI)}const I=(M-X/y+(k+L/y))/2;if(n.arc(u,h,y,M-X/y,I,!0),n.arc(u,h,y,I,k+L/y,!0),L>0){const Z=Bn(Q,me,u,h);n.arc(Z.x,Z.y,L,me+Math.PI,k-$e)}const ae=Bn(V,k,u,h);if(n.lineTo(ae.x,ae.y),D>0){const Z=Bn(V,K,u,h);n.arc(Z.x,Z.y,D,k-$e,K)}}else{n.moveTo(u,h);const de=Math.cos(K)*b+u,B=Math.sin(K)*b+h;n.lineTo(de,B);const I=Math.cos(ie)*b+u,ae=Math.sin(ie)*b+h;n.lineTo(I,ae)}n.closePath()}function L5(n,t,a,s,l){const{fullCircles:c,startAngle:u,circumference:h}=t;let f=t.endAngle;if(c){ar(n,t,a,s,f,l);for(let p=0;p<c;++p)n.fill();isNaN(h)||(f=u+(h%qe||qe))}return ar(n,t,a,s,f,l),n.fill(),f}function B5(n,t,a,s,l){const{fullCircles:c,startAngle:u,circumference:h,options:f}=t,{borderWidth:p,borderJoinStyle:x,borderDash:b,borderDashOffset:y,borderRadius:j}=f,S=f.borderAlign==="inner";if(!p)return;n.setLineDash(b||[]),n.lineDashOffset=y,S?(n.lineWidth=p*2,n.lineJoin=x||"round"):(n.lineWidth=p,n.lineJoin=x||"bevel");let w=t.endAngle;if(c){ar(n,t,a,s,w,l);for(let _=0;_<c;++_)n.stroke();isNaN(h)||(w=u+(h%qe||qe))}S&&D5(n,t,w),f.selfJoin&&w-u>=_e&&j===0&&x!=="miter"&&T5(n,t,w),c||(ar(n,t,a,s,w,l),n.stroke())}class H5 extends Ui{static id="arc";static defaults={borderAlign:"center",borderColor:"#fff",borderDash:[],borderDashOffset:0,borderJoinStyle:void 0,borderRadius:0,borderWidth:2,offset:0,spacing:0,angle:void 0,circular:!0,selfJoin:!1};static defaultRoutes={backgroundColor:"backgroundColor"};static descriptors={_scriptable:!0,_indexable:t=>t!=="borderDash"};circumference;endAngle;fullCircles;innerRadius;outerRadius;pixelMargin;startAngle;constructor(t){super(),this.options=void 0,this.circumference=void 0,this.startAngle=void 0,this.endAngle=void 0,this.innerRadius=void 0,this.outerRadius=void 0,this.pixelMargin=0,this.fullCircles=0,t&&Object.assign(this,t)}inRange(t,a,s){const l=this.getProps(["x","y"],s),{angle:c,distance:u}=W0(l,{x:t,y:a}),{startAngle:h,endAngle:f,innerRadius:p,outerRadius:x,circumference:b}=this.getProps(["startAngle","endAngle","innerRadius","outerRadius","circumference"],s),y=(this.options.spacing+this.options.borderWidth)/2,j=he(b,f-h),S=no(c,h,f)&&h!==f,w=j>=qe||S,_=Di(u,p+y,x+y);return w&&_}getCenterPoint(t){const{x:a,y:s,startAngle:l,endAngle:c,innerRadius:u,outerRadius:h}=this.getProps(["x","y","startAngle","endAngle","innerRadius","outerRadius"],t),{offset:f,spacing:p}=this.options,x=(l+c)/2,b=(u+h+p+f)/2;return{x:a+Math.cos(x)*b,y:s+Math.sin(x)*b}}tooltipPosition(t){return this.getCenterPoint(t)}draw(t){const{options:a,circumference:s}=this,l=(a.offset||0)/4,c=(a.spacing||0)/2,u=a.circular;if(this.pixelMargin=a.borderAlign==="inner"?.33:0,this.fullCircles=s>qe?Math.floor(s/qe):0,s===0||this.innerRadius<0||this.outerRadius<0)return;t.save();const h=(this.startAngle+this.endAngle)/2;t.translate(Math.cos(h)*l,Math.sin(h)*l);const f=1-Math.sin(Math.min(_e,s||0)),p=l*f;t.fillStyle=a.backgroundColor,t.strokeStyle=a.borderColor,L5(t,this,p,c,u),B5(t,this,p,c,u),t.restore()}}function Mx(n,t,a=t){n.lineCap=he(a.borderCapStyle,t.borderCapStyle),n.setLineDash(he(a.borderDash,t.borderDash)),n.lineDashOffset=he(a.borderDashOffset,t.borderDashOffset),n.lineJoin=he(a.borderJoinStyle,t.borderJoinStyle),n.lineWidth=he(a.borderWidth,t.borderWidth),n.strokeStyle=he(a.borderColor,t.borderColor)}function Y5(n,t,a){n.lineTo(a.x,a.y)}function U5(n){return n.stepped?tj:n.tension||n.cubicInterpolationMode==="monotone"?ij:Y5}function Ex(n,t,a={}){const s=n.length,{start:l=0,end:c=s-1}=a,{start:u,end:h}=t,f=Math.max(l,u),p=Math.min(c,h),x=l<u&&c<u||l>h&&c>h;return{count:s,start:f,loop:t.loop,ilen:p<f&&!x?s+p-f:p-f}}function q5(n,t,a,s){const{points:l,options:c}=t,{count:u,start:h,loop:f,ilen:p}=Ex(l,a,s),x=U5(c);let{move:b=!0,reverse:y}=s||{},j,S,w;for(j=0;j<=p;++j)S=l[(h+(y?p-j:j))%u],!S.skip&&(b?(n.moveTo(S.x,S.y),b=!1):x(n,w,S,y,c.stepped),w=S);return f&&(S=l[(h+(y?p:0))%u],x(n,w,S,y,c.stepped)),!!f}function V5(n,t,a,s){const l=t.points,{count:c,start:u,ilen:h}=Ex(l,a,s),{move:f=!0,reverse:p}=s||{};let x=0,b=0,y,j,S,w,_,k;const M=U=>(u+(p?h-U:U))%c,D=()=>{w!==_&&(n.lineTo(x,_),n.lineTo(x,w),n.lineTo(x,k))};for(f&&(j=l[M(0)],n.moveTo(j.x,j.y)),y=0;y<=h;++y){if(j=l[M(y)],j.skip)continue;const U=j.x,L=j.y,X=U|0;X===S?(L<w?w=L:L>_&&(_=L),x=(b*x+U)/++b):(D(),n.lineTo(U,L),S=X,b=0,w=_=L),k=L}D()}function cu(n){const t=n.options,a=t.borderDash&&t.borderDash.length;return!n._decimated&&!n._loop&&!t.tension&&t.cubicInterpolationMode!=="monotone"&&!t.stepped&&!a?V5:q5}function P5(n){return n.stepped?Oj:n.tension||n.cubicInterpolationMode==="monotone"?Rj:Xa}function F5(n,t,a,s){let l=t._path;l||(l=t._path=new Path2D,t.path(l,a,s)&&l.closePath()),Mx(n,t.options),n.stroke(l)}function X5(n,t,a,s){const{segments:l,options:c}=t,u=cu(t);for(const h of l)Mx(n,c,h.style),n.beginPath(),u(n,t,h,{start:a,end:a+s-1})&&n.closePath(),n.stroke()}const G5=typeof Path2D=="function";function W5(n,t,a,s){G5&&!t.options.segment?F5(n,t,a,s):X5(n,t,a,s)}class hr extends Ui{static id="line";static defaults={borderCapStyle:"butt",borderDash:[],borderDashOffset:0,borderJoinStyle:"miter",borderWidth:3,capBezierPoints:!0,cubicInterpolationMode:"default",fill:!1,spanGaps:!1,stepped:!1,tension:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};static descriptors={_scriptable:!0,_indexable:t=>t!=="borderDash"&&t!=="fill"};constructor(t){super(),this.animated=!0,this.options=void 0,this._chart=void 0,this._loop=void 0,this._fullLoop=void 0,this._path=void 0,this._points=void 0,this._segments=void 0,this._decimated=!1,this._pointsUpdated=!1,this._datasetIndex=void 0,t&&Object.assign(this,t)}updateControlPoints(t,a){const s=this.options;if((s.tension||s.cubicInterpolationMode==="monotone")&&!s.stepped&&!this._pointsUpdated){const l=s.spanGaps?this._loop:this._fullLoop;kj(this._points,s,t,l,a),this._pointsUpdated=!0}}set points(t){this._points=t,delete this._segments,delete this._path,this._pointsUpdated=!1}get points(){return this._points}get segments(){return this._segments||(this._segments=qj(this,this.options.segment))}first(){const t=this.segments,a=this.points;return t.length&&a[t[0].start]}last(){const t=this.segments,a=this.points,s=t.length;return s&&a[t[s-1].end]}interpolate(t,a){const s=this.options,l=t[a],c=this.points,u=fx(this,{property:a,start:l,end:l});if(!u.length)return;const h=[],f=P5(s);let p,x;for(p=0,x=u.length;p<x;++p){const{start:b,end:y}=u[p],j=c[b],S=c[y];if(j===S){h.push(j);continue}const w=Math.abs((l-j[a])/(S[a]-j[a])),_=f(j,S,w,s.stepped);_[a]=t[a],h.push(_)}return h.length===1?h[0]:h}pathSegment(t,a,s){return cu(this)(t,this,a,s)}path(t,a,s){const l=this.segments,c=cu(this);let u=this._loop;a=a||0,s=s||this.points.length-a;for(const h of l)u&=c(t,this,h,{start:a,end:a+s-1});return!!u}draw(t,a,s,l){const c=this.options||{};(this.points||[]).length&&c.borderWidth&&(t.save(),W5(t,this,s,l),t.restore()),this.animated&&(this._pointsUpdated=!1,this._path=void 0)}}function $g(n,t,a,s){const l=n.options,{[a]:c}=n.getProps([a],s);return Math.abs(t-c)<l.radius+l.hitRadius}class Q5 extends Ui{static id="point";parsed;skip;stop;static defaults={borderWidth:1,hitRadius:1,hoverBorderWidth:1,hoverRadius:4,pointStyle:"circle",radius:3,rotation:0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.parsed=void 0,this.skip=void 0,this.stop=void 0,t&&Object.assign(this,t)}inRange(t,a,s){const l=this.options,{x:c,y:u}=this.getProps(["x","y"],s);return Math.pow(t-c,2)+Math.pow(a-u,2)<Math.pow(l.hitRadius+l.radius,2)}inXRange(t,a){return $g(this,t,"x",a)}inYRange(t,a){return $g(this,t,"y",a)}getCenterPoint(t){const{x:a,y:s}=this.getProps(["x","y"],t);return{x:a,y:s}}size(t){t=t||this.options||{};let a=t.radius||0;a=Math.max(a,a&&t.hoverRadius||0);const s=a&&t.borderWidth||0;return(a+s)*2}draw(t,a){const s=this.options;this.skip||s.radius<.1||!Ri(this,a,this.size(s)/2)||(t.strokeStyle=s.borderColor,t.lineWidth=s.borderWidth,t.fillStyle=s.backgroundColor,ou(t,s,this.x,this.y))}getRange(){const t=this.options||{};return t.radius+t.hitRadius}}function zx(n,t){const{x:a,y:s,base:l,width:c,height:u}=n.getProps(["x","y","base","width","height"],t);let h,f,p,x,b;return n.horizontal?(b=u/2,h=Math.min(a,l),f=Math.max(a,l),p=s-b,x=s+b):(b=c/2,h=a-b,f=a+b,p=Math.min(s,l),x=Math.max(s,l)),{left:h,top:p,right:f,bottom:x}}function pa(n,t,a,s){return n?0:lt(t,a,s)}function I5(n,t,a){const s=n.options.borderWidth,l=n.borderSkipped,c=ix(s);return{t:pa(l.top,c.top,0,a),r:pa(l.right,c.right,0,t),b:pa(l.bottom,c.bottom,0,a),l:pa(l.left,c.left,0,t)}}function Z5(n,t,a){const{enableBorderRadius:s}=n.getProps(["enableBorderRadius"]),l=n.options.borderRadius,c=Ga(l),u=Math.min(t,a),h=n.borderSkipped,f=s||je(l);return{topLeft:pa(!f||h.top||h.left,c.topLeft,0,u),topRight:pa(!f||h.top||h.right,c.topRight,0,u),bottomLeft:pa(!f||h.bottom||h.left,c.bottomLeft,0,u),bottomRight:pa(!f||h.bottom||h.right,c.bottomRight,0,u)}}function K5(n){const t=zx(n),a=t.right-t.left,s=t.bottom-t.top,l=I5(n,a/2,s/2),c=Z5(n,a/2,s/2);return{outer:{x:t.left,y:t.top,w:a,h:s,radius:c},inner:{x:t.left+l.l,y:t.top+l.t,w:a-l.l-l.r,h:s-l.t-l.b,radius:{topLeft:Math.max(0,c.topLeft-Math.max(l.t,l.l)),topRight:Math.max(0,c.topRight-Math.max(l.t,l.r)),bottomLeft:Math.max(0,c.bottomLeft-Math.max(l.b,l.l)),bottomRight:Math.max(0,c.bottomRight-Math.max(l.b,l.r))}}}}function Kd(n,t,a,s){const l=t===null,c=a===null,h=n&&!(l&&c)&&zx(n,s);return h&&(l||Di(t,h.left,h.right))&&(c||Di(a,h.top,h.bottom))}function $5(n){return n.topLeft||n.topRight||n.bottomLeft||n.bottomRight}function J5(n,t){n.rect(t.x,t.y,t.w,t.h)}function $d(n,t,a={}){const s=n.x!==a.x?-t:0,l=n.y!==a.y?-t:0,c=(n.x+n.w!==a.x+a.w?t:0)-s,u=(n.y+n.h!==a.y+a.h?t:0)-l;return{x:n.x+s,y:n.y+l,w:n.w+c,h:n.h+u,radius:n.radius}}class eN extends Ui{static id="bar";static defaults={borderSkipped:"start",borderWidth:0,borderRadius:0,inflateAmount:"auto",pointStyle:void 0};static defaultRoutes={backgroundColor:"backgroundColor",borderColor:"borderColor"};constructor(t){super(),this.options=void 0,this.horizontal=void 0,this.base=void 0,this.width=void 0,this.height=void 0,this.inflateAmount=void 0,t&&Object.assign(this,t)}draw(t){const{inflateAmount:a,options:{borderColor:s,backgroundColor:l}}=this,{inner:c,outer:u}=K5(this),h=$5(u.radius)?so:J5;t.save(),(u.w!==c.w||u.h!==c.h)&&(t.beginPath(),h(t,$d(u,a,c)),t.clip(),h(t,$d(c,-a,u)),t.fillStyle=s,t.fill("evenodd")),t.beginPath(),h(t,$d(c,a)),t.fillStyle=l,t.fill(),t.restore()}inRange(t,a,s){return Kd(this,t,a,s)}inXRange(t,a){return Kd(this,t,null,a)}inYRange(t,a){return Kd(this,null,t,a)}getCenterPoint(t){const{x:a,y:s,base:l,horizontal:c}=this.getProps(["x","y","base","horizontal"],t);return{x:c?(a+l)/2:a,y:c?s:(s+l)/2}}getRange(t){return t==="x"?this.width/2:this.height/2}}var tN=Object.freeze({__proto__:null,ArcElement:H5,BarElement:eN,LineElement:hr,PointElement:Q5});const du=["rgb(54, 162, 235)","rgb(255, 99, 132)","rgb(255, 159, 64)","rgb(255, 205, 86)","rgb(75, 192, 192)","rgb(153, 102, 255)","rgb(201, 203, 207)"],Jg=du.map(n=>n.replace("rgb(","rgba(").replace(")",", 0.5)"));function Ax(n){return du[n%du.length]}function Tx(n){return Jg[n%Jg.length]}function iN(n,t){return n.borderColor=Ax(t),n.backgroundColor=Tx(t),++t}function aN(n,t){return n.backgroundColor=n.data.map(()=>Ax(t++)),t}function nN(n,t){return n.backgroundColor=n.data.map(()=>Tx(t++)),t}function sN(n){let t=0;return(a,s)=>{const l=n.getDatasetMeta(s).controller;l instanceof Ru?t=aN(a,t):l instanceof bx?t=nN(a,t):l&&(t=iN(a,t))}}function e0(n){let t;for(t in n)if(n[t].borderColor||n[t].backgroundColor)return!0;return!1}function oN(n){return n&&(n.borderColor||n.backgroundColor)}function lN(){return Fe.borderColor!=="rgba(0,0,0,0.1)"||Fe.backgroundColor!=="rgba(0,0,0,0.1)"}var rN={id:"colors",defaults:{enabled:!0,forceOverride:!1},beforeLayout(n,t,a){if(!a.enabled)return;const{data:{datasets:s},options:l}=n.config,{elements:c}=l,u=e0(s)||oN(l)||c&&e0(c)||lN();if(!a.forceOverride&&u)return;const h=sN(n);s.forEach(h)}};function cN(n,t,a,s,l){const c=l.samples||s;if(c>=a)return n.slice(t,t+a);const u=[],h=(a-2)/(c-2);let f=0;const p=t+a-1;let x=t,b,y,j,S,w;for(u[f++]=n[x],b=0;b<c-2;b++){let _=0,k=0,M;const D=Math.floor((b+1)*h)+1+t,U=Math.min(Math.floor((b+2)*h)+1,a)+t,L=U-D;for(M=D;M<U;M++)_+=n[M].x,k+=n[M].y;_/=L,k/=L;const X=Math.floor(b*h)+1+t,V=Math.min(Math.floor((b+1)*h)+1,a)+t,{x:W,y:K}=n[x];for(j=S=-1,M=X;M<V;M++)S=.5*Math.abs((W-_)*(n[M].y-K)-(W-n[M].x)*(k-K)),S>j&&(j=S,y=n[M],w=M);u[f++]=y,x=w}return u[f++]=n[p],u}function dN(n,t,a,s){let l=0,c=0,u,h,f,p,x,b,y,j,S,w;const _=[],k=t+a-1,M=n[t].x,U=n[k].x-M;for(u=t;u<t+a;++u){h=n[u],f=(h.x-M)/U*s,p=h.y;const L=f|0;if(L===x)p<S?(S=p,b=u):p>w&&(w=p,y=u),l=(c*l+h.x)/++c;else{const X=u-1;if(!be(b)&&!be(y)){const V=Math.min(b,y),W=Math.max(b,y);V!==j&&V!==X&&_.push({...n[V],x:l}),W!==j&&W!==X&&_.push({...n[W],x:l})}u>0&&X!==j&&_.push(n[X]),_.push(h),x=L,c=0,S=w=p,b=y=j=u}}return _}function Dx(n){if(n._decimated){const t=n._data;delete n._decimated,delete n._data,Object.defineProperty(n,"data",{configurable:!0,enumerable:!0,writable:!0,value:t})}}function t0(n){n.data.datasets.forEach(t=>{Dx(t)})}function uN(n,t){const a=t.length;let s=0,l;const{iScale:c}=n,{min:u,max:h,minDefined:f,maxDefined:p}=c.getUserBounds();return f&&(s=lt(Oi(t,c.axis,u).lo,0,a-1)),p?l=lt(Oi(t,c.axis,h).hi+1,s,a)-s:l=a-s,{start:s,count:l}}var hN={id:"decimation",defaults:{algorithm:"min-max",enabled:!1},beforeElementsUpdate:(n,t,a)=>{if(!a.enabled){t0(n);return}const s=n.width;n.data.datasets.forEach((l,c)=>{const{_data:u,indexAxis:h}=l,f=n.getDatasetMeta(c),p=u||l.data;if(Ws([h,n.options.indexAxis])==="y"||!f.controller.supportsDecimation)return;const x=n.scales[f.xAxisID];if(x.type!=="linear"&&x.type!=="time"||n.options.parsing)return;let{start:b,count:y}=uN(f,p);const j=a.threshold||4*s;if(y<=j){Dx(l);return}be(u)&&(l._data=p,delete l.data,Object.defineProperty(l,"data",{configurable:!0,enumerable:!0,get:function(){return this._decimated},set:function(w){this._data=w}}));let S;switch(a.algorithm){case"lttb":S=cN(p,b,y,s,a);break;case"min-max":S=dN(p,b,y,s);break;default:throw new Error(`Unsupported decimation algorithm '${a.algorithm}'`)}l._decimated=S})},destroy(n){t0(n)}};function fN(n,t,a){const s=n.segments,l=n.points,c=t.points,u=[];for(const h of s){let{start:f,end:p}=h;p=fr(f,p,l);const x=uu(a,l[f],l[p],h.loop);if(!t.segments){u.push({source:h,target:x,start:l[f],end:l[p]});continue}const b=fx(t,x);for(const y of b){const j=uu(a,c[y.start],c[y.end],y.loop),S=hx(h,l,j);for(const w of S)u.push({source:w,target:y,start:{[a]:i0(x,j,"start",Math.max)},end:{[a]:i0(x,j,"end",Math.min)}})}}return u}function uu(n,t,a,s){if(s)return;let l=t[n],c=a[n];return n==="angle"&&(l=pt(l),c=pt(c)),{property:n,start:l,end:c}}function mN(n,t){const{x:a=null,y:s=null}=n||{},l=t.points,c=[];return t.segments.forEach(({start:u,end:h})=>{h=fr(u,h,l);const f=l[u],p=l[h];s!==null?(c.push({x:f.x,y:s}),c.push({x:p.x,y:s})):a!==null&&(c.push({x:a,y:f.y}),c.push({x:a,y:p.y}))}),c}function fr(n,t,a){for(;t>n;t--){const s=a[t];if(!isNaN(s.x)&&!isNaN(s.y))break}return t}function i0(n,t,a,s){return n&&t?s(n[a],t[a]):n?n[a]:t?t[a]:0}function Ox(n,t){let a=[],s=!1;return Pe(n)?(s=!0,a=n):a=mN(n,t),a.length?new hr({points:a,options:{tension:0},_loop:s,_fullLoop:s}):null}function a0(n){return n&&n.fill!==!1}function pN(n,t,a){let l=n[t].fill;const c=[t];let u;if(!a)return l;for(;l!==!1&&c.indexOf(l)===-1;){if(!Qe(l))return l;if(u=n[l],!u)return!1;if(u.visible)return l;c.push(l),l=u.fill}return!1}function gN(n,t,a){const s=yN(n);if(je(s))return isNaN(s.value)?!1:s;let l=parseFloat(s);return Qe(l)&&Math.floor(l)===l?xN(s[0],t,l,a):["origin","start","end","stack","shape"].indexOf(s)>=0&&s}function xN(n,t,a,s){return(n==="-"||n==="+")&&(a=t+a),a===t||a<0||a>=s?!1:a}function bN(n,t){let a=null;return n==="start"?a=t.bottom:n==="end"?a=t.top:je(n)?a=t.getPixelForValue(n.value):t.getBasePixel&&(a=t.getBasePixel()),a}function vN(n,t,a){let s;return n==="start"?s=a:n==="end"?s=t.options.reverse?t.min:t.max:je(n)?s=n.value:s=t.getBaseValue(),s}function yN(n){const t=n.options,a=t.fill;let s=he(a&&a.target,a);return s===void 0&&(s=!!t.backgroundColor),s===!1||s===null?!1:s===!0?"origin":s}function jN(n){const{scale:t,index:a,line:s}=n,l=[],c=s.segments,u=s.points,h=wN(t,a);h.push(Ox({x:null,y:t.bottom},s));for(let f=0;f<c.length;f++){const p=c[f];for(let x=p.start;x<=p.end;x++)NN(l,u[x],h)}return new hr({points:l,options:{}})}function wN(n,t){const a=[],s=n.getMatchingVisibleMetas("line");for(let l=0;l<s.length;l++){const c=s[l];if(c.index===t)break;c.hidden||a.unshift(c.dataset)}return a}function NN(n,t,a){const s=[];for(let l=0;l<a.length;l++){const c=a[l],{first:u,last:h,point:f}=SN(c,t,"x");if(!(!f||u&&h)){if(u)s.unshift(f);else if(n.push(f),!h)break}}n.push(...s)}function SN(n,t,a){const s=n.interpolate(t,a);if(!s)return{};const l=s[a],c=n.segments,u=n.points;let h=!1,f=!1;for(let p=0;p<c.length;p++){const x=c[p],b=u[x.start][a],y=u[x.end][a];if(Di(l,b,y)){h=l===b,f=l===y;break}}return{first:h,last:f,point:s}}class Rx{constructor(t){this.x=t.x,this.y=t.y,this.radius=t.radius}pathSegment(t,a,s){const{x:l,y:c,radius:u}=this;return a=a||{start:0,end:qe},t.arc(l,c,u,a.end,a.start,!0),!s.bounds}interpolate(t){const{x:a,y:s,radius:l}=this,c=t.angle;return{x:a+Math.cos(c)*l,y:s+Math.sin(c)*l,angle:c}}}function _N(n){const{chart:t,fill:a,line:s}=n;if(Qe(a))return kN(t,a);if(a==="stack")return jN(n);if(a==="shape")return!0;const l=CN(n);return l instanceof Rx?l:Ox(l,s)}function kN(n,t){const a=n.getDatasetMeta(t);return a&&n.isDatasetVisible(t)?a.dataset:null}function CN(n){return(n.scale||{}).getPointPositionForValue?EN(n):MN(n)}function MN(n){const{scale:t={},fill:a}=n,s=bN(a,t);if(Qe(s)){const l=t.isHorizontal();return{x:l?s:null,y:l?null:s}}return null}function EN(n){const{scale:t,fill:a}=n,s=t.options,l=t.getLabels().length,c=s.reverse?t.max:t.min,u=vN(a,t,c),h=[];if(s.grid.circular){const f=t.getPointPositionForValue(0,c);return new Rx({x:f.x,y:f.y,radius:t.getDistanceFromCenterForValue(u)})}for(let f=0;f<l;++f)h.push(t.getPointPositionForValue(f,u));return h}function Jd(n,t,a){const s=_N(t),{chart:l,index:c,line:u,scale:h,axis:f}=t,p=u.options,x=p.fill,b=p.backgroundColor,{above:y=b,below:j=b}=x||{},S=l.getDatasetMeta(c),w=mx(l,S);s&&u.points.length&&(rr(n,a),zN(n,{line:u,target:s,above:y,below:j,area:a,scale:h,axis:f,clip:w}),cr(n))}function zN(n,t){const{line:a,target:s,above:l,below:c,area:u,scale:h,clip:f}=t,p=a._loop?"angle":t.axis;n.save();let x=c;c!==l&&(p==="x"?(n0(n,s,u.top),eu(n,{line:a,target:s,color:l,scale:h,property:p,clip:f}),n.restore(),n.save(),n0(n,s,u.bottom)):p==="y"&&(s0(n,s,u.left),eu(n,{line:a,target:s,color:c,scale:h,property:p,clip:f}),n.restore(),n.save(),s0(n,s,u.right),x=l)),eu(n,{line:a,target:s,color:x,scale:h,property:p,clip:f}),n.restore()}function n0(n,t,a){const{segments:s,points:l}=t;let c=!0,u=!1;n.beginPath();for(const h of s){const{start:f,end:p}=h,x=l[f],b=l[fr(f,p,l)];c?(n.moveTo(x.x,x.y),c=!1):(n.lineTo(x.x,a),n.lineTo(x.x,x.y)),u=!!t.pathSegment(n,h,{move:u}),u?n.closePath():n.lineTo(b.x,a)}n.lineTo(t.first().x,a),n.closePath(),n.clip()}function s0(n,t,a){const{segments:s,points:l}=t;let c=!0,u=!1;n.beginPath();for(const h of s){const{start:f,end:p}=h,x=l[f],b=l[fr(f,p,l)];c?(n.moveTo(x.x,x.y),c=!1):(n.lineTo(a,x.y),n.lineTo(x.x,x.y)),u=!!t.pathSegment(n,h,{move:u}),u?n.closePath():n.lineTo(a,b.y)}n.lineTo(a,t.first().y),n.closePath(),n.clip()}function eu(n,t){const{line:a,target:s,property:l,color:c,scale:u,clip:h}=t,f=fN(a,s,l);for(const{source:p,target:x,start:b,end:y}of f){const{style:{backgroundColor:j=c}={}}=p,S=s!==!0;n.save(),n.fillStyle=j,AN(n,u,h,S&&uu(l,b,y)),n.beginPath();const w=!!a.pathSegment(n,p);let _;if(S){w?n.closePath():o0(n,s,y,l);const k=!!s.pathSegment(n,x,{move:w,reverse:!0});_=w&&k,_||o0(n,s,b,l)}n.closePath(),n.fill(_?"evenodd":"nonzero"),n.restore()}}function AN(n,t,a,s){const l=t.chart.chartArea,{property:c,start:u,end:h}=s||{};if(c==="x"||c==="y"){let f,p,x,b;c==="x"?(f=u,p=l.top,x=h,b=l.bottom):(f=l.left,p=u,x=l.right,b=h),n.beginPath(),a&&(f=Math.max(f,a.left),x=Math.min(x,a.right),p=Math.max(p,a.top),b=Math.min(b,a.bottom)),n.rect(f,p,x-f,b-p),n.clip()}}function o0(n,t,a,s){const l=t.interpolate(a,s);l&&n.lineTo(l.x,l.y)}var TN={id:"filler",afterDatasetsUpdate(n,t,a){const s=(n.data.datasets||[]).length,l=[];let c,u,h,f;for(u=0;u<s;++u)c=n.getDatasetMeta(u),h=c.dataset,f=null,h&&h.options&&h instanceof hr&&(f={visible:n.isDatasetVisible(u),index:u,fill:gN(h,u,s),chart:n,axis:c.controller.options.indexAxis,scale:c.vScale,line:h}),c.$filler=f,l.push(f);for(u=0;u<s;++u)f=l[u],!(!f||f.fill===!1)&&(f.fill=pN(l,u,a.propagate))},beforeDraw(n,t,a){const s=a.drawTime==="beforeDraw",l=n.getSortedVisibleDatasetMetas(),c=n.chartArea;for(let u=l.length-1;u>=0;--u){const h=l[u].$filler;h&&(h.line.updateControlPoints(c,h.axis),s&&h.fill&&Jd(n.ctx,h,c))}},beforeDatasetsDraw(n,t,a){if(a.drawTime!=="beforeDatasetsDraw")return;const s=n.getSortedVisibleDatasetMetas();for(let l=s.length-1;l>=0;--l){const c=s[l].$filler;a0(c)&&Jd(n.ctx,c,n.chartArea)}},beforeDatasetDraw(n,t,a){const s=t.meta.$filler;!a0(s)||a.drawTime!=="beforeDatasetDraw"||Jd(n.ctx,s,n.chartArea)},defaults:{propagate:!0,drawTime:"beforeDatasetDraw"}};const l0=(n,t)=>{let{boxHeight:a=t,boxWidth:s=t}=n;return n.usePointStyle&&(a=Math.min(a,t),s=n.pointStyleWidth||Math.min(s,t)),{boxWidth:s,boxHeight:a,itemHeight:Math.max(t,a)}},DN=(n,t)=>n!==null&&t!==null&&n.datasetIndex===t.datasetIndex&&n.index===t.index;class r0 extends Ui{constructor(t){super(),this._added=!1,this.legendHitBoxes=[],this._hoveredItem=null,this.doughnutMode=!1,this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this.legendItems=void 0,this.columnSizes=void 0,this.lineWidths=void 0,this.maxHeight=void 0,this.maxWidth=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.height=void 0,this.width=void 0,this._margins=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,a,s){this.maxWidth=t,this.maxHeight=a,this._margins=s,this.setDimensions(),this.buildLabels(),this.fit()}setDimensions(){this.isHorizontal()?(this.width=this.maxWidth,this.left=this._margins.left,this.right=this.width):(this.height=this.maxHeight,this.top=this._margins.top,this.bottom=this.height)}buildLabels(){const t=this.options.labels||{};let a=He(t.generateLabels,[this.chart],this)||[];t.filter&&(a=a.filter(s=>t.filter(s,this.chart.data))),t.sort&&(a=a.sort((s,l)=>t.sort(s,l,this.chart.data))),this.options.reverse&&a.reverse(),this.legendItems=a}fit(){const{options:t,ctx:a}=this;if(!t.display){this.width=this.height=0;return}const s=t.labels,l=nt(s.font),c=l.size,u=this._computeTitleHeight(),{boxWidth:h,itemHeight:f}=l0(s,c);let p,x;a.font=l.string,this.isHorizontal()?(p=this.maxWidth,x=this._fitRows(u,c,h,f)+10):(x=this.maxHeight,p=this._fitCols(u,l,h,f)+10),this.width=Math.min(p,t.maxWidth||this.maxWidth),this.height=Math.min(x,t.maxHeight||this.maxHeight)}_fitRows(t,a,s,l){const{ctx:c,maxWidth:u,options:{labels:{padding:h}}}=this,f=this.legendHitBoxes=[],p=this.lineWidths=[0],x=l+h;let b=t;c.textAlign="left",c.textBaseline="middle";let y=-1,j=-x;return this.legendItems.forEach((S,w)=>{const _=s+a/2+c.measureText(S.text).width;(w===0||p[p.length-1]+_+2*h>u)&&(b+=x,p[p.length-(w>0?0:1)]=0,j+=x,y++),f[w]={left:0,top:j,row:y,width:_,height:l},p[p.length-1]+=_+h}),b}_fitCols(t,a,s,l){const{ctx:c,maxHeight:u,options:{labels:{padding:h}}}=this,f=this.legendHitBoxes=[],p=this.columnSizes=[],x=u-t;let b=h,y=0,j=0,S=0,w=0;return this.legendItems.forEach((_,k)=>{const{itemWidth:M,itemHeight:D}=ON(s,a,c,_,l);k>0&&j+D+2*h>x&&(b+=y+h,p.push({width:y,height:j}),S+=y+h,w++,y=j=0),f[k]={left:S,top:j,col:w,width:M,height:D},y=Math.max(y,M),j+=D+h}),b+=y,p.push({width:y,height:j}),b}adjustHitBoxes(){if(!this.options.display)return;const t=this._computeTitleHeight(),{legendHitBoxes:a,options:{align:s,labels:{padding:l},rtl:c}}=this,u=Yn(c,this.left,this.width);if(this.isHorizontal()){let h=0,f=mt(s,this.left+l,this.right-this.lineWidths[h]);for(const p of a)h!==p.row&&(h=p.row,f=mt(s,this.left+l,this.right-this.lineWidths[h])),p.top+=this.top+t+l,p.left=u.leftForLtr(u.x(f),p.width),f+=p.width+l}else{let h=0,f=mt(s,this.top+t+l,this.bottom-this.columnSizes[h].height);for(const p of a)p.col!==h&&(h=p.col,f=mt(s,this.top+t+l,this.bottom-this.columnSizes[h].height)),p.top=f,p.left+=this.left+l,p.left=u.leftForLtr(u.x(p.left),p.width),f+=p.height+l}}isHorizontal(){return this.options.position==="top"||this.options.position==="bottom"}draw(){if(this.options.display){const t=this.ctx;rr(t,this),this._draw(),cr(t)}}_draw(){const{options:t,columnSizes:a,lineWidths:s,ctx:l}=this,{align:c,labels:u}=t,h=Fe.color,f=Yn(t.rtl,this.left,this.width),p=nt(u.font),{padding:x}=u,b=p.size,y=b/2;let j;this.drawTitle(),l.textAlign=f.textAlign("left"),l.textBaseline="middle",l.lineWidth=.5,l.font=p.string;const{boxWidth:S,boxHeight:w,itemHeight:_}=l0(u,b),k=function(X,V,W){if(isNaN(S)||S<=0||isNaN(w)||w<0)return;l.save();const K=he(W.lineWidth,1);if(l.fillStyle=he(W.fillStyle,h),l.lineCap=he(W.lineCap,"butt"),l.lineDashOffset=he(W.lineDashOffset,0),l.lineJoin=he(W.lineJoin,"miter"),l.lineWidth=K,l.strokeStyle=he(W.strokeStyle,h),l.setLineDash(he(W.lineDash,[])),u.usePointStyle){const ie={radius:w*Math.SQRT2/2,pointStyle:W.pointStyle,rotation:W.rotation,borderWidth:K},Q=f.xPlus(X,S/2),J=V+y;tx(l,ie,Q,J,u.pointStyleWidth&&S)}else{const ie=V+Math.max((b-w)/2,0),Q=f.leftForLtr(X,S),J=Ga(W.borderRadius);l.beginPath(),Object.values(J).some(me=>me!==0)?so(l,{x:Q,y:ie,w:S,h:w,radius:J}):l.rect(Q,ie,S,w),l.fill(),K!==0&&l.stroke()}l.restore()},M=function(X,V,W){Ia(l,W.text,X,V+_/2,p,{strikethrough:W.hidden,textAlign:f.textAlign(W.textAlign)})},D=this.isHorizontal(),U=this._computeTitleHeight();D?j={x:mt(c,this.left+x,this.right-s[0]),y:this.top+x+U,line:0}:j={x:this.left+x,y:mt(c,this.top+U+x,this.bottom-a[0].height),line:0},cx(this.ctx,t.textDirection);const L=_+x;this.legendItems.forEach((X,V)=>{l.strokeStyle=X.fontColor,l.fillStyle=X.fontColor;const W=l.measureText(X.text).width,K=f.textAlign(X.textAlign||(X.textAlign=u.textAlign)),ie=S+y+W;let Q=j.x,J=j.y;f.setWidth(this.width),D?V>0&&Q+ie+x>this.right&&(J=j.y+=L,j.line++,Q=j.x=mt(c,this.left+x,this.right-s[j.line])):V>0&&J+L>this.bottom&&(Q=j.x=Q+a[j.line].width+x,j.line++,J=j.y=mt(c,this.top+U+x,this.bottom-a[j.line].height));const me=f.x(Q);if(k(me,J,X),Q=F2(K,Q+S+y,D?Q+ie:this.right,t.rtl),M(f.x(Q),J,X),D)j.x+=ie+x;else if(typeof X.text!="string"){const ke=p.lineHeight;j.y+=Lx(X,ke)+x}else j.y+=L}),dx(this.ctx,t.textDirection)}drawTitle(){const t=this.options,a=t.title,s=nt(a.font),l=xt(a.padding);if(!a.display)return;const c=Yn(t.rtl,this.left,this.width),u=this.ctx,h=a.position,f=s.size/2,p=l.top+f;let x,b=this.left,y=this.width;if(this.isHorizontal())y=Math.max(...this.lineWidths),x=this.top+p,b=mt(t.align,b,this.right-y);else{const S=this.columnSizes.reduce((w,_)=>Math.max(w,_.height),0);x=p+mt(t.align,this.top,this.bottom-S-t.labels.padding-this._computeTitleHeight())}const j=mt(h,b,b+y);u.textAlign=c.textAlign(Cu(h)),u.textBaseline="middle",u.strokeStyle=a.color,u.fillStyle=a.color,u.font=s.string,Ia(u,a.text,j,x,s)}_computeTitleHeight(){const t=this.options.title,a=nt(t.font),s=xt(t.padding);return t.display?a.lineHeight+s.height:0}_getLegendItemAt(t,a){let s,l,c;if(Di(t,this.left,this.right)&&Di(a,this.top,this.bottom)){for(c=this.legendHitBoxes,s=0;s<c.length;++s)if(l=c[s],Di(t,l.left,l.left+l.width)&&Di(a,l.top,l.top+l.height))return this.legendItems[s]}return null}handleEvent(t){const a=this.options;if(!BN(t.type,a))return;const s=this._getLegendItemAt(t.x,t.y);if(t.type==="mousemove"||t.type==="mouseout"){const l=this._hoveredItem,c=DN(l,s);l&&!c&&He(a.onLeave,[t,l,this],this),this._hoveredItem=s,s&&!c&&He(a.onHover,[t,s,this],this)}else s&&He(a.onClick,[t,s,this],this)}}function ON(n,t,a,s,l){const c=RN(s,n,t,a),u=LN(l,s,t.lineHeight);return{itemWidth:c,itemHeight:u}}function RN(n,t,a,s){let l=n.text;return l&&typeof l!="string"&&(l=l.reduce((c,u)=>c.length>u.length?c:u)),t+a.size/2+s.measureText(l).width}function LN(n,t,a){let s=n;return typeof t.text!="string"&&(s=Lx(t,a)),s}function Lx(n,t){const a=n.text?n.text.length:0;return t*a}function BN(n,t){return!!((n==="mousemove"||n==="mouseout")&&(t.onHover||t.onLeave)||t.onClick&&(n==="click"||n==="mouseup"))}var HN={id:"legend",_element:r0,start(n,t,a){const s=n.legend=new r0({ctx:n.ctx,options:a,chart:n});gt.configure(n,s,a),gt.addBox(n,s)},stop(n){gt.removeBox(n,n.legend),delete n.legend},beforeUpdate(n,t,a){const s=n.legend;gt.configure(n,s,a),s.options=a},afterUpdate(n){const t=n.legend;t.buildLabels(),t.adjustHitBoxes()},afterEvent(n,t){t.replay||n.legend.handleEvent(t.event)},defaults:{display:!0,position:"top",align:"center",fullSize:!0,reverse:!1,weight:1e3,onClick(n,t,a){const s=t.datasetIndex,l=a.chart;l.isDatasetVisible(s)?(l.hide(s),t.hidden=!0):(l.show(s),t.hidden=!1)},onHover:null,onLeave:null,labels:{color:n=>n.chart.options.color,boxWidth:40,padding:10,generateLabels(n){const t=n.data.datasets,{labels:{usePointStyle:a,pointStyle:s,textAlign:l,color:c,useBorderRadius:u,borderRadius:h}}=n.legend.options;return n._getSortedDatasetMetas().map(f=>{const p=f.controller.getStyle(a?0:void 0),x=xt(p.borderWidth);return{text:t[f.index].label,fillStyle:p.backgroundColor,fontColor:c,hidden:!f.visible,lineCap:p.borderCapStyle,lineDash:p.borderDash,lineDashOffset:p.borderDashOffset,lineJoin:p.borderJoinStyle,lineWidth:(x.width+x.height)/4,strokeStyle:p.borderColor,pointStyle:s||p.pointStyle,rotation:p.rotation,textAlign:l||p.textAlign,borderRadius:u&&(h||p.borderRadius),datasetIndex:f.index}},this)}},title:{color:n=>n.chart.options.color,display:!1,position:"center",text:""}},descriptors:{_scriptable:n=>!n.startsWith("on"),labels:{_scriptable:n=>!["generateLabels","filter","sort"].includes(n)}}};class Bu extends Ui{constructor(t){super(),this.chart=t.chart,this.options=t.options,this.ctx=t.ctx,this._padding=void 0,this.top=void 0,this.bottom=void 0,this.left=void 0,this.right=void 0,this.width=void 0,this.height=void 0,this.position=void 0,this.weight=void 0,this.fullSize=void 0}update(t,a){const s=this.options;if(this.left=0,this.top=0,!s.display){this.width=this.height=this.right=this.bottom=0;return}this.width=this.right=t,this.height=this.bottom=a;const l=Pe(s.text)?s.text.length:1;this._padding=xt(s.padding);const c=l*nt(s.font).lineHeight+this._padding.height;this.isHorizontal()?this.height=c:this.width=c}isHorizontal(){const t=this.options.position;return t==="top"||t==="bottom"}_drawArgs(t){const{top:a,left:s,bottom:l,right:c,options:u}=this,h=u.align;let f=0,p,x,b;return this.isHorizontal()?(x=mt(h,s,c),b=a+t,p=c-s):(u.position==="left"?(x=s+t,b=mt(h,l,a),f=_e*-.5):(x=c-t,b=mt(h,a,l),f=_e*.5),p=l-a),{titleX:x,titleY:b,maxWidth:p,rotation:f}}draw(){const t=this.ctx,a=this.options;if(!a.display)return;const s=nt(a.font),c=s.lineHeight/2+this._padding.top,{titleX:u,titleY:h,maxWidth:f,rotation:p}=this._drawArgs(c);Ia(t,a.text,0,0,s,{color:a.color,maxWidth:f,rotation:p,textAlign:Cu(a.align),textBaseline:"middle",translation:[u,h]})}}function YN(n,t){const a=new Bu({ctx:n.ctx,options:t,chart:n});gt.configure(n,a,t),gt.addBox(n,a),n.titleBlock=a}var UN={id:"title",_element:Bu,start(n,t,a){YN(n,a)},stop(n){const t=n.titleBlock;gt.removeBox(n,t),delete n.titleBlock},beforeUpdate(n,t,a){const s=n.titleBlock;gt.configure(n,s,a),s.options=a},defaults:{align:"center",display:!1,font:{weight:"bold"},fullSize:!0,padding:10,position:"top",text:"",weight:2e3},defaultRoutes:{color:"color"},descriptors:{_scriptable:!0,_indexable:!1}};const Pl=new WeakMap;var qN={id:"subtitle",start(n,t,a){const s=new Bu({ctx:n.ctx,options:a,chart:n});gt.configure(n,s,a),gt.addBox(n,s),Pl.set(n,s)},stop(n){gt.removeBox(n,Pl.get(n)),Pl.delete(n)},beforeUpdate(n,t,a){const s=Pl.get(n);gt.configure(n,s,a),s.options=a},defaults:{align:"center",display:!1,font:{weight:"normal"},fullSize:!0,padding:0,position:"top",text:"",weight:1500},defaultRoutes:{color:"color"},descriptors:{_scriptable:!0,_indexable:!1}};const Is={average(n){if(!n.length)return!1;let t,a,s=new Set,l=0,c=0;for(t=0,a=n.length;t<a;++t){const h=n[t].element;if(h&&h.hasValue()){const f=h.tooltipPosition();s.add(f.x),l+=f.y,++c}}return c===0||s.size===0?!1:{x:[...s].reduce((h,f)=>h+f)/s.size,y:l/c}},nearest(n,t){if(!n.length)return!1;let a=t.x,s=t.y,l=Number.POSITIVE_INFINITY,c,u,h;for(c=0,u=n.length;c<u;++c){const f=n[c].element;if(f&&f.hasValue()){const p=f.getCenterPoint(),x=nu(t,p);x<l&&(l=x,h=f)}}if(h){const f=h.tooltipPosition();a=f.x,s=f.y}return{x:a,y:s}}};function si(n,t){return t&&(Pe(t)?Array.prototype.push.apply(n,t):n.push(t)),n}function Ai(n){return(typeof n=="string"||n instanceof String)&&n.indexOf(`
`)>-1?n.split(`
`):n}function VN(n,t){const{element:a,datasetIndex:s,index:l}=t,c=n.getDatasetMeta(s).controller,{label:u,value:h}=c.getLabelAndValue(l);return{chart:n,label:u,parsed:c.getParsed(l),raw:n.data.datasets[s].data[l],formattedValue:h,dataset:c.getDataset(),dataIndex:l,datasetIndex:s,element:a}}function c0(n,t){const a=n.chart.ctx,{body:s,footer:l,title:c}=n,{boxWidth:u,boxHeight:h}=t,f=nt(t.bodyFont),p=nt(t.titleFont),x=nt(t.footerFont),b=c.length,y=l.length,j=s.length,S=xt(t.padding);let w=S.height,_=0,k=s.reduce((U,L)=>U+L.before.length+L.lines.length+L.after.length,0);if(k+=n.beforeBody.length+n.afterBody.length,b&&(w+=b*p.lineHeight+(b-1)*t.titleSpacing+t.titleMarginBottom),k){const U=t.displayColors?Math.max(h,f.lineHeight):f.lineHeight;w+=j*U+(k-j)*f.lineHeight+(k-1)*t.bodySpacing}y&&(w+=t.footerMarginTop+y*x.lineHeight+(y-1)*t.footerSpacing);let M=0;const D=function(U){_=Math.max(_,a.measureText(U).width+M)};return a.save(),a.font=p.string,Ae(n.title,D),a.font=f.string,Ae(n.beforeBody.concat(n.afterBody),D),M=t.displayColors?u+2+t.boxPadding:0,Ae(s,U=>{Ae(U.before,D),Ae(U.lines,D),Ae(U.after,D)}),M=0,a.font=x.string,Ae(n.footer,D),a.restore(),_+=S.width,{width:_,height:w}}function PN(n,t){const{y:a,height:s}=t;return a<s/2?"top":a>n.height-s/2?"bottom":"center"}function FN(n,t,a,s){const{x:l,width:c}=s,u=a.caretSize+a.caretPadding;if(n==="left"&&l+c+u>t.width||n==="right"&&l-c-u<0)return!0}function XN(n,t,a,s){const{x:l,width:c}=a,{width:u,chartArea:{left:h,right:f}}=n;let p="center";return s==="center"?p=l<=(h+f)/2?"left":"right":l<=c/2?p="left":l>=u-c/2&&(p="right"),FN(p,n,t,a)&&(p="center"),p}function d0(n,t,a){const s=a.yAlign||t.yAlign||PN(n,a);return{xAlign:a.xAlign||t.xAlign||XN(n,t,a,s),yAlign:s}}function GN(n,t){let{x:a,width:s}=n;return t==="right"?a-=s:t==="center"&&(a-=s/2),a}function WN(n,t,a){let{y:s,height:l}=n;return t==="top"?s+=a:t==="bottom"?s-=l+a:s-=l/2,s}function u0(n,t,a,s){const{caretSize:l,caretPadding:c,cornerRadius:u}=n,{xAlign:h,yAlign:f}=a,p=l+c,{topLeft:x,topRight:b,bottomLeft:y,bottomRight:j}=Ga(u);let S=GN(t,h);const w=WN(t,f,p);return f==="center"?h==="left"?S+=p:h==="right"&&(S-=p):h==="left"?S-=Math.max(x,y)+l:h==="right"&&(S+=Math.max(b,j)+l),{x:lt(S,0,s.width-t.width),y:lt(w,0,s.height-t.height)}}function Fl(n,t,a){const s=xt(a.padding);return t==="center"?n.x+n.width/2:t==="right"?n.x+n.width-s.right:n.x+s.left}function h0(n){return si([],Ai(n))}function QN(n,t,a){return va(n,{tooltip:t,tooltipItems:a,type:"tooltip"})}function f0(n,t){const a=t&&t.dataset&&t.dataset.tooltip&&t.dataset.tooltip.callbacks;return a?n.override(a):n}const Bx={beforeTitle:Ei,title(n){if(n.length>0){const t=n[0],a=t.chart.data.labels,s=a?a.length:0;if(this&&this.options&&this.options.mode==="dataset")return t.dataset.label||"";if(t.label)return t.label;if(s>0&&t.dataIndex<s)return a[t.dataIndex]}return""},afterTitle:Ei,beforeBody:Ei,beforeLabel:Ei,label(n){if(this&&this.options&&this.options.mode==="dataset")return n.label+": "+n.formattedValue||n.formattedValue;let t=n.dataset.label||"";t&&(t+=": ");const a=n.formattedValue;return be(a)||(t+=a),t},labelColor(n){const a=n.chart.getDatasetMeta(n.datasetIndex).controller.getStyle(n.dataIndex);return{borderColor:a.borderColor,backgroundColor:a.backgroundColor,borderWidth:a.borderWidth,borderDash:a.borderDash,borderDashOffset:a.borderDashOffset,borderRadius:0}},labelTextColor(){return this.options.bodyColor},labelPointStyle(n){const a=n.chart.getDatasetMeta(n.datasetIndex).controller.getStyle(n.dataIndex);return{pointStyle:a.pointStyle,rotation:a.rotation}},afterLabel:Ei,afterBody:Ei,beforeFooter:Ei,footer:Ei,afterFooter:Ei};function Ct(n,t,a,s){const l=n[t].call(a,s);return typeof l>"u"?Bx[t].call(a,s):l}class m0 extends Ui{static positioners=Is;constructor(t){super(),this.opacity=0,this._active=[],this._eventPosition=void 0,this._size=void 0,this._cachedAnimations=void 0,this._tooltipItems=[],this.$animations=void 0,this.$context=void 0,this.chart=t.chart,this.options=t.options,this.dataPoints=void 0,this.title=void 0,this.beforeBody=void 0,this.body=void 0,this.afterBody=void 0,this.footer=void 0,this.xAlign=void 0,this.yAlign=void 0,this.x=void 0,this.y=void 0,this.height=void 0,this.width=void 0,this.caretX=void 0,this.caretY=void 0,this.labelColors=void 0,this.labelPointStyles=void 0,this.labelTextColors=void 0}initialize(t){this.options=t,this._cachedAnimations=void 0,this.$context=void 0}_resolveAnimations(){const t=this._cachedAnimations;if(t)return t;const a=this.chart,s=this.options.setContext(this.getContext()),l=s.enabled&&a.options.animation&&s.animations,c=new px(this.chart,l);return l._cacheable&&(this._cachedAnimations=Object.freeze(c)),c}getContext(){return this.$context||(this.$context=QN(this.chart.getContext(),this,this._tooltipItems))}getTitle(t,a){const{callbacks:s}=a,l=Ct(s,"beforeTitle",this,t),c=Ct(s,"title",this,t),u=Ct(s,"afterTitle",this,t);let h=[];return h=si(h,Ai(l)),h=si(h,Ai(c)),h=si(h,Ai(u)),h}getBeforeBody(t,a){return h0(Ct(a.callbacks,"beforeBody",this,t))}getBody(t,a){const{callbacks:s}=a,l=[];return Ae(t,c=>{const u={before:[],lines:[],after:[]},h=f0(s,c);si(u.before,Ai(Ct(h,"beforeLabel",this,c))),si(u.lines,Ct(h,"label",this,c)),si(u.after,Ai(Ct(h,"afterLabel",this,c))),l.push(u)}),l}getAfterBody(t,a){return h0(Ct(a.callbacks,"afterBody",this,t))}getFooter(t,a){const{callbacks:s}=a,l=Ct(s,"beforeFooter",this,t),c=Ct(s,"footer",this,t),u=Ct(s,"afterFooter",this,t);let h=[];return h=si(h,Ai(l)),h=si(h,Ai(c)),h=si(h,Ai(u)),h}_createItems(t){const a=this._active,s=this.chart.data,l=[],c=[],u=[];let h=[],f,p;for(f=0,p=a.length;f<p;++f)h.push(VN(this.chart,a[f]));return t.filter&&(h=h.filter((x,b,y)=>t.filter(x,b,y,s))),t.itemSort&&(h=h.sort((x,b)=>t.itemSort(x,b,s))),Ae(h,x=>{const b=f0(t.callbacks,x);l.push(Ct(b,"labelColor",this,x)),c.push(Ct(b,"labelPointStyle",this,x)),u.push(Ct(b,"labelTextColor",this,x))}),this.labelColors=l,this.labelPointStyles=c,this.labelTextColors=u,this.dataPoints=h,h}update(t,a){const s=this.options.setContext(this.getContext()),l=this._active;let c,u=[];if(!l.length)this.opacity!==0&&(c={opacity:0});else{const h=Is[s.position].call(this,l,this._eventPosition);u=this._createItems(s),this.title=this.getTitle(u,s),this.beforeBody=this.getBeforeBody(u,s),this.body=this.getBody(u,s),this.afterBody=this.getAfterBody(u,s),this.footer=this.getFooter(u,s);const f=this._size=c0(this,s),p=Object.assign({},h,f),x=d0(this.chart,s,p),b=u0(s,p,x,this.chart);this.xAlign=x.xAlign,this.yAlign=x.yAlign,c={opacity:1,x:b.x,y:b.y,width:f.width,height:f.height,caretX:h.x,caretY:h.y}}this._tooltipItems=u,this.$context=void 0,c&&this._resolveAnimations().update(this,c),t&&s.external&&s.external.call(this,{chart:this.chart,tooltip:this,replay:a})}drawCaret(t,a,s,l){const c=this.getCaretPosition(t,s,l);a.lineTo(c.x1,c.y1),a.lineTo(c.x2,c.y2),a.lineTo(c.x3,c.y3)}getCaretPosition(t,a,s){const{xAlign:l,yAlign:c}=this,{caretSize:u,cornerRadius:h}=s,{topLeft:f,topRight:p,bottomLeft:x,bottomRight:b}=Ga(h),{x:y,y:j}=t,{width:S,height:w}=a;let _,k,M,D,U,L;return c==="center"?(U=j+w/2,l==="left"?(_=y,k=_-u,D=U+u,L=U-u):(_=y+S,k=_+u,D=U-u,L=U+u),M=_):(l==="left"?k=y+Math.max(f,x)+u:l==="right"?k=y+S-Math.max(p,b)-u:k=this.caretX,c==="top"?(D=j,U=D-u,_=k-u,M=k+u):(D=j+w,U=D+u,_=k+u,M=k-u),L=D),{x1:_,x2:k,x3:M,y1:D,y2:U,y3:L}}drawTitle(t,a,s){const l=this.title,c=l.length;let u,h,f;if(c){const p=Yn(s.rtl,this.x,this.width);for(t.x=Fl(this,s.titleAlign,s),a.textAlign=p.textAlign(s.titleAlign),a.textBaseline="middle",u=nt(s.titleFont),h=s.titleSpacing,a.fillStyle=s.titleColor,a.font=u.string,f=0;f<c;++f)a.fillText(l[f],p.x(t.x),t.y+u.lineHeight/2),t.y+=u.lineHeight+h,f+1===c&&(t.y+=s.titleMarginBottom-h)}}_drawColorBox(t,a,s,l,c){const u=this.labelColors[s],h=this.labelPointStyles[s],{boxHeight:f,boxWidth:p}=c,x=nt(c.bodyFont),b=Fl(this,"left",c),y=l.x(b),j=f<x.lineHeight?(x.lineHeight-f)/2:0,S=a.y+j;if(c.usePointStyle){const w={radius:Math.min(p,f)/2,pointStyle:h.pointStyle,rotation:h.rotation,borderWidth:1},_=l.leftForLtr(y,p)+p/2,k=S+f/2;t.strokeStyle=c.multiKeyBackground,t.fillStyle=c.multiKeyBackground,ou(t,w,_,k),t.strokeStyle=u.borderColor,t.fillStyle=u.backgroundColor,ou(t,w,_,k)}else{t.lineWidth=je(u.borderWidth)?Math.max(...Object.values(u.borderWidth)):u.borderWidth||1,t.strokeStyle=u.borderColor,t.setLineDash(u.borderDash||[]),t.lineDashOffset=u.borderDashOffset||0;const w=l.leftForLtr(y,p),_=l.leftForLtr(l.xPlus(y,1),p-2),k=Ga(u.borderRadius);Object.values(k).some(M=>M!==0)?(t.beginPath(),t.fillStyle=c.multiKeyBackground,so(t,{x:w,y:S,w:p,h:f,radius:k}),t.fill(),t.stroke(),t.fillStyle=u.backgroundColor,t.beginPath(),so(t,{x:_,y:S+1,w:p-2,h:f-2,radius:k}),t.fill()):(t.fillStyle=c.multiKeyBackground,t.fillRect(w,S,p,f),t.strokeRect(w,S,p,f),t.fillStyle=u.backgroundColor,t.fillRect(_,S+1,p-2,f-2))}t.fillStyle=this.labelTextColors[s]}drawBody(t,a,s){const{body:l}=this,{bodySpacing:c,bodyAlign:u,displayColors:h,boxHeight:f,boxWidth:p,boxPadding:x}=s,b=nt(s.bodyFont);let y=b.lineHeight,j=0;const S=Yn(s.rtl,this.x,this.width),w=function(W){a.fillText(W,S.x(t.x+j),t.y+y/2),t.y+=y+c},_=S.textAlign(u);let k,M,D,U,L,X,V;for(a.textAlign=u,a.textBaseline="middle",a.font=b.string,t.x=Fl(this,_,s),a.fillStyle=s.bodyColor,Ae(this.beforeBody,w),j=h&&_!=="right"?u==="center"?p/2+x:p+2+x:0,U=0,X=l.length;U<X;++U){for(k=l[U],M=this.labelTextColors[U],a.fillStyle=M,Ae(k.before,w),D=k.lines,h&&D.length&&(this._drawColorBox(a,t,U,S,s),y=Math.max(b.lineHeight,f)),L=0,V=D.length;L<V;++L)w(D[L]),y=b.lineHeight;Ae(k.after,w)}j=0,y=b.lineHeight,Ae(this.afterBody,w),t.y-=c}drawFooter(t,a,s){const l=this.footer,c=l.length;let u,h;if(c){const f=Yn(s.rtl,this.x,this.width);for(t.x=Fl(this,s.footerAlign,s),t.y+=s.footerMarginTop,a.textAlign=f.textAlign(s.footerAlign),a.textBaseline="middle",u=nt(s.footerFont),a.fillStyle=s.footerColor,a.font=u.string,h=0;h<c;++h)a.fillText(l[h],f.x(t.x),t.y+u.lineHeight/2),t.y+=u.lineHeight+s.footerSpacing}}drawBackground(t,a,s,l){const{xAlign:c,yAlign:u}=this,{x:h,y:f}=t,{width:p,height:x}=s,{topLeft:b,topRight:y,bottomLeft:j,bottomRight:S}=Ga(l.cornerRadius);a.fillStyle=l.backgroundColor,a.strokeStyle=l.borderColor,a.lineWidth=l.borderWidth,a.beginPath(),a.moveTo(h+b,f),u==="top"&&this.drawCaret(t,a,s,l),a.lineTo(h+p-y,f),a.quadraticCurveTo(h+p,f,h+p,f+y),u==="center"&&c==="right"&&this.drawCaret(t,a,s,l),a.lineTo(h+p,f+x-S),a.quadraticCurveTo(h+p,f+x,h+p-S,f+x),u==="bottom"&&this.drawCaret(t,a,s,l),a.lineTo(h+j,f+x),a.quadraticCurveTo(h,f+x,h,f+x-j),u==="center"&&c==="left"&&this.drawCaret(t,a,s,l),a.lineTo(h,f+b),a.quadraticCurveTo(h,f,h+b,f),a.closePath(),a.fill(),l.borderWidth>0&&a.stroke()}_updateAnimationTarget(t){const a=this.chart,s=this.$animations,l=s&&s.x,c=s&&s.y;if(l||c){const u=Is[t.position].call(this,this._active,this._eventPosition);if(!u)return;const h=this._size=c0(this,t),f=Object.assign({},u,this._size),p=d0(a,t,f),x=u0(t,f,p,a);(l._to!==x.x||c._to!==x.y)&&(this.xAlign=p.xAlign,this.yAlign=p.yAlign,this.width=h.width,this.height=h.height,this.caretX=u.x,this.caretY=u.y,this._resolveAnimations().update(this,x))}}_willRender(){return!!this.opacity}draw(t){const a=this.options.setContext(this.getContext());let s=this.opacity;if(!s)return;this._updateAnimationTarget(a);const l={width:this.width,height:this.height},c={x:this.x,y:this.y};s=Math.abs(s)<.001?0:s;const u=xt(a.padding),h=this.title.length||this.beforeBody.length||this.body.length||this.afterBody.length||this.footer.length;a.enabled&&h&&(t.save(),t.globalAlpha=s,this.drawBackground(c,t,l,a),cx(t,a.textDirection),c.y+=u.top,this.drawTitle(c,t,a),this.drawBody(c,t,a),this.drawFooter(c,t,a),dx(t,a.textDirection),t.restore())}getActiveElements(){return this._active||[]}setActiveElements(t,a){const s=this._active,l=t.map(({datasetIndex:h,index:f})=>{const p=this.chart.getDatasetMeta(h);if(!p)throw new Error("Cannot find a dataset at index "+h);return{datasetIndex:h,element:p.data[f],index:f}}),c=!Kl(s,l),u=this._positionChanged(l,a);(c||u)&&(this._active=l,this._eventPosition=a,this._ignoreReplayEvents=!0,this.update(!0))}handleEvent(t,a,s=!0){if(a&&this._ignoreReplayEvents)return!1;this._ignoreReplayEvents=!1;const l=this.options,c=this._active||[],u=this._getActiveElements(t,c,a,s),h=this._positionChanged(u,t),f=a||!Kl(u,c)||h;return f&&(this._active=u,(l.enabled||l.external)&&(this._eventPosition={x:t.x,y:t.y},this.update(!0,a))),f}_getActiveElements(t,a,s,l){const c=this.options;if(t.type==="mouseout")return[];if(!l)return a.filter(h=>this.chart.data.datasets[h.datasetIndex]&&this.chart.getDatasetMeta(h.datasetIndex).controller.getParsed(h.index)!==void 0);const u=this.chart.getElementsAtEventForMode(t,c.mode,c,s);return c.reverse&&u.reverse(),u}_positionChanged(t,a){const{caretX:s,caretY:l,options:c}=this,u=Is[c.position].call(this,t,a);return u!==!1&&(s!==u.x||l!==u.y)}}var IN={id:"tooltip",_element:m0,positioners:Is,afterInit(n,t,a){a&&(n.tooltip=new m0({chart:n,options:a}))},beforeUpdate(n,t,a){n.tooltip&&n.tooltip.initialize(a)},reset(n,t,a){n.tooltip&&n.tooltip.initialize(a)},afterDraw(n){const t=n.tooltip;if(t&&t._willRender()){const a={tooltip:t};if(n.notifyPlugins("beforeTooltipDraw",{...a,cancelable:!0})===!1)return;t.draw(n.ctx),n.notifyPlugins("afterTooltipDraw",a)}},afterEvent(n,t){if(n.tooltip){const a=t.replay;n.tooltip.handleEvent(t.event,a,t.inChartArea)&&(t.changed=!0)}},defaults:{enabled:!0,external:null,position:"average",backgroundColor:"rgba(0,0,0,0.8)",titleColor:"#fff",titleFont:{weight:"bold"},titleSpacing:2,titleMarginBottom:6,titleAlign:"left",bodyColor:"#fff",bodySpacing:2,bodyFont:{},bodyAlign:"left",footerColor:"#fff",footerSpacing:2,footerMarginTop:6,footerFont:{weight:"bold"},footerAlign:"left",padding:6,caretPadding:2,caretSize:5,cornerRadius:6,boxHeight:(n,t)=>t.bodyFont.size,boxWidth:(n,t)=>t.bodyFont.size,multiKeyBackground:"#fff",displayColors:!0,boxPadding:0,borderColor:"rgba(0,0,0,0)",borderWidth:0,animation:{duration:400,easing:"easeOutQuart"},animations:{numbers:{type:"number",properties:["x","y","width","height","caretX","caretY"]},opacity:{easing:"linear",duration:200}},callbacks:Bx},defaultRoutes:{bodyFont:"font",footerFont:"font",titleFont:"font"},descriptors:{_scriptable:n=>n!=="filter"&&n!=="itemSort"&&n!=="external",_indexable:!1,callbacks:{_scriptable:!1,_indexable:!1},animation:{_fallback:!1},animations:{_fallback:"animation"}},additionalOptionScopes:["interaction"]},ZN=Object.freeze({__proto__:null,Colors:rN,Decimation:hN,Filler:TN,Legend:HN,SubTitle:qN,Title:UN,Tooltip:IN});const KN=(n,t,a,s)=>(typeof t=="string"?(a=n.push(t)-1,s.unshift({index:a,label:t})):isNaN(t)&&(a=null),a);function $N(n,t,a,s){const l=n.indexOf(t);if(l===-1)return KN(n,t,a,s);const c=n.lastIndexOf(t);return l!==c?a:l}const JN=(n,t)=>n===null?null:lt(Math.round(n),0,t);function p0(n){const t=this.getLabels();return n>=0&&n<t.length?t[n]:n}class eS extends Za{static id="category";static defaults={ticks:{callback:p0}};constructor(t){super(t),this._startValue=void 0,this._valueRange=0,this._addedLabels=[]}init(t){const a=this._addedLabels;if(a.length){const s=this.getLabels();for(const{index:l,label:c}of a)s[l]===c&&s.splice(l,1);this._addedLabels=[]}super.init(t)}parse(t,a){if(be(t))return null;const s=this.getLabels();return a=isFinite(a)&&s[a]===t?a:$N(s,t,he(a,t),this._addedLabels),JN(a,s.length-1)}determineDataLimits(){const{minDefined:t,maxDefined:a}=this.getUserBounds();let{min:s,max:l}=this.getMinMax(!0);this.options.bounds==="ticks"&&(t||(s=0),a||(l=this.getLabels().length-1)),this.min=s,this.max=l}buildTicks(){const t=this.min,a=this.max,s=this.options.offset,l=[];let c=this.getLabels();c=t===0&&a===c.length-1?c:c.slice(t,a+1),this._valueRange=Math.max(c.length-(s?0:1),1),this._startValue=this.min-(s?.5:0);for(let u=t;u<=a;u++)l.push({value:u});return l}getLabelForValue(t){return p0.call(this,t)}configure(){super.configure(),this.isHorizontal()||(this._reversePixels=!this._reversePixels)}getPixelForValue(t){return typeof t!="number"&&(t=this.parse(t)),t===null?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getPixelForTick(t){const a=this.ticks;return t<0||t>a.length-1?null:this.getPixelForValue(a[t].value)}getValueForPixel(t){return Math.round(this._startValue+this.getDecimalForPixel(t)*this._valueRange)}getBasePixel(){return this.bottom}}function tS(n,t){const a=[],{bounds:l,step:c,min:u,max:h,precision:f,count:p,maxTicks:x,maxDigits:b,includeBounds:y}=n,j=c||1,S=x-1,{min:w,max:_}=t,k=!be(u),M=!be(h),D=!be(p),U=(_-w)/(b+1);let L=cg((_-w)/S/j)*j,X,V,W,K;if(L<1e-14&&!k&&!M)return[{value:w},{value:_}];K=Math.ceil(_/L)-Math.floor(w/L),K>S&&(L=cg(K*L/S/j)*j),be(f)||(X=Math.pow(10,f),L=Math.ceil(L*X)/X),l==="ticks"?(V=Math.floor(w/L)*L,W=Math.ceil(_/L)*L):(V=w,W=_),k&&M&&c&&B2((h-u)/c,L/1e3)?(K=Math.round(Math.min((h-u)/L,x)),L=(h-u)/K,V=u,W=h):D?(V=k?u:V,W=M?h:W,K=p-1,L=(W-V)/K):(K=(W-V)/L,Ks(K,Math.round(K),L/1e3)?K=Math.round(K):K=Math.ceil(K));const ie=Math.max(dg(L),dg(V));X=Math.pow(10,be(f)?ie:f),V=Math.round(V*X)/X,W=Math.round(W*X)/X;let Q=0;for(k&&(y&&V!==u?(a.push({value:u}),V<u&&Q++,Ks(Math.round((V+Q*L)*X)/X,u,g0(u,U,n))&&Q++):V<u&&Q++);Q<K;++Q){const J=Math.round((V+Q*L)*X)/X;if(M&&J>h)break;a.push({value:J})}return M&&y&&W!==h?a.length&&Ks(a[a.length-1].value,h,g0(h,U,n))?a[a.length-1].value=h:a.push({value:h}):(!M||W===h)&&a.push({value:W}),a}function g0(n,t,{horizontal:a,minRotation:s}){const l=ei(s),c=(a?Math.sin(l):Math.cos(l))||.001,u=.75*t*(""+n).length;return Math.min(t/c,u)}class nr extends Za{constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._endValue=void 0,this._valueRange=0}parse(t,a){return be(t)||(typeof t=="number"||t instanceof Number)&&!isFinite(+t)?null:+t}handleTickRangeOptions(){const{beginAtZero:t}=this.options,{minDefined:a,maxDefined:s}=this.getUserBounds();let{min:l,max:c}=this;const u=f=>l=a?l:f,h=f=>c=s?c:f;if(t){const f=ri(l),p=ri(c);f<0&&p<0?h(0):f>0&&p>0&&u(0)}if(l===c){let f=c===0?1:Math.abs(c*.05);h(c+f),t||u(l-f)}this.min=l,this.max=c}getTickLimit(){const t=this.options.ticks;let{maxTicksLimit:a,stepSize:s}=t,l;return s?(l=Math.ceil(this.max/s)-Math.floor(this.min/s)+1,l>1e3&&(console.warn(`scales.${this.id}.ticks.stepSize: ${s} would result generating up to ${l} ticks. Limiting to 1000.`),l=1e3)):(l=this.computeTickLimit(),a=a||11),a&&(l=Math.min(a,l)),l}computeTickLimit(){return Number.POSITIVE_INFINITY}buildTicks(){const t=this.options,a=t.ticks;let s=this.getTickLimit();s=Math.max(2,s);const l={maxTicks:s,bounds:t.bounds,min:t.min,max:t.max,precision:a.precision,step:a.stepSize,count:a.count,maxDigits:this._maxDigits(),horizontal:this.isHorizontal(),minRotation:a.minRotation||0,includeBounds:a.includeBounds!==!1},c=this._range||this,u=tS(l,c);return t.bounds==="ticks"&&G0(u,this,"value"),t.reverse?(u.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),u}configure(){const t=this.ticks;let a=this.min,s=this.max;if(super.configure(),this.options.offset&&t.length){const l=(s-a)/Math.max(t.length-1,1)/2;a-=l,s+=l}this._startValue=a,this._endValue=s,this._valueRange=s-a}getLabelForValue(t){return fo(t,this.chart.options.locale,this.options.ticks.format)}}class iS extends nr{static id="linear";static defaults={ticks:{callback:lr.formatters.numeric}};determineDataLimits(){const{min:t,max:a}=this.getMinMax(!0);this.min=Qe(t)?t:0,this.max=Qe(a)?a:1,this.handleTickRangeOptions()}computeTickLimit(){const t=this.isHorizontal(),a=t?this.width:this.height,s=ei(this.options.ticks.minRotation),l=(t?Math.sin(s):Math.cos(s))||.001,c=this._resolveTickFontOptions(0);return Math.ceil(a/Math.min(40,c.lineHeight/l))}getPixelForValue(t){return t===null?NaN:this.getPixelForDecimal((t-this._startValue)/this._valueRange)}getValueForPixel(t){return this._startValue+this.getDecimalForPixel(t)*this._valueRange}}const lo=n=>Math.floor(fa(n)),Pa=(n,t)=>Math.pow(10,lo(n)+t);function x0(n){return n/Math.pow(10,lo(n))===1}function b0(n,t,a){const s=Math.pow(10,a),l=Math.floor(n/s);return Math.ceil(t/s)-l}function aS(n,t){const a=t-n;let s=lo(a);for(;b0(n,t,s)>10;)s++;for(;b0(n,t,s)<10;)s--;return Math.min(s,lo(n))}function nS(n,{min:t,max:a}){t=Yt(n.min,t);const s=[],l=lo(t);let c=aS(t,a),u=c<0?Math.pow(10,Math.abs(c)):1;const h=Math.pow(10,c),f=l>c?Math.pow(10,l):0,p=Math.round((t-f)*u)/u,x=Math.floor((t-f)/h/10)*h*10;let b=Math.floor((p-x)/Math.pow(10,c)),y=Yt(n.min,Math.round((f+x+b*Math.pow(10,c))*u)/u);for(;y<a;)s.push({value:y,major:x0(y),significand:b}),b>=10?b=b<15?15:20:b++,b>=20&&(c++,b=2,u=c>=0?1:u),y=Math.round((f+x+b*Math.pow(10,c))*u)/u;const j=Yt(n.max,y);return s.push({value:j,major:x0(j),significand:b}),s}class sS extends Za{static id="logarithmic";static defaults={ticks:{callback:lr.formatters.logarithmic,major:{enabled:!0}}};constructor(t){super(t),this.start=void 0,this.end=void 0,this._startValue=void 0,this._valueRange=0}parse(t,a){const s=nr.prototype.parse.apply(this,[t,a]);if(s===0){this._zero=!0;return}return Qe(s)&&s>0?s:null}determineDataLimits(){const{min:t,max:a}=this.getMinMax(!0);this.min=Qe(t)?Math.max(0,t):null,this.max=Qe(a)?Math.max(0,a):null,this.options.beginAtZero&&(this._zero=!0),this._zero&&this.min!==this._suggestedMin&&!Qe(this._userMin)&&(this.min=t===Pa(this.min,0)?Pa(this.min,-1):Pa(this.min,0)),this.handleTickRangeOptions()}handleTickRangeOptions(){const{minDefined:t,maxDefined:a}=this.getUserBounds();let s=this.min,l=this.max;const c=h=>s=t?s:h,u=h=>l=a?l:h;s===l&&(s<=0?(c(1),u(10)):(c(Pa(s,-1)),u(Pa(l,1)))),s<=0&&c(Pa(l,-1)),l<=0&&u(Pa(s,1)),this.min=s,this.max=l}buildTicks(){const t=this.options,a={min:this._userMin,max:this._userMax},s=nS(a,this);return t.bounds==="ticks"&&G0(s,this,"value"),t.reverse?(s.reverse(),this.start=this.max,this.end=this.min):(this.start=this.min,this.end=this.max),s}getLabelForValue(t){return t===void 0?"0":fo(t,this.chart.options.locale,this.options.ticks.format)}configure(){const t=this.min;super.configure(),this._startValue=fa(t),this._valueRange=fa(this.max)-fa(t)}getPixelForValue(t){return(t===void 0||t===0)&&(t=this.min),t===null||isNaN(t)?NaN:this.getPixelForDecimal(t===this.min?0:(fa(t)-this._startValue)/this._valueRange)}getValueForPixel(t){const a=this.getDecimalForPixel(t);return Math.pow(10,this._startValue+a*this._valueRange)}}function hu(n){const t=n.ticks;if(t.display&&n.display){const a=xt(t.backdropPadding);return he(t.font&&t.font.size,Fe.font.size)+a.height}return 0}function oS(n,t,a){return a=Pe(a)?a:[a],{w:ej(n,t.string,a),h:a.length*t.lineHeight}}function v0(n,t,a,s,l){return n===s||n===l?{start:t-a/2,end:t+a/2}:n<s||n>l?{start:t-a,end:t}:{start:t,end:t+a}}function lS(n){const t={l:n.left+n._padding.left,r:n.right-n._padding.right,t:n.top+n._padding.top,b:n.bottom-n._padding.bottom},a=Object.assign({},t),s=[],l=[],c=n._pointLabels.length,u=n.options.pointLabels,h=u.centerPointLabels?_e/c:0;for(let f=0;f<c;f++){const p=u.setContext(n.getPointLabelContext(f));l[f]=p.padding;const x=n.getPointPosition(f,n.drawingArea+l[f],h),b=nt(p.font),y=oS(n.ctx,b,n._pointLabels[f]);s[f]=y;const j=pt(n.getIndexAngle(f)+h),S=Math.round(_u(j)),w=v0(S,x.x,y.w,0,180),_=v0(S,x.y,y.h,90,270);rS(a,t,j,w,_)}n.setCenterPoint(t.l-a.l,a.r-t.r,t.t-a.t,a.b-t.b),n._pointLabelItems=uS(n,s,l)}function rS(n,t,a,s,l){const c=Math.abs(Math.sin(a)),u=Math.abs(Math.cos(a));let h=0,f=0;s.start<t.l?(h=(t.l-s.start)/c,n.l=Math.min(n.l,t.l-h)):s.end>t.r&&(h=(s.end-t.r)/c,n.r=Math.max(n.r,t.r+h)),l.start<t.t?(f=(t.t-l.start)/u,n.t=Math.min(n.t,t.t-f)):l.end>t.b&&(f=(l.end-t.b)/u,n.b=Math.max(n.b,t.b+f))}function cS(n,t,a){const s=n.drawingArea,{extra:l,additionalAngle:c,padding:u,size:h}=a,f=n.getPointPosition(t,s+l+u,c),p=Math.round(_u(pt(f.angle+$e))),x=mS(f.y,h.h,p),b=hS(p),y=fS(f.x,h.w,b);return{visible:!0,x:f.x,y:x,textAlign:b,left:y,top:x,right:y+h.w,bottom:x+h.h}}function dS(n,t){if(!t)return!0;const{left:a,top:s,right:l,bottom:c}=n;return!(Ri({x:a,y:s},t)||Ri({x:a,y:c},t)||Ri({x:l,y:s},t)||Ri({x:l,y:c},t))}function uS(n,t,a){const s=[],l=n._pointLabels.length,c=n.options,{centerPointLabels:u,display:h}=c.pointLabels,f={extra:hu(c)/2,additionalAngle:u?_e/l:0};let p;for(let x=0;x<l;x++){f.padding=a[x],f.size=t[x];const b=cS(n,x,f);s.push(b),h==="auto"&&(b.visible=dS(b,p),b.visible&&(p=b))}return s}function hS(n){return n===0||n===180?"center":n<180?"left":"right"}function fS(n,t,a){return a==="right"?n-=t:a==="center"&&(n-=t/2),n}function mS(n,t,a){return a===90||a===270?n-=t/2:(a>270||a<90)&&(n-=t),n}function pS(n,t,a){const{left:s,top:l,right:c,bottom:u}=a,{backdropColor:h}=t;if(!be(h)){const f=Ga(t.borderRadius),p=xt(t.backdropPadding);n.fillStyle=h;const x=s-p.left,b=l-p.top,y=c-s+p.width,j=u-l+p.height;Object.values(f).some(S=>S!==0)?(n.beginPath(),so(n,{x,y:b,w:y,h:j,radius:f}),n.fill()):n.fillRect(x,b,y,j)}}function gS(n,t){const{ctx:a,options:{pointLabels:s}}=n;for(let l=t-1;l>=0;l--){const c=n._pointLabelItems[l];if(!c.visible)continue;const u=s.setContext(n.getPointLabelContext(l));pS(a,u,c);const h=nt(u.font),{x:f,y:p,textAlign:x}=c;Ia(a,n._pointLabels[l],f,p+h.lineHeight/2,h,{color:u.color,textAlign:x,textBaseline:"middle"})}}function Hx(n,t,a,s){const{ctx:l}=n;if(a)l.arc(n.xCenter,n.yCenter,t,0,qe);else{let c=n.getPointPosition(0,t);l.moveTo(c.x,c.y);for(let u=1;u<s;u++)c=n.getPointPosition(u,t),l.lineTo(c.x,c.y)}}function xS(n,t,a,s,l){const c=n.ctx,u=t.circular,{color:h,lineWidth:f}=t;!u&&!s||!h||!f||a<0||(c.save(),c.strokeStyle=h,c.lineWidth=f,c.setLineDash(l.dash||[]),c.lineDashOffset=l.dashOffset,c.beginPath(),Hx(n,a,u,s),c.closePath(),c.stroke(),c.restore())}function bS(n,t,a){return va(n,{label:a,index:t,type:"pointLabel"})}class vS extends nr{static id="radialLinear";static defaults={display:!0,animate:!0,position:"chartArea",angleLines:{display:!0,lineWidth:1,borderDash:[],borderDashOffset:0},grid:{circular:!1},startAngle:0,ticks:{showLabelBackdrop:!0,callback:lr.formatters.numeric},pointLabels:{backdropColor:void 0,backdropPadding:2,display:!0,font:{size:10},callback(t){return t},padding:5,centerPointLabels:!1}};static defaultRoutes={"angleLines.color":"borderColor","pointLabels.color":"color","ticks.color":"color"};static descriptors={angleLines:{_fallback:"grid"}};constructor(t){super(t),this.xCenter=void 0,this.yCenter=void 0,this.drawingArea=void 0,this._pointLabels=[],this._pointLabelItems=[]}setDimensions(){const t=this._padding=xt(hu(this.options)/2),a=this.width=this.maxWidth-t.width,s=this.height=this.maxHeight-t.height;this.xCenter=Math.floor(this.left+a/2+t.left),this.yCenter=Math.floor(this.top+s/2+t.top),this.drawingArea=Math.floor(Math.min(a,s)/2)}determineDataLimits(){const{min:t,max:a}=this.getMinMax(!1);this.min=Qe(t)&&!isNaN(t)?t:0,this.max=Qe(a)&&!isNaN(a)?a:0,this.handleTickRangeOptions()}computeTickLimit(){return Math.ceil(this.drawingArea/hu(this.options))}generateTickLabels(t){nr.prototype.generateTickLabels.call(this,t),this._pointLabels=this.getLabels().map((a,s)=>{const l=He(this.options.pointLabels.callback,[a,s],this);return l||l===0?l:""}).filter((a,s)=>this.chart.getDataVisibility(s))}fit(){const t=this.options;t.display&&t.pointLabels.display?lS(this):this.setCenterPoint(0,0,0,0)}setCenterPoint(t,a,s,l){this.xCenter+=Math.floor((t-a)/2),this.yCenter+=Math.floor((s-l)/2),this.drawingArea-=Math.min(this.drawingArea/2,Math.max(t,a,s,l))}getIndexAngle(t){const a=qe/(this._pointLabels.length||1),s=this.options.startAngle||0;return pt(t*a+ei(s))}getDistanceFromCenterForValue(t){if(be(t))return NaN;const a=this.drawingArea/(this.max-this.min);return this.options.reverse?(this.max-t)*a:(t-this.min)*a}getValueForDistanceFromCenter(t){if(be(t))return NaN;const a=t/(this.drawingArea/(this.max-this.min));return this.options.reverse?this.max-a:this.min+a}getPointLabelContext(t){const a=this._pointLabels||[];if(t>=0&&t<a.length){const s=a[t];return bS(this.getContext(),t,s)}}getPointPosition(t,a,s=0){const l=this.getIndexAngle(t)-$e+s;return{x:Math.cos(l)*a+this.xCenter,y:Math.sin(l)*a+this.yCenter,angle:l}}getPointPositionForValue(t,a){return this.getPointPosition(t,this.getDistanceFromCenterForValue(a))}getBasePosition(t){return this.getPointPositionForValue(t||0,this.getBaseValue())}getPointLabelPosition(t){const{left:a,top:s,right:l,bottom:c}=this._pointLabelItems[t];return{left:a,top:s,right:l,bottom:c}}drawBackground(){const{backgroundColor:t,grid:{circular:a}}=this.options;if(t){const s=this.ctx;s.save(),s.beginPath(),Hx(this,this.getDistanceFromCenterForValue(this._endValue),a,this._pointLabels.length),s.closePath(),s.fillStyle=t,s.fill(),s.restore()}}drawGrid(){const t=this.ctx,a=this.options,{angleLines:s,grid:l,border:c}=a,u=this._pointLabels.length;let h,f,p;if(a.pointLabels.display&&gS(this,u),l.display&&this.ticks.forEach((x,b)=>{if(b!==0||b===0&&this.min<0){f=this.getDistanceFromCenterForValue(x.value);const y=this.getContext(b),j=l.setContext(y),S=c.setContext(y);xS(this,j,f,u,S)}}),s.display){for(t.save(),h=u-1;h>=0;h--){const x=s.setContext(this.getPointLabelContext(h)),{color:b,lineWidth:y}=x;!y||!b||(t.lineWidth=y,t.strokeStyle=b,t.setLineDash(x.borderDash),t.lineDashOffset=x.borderDashOffset,f=this.getDistanceFromCenterForValue(a.reverse?this.min:this.max),p=this.getPointPosition(h,f),t.beginPath(),t.moveTo(this.xCenter,this.yCenter),t.lineTo(p.x,p.y),t.stroke())}t.restore()}}drawBorder(){}drawLabels(){const t=this.ctx,a=this.options,s=a.ticks;if(!s.display)return;const l=this.getIndexAngle(0);let c,u;t.save(),t.translate(this.xCenter,this.yCenter),t.rotate(l),t.textAlign="center",t.textBaseline="middle",this.ticks.forEach((h,f)=>{if(f===0&&this.min>=0&&!a.reverse)return;const p=s.setContext(this.getContext(f)),x=nt(p.font);if(c=this.getDistanceFromCenterForValue(this.ticks[f].value),p.showLabelBackdrop){t.font=x.string,u=t.measureText(h.label).width,t.fillStyle=p.backdropColor;const b=xt(p.backdropPadding);t.fillRect(-u/2-b.left,-c-x.size/2-b.top,u+b.width,x.size+b.height)}Ia(t,h.label,0,-c,x,{color:p.color,strokeColor:p.textStrokeColor,strokeWidth:p.textStrokeWidth})}),t.restore()}drawTitle(){}}const mr={millisecond:{common:!0,size:1,steps:1e3},second:{common:!0,size:1e3,steps:60},minute:{common:!0,size:6e4,steps:60},hour:{common:!0,size:36e5,steps:24},day:{common:!0,size:864e5,steps:30},week:{common:!1,size:6048e5,steps:4},month:{common:!0,size:2628e6,steps:12},quarter:{common:!1,size:7884e6,steps:4},year:{common:!0,size:3154e7}},Mt=Object.keys(mr);function y0(n,t){return n-t}function j0(n,t){if(be(t))return null;const a=n._adapter,{parser:s,round:l,isoWeekday:c}=n._parseOpts;let u=t;return typeof s=="function"&&(u=s(u)),Qe(u)||(u=typeof s=="string"?a.parse(u,s):a.parse(u)),u===null?null:(l&&(u=l==="week"&&(Un(c)||c===!0)?a.startOf(u,"isoWeek",c):a.startOf(u,l)),+u)}function w0(n,t,a,s){const l=Mt.length;for(let c=Mt.indexOf(n);c<l-1;++c){const u=mr[Mt[c]],h=u.steps?u.steps:Number.MAX_SAFE_INTEGER;if(u.common&&Math.ceil((a-t)/(h*u.size))<=s)return Mt[c]}return Mt[l-1]}function yS(n,t,a,s,l){for(let c=Mt.length-1;c>=Mt.indexOf(a);c--){const u=Mt[c];if(mr[u].common&&n._adapter.diff(l,s,u)>=t-1)return u}return Mt[a?Mt.indexOf(a):0]}function jS(n){for(let t=Mt.indexOf(n)+1,a=Mt.length;t<a;++t)if(mr[Mt[t]].common)return Mt[t]}function N0(n,t,a){if(!a)n[t]=!0;else if(a.length){const{lo:s,hi:l}=ku(a,t),c=a[s]>=t?a[s]:a[l];n[c]=!0}}function wS(n,t,a,s){const l=n._adapter,c=+l.startOf(t[0].value,s),u=t[t.length-1].value;let h,f;for(h=c;h<=u;h=+l.add(h,1,s))f=a[h],f>=0&&(t[f].major=!0);return t}function S0(n,t,a){const s=[],l={},c=t.length;let u,h;for(u=0;u<c;++u)h=t[u],l[h]=u,s.push({value:h,major:!1});return c===0||!a?s:wS(n,s,l,a)}class fu extends Za{static id="time";static defaults={bounds:"data",adapters:{},time:{parser:!1,unit:!1,round:!1,isoWeekday:!1,minUnit:"millisecond",displayFormats:{}},ticks:{source:"auto",callback:!1,major:{enabled:!1}}};constructor(t){super(t),this._cache={data:[],labels:[],all:[]},this._unit="day",this._majorUnit=void 0,this._offsets={},this._normalized=!1,this._parseOpts=void 0}init(t,a={}){const s=t.time||(t.time={}),l=this._adapter=new Nw._date(t.adapters.date);l.init(a),Zs(s.displayFormats,l.formats()),this._parseOpts={parser:s.parser,round:s.round,isoWeekday:s.isoWeekday},super.init(t),this._normalized=a.normalized}parse(t,a){return t===void 0?null:j0(this,t)}beforeLayout(){super.beforeLayout(),this._cache={data:[],labels:[],all:[]}}determineDataLimits(){const t=this.options,a=this._adapter,s=t.time.unit||"day";let{min:l,max:c,minDefined:u,maxDefined:h}=this.getUserBounds();function f(p){!u&&!isNaN(p.min)&&(l=Math.min(l,p.min)),!h&&!isNaN(p.max)&&(c=Math.max(c,p.max))}(!u||!h)&&(f(this._getLabelBounds()),(t.bounds!=="ticks"||t.ticks.source!=="labels")&&f(this.getMinMax(!1))),l=Qe(l)&&!isNaN(l)?l:+a.startOf(Date.now(),s),c=Qe(c)&&!isNaN(c)?c:+a.endOf(Date.now(),s)+1,this.min=Math.min(l,c-1),this.max=Math.max(l+1,c)}_getLabelBounds(){const t=this.getLabelTimestamps();let a=Number.POSITIVE_INFINITY,s=Number.NEGATIVE_INFINITY;return t.length&&(a=t[0],s=t[t.length-1]),{min:a,max:s}}buildTicks(){const t=this.options,a=t.time,s=t.ticks,l=s.source==="labels"?this.getLabelTimestamps():this._generate();t.bounds==="ticks"&&l.length&&(this.min=this._userMin||l[0],this.max=this._userMax||l[l.length-1]);const c=this.min,u=this.max,h=q2(l,c,u);return this._unit=a.unit||(s.autoSkip?w0(a.minUnit,this.min,this.max,this._getLabelCapacity(c)):yS(this,h.length,a.minUnit,this.min,this.max)),this._majorUnit=!s.major.enabled||this._unit==="year"?void 0:jS(this._unit),this.initOffsets(l),t.reverse&&h.reverse(),S0(this,h,this._majorUnit)}afterAutoSkip(){this.options.offsetAfterAutoskip&&this.initOffsets(this.ticks.map(t=>+t.value))}initOffsets(t=[]){let a=0,s=0,l,c;this.options.offset&&t.length&&(l=this.getDecimalForValue(t[0]),t.length===1?a=1-l:a=(this.getDecimalForValue(t[1])-l)/2,c=this.getDecimalForValue(t[t.length-1]),t.length===1?s=c:s=(c-this.getDecimalForValue(t[t.length-2]))/2);const u=t.length<3?.5:.25;a=lt(a,0,u),s=lt(s,0,u),this._offsets={start:a,end:s,factor:1/(a+1+s)}}_generate(){const t=this._adapter,a=this.min,s=this.max,l=this.options,c=l.time,u=c.unit||w0(c.minUnit,a,s,this._getLabelCapacity(a)),h=he(l.ticks.stepSize,1),f=u==="week"?c.isoWeekday:!1,p=Un(f)||f===!0,x={};let b=a,y,j;if(p&&(b=+t.startOf(b,"isoWeek",f)),b=+t.startOf(b,p?"day":u),t.diff(s,a,u)>1e5*h)throw new Error(a+" and "+s+" are too far apart with stepSize of "+h+" "+u);const S=l.ticks.source==="data"&&this.getDataTimestamps();for(y=b,j=0;y<s;y=+t.add(y,h,u),j++)N0(x,y,S);return(y===s||l.bounds==="ticks"||j===1)&&N0(x,y,S),Object.keys(x).sort(y0).map(w=>+w)}getLabelForValue(t){const a=this._adapter,s=this.options.time;return s.tooltipFormat?a.format(t,s.tooltipFormat):a.format(t,s.displayFormats.datetime)}format(t,a){const l=this.options.time.displayFormats,c=this._unit,u=a||l[c];return this._adapter.format(t,u)}_tickFormatFunction(t,a,s,l){const c=this.options,u=c.ticks.callback;if(u)return He(u,[t,a,s],this);const h=c.time.displayFormats,f=this._unit,p=this._majorUnit,x=f&&h[f],b=p&&h[p],y=s[a],j=p&&b&&y&&y.major;return this._adapter.format(t,l||(j?b:x))}generateTickLabels(t){let a,s,l;for(a=0,s=t.length;a<s;++a)l=t[a],l.label=this._tickFormatFunction(l.value,a,t)}getDecimalForValue(t){return t===null?NaN:(t-this.min)/(this.max-this.min)}getPixelForValue(t){const a=this._offsets,s=this.getDecimalForValue(t);return this.getPixelForDecimal((a.start+s)*a.factor)}getValueForPixel(t){const a=this._offsets,s=this.getDecimalForPixel(t)/a.factor-a.end;return this.min+s*(this.max-this.min)}_getLabelSize(t){const a=this.options.ticks,s=this.ctx.measureText(t).width,l=ei(this.isHorizontal()?a.maxRotation:a.minRotation),c=Math.cos(l),u=Math.sin(l),h=this._resolveTickFontOptions(0).size;return{w:s*c+h*u,h:s*u+h*c}}_getLabelCapacity(t){const a=this.options.time,s=a.displayFormats,l=s[a.unit]||s.millisecond,c=this._tickFormatFunction(t,0,S0(this,[t],this._majorUnit),l),u=this._getLabelSize(c),h=Math.floor(this.isHorizontal()?this.width/u.w:this.height/u.h)-1;return h>0?h:1}getDataTimestamps(){let t=this._cache.data||[],a,s;if(t.length)return t;const l=this.getMatchingVisibleMetas();if(this._normalized&&l.length)return this._cache.data=l[0].controller.getAllParsedValues(this);for(a=0,s=l.length;a<s;++a)t=t.concat(l[a].controller.getAllParsedValues(this));return this._cache.data=this.normalize(t)}getLabelTimestamps(){const t=this._cache.labels||[];let a,s;if(t.length)return t;const l=this.getLabels();for(a=0,s=l.length;a<s;++a)t.push(j0(this,l[a]));return this._cache.labels=this._normalized?t:this.normalize(t)}normalize(t){return I0(t.sort(y0))}}function Xl(n,t,a){let s=0,l=n.length-1,c,u,h,f;a?(t>=n[s].pos&&t<=n[l].pos&&({lo:s,hi:l}=Oi(n,"pos",t)),{pos:c,time:h}=n[s],{pos:u,time:f}=n[l]):(t>=n[s].time&&t<=n[l].time&&({lo:s,hi:l}=Oi(n,"time",t)),{time:c,pos:h}=n[s],{time:u,pos:f}=n[l]);const p=u-c;return p?h+(f-h)*(t-c)/p:h}class NS extends fu{static id="timeseries";static defaults=fu.defaults;constructor(t){super(t),this._table=[],this._minPos=void 0,this._tableRange=void 0}initOffsets(){const t=this._getTimestampsForTable(),a=this._table=this.buildLookupTable(t);this._minPos=Xl(a,this.min),this._tableRange=Xl(a,this.max)-this._minPos,super.initOffsets(t)}buildLookupTable(t){const{min:a,max:s}=this,l=[],c=[];let u,h,f,p,x;for(u=0,h=t.length;u<h;++u)p=t[u],p>=a&&p<=s&&l.push(p);if(l.length<2)return[{time:a,pos:0},{time:s,pos:1}];for(u=0,h=l.length;u<h;++u)x=l[u+1],f=l[u-1],p=l[u],Math.round((x+f)/2)!==p&&c.push({time:p,pos:u/(h-1)});return c}_generate(){const t=this.min,a=this.max;let s=super.getDataTimestamps();return(!s.includes(t)||!s.length)&&s.splice(0,0,t),(!s.includes(a)||s.length===1)&&s.push(a),s.sort((l,c)=>l-c)}_getTimestampsForTable(){let t=this._cache.all||[];if(t.length)return t;const a=this.getDataTimestamps(),s=this.getLabelTimestamps();return a.length&&s.length?t=this.normalize(a.concat(s)):t=a.length?a:s,t=this._cache.all=t,t}getDecimalForValue(t){return(Xl(this._table,t)-this._minPos)/this._tableRange}getValueForPixel(t){const a=this._offsets,s=this.getDecimalForPixel(t)/a.factor-a.end;return Xl(this._table,s*this._tableRange+this._minPos,!0)}}var SS=Object.freeze({__proto__:null,CategoryScale:eS,LinearScale:iS,LogarithmicScale:sS,RadialLinearScale:vS,TimeScale:fu,TimeSeriesScale:NS});const _S=[ww,tN,ZN,SS];Hn.register(..._S);const kS=({setCurrentPage:n})=>(A.useEffect(()=>{const t=document.getElementById("projectTypesChart").getContext("2d"),a=new Hn(t,{type:"pie",data:{labels:["Living Rooms","Bedrooms","Kitchens","Bathrooms","Home Offices","Others"],datasets:[{data:[25,20,18,15,12,10],backgroundColor:["#7a4b2b","#c7922b","#8a6d3b","#b8a27a","#d4c19c","#f0e6d6"],borderWidth:1}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom"}}}}),s=document.getElementById("performanceChart").getContext("2d"),l=new Hn(s,{type:"line",data:{labels:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],datasets:[{label:"Portfolio Views",data:[850,920,780,1100,1250,980,1150,1300,1050,1400,1600,1800],borderColor:"#7a4b2b",backgroundColor:"rgba(122, 75, 43, 0.1)",tension:.3,fill:!0},{label:"Client Inquiries",data:[12,15,10,18,22,16,20,25,18,28,30,35],borderColor:"#c7922b",backgroundColor:"rgba(199, 146, 43, 0.1)",tension:.3,fill:!0}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0}}}}),c=document.getElementById("satisfactionChart").getContext("2d"),u=new Hn(c,{type:"doughnut",data:{labels:["5 Stars","4 Stars","3 Stars","2 Stars","1 Star"],datasets:[{data:[65,20,10,3,2],backgroundColor:["#7a4b2b","#c7922b","#8a6d3b","#b8a27a","#d4c19c"],borderWidth:1}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"bottom"}}}}),h=document.getElementById("revenueChart").getContext("2d"),f=new Hn(h,{type:"bar",data:{labels:["Residential","Commercial","Hospitality","Retail","Office"],datasets:[{label:"Revenue ($)",data:[45e3,32e3,28e3,19e3,15e3],backgroundColor:["rgba(122, 75, 43, 0.7)","rgba(199, 146, 43, 0.7)","rgba(138, 109, 59, 0.7)","rgba(184, 162, 122, 0.7)","rgba(212, 193, 156, 0.7)"],borderColor:["#7a4b2b","#c7922b","#8a6d3b","#b8a27a","#d4c19c"],borderWidth:1}]},options:{responsive:!0,maintainAspectRatio:!1,scales:{y:{beginAtZero:!0}}}});return document.querySelectorAll(".action-card").forEach(p=>{p.addEventListener("click",function(){const x=this.querySelector(".action-title").textContent;alert(`You selected: ${x}`)})}),document.querySelectorAll(".project-card").forEach(p=>{p.addEventListener("mouseenter",function(){this.style.transform="translateY(-5px)"}),p.addEventListener("mouseleave",function(){this.style.transform="translateY(0)"})}),()=>{a.destroy(),l.destroy(),u.destroy(),f.destroy()}},[]),r.jsxs("div",{children:[r.jsx("style",{children:`
          :root {
            --primary-color: #7a4b2b;
            --secondary-color: #c7922b;
            --accent-color: #8a6d3b;
            --dark-color: #3a2c1a;
            --light-color: #f9f5f0;
            --text-color: #333;
            --white: #ffffff;
            --transition: all 0.3s ease;
        }
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
  /* background image + soft gradient overlay */
  background:
    linear-gradient(
      135deg,
      rgba(249, 245, 240, 0.9),
      rgba(240, 230, 214, 0.9)
    ),
    url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;

  color: var(--text-color);
  min-height: 100vh;
  overflow-x: hidden;
}

        
        .background-container {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: -2;
            overflow: hidden;
        }
        
        .bg-image {
            position: absolute;
            width: 100%;
            height: 100%;
            background-size: cover;
            background-position: center;
            opacity: 0.25;
        }
        
        .bg-1 {
            background-image: url('https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1770&q=80');
        }
        
        .overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, rgba(249, 245, 240, 0.9) 0%, rgba(240, 230, 214, 0.85) 100%);
            z-index: -1;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
            padding: 0.8rem;
        }
        /* Header Styles */
        
        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem 0;
            margin-bottom: 2rem;
            border-bottom: 1px solid rgba(122, 75, 43, 0.1);
        }
        
        .logo {
            display: flex;
            align-items: center;
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--dark-color);
        }
        
        .logo i {
            margin-right: 10px;
            color: var(--secondary-color);
        }
        
        .nav-buttons {
            display: flex;
            gap: 1rem;
        }
        
        .btn {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.8rem 1.5rem;
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            color: white;
            border: none;
            border-radius: 50px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            text-decoration: none;
            box-shadow: 0 5px 15px rgba(199, 146, 43, 0.4);
        }
        
        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(199, 146, 43, 0.6);
        }
        
        .btn-outline {
            background: transparent;
            border: 2px solid var(--primary-color);
            color: var(--primary-color);
            box-shadow: none;
        }
        
        .btn-outline:hover {
            background: var(--primary-color);
            color: white;
        }
        /* User Info Section */
        
        .user-info {
            display: flex;
            align-items: center;
            gap: 1.5rem;
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 15px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .user-avatar {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: linear-gradient(45deg, var(--accent-color), var(--secondary-color));
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 2rem;
        }
        
        .user-details h2 {
            font-size: 1.8rem;
            margin-bottom: 0.5rem;
            color: var(--dark-color);
        }
        
        .user-details p {
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }
        
        .user-stats {
            display: flex;
            gap: 1.5rem;
            margin-top: 1rem;
        }
        
        .stat {
            text-align: center;
        }
        
        .stat-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--primary-color);
        }
        
        .stat-label {
            font-size: 0.9rem;
            color: var(--accent-color);
        }
        /* Dashboard Sections */
        
        .dashboard-section {
            margin-bottom: 3rem;
        }
        
        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1.5rem;
        }
        
        .section-title {
            font-size: 1.5rem;
            color: var(--dark-color);
            position: relative;
            padding-left: 1rem;
        }
        
        .section-title::before {
            content: '';
            position: absolute;
            left: 0;
            top: 0;
            height: 100%;
            width: 4px;
            background: linear-gradient(to bottom, var(--secondary-color), var(--primary-color));
            border-radius: 2px;
        }
        
        .view-all {
            color: var(--primary-color);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition);
        }
        
        .view-all:hover {
            color: var(--secondary-color);
        }
        /* Analytics Dashboard */
        
        .analytics-dashboard {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }
        
        .analytics-card {
            background: white;
            border-radius: 15px;
            padding: 1.2rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }
        
        .analytics-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .analytics-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .analytics-title {
            font-size: 1.2rem;
            color: var(--dark-color);
        }
        
        .chart-container {
            position: relative;
            height: 230px;
            width: 100%;
        }
        /* Stats Grid */
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
            margin-bottom: 3rem;
        }
        
        .stat-card {
            background: white;
            border-radius: 15px;
            padding: 1.5rem;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            text-align: center;
            transition: var(--transition);
        }
        
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .stat-icon {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            color: var(--secondary-color);
        }
        
        .stat-card-value {
            font-size: 2rem;
            font-weight: 700;
            color: var(--primary-color);
            margin-bottom: 0.5rem;
        }
        
        .stat-card-label {
            color: var(--accent-color);
            font-size: 0.9rem;
        }
        /* Project Grid */
        
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 1.5rem;
        }
        
        .project-card {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }
        
        .project-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        
        .project-image {
            height: 200px;
            background-size: cover;
            background-position: center;
            position: relative;
        }
        
        .project-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.3);
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: var(--transition);
        }
        
        .project-card:hover .project-overlay {
            opacity: 1;
        }
        
        .project-actions {
            display: flex;
            gap: 1rem;
        }
        
        .action-btn {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--primary-color);
            transition: var(--transition);
        }
        
        .action-btn:hover {
            background: var(--primary-color);
            color: white;
        }
        
        .project-info {
            padding: 1.5rem;
        }
        
        .project-title {
            font-size: 1.2rem;
            margin-bottom: 0.5rem;
            color: var(--dark-color);
        }
        
        .project-description {
            color: var(--primary-color);
            font-size: 0.9rem;
            margin-bottom: 1rem;
        }
        
        .project-meta {
            display: flex;
            justify-content: space-between;
            font-size: 0.8rem;
            color: var(--accent-color);
        }
        /* Recent Activity */
        
        .activity-list {
            background: white;
            border-radius: 15px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }
        
        .activity-item {
            display: flex;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }
        
        .activity-item:hover {
            background: rgba(249, 245, 240, 0.5);
        }
        
        .activity-item:last-child {
            border-bottom: none;
        }
        
        .activity-icon {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(199, 146, 43, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 1rem;
            color: var(--secondary-color);
            font-size: 1.2rem;
        }
        
        .activity-content {
            flex: 1;
        }
        
        .activity-title {
            font-weight: 600;
            margin-bottom: 0.3rem;
            color: var(--dark-color);
        }
        
        .activity-description {
            color: var(--primary-color);
            font-size: 0.9rem;
        }
        
        .activity-time {
            color: var(--accent-color);
            font-size: 0.8rem;
        }
        /* Quick Actions */
        
        .quick-actions {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 1.5rem;
        }
        
        .action-card {
            background: white;
            border-radius: 15px;
            padding: 1.5rem;
            text-align: center;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
            cursor: pointer;
        }
        
        .action-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            background: linear-gradient(45deg, var(--secondary-color), var(--primary-color));
            color: white;
        }
        
        .action-card:hover .action-icon,
        .action-card:hover .action-title {
            color: white;
        }
        
        .action-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
            color: var(--secondary-color);
        }
        
        .action-title {
            font-weight: 600;
            color: var(--dark-color);
        }
        /* Footer */
        
        footer {
            text-align: center;
            padding: 2rem 0;
            margin-top: 3rem;
            color: var(--primary-color);
            border-top: 1px solid rgba(122, 75, 43, 0.1);
        }
        /* Responsive Design */
        
        @media (max-width: 768px) {
            header {
                flex-direction: column;
                gap: 1rem;
            }
            .user-info {
                flex-direction: column;
                text-align: center;
            }
            .user-stats {
                justify-content: center;
            }
            .projects-grid {
                grid-template-columns: 1fr;
            }
            .quick-actions {
                grid-template-columns: repeat(2, 1fr);
            }
            .analytics-dashboard {
                grid-template-columns: 1fr;
            }
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        @media (max-width: 480px) {
            .stats-grid {
                grid-template-columns: 1fr;
            }
            .quick-actions {
                grid-template-columns: 1fr;
            }
        }
        /* --- FIX: show background image on this page --- */
.background-container,
.bg-image,
.overlay {
  display: block !important;
}

/* make sure it actually looks like a soft background */
.bg-image {
  opacity: 0.28 !important;
}

.overlay {
  background: linear-gradient(
    135deg,
    rgba(249, 245, 240, 0.9) 0%,
    rgba(240, 230, 214, 0.85) 100%
  ) !important;
}

/* --- FIX: footer text visible and clean --- */
footer {
  background: #f9f5f0 !important;     /* light strip behind footer */
  color: #3a2c1a !important;          /* dark brown text */
  font-weight: 600;
}

        `}),r.jsxs("div",{className:"background-container",children:[r.jsx("div",{className:"bg-image bg-1"}),r.jsx("div",{className:"overlay"})]}),r.jsxs("div",{className:"container",children:[r.jsxs("header",{children:[r.jsxs("div",{className:"logo",children:[r.jsx("i",{className:"fas fa-home"}),"Casa ",r.jsx("span",{children:"Verse"})]}),r.jsxs("div",{className:"nav-buttons",children:[r.jsxs("button",{className:"btn btn-outline",onClick:()=>n("home"),children:[r.jsx("i",{className:"fas fa-home"})," Home"]}),r.jsxs("button",{className:"btn",onClick:()=>n("designer-dashboard"),children:[r.jsx("i",{className:"fas fa-palette"})," My Profile"]})]})]}),r.jsxs("section",{className:"user-info",children:[r.jsx("div",{className:"user-avatar",children:r.jsx("img",{src:"ceo.jpg",alt:"Elena Rossi",style:{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}})}),r.jsxs("div",{className:"user-details",children:[r.jsx("h2",{children:"Elena Rossi"}),r.jsx("p",{children:"Interior Designer & Creative Director"}),r.jsx("p",{children:"Member since March 2022"}),r.jsxs("div",{className:"user-stats",children:[r.jsxs("div",{className:"stat",children:[r.jsx("div",{className:"stat-value",children:"45"}),r.jsx("div",{className:"stat-label",children:"Portfolio Projects"})]}),r.jsxs("div",{className:"stat",children:[r.jsx("div",{className:"stat-value",children:"28"}),r.jsx("div",{className:"stat-label",children:"Client Projects"})]}),r.jsxs("div",{className:"stat",children:[r.jsx("div",{className:"stat-value",children:"8"}),r.jsx("div",{className:"stat-label",children:"Years Experience"})]})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h3",{className:"section-title",children:"Analytics Dashboard"})}),r.jsxs("div",{className:"stats-grid",children:[r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("div",{className:"stat-card-value",children:"1,248"}),r.jsx("div",{className:"stat-card-label",children:"Portfolio Views"})]}),r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-heart"})}),r.jsx("div",{className:"stat-card-value",children:"342"}),r.jsx("div",{className:"stat-card-label",children:"Likes Received"})]}),r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-comments"})}),r.jsx("div",{className:"stat-card-value",children:"89"}),r.jsx("div",{className:"stat-card-label",children:"Client Reviews"})]}),r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-share-alt"})}),r.jsx("div",{className:"stat-card-value",children:"156"}),r.jsx("div",{className:"stat-card-label",children:"Social Shares"})]})]}),r.jsxs("div",{className:"analytics-dashboard",children:[r.jsxs("div",{className:"analytics-card",children:[r.jsx("div",{className:"analytics-header",children:r.jsx("h4",{className:"analytics-title",children:"Project Types Distribution"})}),r.jsx("div",{className:"chart-container",children:r.jsx("canvas",{id:"projectTypesChart"})})]}),r.jsxs("div",{className:"analytics-card",children:[r.jsx("div",{className:"analytics-header",children:r.jsx("h4",{className:"analytics-title",children:"Monthly Performance"})}),r.jsx("div",{className:"chart-container",children:r.jsx("canvas",{id:"performanceChart"})})]}),r.jsxs("div",{className:"analytics-card",children:[r.jsx("div",{className:"analytics-header",children:r.jsx("h4",{className:"analytics-title",children:"Client Satisfaction"})}),r.jsx("div",{className:"chart-container",children:r.jsx("canvas",{id:"satisfactionChart"})})]}),r.jsxs("div",{className:"analytics-card",children:[r.jsx("div",{className:"analytics-header",children:r.jsx("h4",{className:"analytics-title",children:"Revenue by Project Type"})}),r.jsx("div",{className:"chart-container",children:r.jsx("canvas",{id:"revenueChart"})})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h3",{className:"section-title",children:"Portfolio"}),r.jsxs("a",{href:"#",className:"view-all",children:["View All ",r.jsx("i",{className:"fas fa-arrow-right"})]})]}),r.jsxs("div",{className:"projects-grid",children:[r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:"url('https://i.pinimg.com/736x/47/79/d3/4779d3a2e3ca4b992ab58ffe7e1ebacb.jpg')"},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-edit"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-trash"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:"Modern Living Room"}),r.jsx("p",{className:"project-description",children:"Minimalist design with neutral colors and natural materials"}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Completed: 2 months ago"]}),r.jsxs("span",{children:[r.jsx("i",{className:"far fa-star"})," 4.8 rating"]})]})]})]}),r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:"url('https://i.pinimg.com/736x/5e/2e/16/5e2e169ea276788f25f19242eb40ef8f.jpg')"},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-edit"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-trash"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:"Cozy Bedroom Retreat"}),r.jsx("p",{className:"project-description",children:"Warm tones and soft textures for ultimate comfort"}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Completed: 4 months ago"]}),r.jsxs("span",{children:[r.jsx("i",{className:"far fa-star"})," 4.9 rating"]})]})]})]}),r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:"url('https://i.pinimg.com/1200x/e6/6e/78/e66e78086b77ad918568e2a8fe9bc4cb.jpg')"},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-edit"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-trash"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:"Kitchen Renovation"}),r.jsx("p",{className:"project-description",children:"Open concept with custom cabinetry and marble countertops"}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Completed: 6 months ago"]}),r.jsxs("span",{children:[r.jsx("i",{className:"far fa-star"})," 4.7 rating"]})]})]})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h3",{className:"section-title",children:"Client Projects"}),r.jsxs("a",{href:"#",className:"view-all",children:["View All ",r.jsx("i",{className:"fas fa-arrow-right"})]})]}),r.jsxs("div",{className:"projects-grid",children:[r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:"url('https://i.pinimg.com/736x/21/26/fe/2126feed9d22a8139a34269d322c9c12.jpg')"},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-heart"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-save"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:"Scandinavian Bathroom"}),r.jsx("p",{className:"project-description",children:"Clean lines, natural wood, and minimalist fixtures"}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," In Progress"]}),r.jsx("span",{children:"Client: Sarah Johnson"})]})]})]}),r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:"url('https://i.pinimg.com/1200x/d8/e2/0a/d8e20a47b8bb8cd2ff88d0487de27cb6.jpg')"},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-heart"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-save"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:"Industrial Loft"}),r.jsx("p",{className:"project-description",children:"Exposed brick, metal accents, and open space"}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Planning Phase"]}),r.jsx("span",{children:"Client: Michael Chen"})]})]})]}),r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:"url('https://i.pinimg.com/736x/5e/73/3b/5e733b225e019d9b8a12228ebda7ff52.jpg')"},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-heart"})}),r.jsx("button",{className:"action-btn",children:r.jsx("i",{className:"fas fa-save"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:"Home Office Setup"}),r.jsx("p",{className:"project-description",children:"Ergonomic and stylish workspace design"}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Completed"]}),r.jsx("span",{children:"Client: David Wilson"})]})]})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h3",{className:"section-title",children:"Recent Work"})}),r.jsxs("div",{className:"activity-list",children:[r.jsxs("div",{className:"activity-item",children:[r.jsx("div",{className:"activity-icon",children:r.jsx("i",{className:"fas fa-upload"})}),r.jsxs("div",{className:"activity-content",children:[r.jsx("div",{className:"activity-title",children:"Uploaded new design"}),r.jsx("div",{className:"activity-description",children:'Added "Modern Kitchen Concept" to portfolio'})]}),r.jsx("div",{className:"activity-time",children:"1 day ago"})]}),r.jsxs("div",{className:"activity-item",children:[r.jsx("div",{className:"activity-icon",children:r.jsx("i",{className:"fas fa-handshake"})}),r.jsxs("div",{className:"activity-content",children:[r.jsx("div",{className:"activity-title",children:"New client consultation"}),r.jsx("div",{className:"activity-description",children:"Scheduled meeting with potential client for living room redesign"})]}),r.jsx("div",{className:"activity-time",children:"2 days ago"})]}),r.jsxs("div",{className:"activity-item",children:[r.jsx("div",{className:"activity-icon",children:r.jsx("i",{className:"fas fa-star"})}),r.jsxs("div",{className:"activity-content",children:[r.jsx("div",{className:"activity-title",children:"Received client feedback"}),r.jsx("div",{className:"activity-description",children:'5-star review for "Cozy Bedroom Retreat" project'})]}),r.jsx("div",{className:"activity-time",children:"3 days ago"})]}),r.jsxs("div",{className:"activity-item",children:[r.jsx("div",{className:"activity-icon",children:r.jsx("i",{className:"fas fa-palette"})}),r.jsxs("div",{className:"activity-content",children:[r.jsx("div",{className:"activity-title",children:"Completed design revision"}),r.jsx("div",{className:"activity-description",children:'Finalized changes for "Industrial Loft" project'})]}),r.jsx("div",{className:"activity-time",children:"1 week ago"})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h3",{className:"section-title",children:"Designer Tools"})}),r.jsxs("div",{className:"quick-actions",children:[r.jsxs("div",{className:"action-card",children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-upload"})}),r.jsx("div",{className:"action-title",children:"Upload Design"})]}),r.jsxs("div",{className:"action-card",children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-users"})}),r.jsx("div",{className:"action-title",children:"Manage Clients"})]}),r.jsxs("div",{className:"action-card",children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-chart-bar"})}),r.jsx("div",{className:"action-title",children:"View Analytics"})]}),r.jsxs("div",{className:"action-card",children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-calendar-alt"})}),r.jsx("div",{className:"action-title",children:"Schedule Consultation"})]})]})]})]})]})),CS=()=>{const[n,t]=A.useState("all"),[a,s]=A.useState(null),[l,c]=A.useState({budgetSaved:12450,ideasCollected:47,projectsCompleted:5,designStyles:3});A.useEffect(()=>{const j=setInterval(()=>{c(S=>({budgetSaved:S.budgetSaved+Math.floor(Math.random()*5),ideasCollected:S.ideasCollected+Math.floor(Math.random()*2),projectsCompleted:S.projectsCompleted,designStyles:S.designStyles}))},1e4);return()=>clearInterval(j)},[]);const u=j=>{t(j)},h=j=>{s(j)},f=j=>{alert(`You selected: ${j}`)},p=[{id:1,category:"living",image:"https://i.pinimg.com/736x/4e/6d/4e/4e6d4eb03c6518de8b527b4bd30eab55.jpg",title:"Modern Living Room",description:"Minimalist design with neutral colors and natural materials",saved:"2 days ago",likes:24},{id:2,category:"bedroom",image:"https://i.pinimg.com/736x/fb/f0/8e/fbf08e7d5516ed4dca35cc4c0c4ac5bc.jpg",title:"Cozy Bedroom Retreat",description:"Warm tones and soft textures for ultimate comfort",saved:"1 week ago",likes:18},{id:3,category:"kitchen",image:"https://i.pinimg.com/1200x/b8/a0/04/b8a004b463448df3a3024399aad7fa5e.jpg",title:"Kitchen Renovation",description:"Open concept with custom cabinetry and marble countertops",saved:"3 weeks ago",likes:32}],x=[{id:1,image:"https://i.pinimg.com/736x/a2/3f/50/a23f50212bb00403b8d2feb68dfe99a3.jpg",title:"Scandinavian Bathroom",description:"Clean lines, natural wood, and minimalist fixtures",liked:"1 day ago",by:"DesignStudio Pro"},{id:2,image:"https://i.pinimg.com/1200x/c9/5e/88/c95e88868652b22537f74146689bc311.jpg",title:"Industrial Loft",description:"Exposed brick, metal accents, and open space",liked:"3 days ago",by:"Urban Design Co."},{id:3,image:"https://i.pinimg.com/736x/e0/a5/9b/e0a59b7a311f44b7c68f4c035d02fc1f.jpg",title:"Home Office Setup",description:"Ergonomic and stylish workspace design",liked:"1 week ago",by:"WorkSpace Design"}],b=[{icon:"fas fa-heart",title:"Liked a design",description:'You liked "Modern Living Room" by DesignStudio Pro',time:"2 hours ago"},{icon:"fas fa-save",title:"Saved a project",description:'You saved "Kitchen Renovation" to your collection',time:"1 day ago"},{icon:"fas fa-comment",title:"Added a comment",description:'You commented on "Scandinavian Bathroom" design',time:"2 days ago"},{icon:"fas fa-user-plus",title:"Connected with a designer",description:"You started following Interior Design Expert",time:"3 days ago"}],y=n==="all"?p:p.filter(j=>j.category===n);return r.jsxs("div",{className:"user-dashboard",children:[r.jsxs("div",{className:"background-container",children:[r.jsx("div",{className:"bg-image bg-1"}),r.jsx("div",{className:"overlay"})]}),r.jsxs("div",{className:"container",children:[r.jsxs("header",{children:[r.jsxs("div",{className:"logo",children:[r.jsx("i",{className:"fas fa-home"}),"Casa",r.jsx("span",{children:"Verse"})]}),r.jsxs("div",{className:"nav-buttons",children:[r.jsxs(li,{to:"/home",className:"btn btn-outline",children:[r.jsx("i",{className:"fas fa-home"})," Home"]}),r.jsxs(li,{to:"/user-dashboard",className:"btn",children:[r.jsx("i",{className:"fas fa-user"})," My Profile"]})]})]}),r.jsxs("section",{className:"user-info",children:[r.jsx("div",{className:"user-avatar",children:r.jsx("i",{className:"fas fa-user"})}),r.jsxs("div",{className:"user-details",children:[r.jsx("h2",{children:"Alex Johnson"}),r.jsx("p",{children:"Homeowner & Design Enthusiast"}),r.jsx("p",{children:"Member since January 2023"}),r.jsxs("div",{className:"user-stats",children:[r.jsxs("div",{className:"stat",children:[r.jsx("div",{className:"stat-value",children:"12"}),r.jsx("div",{className:"stat-label",children:"Saved Projects"})]}),r.jsxs("div",{className:"stat",children:[r.jsx("div",{className:"stat-value",children:"24"}),r.jsx("div",{className:"stat-label",children:"Liked Designs"})]}),r.jsxs("div",{className:"stat",children:[r.jsx("div",{className:"stat-value",children:"3"}),r.jsx("div",{className:"stat-label",children:"Active Projects"})]})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h3",{className:"section-title",children:"My Design Journey"})}),r.jsxs("div",{className:"stats-grid",children:[r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-piggy-bank"})}),r.jsxs("div",{className:"stat-card-value",children:["$",l.budgetSaved.toLocaleString()]}),r.jsx("div",{className:"stat-card-label",children:"Budget Saved"})]}),r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-lightbulb"})}),r.jsx("div",{className:"stat-card-value",children:l.ideasCollected}),r.jsx("div",{className:"stat-card-label",children:"Ideas Collected"})]}),r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-calendar-check"})}),r.jsx("div",{className:"stat-card-value",children:l.projectsCompleted}),r.jsx("div",{className:"stat-card-label",children:"Projects Completed"})]}),r.jsxs("div",{className:"stat-card",children:[r.jsx("div",{className:"stat-icon",children:r.jsx("i",{className:"fas fa-palette"})}),r.jsx("div",{className:"stat-card-value",children:l.designStyles}),r.jsx("div",{className:"stat-card-label",children:"Design Styles"})]})]}),r.jsxs("div",{className:"budget-tracker",children:[r.jsxs("div",{className:"budget-header",children:[r.jsx("h4",{children:"Project Budget Tracker"}),r.jsx("span",{children:"$8,250 / $15,000"})]}),r.jsx("div",{className:"budget-progress",children:r.jsx("div",{className:"budget-progress-bar",style:{width:"55%"}})}),r.jsxs("div",{className:"budget-details",children:[r.jsx("span",{children:"Spent: $8,250"}),r.jsx("span",{children:"Remaining: $6,750"})]})]}),r.jsxs("div",{className:"style-quiz-container",children:[r.jsxs("div",{className:"style-quiz",children:[r.jsxs("div",{className:"quiz-header",children:[r.jsx("h4",{children:"Discover Your Design Style"}),r.jsx("p",{children:"Answer a few questions to find your perfect design aesthetic"})]}),r.jsxs("div",{className:"quiz-content",children:[r.jsxs("div",{className:"quiz-question",children:[r.jsx("p",{children:"Which color palette appeals to you most?"}),r.jsxs("div",{className:"quiz-options",children:[r.jsxs("div",{className:`quiz-option ${a==="modern"?"selected":""}`,onClick:()=>h("modern"),children:[r.jsx("div",{className:"option-icon",children:r.jsx("i",{className:"fas fa-square-full"})}),r.jsx("div",{children:"Neutral & Monochrome"})]}),r.jsxs("div",{className:`quiz-option ${a==="scandinavian"?"selected":""}`,onClick:()=>h("scandinavian"),children:[r.jsx("div",{className:"option-icon",children:r.jsx("i",{className:"fas fa-sun"})}),r.jsx("div",{children:"Light & Airy"})]}),r.jsxs("div",{className:`quiz-option ${a==="bohemian"?"selected":""}`,onClick:()=>h("bohemian"),children:[r.jsx("div",{className:"option-icon",children:r.jsx("i",{className:"fas fa-feather-alt"})}),r.jsx("div",{children:"Warm & Earthy"})]}),r.jsxs("div",{className:`quiz-option ${a==="industrial"?"selected":""}`,onClick:()=>h("industrial"),children:[r.jsx("div",{className:"option-icon",children:r.jsx("i",{className:"fas fa-industry"})}),r.jsx("div",{children:"Cool & Moody"})]})]})]}),r.jsxs("div",{className:"quiz-progress",children:[r.jsx("div",{className:"progress-bar",children:r.jsx("div",{className:"progress-fill"})}),r.jsx("div",{className:"progress-text",children:"Question 1 of 5"})]}),r.jsx("button",{className:"btn",style:{width:"100%",marginTop:"1rem"},children:"Next Question"})]})]}),r.jsxs("div",{className:"style-visualization",children:[r.jsxs("div",{className:"visualization-header",children:[r.jsx("h4",{children:"Your Style Matches"}),r.jsx("p",{children:"Based on your preferences"})]}),r.jsxs("div",{className:"style-grid",children:[r.jsxs("div",{className:`style-item modern ${a==="modern"?"highlighted":""}`,children:[r.jsx("div",{className:"style-icon",children:r.jsx("i",{className:"fas fa-cube"})}),r.jsx("div",{className:"style-title",children:"Modern"}),r.jsx("div",{className:"style-match",children:"85% Match"})]}),r.jsxs("div",{className:`style-item scandinavian ${a==="scandinavian"?"highlighted":""}`,children:[r.jsx("div",{className:"style-icon",children:r.jsx("i",{className:"fas fa-leaf"})}),r.jsx("div",{className:"style-title",children:"Scandinavian"}),r.jsx("div",{className:"style-match",children:"72% Match"})]}),r.jsxs("div",{className:`style-item industrial ${a==="industrial"?"highlighted":""}`,children:[r.jsx("div",{className:"style-icon",children:r.jsx("i",{className:"fas fa-cogs"})}),r.jsx("div",{className:"style-title",children:"Industrial"}),r.jsx("div",{className:"style-match",children:"65% Match"})]}),r.jsxs("div",{className:`style-item bohemian ${a==="bohemian"?"highlighted":""}`,children:[r.jsx("div",{className:"style-icon",children:r.jsx("i",{className:"fas fa-palette"})}),r.jsx("div",{className:"style-title",children:"Bohemian"}),r.jsx("div",{className:"style-match",children:"58% Match"})]})]})]})]}),r.jsxs("div",{className:"mood-board",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h4",{className:"section-title",children:"My Mood Board"}),r.jsxs("a",{href:"#",className:"view-all",children:["Add Inspiration ",r.jsx("i",{className:"fas fa-plus"})]})]}),r.jsxs("div",{className:"mood-grid",children:[r.jsx("div",{className:"mood-item",style:{backgroundImage:"url('https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')"},children:r.jsx("div",{className:"mood-overlay",children:"Cozy Bedroom"})}),r.jsx("div",{className:"mood-item",style:{backgroundImage:"url('https://images.unsplash.com/photo-1615529182904-14819c35db37?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')"},children:r.jsx("div",{className:"mood-overlay",children:"Modern Living Room"})}),r.jsx("div",{className:"mood-item",style:{backgroundImage:"url('https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')"},children:r.jsx("div",{className:"mood-overlay",children:"Kitchen Ideas"})}),r.jsx("div",{className:"mood-item",style:{backgroundImage:"url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80')"},children:r.jsx("div",{className:"mood-overlay",children:"Bathroom Design"})})]})]})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h3",{className:"section-title",children:"Saved Projects"}),r.jsxs("a",{href:"#",className:"view-all",children:["View All ",r.jsx("i",{className:"fas fa-arrow-right"})]})]}),r.jsxs("div",{className:"filter-section",children:[r.jsx("button",{className:`filter-btn ${n==="all"?"active":""}`,onClick:()=>u("all"),children:"All"}),r.jsx("button",{className:`filter-btn ${n==="living"?"active":""}`,onClick:()=>u("living"),children:"Living Rooms"}),r.jsx("button",{className:`filter-btn ${n==="bedroom"?"active":""}`,onClick:()=>u("bedroom"),children:"Bedrooms"}),r.jsx("button",{className:`filter-btn ${n==="kitchen"?"active":""}`,onClick:()=>u("kitchen"),children:"Kitchens"}),r.jsx("button",{className:`filter-btn ${n==="bathroom"?"active":""}`,onClick:()=>u("bathroom"),children:"Bathrooms"})]}),r.jsx("div",{className:"projects-grid",children:y.map(j=>r.jsxs("div",{className:"project-card","data-category":j.category,children:[r.jsx("div",{className:"project-image",style:{backgroundImage:`url('${j.image}')`},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("a",{href:"#",className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("a",{href:"#",className:"action-btn",children:r.jsx("i",{className:"fas fa-edit"})}),r.jsx("a",{href:"#",className:"action-btn",children:r.jsx("i",{className:"fas fa-trash"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:j.title}),r.jsx("p",{className:"project-description",children:j.description}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Saved: ",j.saved]}),r.jsxs("span",{children:[r.jsx("i",{className:"far fa-heart"})," ",j.likes," likes"]})]})]})]},j.id))})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("h3",{className:"section-title",children:"Liked Designs"}),r.jsxs("a",{href:"#",className:"view-all",children:["View All ",r.jsx("i",{className:"fas fa-arrow-right"})]})]}),r.jsx("div",{className:"projects-grid",children:x.map(j=>r.jsxs("div",{className:"project-card",children:[r.jsx("div",{className:"project-image",style:{backgroundImage:`url('${j.image}')`},children:r.jsx("div",{className:"project-overlay",children:r.jsxs("div",{className:"project-actions",children:[r.jsx("a",{href:"#",className:"action-btn",children:r.jsx("i",{className:"fas fa-eye"})}),r.jsx("a",{href:"#",className:"action-btn",children:r.jsx("i",{className:"fas fa-heart"})}),r.jsx("a",{href:"#",className:"action-btn",children:r.jsx("i",{className:"fas fa-save"})})]})})}),r.jsxs("div",{className:"project-info",children:[r.jsx("h4",{className:"project-title",children:j.title}),r.jsx("p",{className:"project-description",children:j.description}),r.jsxs("div",{className:"project-meta",children:[r.jsxs("span",{children:[r.jsx("i",{className:"far fa-calendar"})," Liked: ",j.liked]}),r.jsxs("span",{children:["By: ",j.by]})]})]})]},j.id))})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h3",{className:"section-title",children:"Recent Activity"})}),r.jsx("div",{className:"activity-list",children:b.map((j,S)=>r.jsxs("div",{className:"activity-item",children:[r.jsx("div",{className:"activity-icon",children:r.jsx("i",{className:j.icon})}),r.jsxs("div",{className:"activity-content",children:[r.jsx("div",{className:"activity-title",children:j.title}),r.jsx("div",{className:"activity-description",children:j.description})]}),r.jsx("div",{className:"activity-time",children:j.time})]},S))})]}),r.jsxs("section",{className:"dashboard-section",children:[r.jsx("div",{className:"section-header",children:r.jsx("h3",{className:"section-title",children:"Quick Actions"})}),r.jsxs("div",{className:"quick-actions",children:[r.jsxs("div",{className:"action-card",onClick:()=>f("Start New Project"),children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-plus"})}),r.jsx("div",{className:"action-title",children:"Start New Project"})]}),r.jsxs("div",{className:"action-card",onClick:()=>f("Browse Designs"),children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-search"})}),r.jsx("div",{className:"action-title",children:"Browse Designs"})]}),r.jsxs("div",{className:"action-card",onClick:()=>f("Budget Calculator"),children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-calculator"})}),r.jsx("div",{className:"action-title",children:"Budget Calculator"})]}),r.jsxs("div",{className:"action-card",onClick:()=>f("Find Designers"),children:[r.jsx("div",{className:"action-icon",children:r.jsx("i",{className:"fas fa-users"})}),r.jsx("div",{className:"action-title",children:"Find Designers"})]})]})]}),r.jsx("footer",{children:r.jsx("p",{children:"© 2025 DesignHub. All rights reserved. | Transforming spaces, inspiring lives."})})]})]})},MS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Cozy Living Room"}),r.jsx("p",{children:"A warm and welcoming heart of the home"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/63/bd/ba/63bdbaed17fbbc102c11ee93a90b7722.jpg",alt:"Cozy living room with warm lighting and comfortable seating"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/b1/69/96/b169967e5e35fd75d276cd67a2182b43.jpg",alt:"Neutral-toned sofa with textured cushions"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Warm Tones"}),r.jsx("p",{children:"Soft earthy colors and textured fabrics make this living room an inviting place to gather with family and friends. The palette balances comfort and sophistication."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/da/de/96/dade9673217ab4c6d9b4e09525684f68.jpg",alt:"Ambient lighting in a cozy living space"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Ambient Lighting"}),r.jsx("p",{children:"Layered lamps and soft overhead lighting set a cozy mood, while natural light keeps the room bright and uplifting during the day."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/3a/e1/49/3ae14938e5def9727242a48cb40f835f.jpg",alt:"Curated decor pieces in a living room"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Thoughtful Decor"}),r.jsx("p",{children:"From cushions to wall art, every detail is carefully selected to create a cohesive story. The decor adds personality without overwhelming the space."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),ES=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Minimalist Kitchen"}),r.jsx("p",{children:"Clean lines, calm colors, and clutter-free cooking"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/736x/e4/cf/28/e4cf28d18835442a6f0f6341e385ca06.jpg",alt:"Minimalist white kitchen with clean lines"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/b8/b2/87/b8b287a2636608540155fab62e567e9d.jpg",alt:"Streamlined kitchen cabinets"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Streamlined Cabinetry"}),r.jsx("p",{children:"Handleless cabinets and flat-front surfaces keep visual noise to a minimum, letting the layout feel airy and uninterrupted."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/c4/21/55/c4215582c3645de338ed0966a6d062f4.jpg",alt:"Minimalist kitchen island with bar stools"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Functional Island"}),r.jsx("p",{children:"A simple island doubles as prep space and a casual dining spot, keeping the kitchen highly functional without overcomplicating the design."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/58/59/02/5859025ad2b5cddb209bf587a4588552.jpg",alt:"Subtle lighting in a minimalist kitchen"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Subtle Lighting"}),r.jsx("p",{children:"Discreet under-cabinet lighting and simple pendants add warmth and depth while maintaining the kitchen’s clean aesthetic."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),zS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Boho Bedroom"}),r.jsx("p",{children:"A dreamy retreat layered with texture and personality"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/736x/d6/d5/a0/d6d5a0a0e8c82bfe1fea9de1f05823a9.jpg",alt:"Boho style bedroom with plants and textiles"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/84/dd/39/84dd398bce1d0b855e1a8cde9ca68852.jpg",alt:"Layered bedding in a boho bedroom"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Layered Textiles"}),r.jsx("p",{children:"Cozy throws, patterned cushions, and soft bedding create a layered look that feels both relaxed and inviting."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/d7/fa/c0/d7fac08816704ddb6228afe378f7fcf1.jpg",alt:"Plants and natural materials in bedroom"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Nature-Inspired Details"}),r.jsx("p",{children:"Greenery, rattan, and wood accents bring an organic feel, connecting the bedroom to nature and enhancing calm vibes."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/27/8c/66/278c66eb94f0e990d0909a4a611a2684.jpg",alt:"Boho wall decor and lighting"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Art & Atmosphere"}),r.jsx("p",{children:"Macramé, wall art, and soft string lights complete the boho look with a touch of whimsy and romance."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),AS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Modern Workspace"}),r.jsx("p",{children:"A clean, focused environment for productive days"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/f9/4d/62/f94d623fbf218669d7d9dce422f2088d.jpg",alt:"Modern workspace with desk and natural light"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/40/2a/b6/402ab660bba64a8880c64d5cc8d17821.jpg",alt:"Ergonomic office chair and desk"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Ergonomic Setup"}),r.jsx("p",{children:"A supportive chair and well-sized desk keep posture healthy, helping you stay comfortable through long work sessions."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/98/1a/9f/981a9fea2efb95cb5d7ad3509b7307ea.jpg",alt:"Workspace with large window and natural light"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Natural Light"}),r.jsx("p",{children:"Positioning the desk near a window reduces eye strain and keeps the space energized and uplifting."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/dc/7b/9e/dc7b9edfa7857b5919baf2d932a5223b.jpg",alt:"Minimal accessories on workspace"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Minimal Distractions"}),r.jsx("p",{children:"A clutter-free desk with only essentials keeps the mind focused, while a few decor pieces add personality without chaos."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),TS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Artistic Bathroom"}),r.jsx("p",{children:"A functional space turned into a bold statement"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/736x/91/79/58/917958fc3ef49b3182201058bafea502.jpg",alt:"Artistic bathroom with patterned tiles"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/86/83/16/868316124b59c68666f6624359840c6f.jpg",alt:"Bold tiles in bathroom"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Statement Tiles"}),r.jsx("p",{children:"Graphic tiles on the floor or walls instantly turn the bathroom into a memorable, art-inspired space."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/5c/fb/67/5cfb67df160f2059f0a4516f443d4fa0.jpg",alt:"Bathroom vanity with mirror"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Curated Vanity"}),r.jsx("p",{children:"A sleek vanity with an elegant mirror and chic fixtures acts like a centerpiece, blending utility with style."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/0d/b5/e5/0db5e5ea6d66e6b6aebf2bb9170231be.jpg",alt:"Decor elements in a bathroom"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Art & Accents"}),r.jsx("p",{children:"Small framed art, plants, and scented candles elevate the bathroom into a calm yet expressive wellness corner."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),DS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Elegant Dining"}),r.jsx("p",{children:"A sophisticated setting for memorable meals"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/736x/21/5c/0f/215c0ff43a49987cbc16b21f5bbcb5a1.jpg",alt:"Elegant dining room with chandelier"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/d1/c3/61/d1c36127ee8179c02fe9722ad6c893cb.jpg",alt:"Dining table with decor"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Refined Tablescape"}),r.jsx("p",{children:"Layered tableware, linen napkins, and a simple centerpiece create a restaurant-worthy dining experience at home."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/e1/60/d1/e160d180a81203ab1143387d4f7daea1.jpg",alt:"Chandelier above dining table"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Statement Lighting"}),r.jsx("p",{children:"A bold chandelier or pendant becomes the focal point, casting a warm glow and setting the mood for gatherings."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/f5/1b/09/f51b092ad40d0dec2a1299c826fc1042.jpg",alt:"Dining room with rich wood finishes"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Rich Finishes"}),r.jsx("p",{children:"Deep wood tones and upholstered seating add a luxurious feel while keeping the dining area comfortable for long conversations."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),OS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Walk-in Closet"}),r.jsx("p",{children:"A luxurious wardrobe space tailored to your lifestyle"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/736x/04/fc/ef/04fcefeff745e3df092dc840bdb49783.jpg",alt:"Elegant walk-in closet with organized shelves"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/66/68/c5/6668c58b4ff0042ab44ce844a695b7e1.jpg",alt:"Shelving and hanging space in closet"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Smart Storage"}),r.jsx("p",{children:"Custom shelves, hanging rails, and drawers make room for clothing, shoes, and accessories in a neat, visible way."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/c6/c2/4f/c6c24fba5dcdd31a856abafa4a26a7b9.jpg",alt:"Island and seating in walk-in closet"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Closet Island"}),r.jsx("p",{children:"A central island adds extra storage and a convenient surface for styling outfits or organizing accessories."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/00/d4/f0/00d4f0c14c2dfab75f0cf9e08b7f9236.jpg",alt:"Lighting in walk-in closet"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Luxurious Lighting"}),r.jsx("p",{children:"Spotlights and LED strips inside shelves highlight your wardrobe and add a boutique-like feel to the space."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),RS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Industrial Loft"}),r.jsx("p",{children:"Where raw textures meet modern sophistication"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/736x/23/d5/9a/23d59a621fb31e7673274c377132d78c.jpg",alt:"Industrial loft living space"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/ef/9a/3d/ef9a3dd8558c9890bc033a325e9df360.jpg",alt:"Exposed brick walls in a loft"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Exposed Brick Charm"}),r.jsx("p",{children:"Classic red brick walls highlight the loft's industrial roots while adding warmth, texture, and character to the open space."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/78/ad/b8/78adb833ff499fbb554c7d0fbe06c7c6.jpg",alt:"Industrial pendant lighting"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Bold Lighting"}),r.jsx("p",{children:"Oversized pendant lights and metallic fixtures make a strong design statement, reinforcing the industrial aesthetic."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/3a/82/8a/3a828a1415039f412b6b29f189c5d39c.jpg",alt:"Open concept loft layout"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Open Concept Living"}),r.jsx("p",{children:"High ceilings, steel accents, and open layouts bring together form and function, creating a flexible space for living and entertaining."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),LS=({setCurrentPage:n})=>(A.useEffect(()=>{window.scrollTo(0,0)},[]),r.jsx("div",{className:"design-detail page-enter",children:r.jsxs("div",{className:"container",children:[r.jsxs("header",{className:"detail-header",children:[r.jsx("h1",{children:"Home Temple"}),r.jsx("p",{children:"A serene corner for prayer and peace"})]}),r.jsx("div",{className:"hero",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/52/8c/70/528c70da40588ad4f4156b7ff6dfa392.jpg",alt:"Beautifully designed home temple"})}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/39/da/49/39da498f4fb65a626cdc5750aba3a7c9.jpg",alt:"Wooden mandir design"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Graceful Wooden Design"}),r.jsx("p",{children:"Rich wood carvings and traditional craftsmanship bring warmth and a sacred feel to your home temple space."})]})]}),r.jsxs("div",{className:"section reverse",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/736x/b9/b2/d7/b9b2d78aaeeacd3b41bc78c914d7f875.jpg",alt:"Soft lighting in home temple"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Divine Lighting"}),r.jsx("p",{children:"Soft golden illumination sets a tranquil mood, ideal for meditation, chanting, and daily rituals."})]})]}),r.jsxs("div",{className:"section",children:[r.jsx("div",{className:"image",children:r.jsx("img",{src:"https://i.pinimg.com/1200x/f6/fb/b7/f6fbb7c75a37a1660bedc74bce236b53.jpg",alt:"Temple decor and bells"})}),r.jsxs("div",{className:"text",children:[r.jsx("h2",{children:"Sacred Ambience"}),r.jsx("p",{children:"Minimal yet soulful décor, from diyas to bells, turns your pooja corner into a spiritual retreat inside your home."})]})]}),r.jsxs("button",{onClick:()=>n("design-gallery"),className:"back-btn",children:[r.jsx("i",{className:"fas fa-arrow-left"})," Back to Gallery"]})]})})),Be=({children:n,pageName:t,setCurrentPage:a})=>(A.useEffect(()=>{a(t)},[t,a]),n);function BS(){const[n,t]=A.useState("welcome"),a=gu();Yi();const l=!new Set(["welcome","login","dashboard","designer-login","designer-dashboard","user-dashboard"]).has(n),c=u=>{t(u),a(`/${u}`)};return r.jsxs("div",{className:"App",children:[l&&r.jsx(V1,{setCurrentPage:c}),r.jsxs(c1,{children:[r.jsx(Re,{path:"/",element:r.jsx(Be,{pageName:"welcome",setCurrentPage:t,children:r.jsx(tg,{setCurrentPage:c})})}),r.jsx(Re,{path:"/home",element:r.jsx(Be,{pageName:"home",setCurrentPage:t,children:r.jsx(P1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/about",element:r.jsx(Be,{pageName:"about",setCurrentPage:t,children:r.jsx(F1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/services",element:r.jsx(Be,{pageName:"services",setCurrentPage:t,children:r.jsx(G1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-gallery",element:r.jsx(Be,{pageName:"design-gallery",setCurrentPage:t,children:r.jsx(W1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/contact",element:r.jsx(Be,{pageName:"contact",setCurrentPage:t,children:r.jsx(Q1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/reviews",element:r.jsx(Be,{pageName:"reviews",setCurrentPage:t,children:r.jsx(I1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/offers",element:r.jsx(Be,{pageName:"offers",setCurrentPage:t,children:r.jsx(Z1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/industry-trends",element:r.jsx(Be,{pageName:"industry-trends",setCurrentPage:t,children:r.jsx(K1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/book-consultation",element:r.jsx(Be,{pageName:"book-consultation",setCurrentPage:t,children:r.jsx($1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/client-showcase",element:r.jsx(Be,{pageName:"client-showcase",setCurrentPage:t,children:r.jsx(J1,{setCurrentPage:c})})}),r.jsx(Re,{path:"/faq",element:r.jsx(Be,{pageName:"faq",setCurrentPage:t,children:r.jsx(e2,{setCurrentPage:c})})}),r.jsx(Re,{path:"/login",element:r.jsx(Be,{pageName:"login",setCurrentPage:t,children:r.jsx(t2,{setCurrentPage:c})})}),r.jsx(Re,{path:"/dashboard",element:r.jsx(Be,{pageName:"dashboard",setCurrentPage:t,children:r.jsx(i2,{setCurrentPage:c})})}),r.jsx(Re,{path:"/designer-login",element:r.jsx(Be,{pageName:"designer-login",setCurrentPage:t,children:r.jsx(a2,{setCurrentPage:c})})}),r.jsx(Re,{path:"/designer-dashboard",element:r.jsx(Be,{pageName:"designer-dashboard",setCurrentPage:t,children:r.jsx(kS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/user-dashboard",element:r.jsx(Be,{pageName:"user-dashboard",setCurrentPage:t,children:r.jsx(CS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-1",element:r.jsx(Be,{pageName:"design-detail-1",setCurrentPage:t,children:r.jsx(MS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-2",element:r.jsx(Be,{pageName:"design-detail-2",setCurrentPage:t,children:r.jsx(ES,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-3",element:r.jsx(Be,{pageName:"design-detail-3",setCurrentPage:t,children:r.jsx(zS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-4",element:r.jsx(Be,{pageName:"design-detail-4",setCurrentPage:t,children:r.jsx(AS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-5",element:r.jsx(Be,{pageName:"design-detail-5",setCurrentPage:t,children:r.jsx(TS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-6",element:r.jsx(Be,{pageName:"design-detail-6",setCurrentPage:t,children:r.jsx(DS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-7",element:r.jsx(Be,{pageName:"design-detail-7",setCurrentPage:t,children:r.jsx(OS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-8",element:r.jsx(Be,{pageName:"design-detail-8",setCurrentPage:t,children:r.jsx(RS,{setCurrentPage:c})})}),r.jsx(Re,{path:"/design-detail-9",element:r.jsx(Be,{pageName:"design-detail-9",setCurrentPage:t,children:r.jsx(LS,{setCurrentPage:c})})}),r.jsx(Re,{path:"*",element:r.jsx(Be,{pageName:"welcome",setCurrentPage:t,children:r.jsx(tg,{setCurrentPage:c})})})]}),l&&r.jsx(X1,{setCurrentPage:c})]})}vy.createRoot(document.getElementById("root")).render(r.jsx(A.StrictMode,{children:r.jsx(T1,{children:r.jsx(BS,{})})}));
