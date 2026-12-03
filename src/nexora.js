(()=>{var X_=Object.create;var Yf=Object.defineProperty;var Y_=Object.getOwnPropertyDescriptor;var q_=Object.getOwnPropertyNames;var Z_=Object.getPrototypeOf,J_=Object.prototype.hasOwnProperty;var sr=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var K_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of q_(e))!J_.call(t,r)&&r!==n&&Yf(t,r,{get:()=>e[r],enumerable:!(i=Y_(e,r))||i.enumerable});return t};var uc=(t,e,n)=>(n=t!=null?X_(Z_(t)):{},K_(e||!t||!t.__esModule?Yf(n,"default",{value:t,enumerable:!0}):n,t));var sm=sr(Ne=>{"use strict";var Xs=Symbol.for("react.element"),$_=Symbol.for("react.portal"),Q_=Symbol.for("react.fragment"),ex=Symbol.for("react.strict_mode"),tx=Symbol.for("react.profiler"),nx=Symbol.for("react.provider"),ix=Symbol.for("react.context"),rx=Symbol.for("react.forward_ref"),sx=Symbol.for("react.suspense"),ax=Symbol.for("react.memo"),ox=Symbol.for("react.lazy"),qf=Symbol.iterator;function lx(t){return t===null||typeof t!="object"?null:(t=qf&&t[qf]||t["@@iterator"],typeof t=="function"?t:null)}var Kf={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},$f=Object.assign,Qf={};function Fr(t,e,n){this.props=t,this.context=e,this.refs=Qf,this.updater=n||Kf}Fr.prototype.isReactComponent={};Fr.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Fr.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function em(){}em.prototype=Fr.prototype;function hc(t,e,n){this.props=t,this.context=e,this.refs=Qf,this.updater=n||Kf}var dc=hc.prototype=new em;dc.constructor=hc;$f(dc,Fr.prototype);dc.isPureReactComponent=!0;var Zf=Array.isArray,tm=Object.prototype.hasOwnProperty,pc={current:null},nm={key:!0,ref:!0,__self:!0,__source:!0};function im(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)tm.call(e,i)&&!nm.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),u=0;u<o;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Xs,type:t,key:s,ref:a,props:r,_owner:pc.current}}function ux(t,e){return{$$typeof:Xs,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function fc(t){return typeof t=="object"&&t!==null&&t.$$typeof===Xs}function cx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Jf=/\/+/g;function cc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?cx(""+t.key):e.toString(36)}function vo(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Xs:case $_:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+cc(a,0):i,Zf(r)?(n="",t!=null&&(n=t.replace(Jf,"$&/")+"/"),vo(r,e,n,"",function(u){return u})):r!=null&&(fc(r)&&(r=ux(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Jf,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Zf(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+cc(s,o);a+=vo(s,e,n,l,r)}else if(l=lx(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+cc(s,o++),a+=vo(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function go(t,e,n){if(t==null)return t;var i=[],r=0;return vo(t,i,"","",function(s){return e.call(n,s,r++)}),i}function hx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Ot={current:null},yo={transition:null},dx={ReactCurrentDispatcher:Ot,ReactCurrentBatchConfig:yo,ReactCurrentOwner:pc};function rm(){throw Error("act(...) is not supported in production builds of React.")}Ne.Children={map:go,forEach:function(t,e,n){go(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return go(t,function(){e++}),e},toArray:function(t){return go(t,function(e){return e})||[]},only:function(t){if(!fc(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ne.Component=Fr;Ne.Fragment=Q_;Ne.Profiler=tx;Ne.PureComponent=hc;Ne.StrictMode=ex;Ne.Suspense=sx;Ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=dx;Ne.act=rm;Ne.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=$f({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=pc.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)tm.call(e,l)&&!nm.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var u=0;u<l;u++)o[u]=arguments[u+2];i.children=o}return{$$typeof:Xs,type:t.type,key:r,ref:s,props:i,_owner:a}};Ne.createContext=function(t){return t={$$typeof:ix,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:nx,_context:t},t.Consumer=t};Ne.createElement=im;Ne.createFactory=function(t){var e=im.bind(null,t);return e.type=t,e};Ne.createRef=function(){return{current:null}};Ne.forwardRef=function(t){return{$$typeof:rx,render:t}};Ne.isValidElement=fc;Ne.lazy=function(t){return{$$typeof:ox,_payload:{_status:-1,_result:t},_init:hx}};Ne.memo=function(t,e){return{$$typeof:ax,type:t,compare:e===void 0?null:e}};Ne.startTransition=function(t){var e=yo.transition;yo.transition={};try{t()}finally{yo.transition=e}};Ne.unstable_act=rm;Ne.useCallback=function(t,e){return Ot.current.useCallback(t,e)};Ne.useContext=function(t){return Ot.current.useContext(t)};Ne.useDebugValue=function(){};Ne.useDeferredValue=function(t){return Ot.current.useDeferredValue(t)};Ne.useEffect=function(t,e){return Ot.current.useEffect(t,e)};Ne.useId=function(){return Ot.current.useId()};Ne.useImperativeHandle=function(t,e,n){return Ot.current.useImperativeHandle(t,e,n)};Ne.useInsertionEffect=function(t,e){return Ot.current.useInsertionEffect(t,e)};Ne.useLayoutEffect=function(t,e){return Ot.current.useLayoutEffect(t,e)};Ne.useMemo=function(t,e){return Ot.current.useMemo(t,e)};Ne.useReducer=function(t,e,n){return Ot.current.useReducer(t,e,n)};Ne.useRef=function(t){return Ot.current.useRef(t)};Ne.useState=function(t){return Ot.current.useState(t)};Ne.useSyncExternalStore=function(t,e,n){return Ot.current.useSyncExternalStore(t,e,n)};Ne.useTransition=function(){return Ot.current.useTransition()};Ne.version="18.3.1"});var _o=sr((VE,am)=>{"use strict";am.exports=sm()});var gm=sr(Ge=>{"use strict";function yc(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<xo(r,e))t[i]=e,t[n]=r,n=i;else break e}}function Tn(t){return t.length===0?null:t[0]}function Mo(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var a=2*(i+1)-1,o=t[a],l=a+1,u=t[l];if(0>xo(o,n))l<r&&0>xo(u,o)?(t[i]=u,t[l]=n,i=l):(t[i]=o,t[a]=n,i=a);else if(l<r&&0>xo(u,n))t[i]=u,t[l]=n,i=l;else break e}}return e}function xo(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(om=performance,Ge.unstable_now=function(){return om.now()}):(mc=Date,lm=mc.now(),Ge.unstable_now=function(){return mc.now()-lm});var om,mc,lm,kn=[],Mi=[],px=1,pn=null,At=3,Eo=!1,ar=!1,qs=!1,hm=typeof setTimeout=="function"?setTimeout:null,dm=typeof clearTimeout=="function"?clearTimeout:null,um=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _c(t){for(var e=Tn(Mi);e!==null;){if(e.callback===null)Mo(Mi);else if(e.startTime<=t)Mo(Mi),e.sortIndex=e.expirationTime,yc(kn,e);else break;e=Tn(Mi)}}function xc(t){if(qs=!1,_c(t),!ar)if(Tn(kn)!==null)ar=!0,Mc(Sc);else{var e=Tn(Mi);e!==null&&Ec(xc,e.startTime-t)}}function Sc(t,e){ar=!1,qs&&(qs=!1,dm(Zs),Zs=-1),Eo=!0;var n=At;try{for(_c(e),pn=Tn(kn);pn!==null&&(!(pn.expirationTime>e)||t&&!mm());){var i=pn.callback;if(typeof i=="function"){pn.callback=null,At=pn.priorityLevel;var r=i(pn.expirationTime<=e);e=Ge.unstable_now(),typeof r=="function"?pn.callback=r:pn===Tn(kn)&&Mo(kn),_c(e)}else Mo(kn);pn=Tn(kn)}if(pn!==null)var s=!0;else{var a=Tn(Mi);a!==null&&Ec(xc,a.startTime-e),s=!1}return s}finally{pn=null,At=n,Eo=!1}}var wo=!1,So=null,Zs=-1,pm=5,fm=-1;function mm(){return!(Ge.unstable_now()-fm<pm)}function gc(){if(So!==null){var t=Ge.unstable_now();fm=t;var e=!0;try{e=So(!0,t)}finally{e?Ys():(wo=!1,So=null)}}else wo=!1}var Ys;typeof um=="function"?Ys=function(){um(gc)}:typeof MessageChannel<"u"?(vc=new MessageChannel,cm=vc.port2,vc.port1.onmessage=gc,Ys=function(){cm.postMessage(null)}):Ys=function(){hm(gc,0)};var vc,cm;function Mc(t){So=t,wo||(wo=!0,Ys())}function Ec(t,e){Zs=hm(function(){t(Ge.unstable_now())},e)}Ge.unstable_IdlePriority=5;Ge.unstable_ImmediatePriority=1;Ge.unstable_LowPriority=4;Ge.unstable_NormalPriority=3;Ge.unstable_Profiling=null;Ge.unstable_UserBlockingPriority=2;Ge.unstable_cancelCallback=function(t){t.callback=null};Ge.unstable_continueExecution=function(){ar||Eo||(ar=!0,Mc(Sc))};Ge.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pm=0<t?Math.floor(1e3/t):5};Ge.unstable_getCurrentPriorityLevel=function(){return At};Ge.unstable_getFirstCallbackNode=function(){return Tn(kn)};Ge.unstable_next=function(t){switch(At){case 1:case 2:case 3:var e=3;break;default:e=At}var n=At;At=e;try{return t()}finally{At=n}};Ge.unstable_pauseExecution=function(){};Ge.unstable_requestPaint=function(){};Ge.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=At;At=t;try{return e()}finally{At=n}};Ge.unstable_scheduleCallback=function(t,e,n){var i=Ge.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:px++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,yc(Mi,t),Tn(kn)===null&&t===Tn(Mi)&&(qs?(dm(Zs),Zs=-1):qs=!0,Ec(xc,n-i))):(t.sortIndex=r,yc(kn,t),ar||Eo||(ar=!0,Mc(Sc))),t};Ge.unstable_shouldYield=mm;Ge.unstable_wrapCallback=function(t){var e=At;return function(){var n=At;At=e;try{return t.apply(this,arguments)}finally{At=n}}}});var ym=sr((WE,vm)=>{"use strict";vm.exports=gm()});var Mv=sr(rn=>{"use strict";var fx=_o(),tn=ym();function ce(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Tg=new Set,va={};function _r(t,e){rs(t,e),rs(t+"Capture",e)}function rs(t,e){for(va[t]=e,t=0;t<e.length;t++)Tg.add(e[t])}var ri=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xc=Object.prototype.hasOwnProperty,mx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_m={},xm={};function gx(t){return Xc.call(xm,t)?!0:Xc.call(_m,t)?!1:mx.test(t)?xm[t]=!0:(_m[t]=!0,!1)}function vx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function yx(t,e,n,i){if(e===null||typeof e>"u"||vx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function kt(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var St={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){St[t]=new kt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];St[e]=new kt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){St[t]=new kt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){St[t]=new kt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){St[t]=new kt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){St[t]=new kt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){St[t]=new kt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){St[t]=new kt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){St[t]=new kt(t,5,!1,t.toLowerCase(),null,!1,!1)});var zh=/[\-:]([a-z])/g;function kh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(zh,kh);St[e]=new kt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(zh,kh);St[e]=new kt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(zh,kh);St[e]=new kt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){St[t]=new kt(t,1,!1,t.toLowerCase(),null,!1,!1)});St.xlinkHref=new kt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){St[t]=new kt(t,1,!1,t.toLowerCase(),null,!0,!0)});function Bh(t,e,n,i){var r=St.hasOwnProperty(e)?St[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(yx(e,n,r,i)&&(n=null),i||r===null?gx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var li=fx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,To=Symbol.for("react.element"),Br=Symbol.for("react.portal"),Hr=Symbol.for("react.fragment"),Hh=Symbol.for("react.strict_mode"),Yc=Symbol.for("react.profiler"),bg=Symbol.for("react.provider"),Ag=Symbol.for("react.context"),Vh=Symbol.for("react.forward_ref"),qc=Symbol.for("react.suspense"),Zc=Symbol.for("react.suspense_list"),Gh=Symbol.for("react.memo"),wi=Symbol.for("react.lazy"),Cg=Symbol.for("react.offscreen"),Sm=Symbol.iterator;function Js(t){return t===null||typeof t!="object"?null:(t=Sm&&t[Sm]||t["@@iterator"],typeof t=="function"?t:null)}var tt=Object.assign,wc;function ra(t){if(wc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);wc=e&&e[1]||""}return`
`+wc+t}var Tc=!1;function bc(t,e){if(!t||Tc)return"";Tc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Tc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ra(t):""}function _x(t){switch(t.tag){case 5:return ra(t.type);case 16:return ra("Lazy");case 13:return ra("Suspense");case 19:return ra("SuspenseList");case 0:case 2:case 15:return t=bc(t.type,!1),t;case 11:return t=bc(t.type.render,!1),t;case 1:return t=bc(t.type,!0),t;default:return""}}function Jc(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Hr:return"Fragment";case Br:return"Portal";case Yc:return"Profiler";case Hh:return"StrictMode";case qc:return"Suspense";case Zc:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Ag:return(t.displayName||"Context")+".Consumer";case bg:return(t._context.displayName||"Context")+".Provider";case Vh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Gh:return e=t.displayName||null,e!==null?e:Jc(t.type)||"Memo";case wi:e=t._payload,t=t._init;try{return Jc(t(e))}catch{}}return null}function xx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Jc(e);case 8:return e===Hh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Rg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Sx(t){var e=Rg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function bo(t){t._valueTracker||(t._valueTracker=Sx(t))}function Pg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Rg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function el(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Kc(t,e){var n=e.checked;return tt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Mm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=zi(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Lg(t,e){e=e.checked,e!=null&&Bh(t,"checked",e,!1)}function $c(t,e){Lg(t,e);var n=zi(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Qc(t,e.type,n):e.hasOwnProperty("defaultValue")&&Qc(t,e.type,zi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Em(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Qc(t,e,n){(e!=="number"||el(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var sa=Array.isArray;function $r(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+zi(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function eh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ce(91));return tt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function wm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ce(92));if(sa(n)){if(1<n.length)throw Error(ce(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:zi(n)}}function Ig(t,e){var n=zi(e.value),i=zi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Tm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Ng(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function th(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Ng(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ao,Dg=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ao=Ao||document.createElement("div"),Ao.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ao.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ya(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var la={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Mx=["Webkit","ms","Moz","O"];Object.keys(la).forEach(function(t){Mx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),la[e]=la[t]})});function Ug(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||la.hasOwnProperty(t)&&la[t]?(""+e).trim():e+"px"}function Og(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Ug(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Ex=tt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function nh(t,e){if(e){if(Ex[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ce(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ce(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ce(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ce(62))}}function ih(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rh=null;function Wh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var sh=null,Qr=null,es=null;function bm(t){if(t=Oa(t)){if(typeof sh!="function")throw Error(ce(280));var e=t.stateNode;e&&(e=Cl(e),sh(t.stateNode,t.type,e))}}function Fg(t){Qr?es?es.push(t):es=[t]:Qr=t}function zg(){if(Qr){var t=Qr,e=es;if(es=Qr=null,bm(t),e)for(t=0;t<e.length;t++)bm(e[t])}}function kg(t,e){return t(e)}function Bg(){}var Ac=!1;function Hg(t,e,n){if(Ac)return t(e,n);Ac=!0;try{return kg(t,e,n)}finally{Ac=!1,(Qr!==null||es!==null)&&(Bg(),zg())}}function _a(t,e){var n=t.stateNode;if(n===null)return null;var i=Cl(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ce(231,e,typeof n));return n}var ah=!1;if(ri)try{zr={},Object.defineProperty(zr,"passive",{get:function(){ah=!0}}),window.addEventListener("test",zr,zr),window.removeEventListener("test",zr,zr)}catch{ah=!1}var zr;function wx(t,e,n,i,r,s,a,o,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var ua=!1,tl=null,nl=!1,oh=null,Tx={onError:function(t){ua=!0,tl=t}};function bx(t,e,n,i,r,s,a,o,l){ua=!1,tl=null,wx.apply(Tx,arguments)}function Ax(t,e,n,i,r,s,a,o,l){if(bx.apply(this,arguments),ua){if(ua){var u=tl;ua=!1,tl=null}else throw Error(ce(198));nl||(nl=!0,oh=u)}}function xr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Vg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Am(t){if(xr(t)!==t)throw Error(ce(188))}function Cx(t){var e=t.alternate;if(!e){if(e=xr(t),e===null)throw Error(ce(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Am(r),t;if(s===i)return Am(r),e;s=s.sibling}throw Error(ce(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(ce(189))}}if(n.alternate!==i)throw Error(ce(190))}if(n.tag!==3)throw Error(ce(188));return n.stateNode.current===n?t:e}function Gg(t){return t=Cx(t),t!==null?Wg(t):null}function Wg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Wg(t);if(e!==null)return e;t=t.sibling}return null}var jg=tn.unstable_scheduleCallback,Cm=tn.unstable_cancelCallback,Rx=tn.unstable_shouldYield,Px=tn.unstable_requestPaint,st=tn.unstable_now,Lx=tn.unstable_getCurrentPriorityLevel,jh=tn.unstable_ImmediatePriority,Xg=tn.unstable_UserBlockingPriority,il=tn.unstable_NormalPriority,Ix=tn.unstable_LowPriority,Yg=tn.unstable_IdlePriority,wl=null,Gn=null;function Nx(t){if(Gn&&typeof Gn.onCommitFiberRoot=="function")try{Gn.onCommitFiberRoot(wl,t,void 0,(t.current.flags&128)===128)}catch{}}var Pn=Math.clz32?Math.clz32:Ox,Dx=Math.log,Ux=Math.LN2;function Ox(t){return t>>>=0,t===0?32:31-(Dx(t)/Ux|0)|0}var Co=64,Ro=4194304;function aa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function rl(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=aa(o):(s&=a,s!==0&&(i=aa(s)))}else a=n&~r,a!==0?i=aa(a):s!==0&&(i=aa(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Pn(e),r=1<<n,i|=t[n],e&=~r;return i}function Fx(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function zx(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Pn(s),o=1<<a,l=r[a];l===-1?((o&n)===0||(o&i)!==0)&&(r[a]=Fx(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function lh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function qg(){var t=Co;return Co<<=1,(Co&4194240)===0&&(Co=64),t}function Cc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Da(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Pn(e),t[e]=n}function kx(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Pn(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Xh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Pn(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var He=0;function Zg(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var Jg,Yh,Kg,$g,Qg,uh=!1,Po=[],Pi=null,Li=null,Ii=null,xa=new Map,Sa=new Map,bi=[],Bx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rm(t,e){switch(t){case"focusin":case"focusout":Pi=null;break;case"dragenter":case"dragleave":Li=null;break;case"mouseover":case"mouseout":Ii=null;break;case"pointerover":case"pointerout":xa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sa.delete(e.pointerId)}}function Ks(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Oa(e),e!==null&&Yh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Hx(t,e,n,i,r){switch(e){case"focusin":return Pi=Ks(Pi,t,e,n,i,r),!0;case"dragenter":return Li=Ks(Li,t,e,n,i,r),!0;case"mouseover":return Ii=Ks(Ii,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return xa.set(s,Ks(xa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Sa.set(s,Ks(Sa.get(s)||null,t,e,n,i,r)),!0}return!1}function e0(t){var e=ur(t.target);if(e!==null){var n=xr(e);if(n!==null){if(e=n.tag,e===13){if(e=Vg(n),e!==null){t.blockedOn=e,Qg(t.priority,function(){Kg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wo(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ch(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);rh=i,n.target.dispatchEvent(i),rh=null}else return e=Oa(n),e!==null&&Yh(e),t.blockedOn=n,!1;e.shift()}return!0}function Pm(t,e,n){Wo(t)&&n.delete(e)}function Vx(){uh=!1,Pi!==null&&Wo(Pi)&&(Pi=null),Li!==null&&Wo(Li)&&(Li=null),Ii!==null&&Wo(Ii)&&(Ii=null),xa.forEach(Pm),Sa.forEach(Pm)}function $s(t,e){t.blockedOn===e&&(t.blockedOn=null,uh||(uh=!0,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,Vx)))}function Ma(t){function e(r){return $s(r,t)}if(0<Po.length){$s(Po[0],t);for(var n=1;n<Po.length;n++){var i=Po[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Pi!==null&&$s(Pi,t),Li!==null&&$s(Li,t),Ii!==null&&$s(Ii,t),xa.forEach(e),Sa.forEach(e),n=0;n<bi.length;n++)i=bi[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<bi.length&&(n=bi[0],n.blockedOn===null);)e0(n),n.blockedOn===null&&bi.shift()}var ts=li.ReactCurrentBatchConfig,sl=!0;function Gx(t,e,n,i){var r=He,s=ts.transition;ts.transition=null;try{He=1,qh(t,e,n,i)}finally{He=r,ts.transition=s}}function Wx(t,e,n,i){var r=He,s=ts.transition;ts.transition=null;try{He=4,qh(t,e,n,i)}finally{He=r,ts.transition=s}}function qh(t,e,n,i){if(sl){var r=ch(t,e,n,i);if(r===null)Uc(t,e,i,al,n),Rm(t,i);else if(Hx(r,t,e,n,i))i.stopPropagation();else if(Rm(t,i),e&4&&-1<Bx.indexOf(t)){for(;r!==null;){var s=Oa(r);if(s!==null&&Jg(s),s=ch(t,e,n,i),s===null&&Uc(t,e,i,al,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Uc(t,e,i,null,n)}}var al=null;function ch(t,e,n,i){if(al=null,t=Wh(i),t=ur(t),t!==null)if(e=xr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Vg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return al=t,null}function t0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Lx()){case jh:return 1;case Xg:return 4;case il:case Ix:return 16;case Yg:return 536870912;default:return 16}default:return 16}}var Ci=null,Zh=null,jo=null;function n0(){if(jo)return jo;var t,e=Zh,n=e.length,i,r="value"in Ci?Ci.value:Ci.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return jo=r.slice(t,1<i?1-i:void 0)}function Xo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Lo(){return!0}function Lm(){return!1}function nn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Lo:Lm,this.isPropagationStopped=Lm,this}return tt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Lo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Lo)},persist:function(){},isPersistent:Lo}),e}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Jh=nn(hs),Ua=tt({},hs,{view:0,detail:0}),jx=nn(Ua),Rc,Pc,Qs,Tl=tt({},Ua,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Qs&&(Qs&&t.type==="mousemove"?(Rc=t.screenX-Qs.screenX,Pc=t.screenY-Qs.screenY):Pc=Rc=0,Qs=t),Rc)},movementY:function(t){return"movementY"in t?t.movementY:Pc}}),Im=nn(Tl),Xx=tt({},Tl,{dataTransfer:0}),Yx=nn(Xx),qx=tt({},Ua,{relatedTarget:0}),Lc=nn(qx),Zx=tt({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),Jx=nn(Zx),Kx=tt({},hs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$x=nn(Kx),Qx=tt({},hs,{data:0}),Nm=nn(Qx),e1={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},t1={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},n1={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function i1(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=n1[t])?!!e[t]:!1}function Kh(){return i1}var r1=tt({},Ua,{key:function(t){if(t.key){var e=e1[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Xo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?t1[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kh,charCode:function(t){return t.type==="keypress"?Xo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Xo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),s1=nn(r1),a1=tt({},Tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dm=nn(a1),o1=tt({},Ua,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kh}),l1=nn(o1),u1=tt({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),c1=nn(u1),h1=tt({},Tl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),d1=nn(h1),p1=[9,13,27,32],$h=ri&&"CompositionEvent"in window,ca=null;ri&&"documentMode"in document&&(ca=document.documentMode);var f1=ri&&"TextEvent"in window&&!ca,i0=ri&&(!$h||ca&&8<ca&&11>=ca),Um=" ",Om=!1;function r0(t,e){switch(t){case"keyup":return p1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function s0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vr=!1;function m1(t,e){switch(t){case"compositionend":return s0(e);case"keypress":return e.which!==32?null:(Om=!0,Um);case"textInput":return t=e.data,t===Um&&Om?null:t;default:return null}}function g1(t,e){if(Vr)return t==="compositionend"||!$h&&r0(t,e)?(t=n0(),jo=Zh=Ci=null,Vr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return i0&&e.locale!=="ko"?null:e.data;default:return null}}var v1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!v1[t.type]:e==="textarea"}function a0(t,e,n,i){Fg(i),e=ol(e,"onChange"),0<e.length&&(n=new Jh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ha=null,Ea=null;function y1(t){v0(t,0)}function bl(t){var e=jr(t);if(Pg(e))return t}function _1(t,e){if(t==="change")return e}var o0=!1;ri&&(ri?(No="oninput"in document,No||(Ic=document.createElement("div"),Ic.setAttribute("oninput","return;"),No=typeof Ic.oninput=="function"),Io=No):Io=!1,o0=Io&&(!document.documentMode||9<document.documentMode));var Io,No,Ic;function zm(){ha&&(ha.detachEvent("onpropertychange",l0),Ea=ha=null)}function l0(t){if(t.propertyName==="value"&&bl(Ea)){var e=[];a0(e,Ea,t,Wh(t)),Hg(y1,e)}}function x1(t,e,n){t==="focusin"?(zm(),ha=e,Ea=n,ha.attachEvent("onpropertychange",l0)):t==="focusout"&&zm()}function S1(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return bl(Ea)}function M1(t,e){if(t==="click")return bl(e)}function E1(t,e){if(t==="input"||t==="change")return bl(e)}function w1(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var In=typeof Object.is=="function"?Object.is:w1;function wa(t,e){if(In(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Xc.call(e,r)||!In(t[r],e[r]))return!1}return!0}function km(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Bm(t,e){var n=km(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=km(n)}}function u0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?u0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function c0(){for(var t=window,e=el();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=el(t.document)}return e}function Qh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function T1(t){var e=c0(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&u0(n.ownerDocument.documentElement,n)){if(i!==null&&Qh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Bm(n,s);var a=Bm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var b1=ri&&"documentMode"in document&&11>=document.documentMode,Gr=null,hh=null,da=null,dh=!1;function Hm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;dh||Gr==null||Gr!==el(i)||(i=Gr,"selectionStart"in i&&Qh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),da&&wa(da,i)||(da=i,i=ol(hh,"onSelect"),0<i.length&&(e=new Jh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Gr)))}function Do(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Wr={animationend:Do("Animation","AnimationEnd"),animationiteration:Do("Animation","AnimationIteration"),animationstart:Do("Animation","AnimationStart"),transitionend:Do("Transition","TransitionEnd")},Nc={},h0={};ri&&(h0=document.createElement("div").style,"AnimationEvent"in window||(delete Wr.animationend.animation,delete Wr.animationiteration.animation,delete Wr.animationstart.animation),"TransitionEvent"in window||delete Wr.transitionend.transition);function Al(t){if(Nc[t])return Nc[t];if(!Wr[t])return t;var e=Wr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in h0)return Nc[t]=e[n];return t}var d0=Al("animationend"),p0=Al("animationiteration"),f0=Al("animationstart"),m0=Al("transitionend"),g0=new Map,Vm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Bi(t,e){g0.set(t,e),_r(e,[t])}for(Uo=0;Uo<Vm.length;Uo++)Oo=Vm[Uo],Gm=Oo.toLowerCase(),Wm=Oo[0].toUpperCase()+Oo.slice(1),Bi(Gm,"on"+Wm);var Oo,Gm,Wm,Uo;Bi(d0,"onAnimationEnd");Bi(p0,"onAnimationIteration");Bi(f0,"onAnimationStart");Bi("dblclick","onDoubleClick");Bi("focusin","onFocus");Bi("focusout","onBlur");Bi(m0,"onTransitionEnd");rs("onMouseEnter",["mouseout","mouseover"]);rs("onMouseLeave",["mouseout","mouseover"]);rs("onPointerEnter",["pointerout","pointerover"]);rs("onPointerLeave",["pointerout","pointerover"]);_r("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));_r("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));_r("onBeforeInput",["compositionend","keypress","textInput","paste"]);_r("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));_r("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));_r("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),A1=new Set("cancel close invalid load scroll toggle".split(" ").concat(oa));function jm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Ax(i,e,void 0,t),t.currentTarget=null}function v0(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;jm(r,o,u),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;jm(r,o,u),s=l}}}if(nl)throw t=oh,nl=!1,oh=null,t}function Xe(t,e){var n=e[vh];n===void 0&&(n=e[vh]=new Set);var i=t+"__bubble";n.has(i)||(y0(e,t,2,!1),n.add(i))}function Dc(t,e,n){var i=0;e&&(i|=4),y0(n,t,i,e)}var Fo="_reactListening"+Math.random().toString(36).slice(2);function Ta(t){if(!t[Fo]){t[Fo]=!0,Tg.forEach(function(n){n!=="selectionchange"&&(A1.has(n)||Dc(n,!1,t),Dc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Fo]||(e[Fo]=!0,Dc("selectionchange",!1,e))}}function y0(t,e,n,i){switch(t0(e)){case 1:var r=Gx;break;case 4:r=Wx;break;default:r=qh}n=r.bind(null,e,n,t),r=void 0,!ah||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Uc(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ur(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Hg(function(){var u=s,c=Wh(n),h=[];e:{var d=g0.get(t);if(d!==void 0){var f=Jh,v=t;switch(t){case"keypress":if(Xo(n)===0)break e;case"keydown":case"keyup":f=s1;break;case"focusin":v="focus",f=Lc;break;case"focusout":v="blur",f=Lc;break;case"beforeblur":case"afterblur":f=Lc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Yx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=l1;break;case d0:case p0:case f0:f=Jx;break;case m0:f=c1;break;case"scroll":f=jx;break;case"wheel":f=d1;break;case"copy":case"cut":case"paste":f=$x;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Dm}var _=(e&4)!==0,g=!_&&t==="scroll",y=_?d!==null?d+"Capture":null:d;_=[];for(var p=u,m;p!==null;){m=p;var S=m.stateNode;if(m.tag===5&&S!==null&&(m=S,y!==null&&(S=_a(p,y),S!=null&&_.push(ba(p,S,m)))),g)break;p=p.return}0<_.length&&(d=new f(d,v,null,n,c),h.push({event:d,listeners:_}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",d&&n!==rh&&(v=n.relatedTarget||n.fromElement)&&(ur(v)||v[si]))break e;if((f||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,f?(v=n.relatedTarget||n.toElement,f=u,v=v?ur(v):null,v!==null&&(g=xr(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(f=null,v=u),f!==v)){if(_=Im,S="onMouseLeave",y="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(_=Dm,S="onPointerLeave",y="onPointerEnter",p="pointer"),g=f==null?d:jr(f),m=v==null?d:jr(v),d=new _(S,p+"leave",f,n,c),d.target=g,d.relatedTarget=m,S=null,ur(c)===u&&(_=new _(y,p+"enter",v,n,c),_.target=m,_.relatedTarget=g,S=_),g=S,f&&v)t:{for(_=f,y=v,p=0,m=_;m;m=kr(m))p++;for(m=0,S=y;S;S=kr(S))m++;for(;0<p-m;)_=kr(_),p--;for(;0<m-p;)y=kr(y),m--;for(;p--;){if(_===y||y!==null&&_===y.alternate)break t;_=kr(_),y=kr(y)}_=null}else _=null;f!==null&&Xm(h,d,f,_,!1),v!==null&&g!==null&&Xm(h,g,v,_,!0)}}e:{if(d=u?jr(u):window,f=d.nodeName&&d.nodeName.toLowerCase(),f==="select"||f==="input"&&d.type==="file")var w=_1;else if(Fm(d))if(o0)w=E1;else{w=S1;var x=x1}else(f=d.nodeName)&&f.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=M1);if(w&&(w=w(t,u))){a0(h,w,n,c);break e}x&&x(t,d,u),t==="focusout"&&(x=d._wrapperState)&&x.controlled&&d.type==="number"&&Qc(d,"number",d.value)}switch(x=u?jr(u):window,t){case"focusin":(Fm(x)||x.contentEditable==="true")&&(Gr=x,hh=u,da=null);break;case"focusout":da=hh=Gr=null;break;case"mousedown":dh=!0;break;case"contextmenu":case"mouseup":case"dragend":dh=!1,Hm(h,n,c);break;case"selectionchange":if(b1)break;case"keydown":case"keyup":Hm(h,n,c)}var M;if($h)e:{switch(t){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else Vr?r0(t,n)&&(L="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(i0&&n.locale!=="ko"&&(Vr||L!=="onCompositionStart"?L==="onCompositionEnd"&&Vr&&(M=n0()):(Ci=c,Zh="value"in Ci?Ci.value:Ci.textContent,Vr=!0)),x=ol(u,L),0<x.length&&(L=new Nm(L,t,null,n,c),h.push({event:L,listeners:x}),M?L.data=M:(M=s0(n),M!==null&&(L.data=M)))),(M=f1?m1(t,n):g1(t,n))&&(u=ol(u,"onBeforeInput"),0<u.length&&(c=new Nm("onBeforeInput","beforeinput",null,n,c),h.push({event:c,listeners:u}),c.data=M))}v0(h,e)})}function ba(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ol(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=_a(t,n),s!=null&&i.unshift(ba(t,s,r)),s=_a(t,e),s!=null&&i.push(ba(t,s,r))),t=t.return}return i}function kr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Xm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&u!==null&&(o=u,r?(l=_a(n,s),l!=null&&a.unshift(ba(n,l,o))):r||(l=_a(n,s),l!=null&&a.push(ba(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var C1=/\r\n?/g,R1=/\u0000|\uFFFD/g;function Ym(t){return(typeof t=="string"?t:""+t).replace(C1,`
`).replace(R1,"")}function zo(t,e,n){if(e=Ym(e),Ym(t)!==e&&n)throw Error(ce(425))}function ll(){}var ph=null,fh=null;function mh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gh=typeof setTimeout=="function"?setTimeout:void 0,P1=typeof clearTimeout=="function"?clearTimeout:void 0,qm=typeof Promise=="function"?Promise:void 0,L1=typeof queueMicrotask=="function"?queueMicrotask:typeof qm<"u"?function(t){return qm.resolve(null).then(t).catch(I1)}:gh;function I1(t){setTimeout(function(){throw t})}function Oc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ma(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ma(e)}function Ni(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Zm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ds=Math.random().toString(36).slice(2),Vn="__reactFiber$"+ds,Aa="__reactProps$"+ds,si="__reactContainer$"+ds,vh="__reactEvents$"+ds,N1="__reactListeners$"+ds,D1="__reactHandles$"+ds;function ur(t){var e=t[Vn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[si]||n[Vn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Zm(t);t!==null;){if(n=t[Vn])return n;t=Zm(t)}return e}t=n,n=t.parentNode}return null}function Oa(t){return t=t[Vn]||t[si],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function jr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ce(33))}function Cl(t){return t[Aa]||null}var yh=[],Xr=-1;function Hi(t){return{current:t}}function Ye(t){0>Xr||(t.current=yh[Xr],yh[Xr]=null,Xr--)}function We(t,e){Xr++,yh[Xr]=t.current,t.current=e}var ki={},Lt=Hi(ki),Xt=Hi(!1),fr=ki;function ss(t,e){var n=t.type.contextTypes;if(!n)return ki;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Yt(t){return t=t.childContextTypes,t!=null}function ul(){Ye(Xt),Ye(Lt)}function Jm(t,e,n){if(Lt.current!==ki)throw Error(ce(168));We(Lt,e),We(Xt,n)}function _0(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ce(108,xx(t)||"Unknown",r));return tt({},n,i)}function cl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ki,fr=Lt.current,We(Lt,t),We(Xt,Xt.current),!0}function Km(t,e,n){var i=t.stateNode;if(!i)throw Error(ce(169));n?(t=_0(t,e,fr),i.__reactInternalMemoizedMergedChildContext=t,Ye(Xt),Ye(Lt),We(Lt,t)):Ye(Xt),We(Xt,n)}var ei=null,Rl=!1,Fc=!1;function x0(t){ei===null?ei=[t]:ei.push(t)}function U1(t){Rl=!0,x0(t)}function Vi(){if(!Fc&&ei!==null){Fc=!0;var t=0,e=He;try{var n=ei;for(He=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ei=null,Rl=!1}catch(r){throw ei!==null&&(ei=ei.slice(t+1)),jg(jh,Vi),r}finally{He=e,Fc=!1}}return null}var Yr=[],qr=0,hl=null,dl=0,fn=[],mn=0,mr=null,ti=1,ni="";function or(t,e){Yr[qr++]=dl,Yr[qr++]=hl,hl=t,dl=e}function S0(t,e,n){fn[mn++]=ti,fn[mn++]=ni,fn[mn++]=mr,mr=t;var i=ti;t=ni;var r=32-Pn(i)-1;i&=~(1<<r),n+=1;var s=32-Pn(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,ti=1<<32-Pn(e)+r|n<<r|i,ni=s+t}else ti=1<<s|n<<r|i,ni=t}function ed(t){t.return!==null&&(or(t,1),S0(t,1,0))}function td(t){for(;t===hl;)hl=Yr[--qr],Yr[qr]=null,dl=Yr[--qr],Yr[qr]=null;for(;t===mr;)mr=fn[--mn],fn[mn]=null,ni=fn[--mn],fn[mn]=null,ti=fn[--mn],fn[mn]=null}var en=null,Qt=null,Ze=!1,Rn=null;function M0(t,e){var n=gn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function $m(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,en=t,Qt=Ni(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,en=t,Qt=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=mr!==null?{id:ti,overflow:ni}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=gn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,en=t,Qt=null,!0):!1;default:return!1}}function _h(t){return(t.mode&1)!==0&&(t.flags&128)===0}function xh(t){if(Ze){var e=Qt;if(e){var n=e;if(!$m(t,e)){if(_h(t))throw Error(ce(418));e=Ni(n.nextSibling);var i=en;e&&$m(t,e)?M0(i,n):(t.flags=t.flags&-4097|2,Ze=!1,en=t)}}else{if(_h(t))throw Error(ce(418));t.flags=t.flags&-4097|2,Ze=!1,en=t}}}function Qm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;en=t}function ko(t){if(t!==en)return!1;if(!Ze)return Qm(t),Ze=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!mh(t.type,t.memoizedProps)),e&&(e=Qt)){if(_h(t))throw E0(),Error(ce(418));for(;e;)M0(t,e),e=Ni(e.nextSibling)}if(Qm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ce(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Qt=Ni(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Qt=null}}else Qt=en?Ni(t.stateNode.nextSibling):null;return!0}function E0(){for(var t=Qt;t;)t=Ni(t.nextSibling)}function as(){Qt=en=null,Ze=!1}function nd(t){Rn===null?Rn=[t]:Rn.push(t)}var O1=li.ReactCurrentBatchConfig;function ea(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ce(309));var i=n.stateNode}if(!i)throw Error(ce(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(ce(284));if(!n._owner)throw Error(ce(290,t))}return t}function Bo(t,e){throw t=Object.prototype.toString.call(e),Error(ce(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function eg(t){var e=t._init;return e(t._payload)}function w0(t){function e(y,p){if(t){var m=y.deletions;m===null?(y.deletions=[p],y.flags|=16):m.push(p)}}function n(y,p){if(!t)return null;for(;p!==null;)e(y,p),p=p.sibling;return null}function i(y,p){for(y=new Map;p!==null;)p.key!==null?y.set(p.key,p):y.set(p.index,p),p=p.sibling;return y}function r(y,p){return y=Fi(y,p),y.index=0,y.sibling=null,y}function s(y,p,m){return y.index=m,t?(m=y.alternate,m!==null?(m=m.index,m<p?(y.flags|=2,p):m):(y.flags|=2,p)):(y.flags|=1048576,p)}function a(y){return t&&y.alternate===null&&(y.flags|=2),y}function o(y,p,m,S){return p===null||p.tag!==6?(p=Wc(m,y.mode,S),p.return=y,p):(p=r(p,m),p.return=y,p)}function l(y,p,m,S){var w=m.type;return w===Hr?c(y,p,m.props.children,S,m.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===wi&&eg(w)===p.type)?(S=r(p,m.props),S.ref=ea(y,p,m),S.return=y,S):(S=Qo(m.type,m.key,m.props,null,y.mode,S),S.ref=ea(y,p,m),S.return=y,S)}function u(y,p,m,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==m.containerInfo||p.stateNode.implementation!==m.implementation?(p=jc(m,y.mode,S),p.return=y,p):(p=r(p,m.children||[]),p.return=y,p)}function c(y,p,m,S,w){return p===null||p.tag!==7?(p=pr(m,y.mode,S,w),p.return=y,p):(p=r(p,m),p.return=y,p)}function h(y,p,m){if(typeof p=="string"&&p!==""||typeof p=="number")return p=Wc(""+p,y.mode,m),p.return=y,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case To:return m=Qo(p.type,p.key,p.props,null,y.mode,m),m.ref=ea(y,null,p),m.return=y,m;case Br:return p=jc(p,y.mode,m),p.return=y,p;case wi:var S=p._init;return h(y,S(p._payload),m)}if(sa(p)||Js(p))return p=pr(p,y.mode,m,null),p.return=y,p;Bo(y,p)}return null}function d(y,p,m,S){var w=p!==null?p.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return w!==null?null:o(y,p,""+m,S);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case To:return m.key===w?l(y,p,m,S):null;case Br:return m.key===w?u(y,p,m,S):null;case wi:return w=m._init,d(y,p,w(m._payload),S)}if(sa(m)||Js(m))return w!==null?null:c(y,p,m,S,null);Bo(y,m)}return null}function f(y,p,m,S,w){if(typeof S=="string"&&S!==""||typeof S=="number")return y=y.get(m)||null,o(p,y,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case To:return y=y.get(S.key===null?m:S.key)||null,l(p,y,S,w);case Br:return y=y.get(S.key===null?m:S.key)||null,u(p,y,S,w);case wi:var x=S._init;return f(y,p,m,x(S._payload),w)}if(sa(S)||Js(S))return y=y.get(m)||null,c(p,y,S,w,null);Bo(p,S)}return null}function v(y,p,m,S){for(var w=null,x=null,M=p,L=p=0,N=null;M!==null&&L<m.length;L++){M.index>L?(N=M,M=null):N=M.sibling;var U=d(y,M,m[L],S);if(U===null){M===null&&(M=N);break}t&&M&&U.alternate===null&&e(y,M),p=s(U,p,L),x===null?w=U:x.sibling=U,x=U,M=N}if(L===m.length)return n(y,M),Ze&&or(y,L),w;if(M===null){for(;L<m.length;L++)M=h(y,m[L],S),M!==null&&(p=s(M,p,L),x===null?w=M:x.sibling=M,x=M);return Ze&&or(y,L),w}for(M=i(y,M);L<m.length;L++)N=f(M,y,L,m[L],S),N!==null&&(t&&N.alternate!==null&&M.delete(N.key===null?L:N.key),p=s(N,p,L),x===null?w=N:x.sibling=N,x=N);return t&&M.forEach(function(q){return e(y,q)}),Ze&&or(y,L),w}function _(y,p,m,S){var w=Js(m);if(typeof w!="function")throw Error(ce(150));if(m=w.call(m),m==null)throw Error(ce(151));for(var x=w=null,M=p,L=p=0,N=null,U=m.next();M!==null&&!U.done;L++,U=m.next()){M.index>L?(N=M,M=null):N=M.sibling;var q=d(y,M,U.value,S);if(q===null){M===null&&(M=N);break}t&&M&&q.alternate===null&&e(y,M),p=s(q,p,L),x===null?w=q:x.sibling=q,x=q,M=N}if(U.done)return n(y,M),Ze&&or(y,L),w;if(M===null){for(;!U.done;L++,U=m.next())U=h(y,U.value,S),U!==null&&(p=s(U,p,L),x===null?w=U:x.sibling=U,x=U);return Ze&&or(y,L),w}for(M=i(y,M);!U.done;L++,U=m.next())U=f(M,y,L,U.value,S),U!==null&&(t&&U.alternate!==null&&M.delete(U.key===null?L:U.key),p=s(U,p,L),x===null?w=U:x.sibling=U,x=U);return t&&M.forEach(function(P){return e(y,P)}),Ze&&or(y,L),w}function g(y,p,m,S){if(typeof m=="object"&&m!==null&&m.type===Hr&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case To:e:{for(var w=m.key,x=p;x!==null;){if(x.key===w){if(w=m.type,w===Hr){if(x.tag===7){n(y,x.sibling),p=r(x,m.props.children),p.return=y,y=p;break e}}else if(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===wi&&eg(w)===x.type){n(y,x.sibling),p=r(x,m.props),p.ref=ea(y,x,m),p.return=y,y=p;break e}n(y,x);break}else e(y,x);x=x.sibling}m.type===Hr?(p=pr(m.props.children,y.mode,S,m.key),p.return=y,y=p):(S=Qo(m.type,m.key,m.props,null,y.mode,S),S.ref=ea(y,p,m),S.return=y,y=S)}return a(y);case Br:e:{for(x=m.key;p!==null;){if(p.key===x)if(p.tag===4&&p.stateNode.containerInfo===m.containerInfo&&p.stateNode.implementation===m.implementation){n(y,p.sibling),p=r(p,m.children||[]),p.return=y,y=p;break e}else{n(y,p);break}else e(y,p);p=p.sibling}p=jc(m,y.mode,S),p.return=y,y=p}return a(y);case wi:return x=m._init,g(y,p,x(m._payload),S)}if(sa(m))return v(y,p,m,S);if(Js(m))return _(y,p,m,S);Bo(y,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,p!==null&&p.tag===6?(n(y,p.sibling),p=r(p,m),p.return=y,y=p):(n(y,p),p=Wc(m,y.mode,S),p.return=y,y=p),a(y)):n(y,p)}return g}var os=w0(!0),T0=w0(!1),pl=Hi(null),fl=null,Zr=null,id=null;function rd(){id=Zr=fl=null}function sd(t){var e=pl.current;Ye(pl),t._currentValue=e}function Sh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ns(t,e){fl=t,id=Zr=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(jt=!0),t.firstContext=null)}function yn(t){var e=t._currentValue;if(id!==t)if(t={context:t,memoizedValue:e,next:null},Zr===null){if(fl===null)throw Error(ce(308));Zr=t,fl.dependencies={lanes:0,firstContext:t}}else Zr=Zr.next=t;return e}var cr=null;function ad(t){cr===null?cr=[t]:cr.push(t)}function b0(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,ad(e)):(n.next=r.next,r.next=n),e.interleaved=n,ai(t,i)}function ai(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ti=!1;function od(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function A0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ii(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Di(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(ke&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,ai(t,n)}return r=i.interleaved,r===null?(e.next=e,ad(i)):(e.next=r.next,r.next=e),i.interleaved=e,ai(t,n)}function Yo(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Xh(t,n)}}function tg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ml(t,e,n,i){var r=t.updateQueue;Ti=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?s=u:a.next=u,a=l;var c=t.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,c=u=l=null,o=s;do{var d=o.lane,f=o.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=t,_=o;switch(d=e,f=n,_.tag){case 1:if(v=_.payload,typeof v=="function"){h=v.call(f,h,d);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=_.payload,d=typeof v=="function"?v.call(f,h,d):v,d==null)break e;h=tt({},h,d);break e;case 2:Ti=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else f={eventTime:f,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=f,l=h):c=c.next=f,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=h),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);vr|=a,t.lanes=a,t.memoizedState=h}}function ng(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(ce(191,r));r.call(i)}}}var Fa={},Wn=Hi(Fa),Ca=Hi(Fa),Ra=Hi(Fa);function hr(t){if(t===Fa)throw Error(ce(174));return t}function ld(t,e){switch(We(Ra,e),We(Ca,t),We(Wn,Fa),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:th(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=th(e,t)}Ye(Wn),We(Wn,e)}function ls(){Ye(Wn),Ye(Ca),Ye(Ra)}function C0(t){hr(Ra.current);var e=hr(Wn.current),n=th(e,t.type);e!==n&&(We(Ca,t),We(Wn,n))}function ud(t){Ca.current===t&&(Ye(Wn),Ye(Ca))}var Qe=Hi(0);function gl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var zc=[];function cd(){for(var t=0;t<zc.length;t++)zc[t]._workInProgressVersionPrimary=null;zc.length=0}var qo=li.ReactCurrentDispatcher,kc=li.ReactCurrentBatchConfig,gr=0,et=null,ct=null,mt=null,vl=!1,pa=!1,Pa=0,F1=0;function Ct(){throw Error(ce(321))}function hd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!In(t[n],e[n]))return!1;return!0}function dd(t,e,n,i,r,s){if(gr=s,et=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,qo.current=t===null||t.memoizedState===null?H1:V1,t=n(i,r),pa){s=0;do{if(pa=!1,Pa=0,25<=s)throw Error(ce(301));s+=1,mt=ct=null,e.updateQueue=null,qo.current=G1,t=n(i,r)}while(pa)}if(qo.current=yl,e=ct!==null&&ct.next!==null,gr=0,mt=ct=et=null,vl=!1,e)throw Error(ce(300));return t}function pd(){var t=Pa!==0;return Pa=0,t}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return mt===null?et.memoizedState=mt=t:mt=mt.next=t,mt}function _n(){if(ct===null){var t=et.alternate;t=t!==null?t.memoizedState:null}else t=ct.next;var e=mt===null?et.memoizedState:mt.next;if(e!==null)mt=e,ct=t;else{if(t===null)throw Error(ce(310));ct=t,t={memoizedState:ct.memoizedState,baseState:ct.baseState,baseQueue:ct.baseQueue,queue:ct.queue,next:null},mt===null?et.memoizedState=mt=t:mt=mt.next=t}return mt}function La(t,e){return typeof e=="function"?e(t):e}function Bc(t){var e=_n(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=ct,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,u=s;do{var c=u.lane;if((gr&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var h={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,et.lanes|=c,vr|=c}u=u.next}while(u!==null&&u!==s);l===null?a=i:l.next=o,In(i,e.memoizedState)||(jt=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,et.lanes|=s,vr|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Hc(t){var e=_n(),n=e.queue;if(n===null)throw Error(ce(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);In(s,e.memoizedState)||(jt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function R0(){}function P0(t,e){var n=et,i=_n(),r=e(),s=!In(i.memoizedState,r);if(s&&(i.memoizedState=r,jt=!0),i=i.queue,fd(N0.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||mt!==null&&mt.memoizedState.tag&1){if(n.flags|=2048,Ia(9,I0.bind(null,n,i,r,e),void 0,null),gt===null)throw Error(ce(349));(gr&30)!==0||L0(n,e,r)}return r}function L0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=et.updateQueue,e===null?(e={lastEffect:null,stores:null},et.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function I0(t,e,n,i){e.value=n,e.getSnapshot=i,D0(e)&&U0(t)}function N0(t,e,n){return n(function(){D0(e)&&U0(t)})}function D0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!In(t,n)}catch{return!0}}function U0(t){var e=ai(t,1);e!==null&&Ln(e,t,1,-1)}function ig(t){var e=Hn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:La,lastRenderedState:t},e.queue=t,t=t.dispatch=B1.bind(null,et,t),[e.memoizedState,t]}function Ia(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=et.updateQueue,e===null?(e={lastEffect:null,stores:null},et.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function O0(){return _n().memoizedState}function Zo(t,e,n,i){var r=Hn();et.flags|=t,r.memoizedState=Ia(1|e,n,void 0,i===void 0?null:i)}function Pl(t,e,n,i){var r=_n();i=i===void 0?null:i;var s=void 0;if(ct!==null){var a=ct.memoizedState;if(s=a.destroy,i!==null&&hd(i,a.deps)){r.memoizedState=Ia(e,n,s,i);return}}et.flags|=t,r.memoizedState=Ia(1|e,n,s,i)}function rg(t,e){return Zo(8390656,8,t,e)}function fd(t,e){return Pl(2048,8,t,e)}function F0(t,e){return Pl(4,2,t,e)}function z0(t,e){return Pl(4,4,t,e)}function k0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function B0(t,e,n){return n=n!=null?n.concat([t]):null,Pl(4,4,k0.bind(null,e,t),n)}function md(){}function H0(t,e){var n=_n();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&hd(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function V0(t,e){var n=_n();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&hd(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function G0(t,e,n){return(gr&21)===0?(t.baseState&&(t.baseState=!1,jt=!0),t.memoizedState=n):(In(n,e)||(n=qg(),et.lanes|=n,vr|=n,t.baseState=!0),e)}function z1(t,e){var n=He;He=n!==0&&4>n?n:4,t(!0);var i=kc.transition;kc.transition={};try{t(!1),e()}finally{He=n,kc.transition=i}}function W0(){return _n().memoizedState}function k1(t,e,n){var i=Oi(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},j0(t))X0(e,n);else if(n=b0(t,e,n,i),n!==null){var r=zt();Ln(n,t,i,r),Y0(n,e,i)}}function B1(t,e,n){var i=Oi(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(j0(t))X0(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,In(o,a)){var l=e.interleaved;l===null?(r.next=r,ad(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=b0(t,e,r,i),n!==null&&(r=zt(),Ln(n,t,i,r),Y0(n,e,i))}}function j0(t){var e=t.alternate;return t===et||e!==null&&e===et}function X0(t,e){pa=vl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Y0(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Xh(t,n)}}var yl={readContext:yn,useCallback:Ct,useContext:Ct,useEffect:Ct,useImperativeHandle:Ct,useInsertionEffect:Ct,useLayoutEffect:Ct,useMemo:Ct,useReducer:Ct,useRef:Ct,useState:Ct,useDebugValue:Ct,useDeferredValue:Ct,useTransition:Ct,useMutableSource:Ct,useSyncExternalStore:Ct,useId:Ct,unstable_isNewReconciler:!1},H1={readContext:yn,useCallback:function(t,e){return Hn().memoizedState=[t,e===void 0?null:e],t},useContext:yn,useEffect:rg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Zo(4194308,4,k0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Zo(4194308,4,t,e)},useInsertionEffect:function(t,e){return Zo(4,2,t,e)},useMemo:function(t,e){var n=Hn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Hn();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=k1.bind(null,et,t),[i.memoizedState,t]},useRef:function(t){var e=Hn();return t={current:t},e.memoizedState=t},useState:ig,useDebugValue:md,useDeferredValue:function(t){return Hn().memoizedState=t},useTransition:function(){var t=ig(!1),e=t[0];return t=z1.bind(null,t[1]),Hn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=et,r=Hn();if(Ze){if(n===void 0)throw Error(ce(407));n=n()}else{if(n=e(),gt===null)throw Error(ce(349));(gr&30)!==0||L0(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,rg(N0.bind(null,i,s,t),[t]),i.flags|=2048,Ia(9,I0.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Hn(),e=gt.identifierPrefix;if(Ze){var n=ni,i=ti;n=(i&~(1<<32-Pn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Pa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=F1++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},V1={readContext:yn,useCallback:H0,useContext:yn,useEffect:fd,useImperativeHandle:B0,useInsertionEffect:F0,useLayoutEffect:z0,useMemo:V0,useReducer:Bc,useRef:O0,useState:function(){return Bc(La)},useDebugValue:md,useDeferredValue:function(t){var e=_n();return G0(e,ct.memoizedState,t)},useTransition:function(){var t=Bc(La)[0],e=_n().memoizedState;return[t,e]},useMutableSource:R0,useSyncExternalStore:P0,useId:W0,unstable_isNewReconciler:!1},G1={readContext:yn,useCallback:H0,useContext:yn,useEffect:fd,useImperativeHandle:B0,useInsertionEffect:F0,useLayoutEffect:z0,useMemo:V0,useReducer:Hc,useRef:O0,useState:function(){return Hc(La)},useDebugValue:md,useDeferredValue:function(t){var e=_n();return ct===null?e.memoizedState=t:G0(e,ct.memoizedState,t)},useTransition:function(){var t=Hc(La)[0],e=_n().memoizedState;return[t,e]},useMutableSource:R0,useSyncExternalStore:P0,useId:W0,unstable_isNewReconciler:!1};function An(t,e){if(t&&t.defaultProps){e=tt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Mh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:tt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Ll={isMounted:function(t){return(t=t._reactInternals)?xr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=zt(),r=Oi(t),s=ii(i,r);s.payload=e,n!=null&&(s.callback=n),e=Di(t,s,r),e!==null&&(Ln(e,t,r,i),Yo(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=zt(),r=Oi(t),s=ii(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Di(t,s,r),e!==null&&(Ln(e,t,r,i),Yo(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=zt(),i=Oi(t),r=ii(n,i);r.tag=2,e!=null&&(r.callback=e),e=Di(t,r,i),e!==null&&(Ln(e,t,i,n),Yo(e,t,i))}};function sg(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!wa(n,i)||!wa(r,s):!0}function q0(t,e,n){var i=!1,r=ki,s=e.contextType;return typeof s=="object"&&s!==null?s=yn(s):(r=Yt(e)?fr:Lt.current,i=e.contextTypes,s=(i=i!=null)?ss(t,r):ki),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ll,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function ag(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Ll.enqueueReplaceState(e,e.state,null)}function Eh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},od(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=yn(s):(s=Yt(e)?fr:Lt.current,r.context=ss(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Mh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ll.enqueueReplaceState(r,r.state,null),ml(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function us(t,e){try{var n="",i=e;do n+=_x(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Vc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function wh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var W1=typeof WeakMap=="function"?WeakMap:Map;function Z0(t,e,n){n=ii(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){xl||(xl=!0,Dh=i),wh(t,e)},n}function J0(t,e,n){n=ii(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){wh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){wh(t,e),typeof i!="function"&&(Ui===null?Ui=new Set([this]):Ui.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function og(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new W1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=rS.bind(null,t,e,n),e.then(t,t))}function lg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function ug(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ii(-1,1),e.tag=2,Di(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var j1=li.ReactCurrentOwner,jt=!1;function Ft(t,e,n,i){e.child=t===null?T0(e,null,n,i):os(e,t.child,n,i)}function cg(t,e,n,i,r){n=n.render;var s=e.ref;return ns(e,r),i=dd(t,e,n,i,s,r),n=pd(),t!==null&&!jt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,oi(t,e,r)):(Ze&&n&&ed(e),e.flags|=1,Ft(t,e,i,r),e.child)}function hg(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Ed(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,K0(t,e,s,i,r)):(t=Qo(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:wa,n(a,i)&&t.ref===e.ref)return oi(t,e,r)}return e.flags|=1,t=Fi(s,i),t.ref=e.ref,t.return=e,e.child=t}function K0(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(wa(s,i)&&t.ref===e.ref)if(jt=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(jt=!0);else return e.lanes=t.lanes,oi(t,e,r)}return Th(t,e,n,i,r)}function $0(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},We(Kr,$t),$t|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,We(Kr,$t),$t|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,We(Kr,$t),$t|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,We(Kr,$t),$t|=i;return Ft(t,e,r,n),e.child}function Q0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Th(t,e,n,i,r){var s=Yt(n)?fr:Lt.current;return s=ss(e,s),ns(e,r),n=dd(t,e,n,i,s,r),i=pd(),t!==null&&!jt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,oi(t,e,r)):(Ze&&i&&ed(e),e.flags|=1,Ft(t,e,n,r),e.child)}function dg(t,e,n,i,r){if(Yt(n)){var s=!0;cl(e)}else s=!1;if(ns(e,r),e.stateNode===null)Jo(t,e),q0(e,n,i),Eh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=yn(u):(u=Yt(n)?fr:Lt.current,u=ss(e,u));var c=n.getDerivedStateFromProps,h=typeof c=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==u)&&ag(e,a,i,u),Ti=!1;var d=e.memoizedState;a.state=d,ml(e,i,a,r),l=e.memoizedState,o!==i||d!==l||Xt.current||Ti?(typeof c=="function"&&(Mh(e,n,c,i),l=e.memoizedState),(o=Ti||sg(e,n,o,i,d,l,u))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=u,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,A0(t,e),o=e.memoizedProps,u=e.type===e.elementType?o:An(e.type,o),a.props=u,h=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=yn(l):(l=Yt(n)?fr:Lt.current,l=ss(e,l));var f=n.getDerivedStateFromProps;(c=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||d!==l)&&ag(e,a,i,l),Ti=!1,d=e.memoizedState,a.state=d,ml(e,i,a,r);var v=e.memoizedState;o!==h||d!==v||Xt.current||Ti?(typeof f=="function"&&(Mh(e,n,f,i),v=e.memoizedState),(u=Ti||sg(e,n,u,i,d,v,l)||!1)?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=u):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return bh(t,e,n,i,s,r)}function bh(t,e,n,i,r,s){Q0(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Km(e,n,!1),oi(t,e,s);i=e.stateNode,j1.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=os(e,t.child,null,s),e.child=os(e,null,o,s)):Ft(t,e,o,s),e.memoizedState=i.state,r&&Km(e,n,!0),e.child}function ev(t){var e=t.stateNode;e.pendingContext?Jm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Jm(t,e.context,!1),ld(t,e.containerInfo)}function pg(t,e,n,i,r){return as(),nd(r),e.flags|=256,Ft(t,e,n,i),e.child}var Ah={dehydrated:null,treeContext:null,retryLane:0};function Ch(t){return{baseLanes:t,cachePool:null,transitions:null}}function tv(t,e,n){var i=e.pendingProps,r=Qe.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),We(Qe,r&1),t===null)return xh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Dl(a,i,0,null),t=pr(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Ch(n),e.memoizedState=Ah,t):gd(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return X1(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return(a&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Fi(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Fi(o,s):(s=pr(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Ch(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Ah,i}return s=t.child,t=s.sibling,i=Fi(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function gd(t,e){return e=Dl({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Ho(t,e,n,i){return i!==null&&nd(i),os(e,t.child,null,n),t=gd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function X1(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Vc(Error(ce(422))),Ho(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Dl({mode:"visible",children:i.children},r,0,null),s=pr(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&os(e,t.child,null,a),e.child.memoizedState=Ch(a),e.memoizedState=Ah,s);if((e.mode&1)===0)return Ho(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ce(419)),i=Vc(s,i,void 0),Ho(t,e,a,i)}if(o=(a&t.childLanes)!==0,jt||o){if(i=gt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|a))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,ai(t,r),Ln(i,t,r,-1))}return Md(),i=Vc(Error(ce(421))),Ho(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=sS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Qt=Ni(r.nextSibling),en=e,Ze=!0,Rn=null,t!==null&&(fn[mn++]=ti,fn[mn++]=ni,fn[mn++]=mr,ti=t.id,ni=t.overflow,mr=e),e=gd(e,i.children),e.flags|=4096,e)}function fg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Sh(t.return,e,n)}function Gc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function nv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Ft(t,e,i.children,n),i=Qe.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&fg(t,n,e);else if(t.tag===19)fg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(We(Qe,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&gl(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Gc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&gl(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Gc(e,!0,n,null,s);break;case"together":Gc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Jo(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function oi(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),vr|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(ce(153));if(e.child!==null){for(t=e.child,n=Fi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Fi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Y1(t,e,n){switch(e.tag){case 3:ev(e),as();break;case 5:C0(e);break;case 1:Yt(e.type)&&cl(e);break;case 4:ld(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;We(pl,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(We(Qe,Qe.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?tv(t,e,n):(We(Qe,Qe.current&1),t=oi(t,e,n),t!==null?t.sibling:null);We(Qe,Qe.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return nv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),We(Qe,Qe.current),i)break;return null;case 22:case 23:return e.lanes=0,$0(t,e,n)}return oi(t,e,n)}var iv,Rh,rv,sv;iv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Rh=function(){};rv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,hr(Wn.current);var s=null;switch(n){case"input":r=Kc(t,r),i=Kc(t,i),s=[];break;case"select":r=tt({},r,{value:void 0}),i=tt({},i,{value:void 0}),s=[];break;case"textarea":r=eh(t,r),i=eh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=ll)}nh(n,i);var a;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var o=r[u];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(va.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(o=r?.[u],i.hasOwnProperty(u)&&l!==o&&(l!=null||o!=null))if(u==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(va.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Xe("scroll",t),s||o===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};sv=function(t,e,n,i){n!==i&&(e.flags|=4)};function ta(t,e){if(!Ze)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Rt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function q1(t,e,n){var i=e.pendingProps;switch(td(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rt(e),null;case 1:return Yt(e.type)&&ul(),Rt(e),null;case 3:return i=e.stateNode,ls(),Ye(Xt),Ye(Lt),cd(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ko(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Rn!==null&&(Fh(Rn),Rn=null))),Rh(t,e),Rt(e),null;case 5:ud(e);var r=hr(Ra.current);if(n=e.type,t!==null&&e.stateNode!=null)rv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ce(166));return Rt(e),null}if(t=hr(Wn.current),ko(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Vn]=e,i[Aa]=s,t=(e.mode&1)!==0,n){case"dialog":Xe("cancel",i),Xe("close",i);break;case"iframe":case"object":case"embed":Xe("load",i);break;case"video":case"audio":for(r=0;r<oa.length;r++)Xe(oa[r],i);break;case"source":Xe("error",i);break;case"img":case"image":case"link":Xe("error",i),Xe("load",i);break;case"details":Xe("toggle",i);break;case"input":Mm(i,s),Xe("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Xe("invalid",i);break;case"textarea":wm(i,s),Xe("invalid",i)}nh(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&zo(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&zo(i.textContent,o,t),r=["children",""+o]):va.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Xe("scroll",i)}switch(n){case"input":bo(i),Em(i,s,!0);break;case"textarea":bo(i),Tm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=ll)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Ng(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Vn]=e,t[Aa]=i,iv(t,e,!1,!1),e.stateNode=t;e:{switch(a=ih(n,i),n){case"dialog":Xe("cancel",t),Xe("close",t),r=i;break;case"iframe":case"object":case"embed":Xe("load",t),r=i;break;case"video":case"audio":for(r=0;r<oa.length;r++)Xe(oa[r],t);r=i;break;case"source":Xe("error",t),r=i;break;case"img":case"image":case"link":Xe("error",t),Xe("load",t),r=i;break;case"details":Xe("toggle",t),r=i;break;case"input":Mm(t,i),r=Kc(t,i),Xe("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=tt({},i,{value:void 0}),Xe("invalid",t);break;case"textarea":wm(t,i),r=eh(t,i),Xe("invalid",t);break;default:r=i}nh(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Og(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Dg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ya(t,l):typeof l=="number"&&ya(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(va.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Xe("scroll",t):l!=null&&Bh(t,s,l,a))}switch(n){case"input":bo(t),Em(t,i,!1);break;case"textarea":bo(t),Tm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+zi(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?$r(t,!!i.multiple,s,!1):i.defaultValue!=null&&$r(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=ll)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Rt(e),null;case 6:if(t&&e.stateNode!=null)sv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ce(166));if(n=hr(Ra.current),hr(Wn.current),ko(e)){if(i=e.stateNode,n=e.memoizedProps,i[Vn]=e,(s=i.nodeValue!==n)&&(t=en,t!==null))switch(t.tag){case 3:zo(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&zo(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Vn]=e,e.stateNode=i}return Rt(e),null;case 13:if(Ye(Qe),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ze&&Qt!==null&&(e.mode&1)!==0&&(e.flags&128)===0)E0(),as(),e.flags|=98560,s=!1;else if(s=ko(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(ce(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ce(317));s[Vn]=e}else as(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Rt(e),s=!1}else Rn!==null&&(Fh(Rn),Rn=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(Qe.current&1)!==0?ht===0&&(ht=3):Md())),e.updateQueue!==null&&(e.flags|=4),Rt(e),null);case 4:return ls(),Rh(t,e),t===null&&Ta(e.stateNode.containerInfo),Rt(e),null;case 10:return sd(e.type._context),Rt(e),null;case 17:return Yt(e.type)&&ul(),Rt(e),null;case 19:if(Ye(Qe),s=e.memoizedState,s===null)return Rt(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)ta(s,!1);else{if(ht!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(a=gl(t),a!==null){for(e.flags|=128,ta(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return We(Qe,Qe.current&1|2),e.child}t=t.sibling}s.tail!==null&&st()>cs&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304)}else{if(!i)if(t=gl(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ta(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Ze)return Rt(e),null}else 2*st()-s.renderingStartTime>cs&&n!==1073741824&&(e.flags|=128,i=!0,ta(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=st(),e.sibling=null,n=Qe.current,We(Qe,i?n&1|2:n&1),e):(Rt(e),null);case 22:case 23:return Sd(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?($t&1073741824)!==0&&(Rt(e),e.subtreeFlags&6&&(e.flags|=8192)):Rt(e),null;case 24:return null;case 25:return null}throw Error(ce(156,e.tag))}function Z1(t,e){switch(td(e),e.tag){case 1:return Yt(e.type)&&ul(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ls(),Ye(Xt),Ye(Lt),cd(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return ud(e),null;case 13:if(Ye(Qe),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ce(340));as()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ye(Qe),null;case 4:return ls(),null;case 10:return sd(e.type._context),null;case 22:case 23:return Sd(),null;case 24:return null;default:return null}}var Vo=!1,Pt=!1,J1=typeof WeakSet=="function"?WeakSet:Set,_e=null;function Jr(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){rt(t,e,i)}else n.current=null}function Ph(t,e,n){try{n()}catch(i){rt(t,e,i)}}var mg=!1;function K1(t,e){if(ph=sl,t=c0(),Qh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,u=0,c=0,h=t,d=null;t:for(;;){for(var f;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(f=h.firstChild)!==null;)d=h,h=f;for(;;){if(h===t)break t;if(d===n&&++u===r&&(o=a),d===s&&++c===i&&(l=a),(f=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=f}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(fh={focusedElem:t,selectionRange:n},sl=!1,_e=e;_e!==null;)if(e=_e,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,_e=t;else for(;_e!==null;){e=_e;try{var v=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var _=v.memoizedProps,g=v.memoizedState,y=e.stateNode,p=y.getSnapshotBeforeUpdate(e.elementType===e.type?_:An(e.type,_),g);y.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var m=e.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ce(163))}}catch(S){rt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,_e=t;break}_e=e.return}return v=mg,mg=!1,v}function fa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Ph(e,n,s)}r=r.next}while(r!==i)}}function Il(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Lh(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function av(t){var e=t.alternate;e!==null&&(t.alternate=null,av(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Vn],delete e[Aa],delete e[vh],delete e[N1],delete e[D1])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function ov(t){return t.tag===5||t.tag===3||t.tag===4}function gg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||ov(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ih(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ll));else if(i!==4&&(t=t.child,t!==null))for(Ih(t,e,n),t=t.sibling;t!==null;)Ih(t,e,n),t=t.sibling}function Nh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Nh(t,e,n),t=t.sibling;t!==null;)Nh(t,e,n),t=t.sibling}var _t=null,Cn=!1;function Ei(t,e,n){for(n=n.child;n!==null;)lv(t,e,n),n=n.sibling}function lv(t,e,n){if(Gn&&typeof Gn.onCommitFiberUnmount=="function")try{Gn.onCommitFiberUnmount(wl,n)}catch{}switch(n.tag){case 5:Pt||Jr(n,e);case 6:var i=_t,r=Cn;_t=null,Ei(t,e,n),_t=i,Cn=r,_t!==null&&(Cn?(t=_t,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):_t.removeChild(n.stateNode));break;case 18:_t!==null&&(Cn?(t=_t,n=n.stateNode,t.nodeType===8?Oc(t.parentNode,n):t.nodeType===1&&Oc(t,n),Ma(t)):Oc(_t,n.stateNode));break;case 4:i=_t,r=Cn,_t=n.stateNode.containerInfo,Cn=!0,Ei(t,e,n),_t=i,Cn=r;break;case 0:case 11:case 14:case 15:if(!Pt&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&((s&2)!==0||(s&4)!==0)&&Ph(n,e,a),r=r.next}while(r!==i)}Ei(t,e,n);break;case 1:if(!Pt&&(Jr(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){rt(n,e,o)}Ei(t,e,n);break;case 21:Ei(t,e,n);break;case 22:n.mode&1?(Pt=(i=Pt)||n.memoizedState!==null,Ei(t,e,n),Pt=i):Ei(t,e,n);break;default:Ei(t,e,n)}}function vg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new J1),e.forEach(function(i){var r=aS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function bn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:_t=o.stateNode,Cn=!1;break e;case 3:_t=o.stateNode.containerInfo,Cn=!0;break e;case 4:_t=o.stateNode.containerInfo,Cn=!0;break e}o=o.return}if(_t===null)throw Error(ce(160));lv(s,a,r),_t=null,Cn=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){rt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)uv(e,t),e=e.sibling}function uv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(bn(e,t),Bn(t),i&4){try{fa(3,t,t.return),Il(3,t)}catch(_){rt(t,t.return,_)}try{fa(5,t,t.return)}catch(_){rt(t,t.return,_)}}break;case 1:bn(e,t),Bn(t),i&512&&n!==null&&Jr(n,n.return);break;case 5:if(bn(e,t),Bn(t),i&512&&n!==null&&Jr(n,n.return),t.flags&32){var r=t.stateNode;try{ya(r,"")}catch(_){rt(t,t.return,_)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Lg(r,s),ih(o,a);var u=ih(o,s);for(a=0;a<l.length;a+=2){var c=l[a],h=l[a+1];c==="style"?Og(r,h):c==="dangerouslySetInnerHTML"?Dg(r,h):c==="children"?ya(r,h):Bh(r,c,h,u)}switch(o){case"input":$c(r,s);break;case"textarea":Ig(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?$r(r,!!s.multiple,f,!1):d!==!!s.multiple&&(s.defaultValue!=null?$r(r,!!s.multiple,s.defaultValue,!0):$r(r,!!s.multiple,s.multiple?[]:"",!1))}r[Aa]=s}catch(_){rt(t,t.return,_)}}break;case 6:if(bn(e,t),Bn(t),i&4){if(t.stateNode===null)throw Error(ce(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(_){rt(t,t.return,_)}}break;case 3:if(bn(e,t),Bn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ma(e.containerInfo)}catch(_){rt(t,t.return,_)}break;case 4:bn(e,t),Bn(t);break;case 13:bn(e,t),Bn(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(_d=st())),i&4&&vg(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(Pt=(u=Pt)||c,bn(e,t),Pt=u):bn(e,t),Bn(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&(t.mode&1)!==0)for(_e=t,c=t.child;c!==null;){for(h=_e=c;_e!==null;){switch(d=_e,f=d.child,d.tag){case 0:case 11:case 14:case 15:fa(4,d,d.return);break;case 1:Jr(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(_){rt(i,n,_)}}break;case 5:Jr(d,d.return);break;case 22:if(d.memoizedState!==null){_g(h);continue}}f!==null?(f.return=d,_e=f):_g(h)}c=c.sibling}e:for(c=null,h=t;;){if(h.tag===5){if(c===null){c=h;try{r=h.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Ug("display",a))}catch(_){rt(t,t.return,_)}}}else if(h.tag===6){if(c===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(_){rt(t,t.return,_)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;c===h&&(c=null),h=h.return}c===h&&(c=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:bn(e,t),Bn(t),i&4&&vg(t);break;case 21:break;default:bn(e,t),Bn(t)}}function Bn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(ov(n)){var i=n;break e}n=n.return}throw Error(ce(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ya(r,""),i.flags&=-33);var s=gg(t);Nh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=gg(t);Ih(t,o,a);break;default:throw Error(ce(161))}}catch(l){rt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function $1(t,e,n){_e=t,cv(t,e,n)}function cv(t,e,n){for(var i=(t.mode&1)!==0;_e!==null;){var r=_e,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Vo;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Pt;o=Vo;var u=Pt;if(Vo=a,(Pt=l)&&!u)for(_e=r;_e!==null;)a=_e,l=a.child,a.tag===22&&a.memoizedState!==null?xg(r):l!==null?(l.return=a,_e=l):xg(r);for(;s!==null;)_e=s,cv(s,e,n),s=s.sibling;_e=r,Vo=o,Pt=u}yg(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,_e=s):yg(t,e,n)}}function yg(t){for(;_e!==null;){var e=_e;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:Pt||Il(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Pt)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:An(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&ng(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}ng(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var h=c.dehydrated;h!==null&&Ma(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ce(163))}Pt||e.flags&512&&Lh(e)}catch(d){rt(e,e.return,d)}}if(e===t){_e=null;break}if(n=e.sibling,n!==null){n.return=e.return,_e=n;break}_e=e.return}}function _g(t){for(;_e!==null;){var e=_e;if(e===t){_e=null;break}var n=e.sibling;if(n!==null){n.return=e.return,_e=n;break}_e=e.return}}function xg(t){for(;_e!==null;){var e=_e;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Il(4,e)}catch(l){rt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){rt(e,r,l)}}var s=e.return;try{Lh(e)}catch(l){rt(e,s,l)}break;case 5:var a=e.return;try{Lh(e)}catch(l){rt(e,a,l)}}}catch(l){rt(e,e.return,l)}if(e===t){_e=null;break}var o=e.sibling;if(o!==null){o.return=e.return,_e=o;break}_e=e.return}}var Q1=Math.ceil,_l=li.ReactCurrentDispatcher,vd=li.ReactCurrentOwner,vn=li.ReactCurrentBatchConfig,ke=0,gt=null,ot=null,xt=0,$t=0,Kr=Hi(0),ht=0,Na=null,vr=0,Nl=0,yd=0,ma=null,Wt=null,_d=0,cs=1/0,Qn=null,xl=!1,Dh=null,Ui=null,Go=!1,Ri=null,Sl=0,ga=0,Uh=null,Ko=-1,$o=0;function zt(){return(ke&6)!==0?st():Ko!==-1?Ko:Ko=st()}function Oi(t){return(t.mode&1)===0?1:(ke&2)!==0&&xt!==0?xt&-xt:O1.transition!==null?($o===0&&($o=qg()),$o):(t=He,t!==0||(t=window.event,t=t===void 0?16:t0(t.type)),t)}function Ln(t,e,n,i){if(50<ga)throw ga=0,Uh=null,Error(ce(185));Da(t,n,i),((ke&2)===0||t!==gt)&&(t===gt&&((ke&2)===0&&(Nl|=n),ht===4&&Ai(t,xt)),qt(t,i),n===1&&ke===0&&(e.mode&1)===0&&(cs=st()+500,Rl&&Vi()))}function qt(t,e){var n=t.callbackNode;zx(t,e);var i=rl(t,t===gt?xt:0);if(i===0)n!==null&&Cm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Cm(n),e===1)t.tag===0?U1(Sg.bind(null,t)):x0(Sg.bind(null,t)),L1(function(){(ke&6)===0&&Vi()}),n=null;else{switch(Zg(i)){case 1:n=jh;break;case 4:n=Xg;break;case 16:n=il;break;case 536870912:n=Yg;break;default:n=il}n=yv(n,hv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function hv(t,e){if(Ko=-1,$o=0,(ke&6)!==0)throw Error(ce(327));var n=t.callbackNode;if(is()&&t.callbackNode!==n)return null;var i=rl(t,t===gt?xt:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=Ml(t,i);else{e=i;var r=ke;ke|=2;var s=pv();(gt!==t||xt!==e)&&(Qn=null,cs=st()+500,dr(t,e));do try{nS();break}catch(o){dv(t,o)}while(!0);rd(),_l.current=s,ke=r,ot!==null?e=0:(gt=null,xt=0,e=ht)}if(e!==0){if(e===2&&(r=lh(t),r!==0&&(i=r,e=Oh(t,r))),e===1)throw n=Na,dr(t,0),Ai(t,i),qt(t,st()),n;if(e===6)Ai(t,i);else{if(r=t.current.alternate,(i&30)===0&&!eS(r)&&(e=Ml(t,i),e===2&&(s=lh(t),s!==0&&(i=s,e=Oh(t,s))),e===1))throw n=Na,dr(t,0),Ai(t,i),qt(t,st()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(ce(345));case 2:lr(t,Wt,Qn);break;case 3:if(Ai(t,i),(i&130023424)===i&&(e=_d+500-st(),10<e)){if(rl(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){zt(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=gh(lr.bind(null,t,Wt,Qn),e);break}lr(t,Wt,Qn);break;case 4:if(Ai(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Pn(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=st()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Q1(i/1960))-i,10<i){t.timeoutHandle=gh(lr.bind(null,t,Wt,Qn),i);break}lr(t,Wt,Qn);break;case 5:lr(t,Wt,Qn);break;default:throw Error(ce(329))}}}return qt(t,st()),t.callbackNode===n?hv.bind(null,t):null}function Oh(t,e){var n=ma;return t.current.memoizedState.isDehydrated&&(dr(t,e).flags|=256),t=Ml(t,e),t!==2&&(e=Wt,Wt=n,e!==null&&Fh(e)),t}function Fh(t){Wt===null?Wt=t:Wt.push.apply(Wt,t)}function eS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!In(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ai(t,e){for(e&=~yd,e&=~Nl,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Pn(e),i=1<<n;t[n]=-1,e&=~i}}function Sg(t){if((ke&6)!==0)throw Error(ce(327));is();var e=rl(t,0);if((e&1)===0)return qt(t,st()),null;var n=Ml(t,e);if(t.tag!==0&&n===2){var i=lh(t);i!==0&&(e=i,n=Oh(t,i))}if(n===1)throw n=Na,dr(t,0),Ai(t,e),qt(t,st()),n;if(n===6)throw Error(ce(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,lr(t,Wt,Qn),qt(t,st()),null}function xd(t,e){var n=ke;ke|=1;try{return t(e)}finally{ke=n,ke===0&&(cs=st()+500,Rl&&Vi())}}function yr(t){Ri!==null&&Ri.tag===0&&(ke&6)===0&&is();var e=ke;ke|=1;var n=vn.transition,i=He;try{if(vn.transition=null,He=1,t)return t()}finally{He=i,vn.transition=n,ke=e,(ke&6)===0&&Vi()}}function Sd(){$t=Kr.current,Ye(Kr)}function dr(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,P1(n)),ot!==null)for(n=ot.return;n!==null;){var i=n;switch(td(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ul();break;case 3:ls(),Ye(Xt),Ye(Lt),cd();break;case 5:ud(i);break;case 4:ls();break;case 13:Ye(Qe);break;case 19:Ye(Qe);break;case 10:sd(i.type._context);break;case 22:case 23:Sd()}n=n.return}if(gt=t,ot=t=Fi(t.current,null),xt=$t=e,ht=0,Na=null,yd=Nl=vr=0,Wt=ma=null,cr!==null){for(e=0;e<cr.length;e++)if(n=cr[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}cr=null}return t}function dv(t,e){do{var n=ot;try{if(rd(),qo.current=yl,vl){for(var i=et.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}vl=!1}if(gr=0,mt=ct=et=null,pa=!1,Pa=0,vd.current=null,n===null||n.return===null){ht=1,Na=e,ot=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=xt,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=o,h=c.tag;if((c.mode&1)===0&&(h===0||h===11||h===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var f=lg(a);if(f!==null){f.flags&=-257,ug(f,a,o,s,e),f.mode&1&&og(s,u,e),e=f,l=u;var v=e.updateQueue;if(v===null){var _=new Set;_.add(l),e.updateQueue=_}else v.add(l);break e}else{if((e&1)===0){og(s,u,e),Md();break e}l=Error(ce(426))}}else if(Ze&&o.mode&1){var g=lg(a);if(g!==null){(g.flags&65536)===0&&(g.flags|=256),ug(g,a,o,s,e),nd(us(l,o));break e}}s=l=us(l,o),ht!==4&&(ht=2),ma===null?ma=[s]:ma.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var y=Z0(s,l,e);tg(s,y);break e;case 1:o=l;var p=s.type,m=s.stateNode;if((s.flags&128)===0&&(typeof p.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Ui===null||!Ui.has(m)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=J0(s,o,e);tg(s,S);break e}}s=s.return}while(s!==null)}mv(n)}catch(w){e=w,ot===n&&n!==null&&(ot=n=n.return);continue}break}while(!0)}function pv(){var t=_l.current;return _l.current=yl,t===null?yl:t}function Md(){(ht===0||ht===3||ht===2)&&(ht=4),gt===null||(vr&268435455)===0&&(Nl&268435455)===0||Ai(gt,xt)}function Ml(t,e){var n=ke;ke|=2;var i=pv();(gt!==t||xt!==e)&&(Qn=null,dr(t,e));do try{tS();break}catch(r){dv(t,r)}while(!0);if(rd(),ke=n,_l.current=i,ot!==null)throw Error(ce(261));return gt=null,xt=0,ht}function tS(){for(;ot!==null;)fv(ot)}function nS(){for(;ot!==null&&!Rx();)fv(ot)}function fv(t){var e=vv(t.alternate,t,$t);t.memoizedProps=t.pendingProps,e===null?mv(t):ot=e,vd.current=null}function mv(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=q1(n,e,$t),n!==null){ot=n;return}}else{if(n=Z1(n,e),n!==null){n.flags&=32767,ot=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{ht=6,ot=null;return}}if(e=e.sibling,e!==null){ot=e;return}ot=e=t}while(e!==null);ht===0&&(ht=5)}function lr(t,e,n){var i=He,r=vn.transition;try{vn.transition=null,He=1,iS(t,e,n,i)}finally{vn.transition=r,He=i}return null}function iS(t,e,n,i){do is();while(Ri!==null);if((ke&6)!==0)throw Error(ce(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ce(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(kx(t,s),t===gt&&(ot=gt=null,xt=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Go||(Go=!0,yv(il,function(){return is(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=vn.transition,vn.transition=null;var a=He;He=1;var o=ke;ke|=4,vd.current=null,K1(t,n),uv(n,t),T1(fh),sl=!!ph,fh=ph=null,t.current=n,$1(n,t,r),Px(),ke=o,He=a,vn.transition=s}else t.current=n;if(Go&&(Go=!1,Ri=t,Sl=r),s=t.pendingLanes,s===0&&(Ui=null),Nx(n.stateNode,i),qt(t,st()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(xl)throw xl=!1,t=Dh,Dh=null,t;return(Sl&1)!==0&&t.tag!==0&&is(),s=t.pendingLanes,(s&1)!==0?t===Uh?ga++:(ga=0,Uh=t):ga=0,Vi(),null}function is(){if(Ri!==null){var t=Zg(Sl),e=vn.transition,n=He;try{if(vn.transition=null,He=16>t?16:t,Ri===null)var i=!1;else{if(t=Ri,Ri=null,Sl=0,(ke&6)!==0)throw Error(ce(331));var r=ke;for(ke|=4,_e=t.current;_e!==null;){var s=_e,a=s.child;if((_e.flags&16)!==0){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var u=o[l];for(_e=u;_e!==null;){var c=_e;switch(c.tag){case 0:case 11:case 15:fa(8,c,s)}var h=c.child;if(h!==null)h.return=c,_e=h;else for(;_e!==null;){c=_e;var d=c.sibling,f=c.return;if(av(c),c===u){_e=null;break}if(d!==null){d.return=f,_e=d;break}_e=f}}}var v=s.alternate;if(v!==null){var _=v.child;if(_!==null){v.child=null;do{var g=_.sibling;_.sibling=null,_=g}while(_!==null)}}_e=s}}if((s.subtreeFlags&2064)!==0&&a!==null)a.return=s,_e=a;else e:for(;_e!==null;){if(s=_e,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:fa(9,s,s.return)}var y=s.sibling;if(y!==null){y.return=s.return,_e=y;break e}_e=s.return}}var p=t.current;for(_e=p;_e!==null;){a=_e;var m=a.child;if((a.subtreeFlags&2064)!==0&&m!==null)m.return=a,_e=m;else e:for(a=p;_e!==null;){if(o=_e,(o.flags&2048)!==0)try{switch(o.tag){case 0:case 11:case 15:Il(9,o)}}catch(w){rt(o,o.return,w)}if(o===a){_e=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,_e=S;break e}_e=o.return}}if(ke=r,Vi(),Gn&&typeof Gn.onPostCommitFiberRoot=="function")try{Gn.onPostCommitFiberRoot(wl,t)}catch{}i=!0}return i}finally{He=n,vn.transition=e}}return!1}function Mg(t,e,n){e=us(n,e),e=Z0(t,e,1),t=Di(t,e,1),e=zt(),t!==null&&(Da(t,1,e),qt(t,e))}function rt(t,e,n){if(t.tag===3)Mg(t,t,n);else for(;e!==null;){if(e.tag===3){Mg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ui===null||!Ui.has(i))){t=us(n,t),t=J0(e,t,1),e=Di(e,t,1),t=zt(),e!==null&&(Da(e,1,t),qt(e,t));break}}e=e.return}}function rS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=zt(),t.pingedLanes|=t.suspendedLanes&n,gt===t&&(xt&n)===n&&(ht===4||ht===3&&(xt&130023424)===xt&&500>st()-_d?dr(t,0):yd|=n),qt(t,e)}function gv(t,e){e===0&&((t.mode&1)===0?e=1:(e=Ro,Ro<<=1,(Ro&130023424)===0&&(Ro=4194304)));var n=zt();t=ai(t,e),t!==null&&(Da(t,e,n),qt(t,n))}function sS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),gv(t,n)}function aS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ce(314))}i!==null&&i.delete(e),gv(t,n)}var vv;vv=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Xt.current)jt=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return jt=!1,Y1(t,e,n);jt=(t.flags&131072)!==0}else jt=!1,Ze&&(e.flags&1048576)!==0&&S0(e,dl,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Jo(t,e),t=e.pendingProps;var r=ss(e,Lt.current);ns(e,n),r=dd(null,e,i,t,r,n);var s=pd();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Yt(i)?(s=!0,cl(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,od(e),r.updater=Ll,e.stateNode=r,r._reactInternals=e,Eh(e,i,t,n),e=bh(null,e,i,!0,s,n)):(e.tag=0,Ze&&s&&ed(e),Ft(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Jo(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=lS(i),t=An(i,t),r){case 0:e=Th(null,e,i,t,n);break e;case 1:e=dg(null,e,i,t,n);break e;case 11:e=cg(null,e,i,t,n);break e;case 14:e=hg(null,e,i,An(i.type,t),n);break e}throw Error(ce(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:An(i,r),Th(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:An(i,r),dg(t,e,i,r,n);case 3:e:{if(ev(e),t===null)throw Error(ce(387));i=e.pendingProps,s=e.memoizedState,r=s.element,A0(t,e),ml(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=us(Error(ce(423)),e),e=pg(t,e,i,n,r);break e}else if(i!==r){r=us(Error(ce(424)),e),e=pg(t,e,i,n,r);break e}else for(Qt=Ni(e.stateNode.containerInfo.firstChild),en=e,Ze=!0,Rn=null,n=T0(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(as(),i===r){e=oi(t,e,n);break e}Ft(t,e,i,n)}e=e.child}return e;case 5:return C0(e),t===null&&xh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,mh(i,r)?a=null:s!==null&&mh(i,s)&&(e.flags|=32),Q0(t,e),Ft(t,e,a,n),e.child;case 6:return t===null&&xh(e),null;case 13:return tv(t,e,n);case 4:return ld(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=os(e,null,i,n):Ft(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:An(i,r),cg(t,e,i,r,n);case 7:return Ft(t,e,e.pendingProps,n),e.child;case 8:return Ft(t,e,e.pendingProps.children,n),e.child;case 12:return Ft(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,We(pl,i._currentValue),i._currentValue=a,s!==null)if(In(s.value,a)){if(s.children===r.children&&!Xt.current){e=oi(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ii(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Sh(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ce(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Sh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Ft(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ns(e,n),r=yn(r),i=i(r),e.flags|=1,Ft(t,e,i,n),e.child;case 14:return i=e.type,r=An(i,e.pendingProps),r=An(i.type,r),hg(t,e,i,r,n);case 15:return K0(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:An(i,r),Jo(t,e),e.tag=1,Yt(i)?(t=!0,cl(e)):t=!1,ns(e,n),q0(e,i,r),Eh(e,i,r,n),bh(null,e,i,!0,t,n);case 19:return nv(t,e,n);case 22:return $0(t,e,n)}throw Error(ce(156,e.tag))};function yv(t,e){return jg(t,e)}function oS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gn(t,e,n,i){return new oS(t,e,n,i)}function Ed(t){return t=t.prototype,!(!t||!t.isReactComponent)}function lS(t){if(typeof t=="function")return Ed(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Vh)return 11;if(t===Gh)return 14}return 2}function Fi(t,e){var n=t.alternate;return n===null?(n=gn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Qo(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Ed(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Hr:return pr(n.children,r,s,e);case Hh:a=8,r|=8;break;case Yc:return t=gn(12,n,e,r|2),t.elementType=Yc,t.lanes=s,t;case qc:return t=gn(13,n,e,r),t.elementType=qc,t.lanes=s,t;case Zc:return t=gn(19,n,e,r),t.elementType=Zc,t.lanes=s,t;case Cg:return Dl(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case bg:a=10;break e;case Ag:a=9;break e;case Vh:a=11;break e;case Gh:a=14;break e;case wi:a=16,i=null;break e}throw Error(ce(130,t==null?t:typeof t,""))}return e=gn(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function pr(t,e,n,i){return t=gn(7,t,i,e),t.lanes=n,t}function Dl(t,e,n,i){return t=gn(22,t,i,e),t.elementType=Cg,t.lanes=n,t.stateNode={isHidden:!1},t}function Wc(t,e,n){return t=gn(6,t,null,e),t.lanes=n,t}function jc(t,e,n){return e=gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function uS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Cc(0),this.expirationTimes=Cc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Cc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function wd(t,e,n,i,r,s,a,o,l){return t=new uS(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=gn(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},od(s),t}function cS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Br,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function _v(t){if(!t)return ki;t=t._reactInternals;e:{if(xr(t)!==t||t.tag!==1)throw Error(ce(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Yt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ce(171))}if(t.tag===1){var n=t.type;if(Yt(n))return _0(t,n,e)}return e}function xv(t,e,n,i,r,s,a,o,l){return t=wd(n,i,!0,t,r,s,a,o,l),t.context=_v(null),n=t.current,i=zt(),r=Oi(n),s=ii(i,r),s.callback=e??null,Di(n,s,r),t.current.lanes=r,Da(t,r,i),qt(t,i),t}function Ul(t,e,n,i){var r=e.current,s=zt(),a=Oi(r);return n=_v(n),e.context===null?e.context=n:e.pendingContext=n,e=ii(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Di(r,e,a),t!==null&&(Ln(t,r,a,s),Yo(t,r,a)),a}function El(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function Eg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Td(t,e){Eg(t,e),(t=t.alternate)&&Eg(t,e)}function hS(){return null}var Sv=typeof reportError=="function"?reportError:function(t){console.error(t)};function bd(t){this._internalRoot=t}Ol.prototype.render=bd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ce(409));Ul(t,e,null,null)};Ol.prototype.unmount=bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;yr(function(){Ul(null,t,null,null)}),e[si]=null}};function Ol(t){this._internalRoot=t}Ol.prototype.unstable_scheduleHydration=function(t){if(t){var e=$g();t={blockedOn:null,target:t,priority:e};for(var n=0;n<bi.length&&e!==0&&e<bi[n].priority;n++);bi.splice(n,0,t),n===0&&e0(t)}};function Ad(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Fl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function wg(){}function dS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=El(a);s.call(u)}}var a=xv(e,i,t,0,null,!1,!1,"",wg);return t._reactRootContainer=a,t[si]=a.current,Ta(t.nodeType===8?t.parentNode:t),yr(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var u=El(l);o.call(u)}}var l=wd(t,0,!1,null,null,!1,!1,"",wg);return t._reactRootContainer=l,t[si]=l.current,Ta(t.nodeType===8?t.parentNode:t),yr(function(){Ul(e,l,n,i)}),l}function zl(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=El(a);o.call(l)}}Ul(e,a,t,r)}else a=dS(n,e,t,r,i);return El(a)}Jg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=aa(e.pendingLanes);n!==0&&(Xh(e,n|1),qt(e,st()),(ke&6)===0&&(cs=st()+500,Vi()))}break;case 13:yr(function(){var i=ai(t,1);if(i!==null){var r=zt();Ln(i,t,1,r)}}),Td(t,1)}};Yh=function(t){if(t.tag===13){var e=ai(t,134217728);if(e!==null){var n=zt();Ln(e,t,134217728,n)}Td(t,134217728)}};Kg=function(t){if(t.tag===13){var e=Oi(t),n=ai(t,e);if(n!==null){var i=zt();Ln(n,t,e,i)}Td(t,e)}};$g=function(){return He};Qg=function(t,e){var n=He;try{return He=t,e()}finally{He=n}};sh=function(t,e,n){switch(e){case"input":if($c(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Cl(i);if(!r)throw Error(ce(90));Pg(i),$c(i,r)}}}break;case"textarea":Ig(t,n);break;case"select":e=n.value,e!=null&&$r(t,!!n.multiple,e,!1)}};kg=xd;Bg=yr;var pS={usingClientEntryPoint:!1,Events:[Oa,jr,Cl,Fg,zg,xd]},na={findFiberByHostInstance:ur,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},fS={bundleType:na.bundleType,version:na.version,rendererPackageName:na.rendererPackageName,rendererConfig:na.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:li.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Gg(t),t===null?null:t.stateNode},findFiberByHostInstance:na.findFiberByHostInstance||hS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ia=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ia.isDisabled&&ia.supportsFiber))try{wl=ia.inject(fS),Gn=ia}catch{}var ia;rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pS;rn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ad(e))throw Error(ce(200));return cS(t,e,null,n)};rn.createRoot=function(t,e){if(!Ad(t))throw Error(ce(299));var n=!1,i="",r=Sv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=wd(t,1,!1,null,null,n,!1,i,r),t[si]=e.current,Ta(t.nodeType===8?t.parentNode:t),new bd(e)};rn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ce(188)):(t=Object.keys(t).join(","),Error(ce(268,t)));return t=Gg(e),t=t===null?null:t.stateNode,t};rn.flushSync=function(t){return yr(t)};rn.hydrate=function(t,e,n){if(!Fl(e))throw Error(ce(200));return zl(null,t,e,!0,n)};rn.hydrateRoot=function(t,e,n){if(!Ad(t))throw Error(ce(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Sv;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=xv(e,null,t,1,n??null,r,!1,s,a),t[si]=e.current,Ta(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Ol(e)};rn.render=function(t,e,n){if(!Fl(e))throw Error(ce(200));return zl(null,t,e,!1,n)};rn.unmountComponentAtNode=function(t){if(!Fl(t))throw Error(ce(40));return t._reactRootContainer?(yr(function(){zl(null,null,t,!1,function(){t._reactRootContainer=null,t[si]=null})}),!0):!1};rn.unstable_batchedUpdates=xd;rn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Fl(n))throw Error(ce(200));if(t==null||t._reactInternals===void 0)throw Error(ce(38));return zl(t,e,n,!1,i)};rn.version="18.3.1-next-f1338f8080-20240426"});var Tv=sr((XE,wv)=>{"use strict";function Ev(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ev)}catch(t){console.error(t)}}Ev(),wv.exports=Mv()});var Av=sr(Cd=>{"use strict";var bv=Tv();Cd.createRoot=bv.createRoot,Cd.hydrateRoot=bv.hydrateRoot;var YE});var U_=uc(_o()),O_=uc(Av());var O=uc(_o());var n_=1,mS=2,fi=3,$i=0,Jt=1,vf=2;var yf=2;var br=100;var hp=204,dp=205;var i_=0,gS=1,vS=2,Ji=0,yS=1,_S=2,xS=3,SS=4,MS=5,ES=6;var r_=300,Is=301,Ns=302,pp=303,fp=304,Ku=306,mp=1e3,gi=1001,gp=1002,Ht=1003,Cv=1004;var Rd=1005;var on=1006,wS=1007;var yu=1008;var Pr=1009;var _f=1012,s_=1013,qi=1014,Zi=1015,Za=1016,a_=1017,o_=1018,Lr=1020;var Xn=1023;var Ir=1026,Ds=1027;var l_=1029;var u_=1031,c_=1033,Pd=33776,Ld=33777,Id=33778,Nd=33779,Rv=35840,Pv=35841,Lv=35842,Iv=35843,h_=36196,Nv=37492,Dv=37496,Uv=37808,Ov=37809,Fv=37810,zv=37811,kv=37812,Bv=37813,Hv=37814,Vv=37815,Gv=37816,Wv=37817,jv=37818,Xv=37819,Yv=37820,qv=37821,Dd=36492,Zv=36494,Jv=36495;var Kv=36284,$v=36285,Qv=36286;var _u=2300,xu=2301,Ud=2302,ey=2400,ty=2401,ny=2402;var d_=3e3,Nr=3001;var Yn="",Mt="srgb",yi="srgb-linear",xf="display-p3",$u="display-p3-linear",Su="linear",qe="srgb",Mu="rec709",Eu="p3";var ps=7680;var iy=35044;var ry="300 es",vp=1035,Us=2e3,wu=2001,Qi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(n);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vu=Math.PI/180,yp=180/Math.PI;function Bs(){let t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(It[255&t]+It[t>>8&255]+It[t>>16&255]+It[t>>24&255]+"-"+It[255&e]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[63&n|128]+It[n>>8&255]+"-"+It[n>>16&255]+It[n>>24&255]+It[255&i]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function Et(t,e,n){return Math.max(e,Math.min(n,t))}function TS(t,e){return(t%e+e)%e}function Od(t,e,n){return(1-n)*t+n*e}function sy(t){return(t&t-1)==0&&t!==0}function _p(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function za(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Zt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}var he=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Re=class t{constructor(e,n,i,r,s,a,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u)}set(e,n,i,r,s,a,o,l,u){let c=this.elements;return c[0]=e,c[1]=r,c[2]=o,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],h=i[7],d=i[2],f=i[5],v=i[8],_=r[0],g=r[3],y=r[6],p=r[1],m=r[4],S=r[7],w=r[2],x=r[5],M=r[8];return s[0]=a*_+o*p+l*w,s[3]=a*g+o*m+l*x,s[6]=a*y+o*S+l*M,s[1]=u*_+c*p+h*w,s[4]=u*g+c*m+h*x,s[7]=u*y+c*S+h*M,s[2]=d*_+f*p+v*w,s[5]=d*g+f*m+v*x,s[8]=d*y+f*S+v*M,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return n*a*c-n*o*u-i*s*c+i*o*l+r*s*u-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=c*a-o*u,d=o*l-c*s,f=u*s-a*l,v=n*h+i*d+r*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=h*_,e[1]=(r*u-c*i)*_,e[2]=(o*i-r*a)*_,e[3]=d*_,e[4]=(c*n-r*l)*_,e[5]=(r*s-o*n)*_,e[6]=f*_,e[7]=(i*l-u*n)*_,e[8]=(a*n-i*s)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*a+u*o)+a+e,-r*u,r*l,-r*(-u*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Fd.makeScale(e,n)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Fd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fd=new Re;function p_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Tu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function bS(){let t=Tu("canvas");return t.style.display="block",t}var ay={};function Wa(t){t in ay||(ay[t]=!0,console.warn(t))}var oy=new Re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ly=new Re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),kl={[yi]:{transfer:Su,primaries:Mu,toReference:t=>t,fromReference:t=>t},[Mt]:{transfer:qe,primaries:Mu,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[$u]:{transfer:Su,primaries:Eu,toReference:t=>t.applyMatrix3(ly),fromReference:t=>t.applyMatrix3(oy)},[xf]:{transfer:qe,primaries:Eu,toReference:t=>t.convertSRGBToLinear().applyMatrix3(ly),fromReference:t=>t.applyMatrix3(oy).convertLinearToSRGB()}},AS=new Set([yi,$u]),Ve={enabled:!0,_workingColorSpace:yi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!AS.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=kl[e].toReference;return(0,kl[n].fromReference)(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return kl[t].primaries},getTransfer:function(t){return t===Yn?Su:kl[t].transfer}};function Ps(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function zd(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}var fs,bu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Tu("canvas")),fs.width=e.width,fs.height=e.height;let i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Tu("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*Ps(s[a]/255);return i.putImageData(r,0,0),n}if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(255*Ps(n[i]/255)):n[i]=Ps(n[i]);return{data:n,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},CS=0,Au=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:CS++}),this.uuid=Bs(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(kd(r[a].image)):s.push(kd(r[a]))}else s=kd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function kd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?bu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var RS=0,Sn=class t extends Qi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,u=t.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=Bs(),this.name="",this.source=new Au(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof c=="string"?this.colorSpace=c:(Wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=c===Nr?Mt:Yn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==r_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mp:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mp:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Mt?Nr:d_}set encoding(e){Wa("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Nr?Mt:Yn}};Sn.DEFAULT_IMAGE=null,Sn.DEFAULT_MAPPING=r_,Sn.DEFAULT_ANISOTROPY=1;var dt=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,u=l[0],c=l[4],h=l[8],d=l[1],f=l[5],v=l[9],_=l[2],g=l[6],y=l[10];if(Math.abs(c-d)<.01&&Math.abs(h-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(h+_)<.1&&Math.abs(v+g)<.1&&Math.abs(u+f+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let m=(u+1)/2,S=(f+1)/2,w=(y+1)/2,x=(c+d)/4,M=(h+_)/4,L=(v+g)/4;return m>S&&m>w?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=x/i,s=M/i):S>w?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=x/r,s=L/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=M/s,r=L/s),this.set(i,r,s,n),this}let p=Math.sqrt((g-v)*(g-v)+(h-_)*(h-_)+(d-c)*(d-c));return Math.abs(p)<.001&&(p=1),this.x=(g-v)/p,this.y=(h-_)/p,this.z=(d-c)/p,this.w=Math.acos((u+f+y-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xp=class extends Qi{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new dt(0,0,e,n),this.scissorTest=!1,this.viewport=new dt(0,0,e,n);let r={width:e,height:n,depth:1};i.encoding!==void 0&&(Wa("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Nr?Mt:Yn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Sn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){this.width===e&&this.height===n&&this.depth===i||(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Au(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends xp{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Cu=class extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sp=class extends Sn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],u=i[r+1],c=i[r+2],h=i[r+3],d=s[a+0],f=s[a+1],v=s[a+2],_=s[a+3];if(o===0)return e[n+0]=l,e[n+1]=u,e[n+2]=c,void(e[n+3]=h);if(o===1)return e[n+0]=d,e[n+1]=f,e[n+2]=v,void(e[n+3]=_);if(h!==_||l!==d||u!==f||c!==v){let g=1-o,y=l*d+u*f+c*v+h*_,p=y>=0?1:-1,m=1-y*y;if(m>Number.EPSILON){let w=Math.sqrt(m),x=Math.atan2(w,y*p);g=Math.sin(g*x)/w,o=Math.sin(o*x)/w}let S=o*p;if(l=l*g+d*S,u=u*g+f*S,c=c*g+v*S,h=h*g+_*S,g===1-o){let w=1/Math.sqrt(l*l+u*u+c*c+h*h);l*=w,u*=w,c*=w,h*=w}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],u=i[r+2],c=i[r+3],h=s[a],d=s[a+1],f=s[a+2],v=s[a+3];return e[n]=o*v+c*h+l*f-u*d,e[n+1]=l*v+c*d+u*h-o*f,e[n+2]=u*v+c*f+o*d-l*h,e[n+3]=c*v-o*h-l*d-u*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(r/2),h=o(s/2),d=l(i/2),f=l(r/2),v=l(s/2);switch(a){case"XYZ":this._x=d*c*h+u*f*v,this._y=u*f*h-d*c*v,this._z=u*c*v+d*f*h,this._w=u*c*h-d*f*v;break;case"YXZ":this._x=d*c*h+u*f*v,this._y=u*f*h-d*c*v,this._z=u*c*v-d*f*h,this._w=u*c*h+d*f*v;break;case"ZXY":this._x=d*c*h-u*f*v,this._y=u*f*h+d*c*v,this._z=u*c*v+d*f*h,this._w=u*c*h-d*f*v;break;case"ZYX":this._x=d*c*h-u*f*v,this._y=u*f*h+d*c*v,this._z=u*c*v-d*f*h,this._w=u*c*h+d*f*v;break;case"YZX":this._x=d*c*h+u*f*v,this._y=u*f*h+d*c*v,this._z=u*c*v-d*f*h,this._w=u*c*h-d*f*v;break;case"XZY":this._x=d*c*h-u*f*v,this._y=u*f*h-d*c*v,this._z=u*c*v+d*f*h,this._w=u*c*h+d*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],u=n[2],c=n[6],h=n[10],d=i+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(s-u)*f,this._z=(a-r)*f}else if(i>o&&i>h){let f=2*Math.sqrt(1+i-o-h);this._w=(c-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+u)/f}else if(o>h){let f=2*Math.sqrt(1+o-i-h);this._w=(s-u)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+a*o+r*u-s*l,this._y=r*c+a*l+s*o-i*u,this._z=s*c+a*u+i*l-r*o,this._w=a*c-i*o-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-n;return this._w=f*a+n*this._w,this._x=f*i+n*this._x,this._y=f*r+n*this._y,this._z=f*s+n*this._z,this.normalize(),this}let u=Math.sqrt(l),c=Math.atan2(u,o),h=Math.sin((1-n)*c)/u,d=Math.sin(n*c)/u;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(uy.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(uy.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,u=2*(a*r-o*i),c=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*u+a*h-o*c,this.y=i+l*c+o*u-s*h,this.z=r+l*h+s*c-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bd.copy(this).projectOnVector(e),this.sub(Bd)}reflect(e){return this.sub(Bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,4*n)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,3*n)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=2*(Math.random()-.5),n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bd=new C,uy=new qn,Zn=class{constructor(e=new C(1/0,1/0,1/0),n=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Nn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Nn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Nn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(s,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bl.copy(i.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ka),Hl.subVectors(this.max,ka),ms.subVectors(e.a,ka),gs.subVectors(e.b,ka),vs.subVectors(e.c,ka),Gi.subVectors(gs,ms),Wi.subVectors(vs,gs),Sr.subVectors(ms,vs);let n=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-Sr.z,Sr.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,Sr.z,0,-Sr.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-Sr.y,Sr.x,0];return!!Hd(n,ms,gs,vs,Hl)&&(n=[1,0,0,0,1,0,0,0,1],!!Hd(n,ms,gs,vs,Hl)&&(Vl.crossVectors(Gi,Wi),n=[Vl.x,Vl.y,Vl.z],Hd(n,ms,gs,vs,Hl)))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Nn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},ui=[new C,new C,new C,new C,new C,new C,new C,new C],Nn=new C,Bl=new Zn,ms=new C,gs=new C,vs=new C,Gi=new C,Wi=new C,Sr=new C,ka=new C,Hl=new C,Vl=new C,Mr=new C;function Hd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Mr.fromArray(t,s);let o=r.x*Math.abs(Mr.x)+r.y*Math.abs(Mr.y)+r.z*Math.abs(Mr.z),l=e.dot(Mr),u=n.dot(Mr),c=i.dot(Mr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var PS=new Zn,Ba=new C,Vd=new C,Jn=class{constructor(e=new C,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):PS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let n=Ba.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=.5*(i-this.radius);this.center.addScaledVector(Ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(Vd)),this.expandByPoint(Ba.copy(e.center).sub(Vd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new C,Gd=new C,Gl=new C,ji=new C,Wd=new C,Wl=new C,jd=new C,Dr=class{constructor(e=new C,n=new C(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ci.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,n),ci.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Gd.copy(e).add(n).multiplyScalar(.5),Gl.copy(n).sub(e).normalize(),ji.copy(this.origin).sub(Gd);let s=.5*e.distanceTo(n),a=-this.direction.dot(Gl),o=ji.dot(this.direction),l=-ji.dot(Gl),u=ji.lengthSq(),c=Math.abs(1-a*a),h,d,f,v;if(c>0)if(h=a*l-o,d=a*o-l,v=s*c,h>=0)if(d>=-v)if(d<=v){let _=1/c;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*l)+u}else d=s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+u;else d=-s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+u;else d<=-v?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u):d<=v?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+u):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+u);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gd).addScaledVector(Gl,d),f}intersectSphere(e,n){ci.subVectors(e.center,this.origin);let i=ci.dot(this.direction),r=ci.dot(ci)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0?!0:e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,u=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,n)))}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,n,i,r,s){Wd.subVectors(n,e),Wl.subVectors(i,e),jd.crossVectors(Wd,Wl);let a,o=this.direction.dot(jd);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}ji.subVectors(this.origin,e);let l=a*this.direction.dot(Wl.crossVectors(ji,Wl));if(l<0)return null;let u=a*this.direction.dot(Wd.cross(ji));if(u<0||l+u>o)return null;let c=-a*ji.dot(jd);return c<0?null:this.at(c/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class t{constructor(e,n,i,r,s,a,o,l,u,c,h,d,f,v,_,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,u,c,h,d,f,v,_,g)}set(e,n,i,r,s,a,o,l,u,c,h,d,f,v,_,g){let y=this.elements;return y[0]=e,y[4]=n,y[8]=i,y[12]=r,y[1]=s,y[5]=a,y[9]=o,y[13]=l,y[2]=u,y[6]=c,y[10]=h,y[14]=d,y[3]=f,y[7]=v,y[11]=_,y[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*c,f=a*h,v=o*c,_=o*h;n[0]=l*c,n[4]=-l*h,n[8]=u,n[1]=f+v*u,n[5]=d-_*u,n[9]=-o*l,n[2]=_-d*u,n[6]=v+f*u,n[10]=a*l}else if(e.order==="YXZ"){let d=l*c,f=l*h,v=u*c,_=u*h;n[0]=d+_*o,n[4]=v*o-f,n[8]=a*u,n[1]=a*h,n[5]=a*c,n[9]=-o,n[2]=f*o-v,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*c,f=l*h,v=u*c,_=u*h;n[0]=d-_*o,n[4]=-a*h,n[8]=v+f*o,n[1]=f+v*o,n[5]=a*c,n[9]=_-d*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*c,f=a*h,v=o*c,_=o*h;n[0]=l*c,n[4]=v*u-f,n[8]=d*u+_,n[1]=l*h,n[5]=_*u+d,n[9]=f*u-v,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*u,v=o*l,_=o*u;n[0]=l*c,n[4]=_-d*h,n[8]=v*h+f,n[1]=h,n[5]=a*c,n[9]=-o*c,n[2]=-u*c,n[6]=f*h+v,n[10]=d-_*h}else if(e.order==="XZY"){let d=a*l,f=a*u,v=o*l,_=o*u;n[0]=l*c,n[4]=-h,n[8]=u*c,n[1]=d*h+_,n[5]=a*c,n[9]=f*h-v,n[2]=v*h-f,n[6]=o*c,n[10]=_*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(LS,e,IS)}lookAt(e,n,i){let r=this.elements;return sn.subVectors(e,n),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),Xi.crossVectors(i,sn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),Xi.crossVectors(i,sn)),Xi.normalize(),jl.crossVectors(sn,Xi),r[0]=Xi.x,r[4]=jl.x,r[8]=sn.x,r[1]=Xi.y,r[5]=jl.y,r[9]=sn.y,r[2]=Xi.z,r[6]=jl.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],h=i[5],d=i[9],f=i[13],v=i[2],_=i[6],g=i[10],y=i[14],p=i[3],m=i[7],S=i[11],w=i[15],x=r[0],M=r[4],L=r[8],N=r[12],U=r[1],q=r[5],P=r[9],j=r[13],X=r[2],le=r[6],ye=r[10],re=r[14],K=r[3],te=r[7],G=r[11],ee=r[15];return s[0]=a*x+o*U+l*X+u*K,s[4]=a*M+o*q+l*le+u*te,s[8]=a*L+o*P+l*ye+u*G,s[12]=a*N+o*j+l*re+u*ee,s[1]=c*x+h*U+d*X+f*K,s[5]=c*M+h*q+d*le+f*te,s[9]=c*L+h*P+d*ye+f*G,s[13]=c*N+h*j+d*re+f*ee,s[2]=v*x+_*U+g*X+y*K,s[6]=v*M+_*q+g*le+y*te,s[10]=v*L+_*P+g*ye+y*G,s[14]=v*N+_*j+g*re+y*ee,s[3]=p*x+m*U+S*X+w*K,s[7]=p*M+m*q+S*le+w*te,s[11]=p*L+m*P+S*ye+w*G,s[15]=p*N+m*j+S*re+w*ee,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],u=e[13],c=e[2],h=e[6],d=e[10],f=e[14];return e[3]*(+s*l*h-r*u*h-s*o*d+i*u*d+r*o*f-i*l*f)+e[7]*(+n*l*f-n*u*d+s*a*d-r*a*f+r*u*c-s*l*c)+e[11]*(+n*u*h-n*o*f-s*a*h+i*a*f+s*o*c-i*u*c)+e[15]*(-r*o*c-n*l*h+n*o*d+r*a*h-i*a*d+i*l*c)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],u=e[7],c=e[8],h=e[9],d=e[10],f=e[11],v=e[12],_=e[13],g=e[14],y=e[15],p=h*g*u-_*d*u+_*l*f-o*g*f-h*l*y+o*d*y,m=v*d*u-c*g*u-v*l*f+a*g*f+c*l*y-a*d*y,S=c*_*u-v*h*u+v*o*f-a*_*f-c*o*y+a*h*y,w=v*h*l-c*_*l-v*o*d+a*_*d+c*o*g-a*h*g,x=n*p+i*m+r*S+s*w;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/x;return e[0]=p*M,e[1]=(_*d*s-h*g*s-_*r*f+i*g*f+h*r*y-i*d*y)*M,e[2]=(o*g*s-_*l*s+_*r*u-i*g*u-o*r*y+i*l*y)*M,e[3]=(h*l*s-o*d*s-h*r*u+i*d*u+o*r*f-i*l*f)*M,e[4]=m*M,e[5]=(c*g*s-v*d*s+v*r*f-n*g*f-c*r*y+n*d*y)*M,e[6]=(v*l*s-a*g*s-v*r*u+n*g*u+a*r*y-n*l*y)*M,e[7]=(a*d*s-c*l*s+c*r*u-n*d*u-a*r*f+n*l*f)*M,e[8]=S*M,e[9]=(v*h*s-c*_*s-v*i*f+n*_*f+c*i*y-n*h*y)*M,e[10]=(a*_*s-v*o*s+v*i*u-n*_*u-a*i*y+n*o*y)*M,e[11]=(c*o*s-a*h*s-c*i*u+n*h*u+a*i*f-n*o*f)*M,e[12]=w*M,e[13]=(c*_*r-v*h*r+v*i*d-n*_*d-c*i*g+n*h*g)*M,e[14]=(v*o*r-a*_*r-v*i*l+n*_*l+a*i*g-n*o*g)*M,e[15]=(a*h*r-c*o*r+c*i*l-n*h*l-a*i*d+n*o*d)*M,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,u=s*a,c=s*o;return this.set(u*a+i,u*o-r*l,u*l+r*o,0,u*o+r*l,c*o+i,c*l-r*a,0,u*l-r*o,c*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,u=s+s,c=a+a,h=o+o,d=s*u,f=s*c,v=s*h,_=a*c,g=a*h,y=o*h,p=l*u,m=l*c,S=l*h,w=i.x,x=i.y,M=i.z;return r[0]=(1-(_+y))*w,r[1]=(f+S)*w,r[2]=(v-m)*w,r[3]=0,r[4]=(f-S)*x,r[5]=(1-(d+y))*x,r[6]=(g+p)*x,r[7]=0,r[8]=(v+m)*M,r[9]=(g-p)*M,r[10]=(1-(d+_))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=ys.set(r[0],r[1],r[2]).length(),a=ys.set(r[4],r[5],r[6]).length(),o=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Dn.copy(this);let l=1/s,u=1/a,c=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=c,Dn.elements[9]*=c,Dn.elements[10]*=c,n.setFromRotationMatrix(Dn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=2e3){let l=this.elements,u=2*s/(n-e),c=2*s/(i-r),h=(n+e)/(n-e),d=(i+r)/(i-r),f,v;if(o===Us)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==wu)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-s),v=-a*s/(a-s)}return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=2e3){let l=this.elements,u=1/(n-e),c=1/(i-r),h=1/(a-s),d=(n+e)*u,f=(i+r)*c,v,_;if(o===Us)v=(a+s)*h,_=-2*h;else{if(o!==wu)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);v=s*h,_=-1*h}return l[0]=2*u,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},ys=new C,Dn=new Pe,LS=new C(0,0,0),IS=new C(1,1,1),Xi=new C,jl=new C,sn=new C,cy=new Pe,hy=new qn,Ru=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],u=r[5],c=r[9],h=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return cy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cy,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return hy.setFromEuler(this),this.setFromQuaternion(hy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ru.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!=0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},NS=0,dy=new C,_s=new qn,hi=new Pe,Xl=new C,Ha=new C,DS=new C,US=new qn,py=new C(1,0,0),fy=new C(0,1,0),my=new C(0,0,1),OS={type:"added"},FS={type:"removed"},ln=class t extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new C,n=new Ru,i=new qn,r=new C(1,1,1);n._onChange((function(){i.setFromEuler(n,!1)})),i._onChange((function(){n.setFromQuaternion(i,void 0,!1)})),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Re}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return _s.setFromAxisAngle(e,n),this.quaternion.multiply(_s),this}rotateOnWorldAxis(e,n){return _s.setFromAxisAngle(e,n),this.quaternion.premultiply(_s),this}rotateX(e){return this.rotateOnAxis(py,e)}rotateY(e){return this.rotateOnAxis(fy,e)}rotateZ(e){return this.rotateOnAxis(my,e)}translateOnAxis(e,n){return dy.copy(e).applyQuaternion(this.quaternion),this.position.add(dy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(py,e)}translateY(e){return this.translateOnAxis(fy,e)}translateZ(e){return this.translateOnAxis(my,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Xl.copy(e):Xl.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ha,Xl,this.up):hi.lookAt(Xl,Ha,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),_s.setFromRotationMatrix(hi),this.quaternion.premultiply(_s.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(OS)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(FS)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,DS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,US,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++){let s=n[i];s.matrixWorldAutoUpdate!==!0&&e!==!0||s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++){let o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map((o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()}))),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()})),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),u=a(e.textures),c=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ln.DEFAULT_UP=new C(0,1,0),ln.DEFAULT_MATRIX_AUTO_UPDATE=!0,ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new C,di=new C,Xd=new C,pi=new C,xs=new C,Ss=new C,gy=new C,Yd=new C,qd=new C,Zd=new C,Yl=!1,Rr=class t{constructor(e=new C,n=new C,i=new C){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Un.subVectors(e,n),r.cross(Un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Un.subVectors(r,n),di.subVectors(i,n),Xd.subVectors(e,n);let a=Un.dot(Un),o=Un.dot(di),l=Un.dot(Xd),u=di.dot(di),c=di.dot(Xd),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,f=(u*l-o*c)*d,v=(a*c-o*l)*d;return s.set(1-f-v,v,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,pi)!==null&&pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getUV(e,n,i,r,s,a,o,l){return Yl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Yl=!0),this.getInterpolation(e,n,i,r,s,a,o,l)}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,pi.x),l.addScaledVector(a,pi.y),l.addScaledVector(o,pi.z),l)}static isFrontFacing(e,n,i,r){return Un.subVectors(i,n),di.subVectors(e,n),Un.cross(di).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),di.subVectors(this.a,this.b),.5*Un.cross(di).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return Yl===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Yl=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;xs.subVectors(r,i),Ss.subVectors(s,i),Yd.subVectors(e,i);let l=xs.dot(Yd),u=Ss.dot(Yd);if(l<=0&&u<=0)return n.copy(i);qd.subVectors(e,r);let c=xs.dot(qd),h=Ss.dot(qd);if(c>=0&&h<=c)return n.copy(r);let d=l*h-c*u;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),n.copy(i).addScaledVector(xs,a);Zd.subVectors(e,s);let f=xs.dot(Zd),v=Ss.dot(Zd);if(v>=0&&f<=v)return n.copy(s);let _=f*u-l*v;if(_<=0&&u>=0&&v<=0)return o=u/(u-v),n.copy(i).addScaledVector(Ss,o);let g=c*v-f*h;if(g<=0&&h-c>=0&&f-v>=0)return gy.subVectors(s,r),o=(h-c)/(h-c+(f-v)),n.copy(r).addScaledVector(gy,o);let y=1/(g+_+d);return a=_*y,o=d*y,n.copy(i).addScaledVector(xs,a).addScaledVector(Ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},f_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ql={h:0,s:0,l:0};function Jd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}var Fe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ve.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=Ve.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ve.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=Ve.workingColorSpace){if(e=TS(e,1),n=Et(n,0,1),i=Et(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Jd(a,s,e+1/3),this.g=Jd(a,s,e),this.b=Jd(a,s,e-1/3)}return Ve.toWorkingColorSpace(this,r),this}setStyle(e,n=Mt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Mt){let i=f_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=zd(e.r),this.g=zd(e.g),this.b=zd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return Ve.fromWorkingColorSpace(Nt.copy(this),e),65536*Math.round(Et(255*Nt.r,0,255))+256*Math.round(Et(255*Nt.g,0,255))+Math.round(Et(255*Nt.b,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Nt.copy(this),n);let i=Nt.r,r=Nt.g,s=Nt.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let h=a-o;switch(u=c<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Nt.copy(this),n),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Mt){Ve.fromWorkingColorSpace(Nt.copy(this),e);let n=Nt.r,i=Nt.g,r=Nt.b;return e!==Mt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*n)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,n,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+n,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Yi),e.getHSL(ql);let i=Od(Yi.h,ql.h,n),r=Od(Yi.s,ql.s,n),s=Od(Yi.l,ql.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Fe;Fe.NAMES=f_;var zS=0,er=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=1,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hp,this.blendDst=dp,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i:console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`)}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hp&&(i.blendSrc=this.blendSrc),this.blendDst!==dp&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pu=class extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=i_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ZE=kS();function kS(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let u=l-127;u<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):u<-14?(i[l]=1024>>-u-14,i[256|l]=1024>>-u-14|32768,r[l]=-u-1,r[256|l]=-u-1):u<=15?(i[l]=u+15<<10,i[256|l]=u+15<<10|32768,r[l]=13,r[256|l]=13):u<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let u=l<<13,c=0;for(;(8388608&u)==0;)u<<=1,c-=8388608;u&=-8388609,c+=947912704,s[l]=u|c}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}var lt=new C,Zl=new he,wt=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=iy,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Zl.fromBufferAttribute(this,n),Zl.applyMatrix3(e),this.setXY(n,Zl.x,Zl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)lt.fromBufferAttribute(this,n),lt.applyMatrix3(e),this.setXYZ(n,lt.x,lt.y,lt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)lt.fromBufferAttribute(this,n),lt.applyMatrix4(e),this.setXYZ(n,lt.x,lt.y,lt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)lt.fromBufferAttribute(this,n),lt.applyNormalMatrix(e),this.setXYZ(n,lt.x,lt.y,lt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)lt.fromBufferAttribute(this,n),lt.transformDirection(e),this.setXYZ(n,lt.x,lt.y,lt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=za(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=za(n,this.array)),n}setX(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=za(n,this.array)),n}setY(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=za(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=za(n,this.array)),n}setW(e,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Zt(n,this.array),i=Zt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Zt(n,this.array),i=Zt(i,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==iy&&(e.usage=this.usage),e}};var Lu=class extends wt{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Iu=class extends wt{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Te=class extends wt{constructor(e,n,i){super(new Float32Array(e),n,i)}};var BS=0,xn=new Pe,Kd=new ln,Ms=new C,an=new Zn,Va=new Zn,vt=new C,je=class t extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(p_(e)?Iu:Lu)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Re().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,n,i){return xn.makeTranslation(e,n,i),this.applyMatrix4(xn),this}scale(e,n,i){return xn.makeScale(e,n,i),this.applyMatrix4(xn),this}lookAt(e){return Kd.lookAt(e),Kd.updateMatrix(),this.applyMatrix4(Kd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Te(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];an.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),void this.boundingSphere.set(new C,1/0);if(e){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(an.min,Va.min),an.expandByPoint(vt),vt.addVectors(an.max,Va.max),an.expandByPoint(vt)):(an.expandByPoint(Va.min),an.expandByPoint(Va.max))}an.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vt));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)vt.fromBufferAttribute(o,u),l&&(Ms.fromBufferAttribute(e,u),vt.add(Ms)),r=Math.max(r,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=e.array,r=n.position.array,s=n.normal.array,a=n.uv.array,o=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,u=[],c=[];for(let U=0;U<o;U++)u[U]=new C,c[U]=new C;let h=new C,d=new C,f=new C,v=new he,_=new he,g=new he,y=new C,p=new C;function m(U,q,P){h.fromArray(r,3*U),d.fromArray(r,3*q),f.fromArray(r,3*P),v.fromArray(a,2*U),_.fromArray(a,2*q),g.fromArray(a,2*P),d.sub(h),f.sub(h),_.sub(v),g.sub(v);let j=1/(_.x*g.y-g.x*_.y);isFinite(j)&&(y.copy(d).multiplyScalar(g.y).addScaledVector(f,-_.y).multiplyScalar(j),p.copy(f).multiplyScalar(_.x).addScaledVector(d,-g.x).multiplyScalar(j),u[U].add(y),u[q].add(y),u[P].add(y),c[U].add(p),c[q].add(p),c[P].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let U=0,q=S.length;U<q;++U){let P=S[U],j=P.start;for(let X=j,le=j+P.count;X<le;X+=3)m(i[X+0],i[X+1],i[X+2])}let w=new C,x=new C,M=new C,L=new C;function N(U){M.fromArray(s,3*U),L.copy(M);let q=u[U];w.copy(q),w.sub(M.multiplyScalar(M.dot(q))).normalize(),x.crossVectors(L,q);let P=x.dot(c[U])<0?-1:1;l[4*U]=w.x,l[4*U+1]=w.y,l[4*U+2]=w.z,l[4*U+3]=P}for(let U=0,q=S.length;U<q;++U){let P=S[U],j=P.start;for(let X=j,le=j+P.count;X<le;X+=3)N(i[X+0]),N(i[X+1]),N(i[X+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wt(new Float32Array(3*n.count),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new C,s=new C,a=new C,o=new C,l=new C,u=new C,c=new C,h=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let v=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,_),u.fromBufferAttribute(i,g),o.add(c),l.add(c),u.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),c.subVectors(a,s),h.subVectors(r,s),c.cross(h),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)vt.fromBufferAttribute(e,n),vt.normalize(),e.setXYZ(n,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,h=o.normalized,d=new u.constructor(l.length*c),f=0,v=0;for(let _=0,g=l.length;_<g;_++){f=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*c;for(let y=0;y<c;y++)d[v++]=u[f++]}return new wt(d,c,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let c=0,h=u.length;c<h;c++){let d=e(u[c],i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let h=0,d=u.length;h<d;h++){let f=u[h];c.push(f.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let u in r){let c=r[u];this.setAttribute(u,c.clone(n))}let s=e.morphAttributes;for(let u in s){let c=[],h=s[u];for(let d=0,f=h.length;d<f;d++)c.push(h[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,c=a.length;u<c;u++){let h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vy=new Pe,Er=new Dr,Jl=new Jn,yy=new C,Es=new C,ws=new C,Ts=new C,$d=new C,Kl=new C,$l=new he,Ql=new he,eu=new he,_y=new C,xy=new C,Sy=new C,tu=new C,nu=new C,Dt=class extends ln{constructor(e=new je,n=new Pu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Kl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let c=o[l],h=s[l];c!==0&&($d.fromBufferAttribute(h,e),a?Kl.addScaledVector($d,c):Kl.addScaledVector($d.sub(n),c))}n.add(Kl)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(s),Er.copy(e.ray).recast(e.near),Jl.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Jl,yy)===null||Er.origin.distanceToSquared(yy)>(e.far-e.near)**2))return;vy.copy(s).invert(),Er.copy(e.ray).applyMatrix4(vy),i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,n,Er)}}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let g=d[v],y=a[g.materialIndex];for(let p=Math.max(g.start,f.start),m=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));p<m;p+=3)r=iu(this,y,e,i,u,c,h,o.getX(p),o.getX(p+1),o.getX(p+2)),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=g.materialIndex,n.push(r))}else for(let v=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);v<_;v+=3)r=iu(this,a,e,i,u,c,h,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),n.push(r));else if(l!==void 0)if(Array.isArray(a))for(let v=0,_=d.length;v<_;v++){let g=d[v],y=a[g.materialIndex];for(let p=Math.max(g.start,f.start),m=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));p<m;p+=3)r=iu(this,y,e,i,u,c,h,p,p+1,p+2),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=g.materialIndex,n.push(r))}else for(let v=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);v<_;v+=3)r=iu(this,a,e,i,u,c,h,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}};function iu(t,e,n,i,r,s,a,o,l,u){t.getVertexPosition(o,Es),t.getVertexPosition(l,ws),t.getVertexPosition(u,Ts);let c=(function(h,d,f,v,_,g,y,p){let m;if(m=d.side===Jt?v.intersectTriangle(y,g,_,!0,p):v.intersectTriangle(_,g,y,d.side===$i,p),m===null)return null;nu.copy(p),nu.applyMatrix4(h.matrixWorld);let S=f.ray.origin.distanceTo(nu);return S<f.near||S>f.far?null:{distance:S,point:nu.clone(),object:h}})(t,e,n,i,Es,ws,Ts,tu);if(c){r&&($l.fromBufferAttribute(r,o),Ql.fromBufferAttribute(r,l),eu.fromBufferAttribute(r,u),c.uv=Rr.getInterpolation(tu,Es,ws,Ts,$l,Ql,eu,new he)),s&&($l.fromBufferAttribute(s,o),Ql.fromBufferAttribute(s,l),eu.fromBufferAttribute(s,u),c.uv1=Rr.getInterpolation(tu,Es,ws,Ts,$l,Ql,eu,new he),c.uv2=c.uv1),a&&(_y.fromBufferAttribute(a,o),xy.fromBufferAttribute(a,l),Sy.fromBufferAttribute(a,u),c.normal=Rr.getInterpolation(tu,Es,ws,Ts,_y,xy,Sy,new C),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new C,materialIndex:0};Rr.getNormal(Es,ws,Ts,h.normal),c.face=h}return c}var Os=class t extends je{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],u=[],c=[],h=[],d=0,f=0;function v(_,g,y,p,m,S,w,x,M,L,N){let U=S/M,q=w/L,P=S/2,j=w/2,X=x/2,le=M+1,ye=L+1,re=0,K=0,te=new C;for(let G=0;G<ye;G++){let ee=G*q-j;for(let pe=0;pe<le;pe++){let b=pe*U-P;te[_]=b*p,te[g]=ee*m,te[y]=X,u.push(te.x,te.y,te.z),te[_]=0,te[g]=0,te[y]=x>0?1:-1,c.push(te.x,te.y,te.z),h.push(pe/M),h.push(1-G/L),re+=1}}for(let G=0;G<L;G++)for(let ee=0;ee<M;ee++){let pe=d+ee+le*G,b=d+ee+le*(G+1),T=d+(ee+1)+le*(G+1),H=d+(ee+1)+le*G;l.push(pe,b,H),l.push(b,T,H),K+=6}o.addGroup(f,K,N),f+=K,d+=re}v("z","y","x",-1,-1,i,n,e,a,s,0),v("z","y","x",1,-1,i,n,-e,a,s,1),v("x","z","y",1,1,e,i,n,r,a,2),v("x","z","y",1,-1,e,i,-n,r,a,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Te(u,3)),this.setAttribute("normal",new Te(c,3)),this.setAttribute("uv",new Te(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fs(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Bt(t){let e={};for(let n=0;n<t.length;n++){let i=Fs(t[n]);for(let r in i)e[r]=i[r]}return e}function m_(t){return t.getRenderTarget()===null?t.outputColorSpace:Ve.workingColorSpace}var HS={clone:Fs,merge:Bt},un=class extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=(function(n){let i=[];for(let r=0;r<n.length;r++)i.push(n[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ka=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Us}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vt=class extends Ka{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=2*yp*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*vu*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*yp*Math.atan(Math.tan(.5*vu*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(.5*vu*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/u,r*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},bs=-90,Mp=class extends ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vt(bs,1,e,n);r.layers=this.layers,this.add(r);let s=new Vt(bs,1,e,n);s.layers=this.layers,this.add(s);let a=new Vt(bs,1,e,n);a.layers=this.layers,this.add(a);let o=new Vt(bs,1,e,n);o.layers=this.layers,this.add(o);let l=new Vt(bs,1,e,n);l.layers=this.layers,this.add(l);let u=new Vt(bs,1,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let u of n)this.remove(u);if(e===Us)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==wu)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,u,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,u),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(n,c),e.setRenderTarget(h,d,f),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Nu=class extends Sn{constructor(e,n,i,r,s,a,o,l,u,c){super(e=e!==void 0?e:[],n=n!==void 0?n:Is,i,r,s,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ep=class extends _i{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Wa("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Nr?Mt:Yn),this.texture=new Nu(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0&&n.generateMipmaps,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:on}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Os(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:0});s.uniforms.tEquirect.value=n;let a=new Dt(r,s),o=n.minFilter;return n.minFilter===yu&&(n.minFilter=on),new Mp(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},Qd=new C,VS=new C,GS=new Re,mi=class{constructor(e=new C(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Qd.subVectors(i,n).cross(VS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Qd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||GS.getNormalMatrix(e),r=this.coplanarPoint(Qd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Jn,ru=new C,$a=class{constructor(e=new mi,n=new mi,i=new mi,r=new mi,s=new mi,a=new mi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=2e3){let i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],u=r[4],c=r[5],h=r[6],d=r[7],f=r[8],v=r[9],_=r[10],g=r[11],y=r[12],p=r[13],m=r[14],S=r[15];if(i[0].setComponents(l-s,d-u,g-f,S-y).normalize(),i[1].setComponents(l+s,d+u,g+f,S+y).normalize(),i[2].setComponents(l+a,d+c,g+v,S+p).normalize(),i[3].setComponents(l-a,d-c,g-v,S-p).normalize(),i[4].setComponents(l-o,d-h,g-_,S-m).normalize(),n===Us)i[5].setComponents(l+o,d+h,g+_,S+m).normalize();else{if(n!==wu)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);i[5].setComponents(o,h,_,m).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(ru.x=r.normal.x>0?e.max.x:e.min.x,ru.y=r.normal.y>0?e.max.y:e.min.y,ru.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ru)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function g_(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function WS(t,e){let n=e.isWebGL2,i=new WeakMap;return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),i.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let s=i.get(r);s&&(t.deleteBuffer(s.buffer),i.delete(r))},update:function(r,s){if(r.isGLBufferAttribute){let o=i.get(r);return void((!o||o.version<r.version)&&i.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version}))}r.isInterleavedBufferAttribute&&(r=r.data);let a=i.get(r);if(a===void 0)i.set(r,(function(o,l){let u=o.array,c=o.usage,h=u.byteLength,d=t.createBuffer(),f;if(t.bindBuffer(l,d),t.bufferData(l,u,c),o.onUploadCallback(),u instanceof Float32Array)f=t.FLOAT;else if(u instanceof Uint16Array)if(o.isFloat16BufferAttribute){if(!n)throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");f=t.HALF_FLOAT}else f=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=t.SHORT;else if(u instanceof Uint32Array)f=t.UNSIGNED_INT;else if(u instanceof Int32Array)f=t.INT;else if(u instanceof Int8Array)f=t.BYTE;else if(u instanceof Uint8Array)f=t.UNSIGNED_BYTE;else{if(!(u instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);f=t.UNSIGNED_BYTE}return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}})(r,s));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(o,l,u){let c=l.array,h=l._updateRange,d=l.updateRanges;if(t.bindBuffer(u,o),h.count===-1&&d.length===0&&t.bufferSubData(u,0,c),d.length!==0){for(let f=0,v=d.length;f<v;f++){let _=d[f];n?t.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count):t.bufferSubData(u,_.start*c.BYTES_PER_ELEMENT,c.subarray(_.start,_.start+_.count))}l.clearUpdateRanges()}h.count!==-1&&(n?t.bufferSubData(u,h.offset*c.BYTES_PER_ELEMENT,c,h.offset,h.count):t.bufferSubData(u,h.offset*c.BYTES_PER_ELEMENT,c.subarray(h.offset,h.offset+h.count)),h.count=-1),l.onUploadCallback()})(a.buffer,r,s),a.version=r.version}}}}var zs=class t extends je{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),u=o+1,c=l+1,h=e/o,d=n/l,f=[],v=[],_=[],g=[];for(let y=0;y<c;y++){let p=y*d-a;for(let m=0;m<u;m++){let S=m*h-s;v.push(S,-p,0),_.push(0,0,1),g.push(m/o),g.push(1-y/l)}}for(let y=0;y<l;y++)for(let p=0;p<o;p++){let m=p+u*y,S=p+u*(y+1),w=p+1+u*(y+1),x=p+1+u*y;f.push(m,S,x),f.push(S,w,x)}this.setIndex(f),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Ae={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},me={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},jn={basic:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Bt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Bt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Bt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Bt([me.points,me.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Bt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Bt([me.common,me.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Bt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Bt([me.sprite,me.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distanceRGBA:{uniforms:Bt([me.common,me.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distanceRGBA_vert,fragmentShader:Ae.distanceRGBA_frag},shadow:{uniforms:Bt([me.lights,me.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};jn.physical={uniforms:Bt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var su={r:0,b:0,g:0};function jS(t,e,n,i,r,s,a){let o=new Fe(0),l,u,c=s===!0?0:1,h=null,d=0,f=null;function v(_,g){_.getRGB(su,m_(t)),i.buffers.color.setClear(su.r,su.g,su.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(_,g=1){o.set(_),c=g,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,v(o,c)},render:function(_,g){let y=!1,p=g.isScene===!0?g.background:null;p&&p.isTexture&&(p=(g.backgroundBlurriness>0?n:e).get(p)),p===null?v(o,c):p&&p.isColor&&(v(p,1),y=!0);let m=t.xr.getEnvironmentBlendMode();m==="additive"?i.buffers.color.setClear(0,0,0,1,a):m==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||y)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),p&&(p.isCubeTexture||p.mapping===Ku)?(u===void 0&&(u=new Dt(new Os(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:Fs(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=p,u.material.uniforms.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.toneMapped=Ve.getTransfer(p.colorSpace)!==qe,h===p&&d===p.version&&f===t.toneMapping||(u.material.needsUpdate=!0,h=p,d=p.version,f=t.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Dt(new zs(2,2),new un({name:"BackgroundMaterial",uniforms:Fs(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(p.colorSpace)!==qe,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),h===p&&d===p.version&&f===t.toneMapping||(l.material.needsUpdate=!0,h=p,d=p.version,f=t.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}}}function XS(t,e,n,i){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,o={},l=f(null),u=l,c=!1;function h(w){return i.isWebGL2?t.bindVertexArray(w):s.bindVertexArrayOES(w)}function d(w){return i.isWebGL2?t.deleteVertexArray(w):s.deleteVertexArrayOES(w)}function f(w){let x=[],M=[],L=[];for(let N=0;N<r;N++)x[N]=0,M[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:M,attributeDivisors:L,object:w,attributes:{},index:null}}function v(){let w=u.newAttributes;for(let x=0,M=w.length;x<M;x++)w[x]=0}function _(w){g(w,0)}function g(w,x){let M=u.newAttributes,L=u.enabledAttributes,N=u.attributeDivisors;M[w]=1,L[w]===0&&(t.enableVertexAttribArray(w),L[w]=1),N[w]!==x&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](w,x),N[w]=x)}function y(){let w=u.newAttributes,x=u.enabledAttributes;for(let M=0,L=x.length;M<L;M++)x[M]!==w[M]&&(t.disableVertexAttribArray(M),x[M]=0)}function p(w,x,M,L,N,U,q){q===!0?t.vertexAttribIPointer(w,x,M,N,U):t.vertexAttribPointer(w,x,M,L,N,U)}function m(){S(),c=!0,u!==l&&(u=l,h(u.object))}function S(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:function(w,x,M,L,N){let U=!1;if(a){let q=(function(P,j,X){let le=X.wireframe===!0,ye=o[P.id];ye===void 0&&(ye={},o[P.id]=ye);let re=ye[j.id];re===void 0&&(re={},ye[j.id]=re);let K=re[le];return K===void 0&&(K=f(i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()),re[le]=K),K})(L,M,x);u!==q&&(u=q,h(u.object)),U=(function(P,j,X,le){let ye=u.attributes,re=j.attributes,K=0,te=X.getAttributes();for(let G in te)if(te[G].location>=0){let ee=ye[G],pe=re[G];if(pe===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),ee===void 0||ee.attribute!==pe||pe&&ee.data!==pe.data)return!0;K++}return u.attributesNum!==K||u.index!==le})(w,L,M,N),U&&(function(P,j,X,le){let ye={},re=j.attributes,K=0,te=X.getAttributes();for(let G in te)if(te[G].location>=0){let ee=re[G];ee===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor));let pe={};pe.attribute=ee,ee&&ee.data&&(pe.data=ee.data),ye[G]=pe,K++}u.attributes=ye,u.attributesNum=K,u.index=le})(w,L,M,N)}else{let q=x.wireframe===!0;u.geometry===L.id&&u.program===M.id&&u.wireframe===q||(u.geometry=L.id,u.program=M.id,u.wireframe=q,U=!0)}N!==null&&n.update(N,t.ELEMENT_ARRAY_BUFFER),(U||c)&&(c=!1,(function(q,P,j,X){if(i.isWebGL2===!1&&(q.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let le=X.attributes,ye=j.getAttributes(),re=P.defaultAttributeValues;for(let K in ye){let te=ye[K];if(te.location>=0){let G=le[K];if(G===void 0&&(K==="instanceMatrix"&&q.instanceMatrix&&(G=q.instanceMatrix),K==="instanceColor"&&q.instanceColor&&(G=q.instanceColor)),G!==void 0){let ee=G.normalized,pe=G.itemSize,b=n.get(G);if(b===void 0)continue;let T=b.buffer,H=b.type,$=b.bytesPerElement,D=i.isWebGL2===!0&&(H===t.INT||H===t.UNSIGNED_INT||G.gpuType===s_);if(G.isInterleavedBufferAttribute){let Z=G.data,F=Z.stride,B=G.offset;if(Z.isInstancedInterleavedBuffer){for(let V=0;V<te.locationSize;V++)g(te.location+V,Z.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let V=0;V<te.locationSize;V++)_(te.location+V);t.bindBuffer(t.ARRAY_BUFFER,T);for(let V=0;V<te.locationSize;V++)p(te.location+V,pe/te.locationSize,H,ee,F*$,(B+pe/te.locationSize*V)*$,D)}else{if(G.isInstancedBufferAttribute){for(let Z=0;Z<te.locationSize;Z++)g(te.location+Z,G.meshPerAttribute);q.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Z=0;Z<te.locationSize;Z++)_(te.location+Z);t.bindBuffer(t.ARRAY_BUFFER,T);for(let Z=0;Z<te.locationSize;Z++)p(te.location+Z,pe/te.locationSize,H,ee,pe*$,pe/te.locationSize*Z*$,D)}}else if(re!==void 0){let ee=re[K];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(te.location,ee);break;case 3:t.vertexAttrib3fv(te.location,ee);break;case 4:t.vertexAttrib4fv(te.location,ee);break;default:t.vertexAttrib1fv(te.location,ee)}}}}y()})(w,x,M,L),N!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(N).buffer))},reset:m,resetDefaultState:S,dispose:function(){m();for(let w in o){let x=o[w];for(let M in x){let L=x[M];for(let N in L)d(L[N].object),delete L[N];delete x[M]}delete o[w]}},releaseStatesOfGeometry:function(w){if(o[w.id]===void 0)return;let x=o[w.id];for(let M in x){let L=x[M];for(let N in L)d(L[N].object),delete L[N];delete x[M]}delete o[w.id]},releaseStatesOfProgram:function(w){for(let x in o){let M=o[x];if(M[w.id]===void 0)continue;let L=M[w.id];for(let N in L)d(L[N].object),delete L[N];delete M[w.id]}},initAttributes:v,enableAttribute:_,disableUnusedAttributes:y}}function YS(t,e,n,i){let r=i.isWebGL2,s;this.setMode=function(a){s=a},this.render=function(a,o){t.drawArrays(s,a,o),n.update(o,s,1)},this.renderInstances=function(a,o,l){if(l===0)return;let u,c;if(r)u=t,c="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),c="drawArraysInstancedANGLE",u===null)return void console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");u[c](s,a,o,l),n.update(o,s,l)},this.renderMultiDraw=function(a,o,l){if(l===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let c=0;c<l;c++)this.render(a[c],o[c]);else{u.multiDrawArraysWEBGL(s,a,0,o,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];n.update(c,s,1)}}}function qS(t,e,n){let i;function r(S){if(S==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=s||e.has("WEBGL_draw_buffers"),u=n.logarithmicDepthBuffer===!0,c=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_TEXTURE_SIZE),f=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),v=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),p=h>0,m=s||e.has("OES_texture_float");return{isWebGL2:s,drawBuffers:l,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:c,maxVertexTextures:h,maxTextureSize:d,maxCubemapSize:f,maxAttributes:v,maxVertexUniforms:_,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:p,floatFragmentTextures:m,floatVertexTextures:p&&m,maxSamples:s?t.getParameter(t.MAX_SAMPLES):0}}function ZS(t){let e=this,n=null,i=0,r=!1,s=!1,a=new mi,o=new Re,l={value:null,needsUpdate:!1};function u(c,h,d,f){let v=c!==null?c.length:0,_=null;if(v!==0){if(_=l.value,f!==!0||_===null){let g=d+4*v,y=h.matrixWorldInverse;o.getNormalMatrix(y),(_===null||_.length<g)&&(_=new Float32Array(g));for(let p=0,m=d;p!==v;++p,m+=4)a.copy(c[p]).applyMatrix4(y,o),a.normal.toArray(_,m),_[m+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,h){let d=c.length!==0||h||i!==0||r;return r=h,i=c.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,h){n=u(c,h,0)},this.setState=function(c,h,d){let f=c.clippingPlanes,v=c.clipIntersection,_=c.clipShadows,g=t.get(c);if(!r||f===null||f.length===0||s&&!_)s?u(null):(function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let y=s?0:i,p=4*y,m=g.clippingState||null;l.value=m,m=u(f,h,p,d);for(let S=0;S!==p;++S)m[S]=n[S];g.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}}}function JS(t){let e=new WeakMap;function n(r,s){return s===pp?r.mapping=Is:s===fp&&(r.mapping=Ns),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===pp||s===fp){if(e.has(r))return n(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Ep(a.height/2);return o.fromEquirectangularTexture(t,r),e.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}var wp=class extends Ka{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},My=[.125,.215,.35,.446,.526,.582],Ga=20,ep=new wp,Ey=new Fe,tp=null,np=0,ip=0,Tr=(1+Math.sqrt(5))/2,As=1/Tr,wy=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Tr,As),new C(0,Tr,-As),new C(As,0,Tr),new C(-As,0,Tr),new C(Tr,As,0),new C(-Tr,As,0)],Du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){tp=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ay(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=by(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(tp,np,ip),e.scissorTest=!1,au(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Is||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),tp=this._renderer.getRenderTarget(),np=this._renderer.getActiveCubeFace(),ip=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:on,minFilter:on,generateMipmaps:!1,type:Za,format:Xn,colorSpace:yi,depthBuffer:!1},r=Ty(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ty(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],u=[],c=a,h=a-4+1+My.length;for(let d=0;d<h;d++){let f=Math.pow(2,c);l.push(f);let v=1/f;d>a-4?v=My[d-a+4-1]:d===0&&(v=0),u.push(v);let _=1/(f-2),g=-_,y=1+_,p=[g,g,y,g,y,y,g,g,y,y,g,y],m=6,S=6,w=3,x=2,M=1,L=new Float32Array(w*S*m),N=new Float32Array(x*S*m),U=new Float32Array(M*S*m);for(let P=0;P<m;P++){let j=P%3*2/3-1,X=P>2?0:-1,le=[j,X,0,j+2/3,X,0,j+2/3,X+1,0,j,X,0,j+2/3,X+1,0,j,X+1,0];L.set(le,w*S*P),N.set(p,x*S*P);let ye=[P,P,P,P,P,P];U.set(ye,M*S*P)}let q=new je;q.setAttribute("position",new wt(L,w)),q.setAttribute("uv",new wt(N,x)),q.setAttribute("faceIndex",new wt(U,M)),o.push(q),c>4&&c--}return{lodPlanes:o,sizeLods:l,sigmas:u}})(s)),this._blurMaterial=(function(a,o,l){let u=new Float32Array(Ga),c=new C(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ga,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:u},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})})(s,e,n)}return r}_compileMaterial(e){let n=new Dt(this._lodPlanes[0],e);this._renderer.compile(n,ep)}_sceneToCubeUV(e,n,i,r){let s=new Vt(90,1,n,i),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,c=l.toneMapping;l.getClearColor(Ey),l.toneMapping=Ji,l.autoClear=!1;let h=new Pu({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),d=new Dt(new Os,h),f=!1,v=e.background;v?v.isColor&&(h.color.copy(v),e.background=null,f=!0):(h.color.copy(Ey),f=!0);for(let _=0;_<6;_++){let g=_%3;g===0?(s.up.set(0,a[_],0),s.lookAt(o[_],0,0)):g===1?(s.up.set(0,0,a[_]),s.lookAt(0,o[_],0)):(s.up.set(0,a[_],0),s.lookAt(0,0,o[_]));let y=this._cubeSize;au(r,g*y,_>2?y:0,y,y),l.setRenderTarget(r),f&&l.render(d,s),l.render(e,s)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=c,l.autoClear=u,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Is||e.mapping===Ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ay()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=by());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],s);s.uniforms.envMap.value=e;let o=this._cubeSize;au(n,0,0,3*o,2*o),i.setRenderTarget(n),i.render(a,ep)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wy[(r-1)%wy.length];this._blur(e,r-1,r,s,a)}n.autoClear=i}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new Dt(this._lodPlanes[r],u),h=u.uniforms,d=this._sizeLods[i]-1,f=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,v=s/f,_=isFinite(s)?1+Math.floor(3*v):Ga;_>Ga&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let g=[],y=0;for(let S=0;S<Ga;++S){let w=S/v,x=Math.exp(-w*w/2);g.push(x),S===0?y+=x:S<_&&(y+=2*x)}for(let S=0;S<g.length;S++)g[S]=g[S]/y;h.envMap.value=e.texture,h.samples.value=_,h.weights.value=g,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:p}=this;h.dTheta.value=f,h.mipInt.value=p-i;let m=this._sizeLods[r];au(n,3*m*(r>p-4?r-p+4:0),4*(this._cubeSize-m),3*m,2*m),l.setRenderTarget(n),l.render(c,ep)}};function Ty(t,e,n){let i=new _i(t,e,n);return i.texture.mapping=Ku,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function au(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function by(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ay(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Sf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function KS(t){let e=new WeakMap,n=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===pp||s===fp,o=s===Is||s===Ns;if(a||o){if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let l=e.get(r);return n===null&&(n=new Du(t)),l=a?n.fromEquirectangular(r,l):n.fromCubemap(r,l),e.set(r,l),l.texture}if(e.has(r))return e.get(r).texture;{let l=r.image;if(a&&l&&l.height>0||o&&l&&(function(u){let c=0,h=6;for(let d=0;d<h;d++)u[d]!==void 0&&c++;return c===h})(l)){n===null&&(n=new Du(t));let u=a?n.fromEquirectangular(r):n.fromCubemap(r);return e.set(r,u),r.addEventListener("dispose",i),u.texture}return null}}}return r},dispose:function(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function $S(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function QS(t,e,n,i){let r={},s=new WeakMap;function a(l){let u=l.target;u.index!==null&&e.remove(u.index);for(let h in u.attributes)e.remove(u.attributes[h]);for(let h in u.morphAttributes){let d=u.morphAttributes[h];for(let f=0,v=d.length;f<v;f++)e.remove(d[f])}u.removeEventListener("dispose",a),delete r[u.id];let c=s.get(u);c&&(e.remove(c),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(l){let u=[],c=l.index,h=l.attributes.position,d=0;if(c!==null){let _=c.array;d=c.version;for(let g=0,y=_.length;g<y;g+=3){let p=_[g+0],m=_[g+1],S=_[g+2];u.push(p,m,m,S,S,p)}}else{if(h===void 0)return;{let _=h.array;d=h.version;for(let g=0,y=_.length/3-1;g<y;g+=3){let p=g+0,m=g+1,S=g+2;u.push(p,m,m,S,S,p)}}}let f=new(p_(u)?Iu:Lu)(u,1);f.version=d;let v=s.get(l);v&&e.remove(v),s.set(l,f)}return{get:function(l,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,n.memory.geometries++),u},update:function(l){let u=l.attributes;for(let h in u)e.update(u[h],t.ARRAY_BUFFER);let c=l.morphAttributes;for(let h in c){let d=c[h];for(let f=0,v=d.length;f<v;f++)e.update(d[f],t.ARRAY_BUFFER)}},getWireframeAttribute:function(l){let u=s.get(l);if(u){let c=l.index;c!==null&&u.version<c.version&&o(l)}else o(l);return s.get(l)}}}function eM(t,e,n,i){let r=i.isWebGL2,s,a,o;this.setMode=function(l){s=l},this.setIndex=function(l){a=l.type,o=l.bytesPerElement},this.render=function(l,u){t.drawElements(s,u,a,l*o),n.update(u,s,1)},this.renderInstances=function(l,u,c){if(c===0)return;let h,d;if(r)h=t,d="drawElementsInstanced";else if(h=e.get("ANGLE_instanced_arrays"),d="drawElementsInstancedANGLE",h===null)return void console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");h[d](s,u,a,l*o,c),n.update(u,s,c)},this.renderMultiDraw=function(l,u,c){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c;d++)this.render(l[d]/o,u[d]);else{h.multiDrawElementsWEBGL(s,u,0,a,l,0,c);let d=0;for(let f=0;f<c;f++)d+=u[f];n.update(d,s,1)}}}function tM(t){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function nM(t,e){return t[0]-e[0]}function iM(t,e){return Math.abs(e[1])-Math.abs(t[1])}function rM(t,e,n){let i={},r=new Float32Array(8),s=new WeakMap,a=new dt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];return{update:function(l,u,c){let h=l.morphTargetInfluences;if(e.isWebGL2===!0){let d=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,f=d!==void 0?d.length:0,v=s.get(u);if(v===void 0||v.count!==f){let j=function(){q.dispose(),s.delete(u),u.removeEventListener("dispose",j)};v!==void 0&&v.texture.dispose();let y=u.morphAttributes.position!==void 0,p=u.morphAttributes.normal!==void 0,m=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],x=u.morphAttributes.color||[],M=0;y===!0&&(M=1),p===!0&&(M=2),m===!0&&(M=3);let L=u.attributes.position.count*M,N=1;L>e.maxTextureSize&&(N=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let U=new Float32Array(L*N*4*f),q=new Cu(U,L,N,f);q.type=Zi,q.needsUpdate=!0;let P=4*M;for(let X=0;X<f;X++){let le=S[X],ye=w[X],re=x[X],K=L*N*4*X;for(let te=0;te<le.count;te++){let G=te*P;y===!0&&(a.fromBufferAttribute(le,te),U[K+G+0]=a.x,U[K+G+1]=a.y,U[K+G+2]=a.z,U[K+G+3]=0),p===!0&&(a.fromBufferAttribute(ye,te),U[K+G+4]=a.x,U[K+G+5]=a.y,U[K+G+6]=a.z,U[K+G+7]=0),m===!0&&(a.fromBufferAttribute(re,te),U[K+G+8]=a.x,U[K+G+9]=a.y,U[K+G+10]=a.z,U[K+G+11]=re.itemSize===4?a.w:1)}}v={count:f,texture:q,size:new he(L,N)},s.set(u,v),u.addEventListener("dispose",j)}let _=0;for(let y=0;y<h.length;y++)_+=h[y];let g=u.morphTargetsRelative?1:1-_;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",h),c.getUniforms().setValue(t,"morphTargetsTexture",v.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",v.size)}else{let d=h===void 0?0:h.length,f=i[u.id];if(f===void 0||f.length!==d){f=[];for(let p=0;p<d;p++)f[p]=[p,0];i[u.id]=f}for(let p=0;p<d;p++){let m=f[p];m[0]=p,m[1]=h[p]}f.sort(iM);for(let p=0;p<8;p++)p<d&&f[p][1]?(o[p][0]=f[p][0],o[p][1]=f[p][1]):(o[p][0]=Number.MAX_SAFE_INTEGER,o[p][1]=0);o.sort(nM);let v=u.morphAttributes.position,_=u.morphAttributes.normal,g=0;for(let p=0;p<8;p++){let m=o[p],S=m[0],w=m[1];S!==Number.MAX_SAFE_INTEGER&&w?(v&&u.getAttribute("morphTarget"+p)!==v[S]&&u.setAttribute("morphTarget"+p,v[S]),_&&u.getAttribute("morphNormal"+p)!==_[S]&&u.setAttribute("morphNormal"+p,_[S]),r[p]=w,g+=w):(v&&u.hasAttribute("morphTarget"+p)===!0&&u.deleteAttribute("morphTarget"+p),_&&u.hasAttribute("morphNormal"+p)===!0&&u.deleteAttribute("morphNormal"+p),r[p]=0)}let y=u.morphTargetsRelative?1:1-g;c.getUniforms().setValue(t,"morphTargetBaseInfluence",y),c.getUniforms().setValue(t,"morphTargetInfluences",r)}}}}function sM(t,e,n,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,u=e.get(a,l);if(r.get(u)!==o&&(e.update(u),r.set(u,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;r.get(c)!==o&&(c.update(),r.set(c,o))}return u},dispose:function(){r=new WeakMap}}}var Uu=class extends Sn{constructor(e,n,i,r,s,a,o,l,u,c){if((c=c!==void 0?c:Ir)!==Ir&&c!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Ir&&(i=qi),i===void 0&&c===Ds&&(i=Lr),super(null,r,s,a,o,l,c,i,u),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},v_=new Sn,y_=new Uu(1,1);y_.compareFunction=515;var __=new Cu,x_=new Sp,S_=new Nu,Cy=[],Ry=[],Py=new Float32Array(16),Ly=new Float32Array(9),Iy=new Float32Array(4);function Hs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Cy[r];if(s===void 0&&(s=new Float32Array(r),Cy[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function pt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ft(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Qu(t,e){let n=Ry[e];n===void 0&&(n=new Int32Array(e),Ry[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function aM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function oM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(pt(n,e))return;t.uniform2fv(this.addr,e),ft(n,e)}}function lM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(pt(n,e))return;t.uniform3fv(this.addr,e),ft(n,e)}}function uM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(pt(n,e))return;t.uniform4fv(this.addr,e),ft(n,e)}}function cM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(pt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ft(n,e)}else{if(pt(n,i))return;Iy.set(i),t.uniformMatrix2fv(this.addr,!1,Iy),ft(n,i)}}function hM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(pt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ft(n,e)}else{if(pt(n,i))return;Ly.set(i),t.uniformMatrix3fv(this.addr,!1,Ly),ft(n,i)}}function dM(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(pt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ft(n,e)}else{if(pt(n,i))return;Py.set(i),t.uniformMatrix4fv(this.addr,!1,Py),ft(n,i)}}function pM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function fM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(pt(n,e))return;t.uniform2iv(this.addr,e),ft(n,e)}}function mM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(pt(n,e))return;t.uniform3iv(this.addr,e),ft(n,e)}}function gM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(pt(n,e))return;t.uniform4iv(this.addr,e),ft(n,e)}}function vM(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function yM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(pt(n,e))return;t.uniform2uiv(this.addr,e),ft(n,e)}}function _M(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(pt(n,e))return;t.uniform3uiv(this.addr,e),ft(n,e)}}function xM(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(pt(n,e))return;t.uniform4uiv(this.addr,e),ft(n,e)}}function SM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s=this.type===t.SAMPLER_2D_SHADOW?y_:v_;n.setTexture2D(e||s,r)}function MM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||x_,r)}function EM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||S_,r)}function wM(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||__,r)}function TM(t,e){t.uniform1fv(this.addr,e)}function bM(t,e){let n=Hs(e,this.size,2);t.uniform2fv(this.addr,n)}function AM(t,e){let n=Hs(e,this.size,3);t.uniform3fv(this.addr,n)}function CM(t,e){let n=Hs(e,this.size,4);t.uniform4fv(this.addr,n)}function RM(t,e){let n=Hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function PM(t,e){let n=Hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function LM(t,e){let n=Hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function IM(t,e){t.uniform1iv(this.addr,e)}function NM(t,e){t.uniform2iv(this.addr,e)}function DM(t,e){t.uniform3iv(this.addr,e)}function UM(t,e){t.uniform4iv(this.addr,e)}function OM(t,e){t.uniform1uiv(this.addr,e)}function FM(t,e){t.uniform2uiv(this.addr,e)}function zM(t,e){t.uniform3uiv(this.addr,e)}function kM(t,e){t.uniform4uiv(this.addr,e)}function BM(t,e,n){let i=this.cache,r=e.length,s=Qu(n,r);pt(i,s)||(t.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||v_,s[a])}function HM(t,e,n){let i=this.cache,r=e.length,s=Qu(n,r);pt(i,s)||(t.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||x_,s[a])}function VM(t,e,n){let i=this.cache,r=e.length,s=Qu(n,r);pt(i,s)||(t.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||S_,s[a])}function GM(t,e,n){let i=this.cache,r=e.length,s=Qu(n,r);pt(i,s)||(t.uniform1iv(this.addr,s),ft(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||__,s[a])}var Tp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=(function(r){switch(r){case 5126:return aM;case 35664:return oM;case 35665:return lM;case 35666:return uM;case 35674:return cM;case 35675:return hM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return fM;case 35668:case 35672:return mM;case 35669:case 35673:return gM;case 5125:return vM;case 36294:return yM;case 36295:return _M;case 36296:return xM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return wM}})(n.type)}},bp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(r){switch(r){case 5126:return TM;case 35664:return bM;case 35665:return AM;case 35666:return CM;case 35674:return RM;case 35675:return PM;case 35676:return LM;case 5124:case 35670:return IM;case 35667:case 35671:return NM;case 35668:case 35672:return DM;case 35669:case 35673:return UM;case 5125:return OM;case 36294:return FM;case 36295:return zM;case 36296:return kM;case 35678:case 36198:case 36298:case 36306:case 35682:return BM;case 35679:case 36299:case 36307:return HM;case 35680:case 36300:case 36308:case 36293:return VM;case 36289:case 36303:case 36311:case 36292:return GM}})(n.type)}},Ap=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},rp=/(\w+)(\])?(\[|\.)?/g;function Ny(t,e){t.seq.push(e),t.map[e.id]=e}function WM(t,e,n){let i=t.name,r=i.length;for(rp.lastIndex=0;;){let s=rp.exec(i),a=rp.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o|=0),u===void 0||u==="["&&a+2===r){Ny(n,u===void 0?new Tp(o,t,e):new bp(o,t,e));break}{let c=n.map[o];c===void 0&&(c=new Ap(o),Ny(n,c)),n=c}}}var Ls=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r);WM(s,e.getUniformLocation(n,s.name),this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function Dy(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var jM=37297,XM=0;function Uy(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+(function(o,l){let u=o.split(`
`),c=[],h=Math.max(l-6,0),d=Math.min(l+6,u.length);for(let f=h;f<d;f++){let v=f+1;c.push(`${v===l?">":" "} ${v}: ${u[f]}`)}return c.join(`
`)})(t.getShaderSource(e),a)}return r}function YM(t,e){let n=(function(i){let r=Ve.getPrimaries(Ve.workingColorSpace),s=Ve.getPrimaries(i),a;switch(r===s?a="":r===Eu&&s===Mu?a="LinearDisplayP3ToLinearSRGB":r===Mu&&s===Eu&&(a="LinearSRGBToLinearDisplayP3"),i){case yi:case $u:return[a,"LinearTransferOETF"];case Mt:case xf:return[a,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[a,"LinearTransferOETF"]}})(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function qM(t,e){let n;switch(e){case yS:n="Linear";break;case _S:n="Reinhard";break;case xS:n="OptimizedCineon";break;case SS:n="ACESFilmic";break;case ES:n="AgX";break;case MS:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Cs(t){return t!==""}function Oy(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Fy(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cp(t){return t.replace(ZM,KM)}var JM=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function KM(t,e){let n=Ae[e];if(n===void 0){let i=JM.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");n=Ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Cp(n)}var $M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zy(t){return t.replace($M,QM)}function QM(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ky(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function eE(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=(function(P){let j="SHADOWMAP_TYPE_BASIC";return P.shadowMapType===n_?j="SHADOWMAP_TYPE_PCF":P.shadowMapType===mS?j="SHADOWMAP_TYPE_PCF_SOFT":P.shadowMapType===fi&&(j="SHADOWMAP_TYPE_VSM"),j})(n),u=(function(P){let j="ENVMAP_TYPE_CUBE";if(P.envMap)switch(P.envMapMode){case Is:case Ns:j="ENVMAP_TYPE_CUBE";break;case Ku:j="ENVMAP_TYPE_CUBE_UV"}return j})(n),c=(function(P){let j="ENVMAP_MODE_REFLECTION";return P.envMap&&P.envMapMode===Ns&&(j="ENVMAP_MODE_REFRACTION"),j})(n),h=(function(P){let j="ENVMAP_BLENDING_NONE";if(P.envMap)switch(P.combine){case i_:j="ENVMAP_BLENDING_MULTIPLY";break;case gS:j="ENVMAP_BLENDING_MIX";break;case vS:j="ENVMAP_BLENDING_ADD"}return j})(n),d=(function(P){let j=P.envMapCubeUVHeight;if(j===null)return null;let X=Math.log2(j)-2,le=1/j;return{texelWidth:1/(3*Math.max(Math.pow(2,X),112)),texelHeight:le,maxMip:X}})(n),f=n.isWebGL2?"":(function(P){return[P.extensionDerivatives||P.envMapCubeUVHeight||P.bumpMap||P.normalMapTangentSpace||P.clearcoatNormalMap||P.flatShading||P.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(P.extensionFragDepth||P.logarithmicDepthBuffer)&&P.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",P.extensionDrawBuffers&&P.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(P.extensionShaderTextureLOD||P.envMap||P.transmission)&&P.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Cs).join(`
`)})(n),v=(function(P){return[P.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Cs).join(`
`)})(n),_=(function(P){let j=[];for(let X in P){let le=P[X];le!==!1&&j.push("#define "+X+" "+le)}return j.join(`
`)})(s),g=r.createProgram(),y,p,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Cs).join(`
`),y.length>0&&(y+=`
`),p=[f,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Cs).join(`
`),p.length>0&&(p+=`
`)):(y=[ky(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),p=[f,ky(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ji?"#define TONE_MAPPING":"",n.toneMapping!==Ji?Ae.tonemapping_pars_fragment:"",n.toneMapping!==Ji?qM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,YM("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Cs).join(`
`)),a=Cp(a),a=Oy(a,n),a=Fy(a,n),o=Cp(o),o=Oy(o,n),o=Fy(o,n),a=zy(a),o=zy(o),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===ry?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ry?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=m+y+a,w=m+p+o,x=Dy(r,r.VERTEX_SHADER,S),M=Dy(r,r.FRAGMENT_SHADER,w);function L(P){if(t.debug.checkShaderErrors){let j=r.getProgramInfoLog(g).trim(),X=r.getShaderInfoLog(x).trim(),le=r.getShaderInfoLog(M).trim(),ye=!0,re=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ye=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,x,M);else{let K=Uy(r,x,"vertex"),te=Uy(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+j+`
`+K+`
`+te)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):X!==""&&le!==""||(re=!1);re&&(P.diagnostics={runnable:ye,programLog:j,vertexShader:{log:X,prefix:y},fragmentShader:{log:le,prefix:p}})}r.deleteShader(x),r.deleteShader(M),N=new Ls(r,g),U=(function(j,X){let le={},ye=j.getProgramParameter(X,j.ACTIVE_ATTRIBUTES);for(let re=0;re<ye;re++){let K=j.getActiveAttrib(X,re),te=K.name,G=1;K.type===j.FLOAT_MAT2&&(G=2),K.type===j.FLOAT_MAT3&&(G=3),K.type===j.FLOAT_MAT4&&(G=4),le[te]={type:K.type,location:j.getAttribLocation(X,te),locationSize:G}}return le})(r,g)}let N,U;r.attachShader(g,x),r.attachShader(g,M),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g),this.getUniforms=function(){return N===void 0&&L(this),N},this.getAttributes=function(){return U===void 0&&L(this),U};let q=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=r.getProgramParameter(g,jM)),q},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=M,this}var tE=0,Rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Pp(e),n.set(e,i)),i}},Pp=class{constructor(e){this.id=tE++,this.code=e,this.usedTimes=0}};function nE(t,e,n,i,r,s,a){let o=new Ja,l=new Rp,u=[],c=r.isWebGL2,h=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){return g===0?"uv":`uv${g}`}return{getParameters:function(g,y,p,m,S){let w=m.fog,x=S.geometry,M=g.isMeshStandardMaterial?m.environment:null,L=(g.isMeshStandardMaterial?n:e).get(g.envMap||M),N=L&&L.mapping===Ku?L.image.height:null,U=v[g.type];g.precision!==null&&(f=r.getMaxPrecision(g.precision),f!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",f,"instead."));let q=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,P=q!==void 0?q.length:0,j,X,le,ye,re=0;if(x.morphAttributes.position!==void 0&&(re=1),x.morphAttributes.normal!==void 0&&(re=2),x.morphAttributes.color!==void 0&&(re=3),U){let Tt=jn[U];j=Tt.vertexShader,X=Tt.fragmentShader}else j=g.vertexShader,X=g.fragmentShader,l.update(g),le=l.getVertexShaderID(g),ye=l.getFragmentShaderID(g);let K=t.getRenderTarget(),te=S.isInstancedMesh===!0,G=S.isBatchedMesh===!0,ee=!!g.map,pe=!!g.matcap,b=!!L,T=!!g.aoMap,H=!!g.lightMap,$=!!g.bumpMap,D=!!g.normalMap,Z=!!g.displacementMap,F=!!g.emissiveMap,B=!!g.metalnessMap,V=!!g.roughnessMap,ie=g.anisotropy>0,Q=g.clearcoat>0,E=g.iridescence>0,k=g.sheen>0,I=g.transmission>0,z=ie&&!!g.anisotropyMap,A=Q&&!!g.clearcoatMap,W=Q&&!!g.clearcoatNormalMap,se=Q&&!!g.clearcoatRoughnessMap,oe=E&&!!g.iridescenceMap,fe=E&&!!g.iridescenceThicknessMap,de=k&&!!g.sheenColorMap,ge=k&&!!g.sheenRoughnessMap,Se=!!g.specularMap,it=!!g.specularColorMap,xe=!!g.specularIntensityMap,be=I&&!!g.transmissionMap,Ee=I&&!!g.thicknessMap,Kn=!!g.gradientMap,Si=!!g.alphaMap,Ut=g.alphaTest>0,yt=!!g.alphaHash,at=!!g.extensions,cn=!!x.attributes.uv1,J=!!x.attributes.uv2,ho=!!x.attributes.uv3,Gs=Ji;return g.toneMapped&&(K!==null&&K.isXRRenderTarget!==!0||(Gs=t.toneMapping)),{isWebGL2:c,shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:j,fragmentShader:X,defines:g.defines,customVertexShaderID:le,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:f,batching:G,instancing:te,instancingColor:te&&S.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:K===null?t.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:yi,map:ee,matcap:pe,envMap:b,envMapMode:b&&L.mapping,envMapCubeUVHeight:N,aoMap:T,lightMap:H,bumpMap:$,normalMap:D,displacementMap:d&&Z,emissiveMap:F,normalMapObjectSpace:D&&g.normalMapType===1,normalMapTangentSpace:D&&g.normalMapType===0,metalnessMap:B,roughnessMap:V,anisotropy:ie,anisotropyMap:z,clearcoat:Q,clearcoatMap:A,clearcoatNormalMap:W,clearcoatRoughnessMap:se,iridescence:E,iridescenceMap:oe,iridescenceThicknessMap:fe,sheen:k,sheenColorMap:de,sheenRoughnessMap:ge,specularMap:Se,specularColorMap:it,specularIntensityMap:xe,transmission:I,transmissionMap:be,thicknessMap:Ee,gradientMap:Kn,opaque:g.transparent===!1&&g.blending===1,alphaMap:Si,alphaTest:Ut,alphaHash:yt,combine:g.combine,mapUv:ee&&_(g.map.channel),aoMapUv:T&&_(g.aoMap.channel),lightMapUv:H&&_(g.lightMap.channel),bumpMapUv:$&&_(g.bumpMap.channel),normalMapUv:D&&_(g.normalMap.channel),displacementMapUv:Z&&_(g.displacementMap.channel),emissiveMapUv:F&&_(g.emissiveMap.channel),metalnessMapUv:B&&_(g.metalnessMap.channel),roughnessMapUv:V&&_(g.roughnessMap.channel),anisotropyMapUv:z&&_(g.anisotropyMap.channel),clearcoatMapUv:A&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:W&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(g.clearcoatRoughnessMap.channel),iridescenceMapUv:oe&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:de&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(g.sheenRoughnessMap.channel),specularMapUv:Se&&_(g.specularMap.channel),specularColorMapUv:it&&_(g.specularColorMap.channel),specularIntensityMapUv:xe&&_(g.specularIntensityMap.channel),transmissionMapUv:be&&_(g.transmissionMap.channel),thicknessMapUv:Ee&&_(g.thicknessMap.channel),alphaMapUv:Si&&_(g.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(D||ie),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,vertexUv1s:cn,vertexUv2s:J,vertexUv3s:ho,pointsUvs:S.isPoints===!0&&!!x.attributes.uv&&(ee||Si),fog:!!w,useFog:g.fog===!0,fogExp2:w&&w.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:S.isSkinnedMesh===!0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:re,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&p.length>0,shadowMapType:t.shadowMap.type,toneMapping:Gs,useLegacyLights:t._useLegacyLights,decodeVideoTexture:ee&&g.map.isVideoTexture===!0&&Ve.getTransfer(g.map.colorSpace)===qe,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===2,flipSided:g.side===Jt,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionDerivatives:at&&g.extensions.derivatives===!0,extensionFragDepth:at&&g.extensions.fragDepth===!0,extensionDrawBuffers:at&&g.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&g.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&g.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:c||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()}},getProgramCacheKey:function(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let p in g.defines)y.push(p),y.push(g.defines[p]);return g.isRawShaderMaterial===!1&&((function(p,m){p.push(m.precision),p.push(m.outputColorSpace),p.push(m.envMapMode),p.push(m.envMapCubeUVHeight),p.push(m.mapUv),p.push(m.alphaMapUv),p.push(m.lightMapUv),p.push(m.aoMapUv),p.push(m.bumpMapUv),p.push(m.normalMapUv),p.push(m.displacementMapUv),p.push(m.emissiveMapUv),p.push(m.metalnessMapUv),p.push(m.roughnessMapUv),p.push(m.anisotropyMapUv),p.push(m.clearcoatMapUv),p.push(m.clearcoatNormalMapUv),p.push(m.clearcoatRoughnessMapUv),p.push(m.iridescenceMapUv),p.push(m.iridescenceThicknessMapUv),p.push(m.sheenColorMapUv),p.push(m.sheenRoughnessMapUv),p.push(m.specularMapUv),p.push(m.specularColorMapUv),p.push(m.specularIntensityMapUv),p.push(m.transmissionMapUv),p.push(m.thicknessMapUv),p.push(m.combine),p.push(m.fogExp2),p.push(m.sizeAttenuation),p.push(m.morphTargetsCount),p.push(m.morphAttributeCount),p.push(m.numDirLights),p.push(m.numPointLights),p.push(m.numSpotLights),p.push(m.numSpotLightMaps),p.push(m.numHemiLights),p.push(m.numRectAreaLights),p.push(m.numDirLightShadows),p.push(m.numPointLightShadows),p.push(m.numSpotLightShadows),p.push(m.numSpotLightShadowsWithMaps),p.push(m.numLightProbes),p.push(m.shadowMapType),p.push(m.toneMapping),p.push(m.numClippingPlanes),p.push(m.numClipIntersection),p.push(m.depthPacking)})(y,g),(function(p,m){o.disableAll(),m.isWebGL2&&o.enable(0),m.supportsVertexTextures&&o.enable(1),m.instancing&&o.enable(2),m.instancingColor&&o.enable(3),m.matcap&&o.enable(4),m.envMap&&o.enable(5),m.normalMapObjectSpace&&o.enable(6),m.normalMapTangentSpace&&o.enable(7),m.clearcoat&&o.enable(8),m.iridescence&&o.enable(9),m.alphaTest&&o.enable(10),m.vertexColors&&o.enable(11),m.vertexAlphas&&o.enable(12),m.vertexUv1s&&o.enable(13),m.vertexUv2s&&o.enable(14),m.vertexUv3s&&o.enable(15),m.vertexTangents&&o.enable(16),m.anisotropy&&o.enable(17),m.alphaHash&&o.enable(18),m.batching&&o.enable(19),p.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.skinning&&o.enable(4),m.morphTargets&&o.enable(5),m.morphNormals&&o.enable(6),m.morphColors&&o.enable(7),m.premultipliedAlpha&&o.enable(8),m.shadowMapEnabled&&o.enable(9),m.useLegacyLights&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),p.push(o.mask)})(y,g),y.push(t.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()},getUniforms:function(g){let y=v[g.type],p;if(y){let m=jn[y];p=HS.clone(m.uniforms)}else p=g.uniforms;return p},acquireProgram:function(g,y){let p;for(let m=0,S=u.length;m<S;m++){let w=u[m];if(w.cacheKey===y){p=w,++p.usedTimes;break}}return p===void 0&&(p=new eE(t,y,g,s),u.push(p)),p},releaseProgram:function(g){if(--g.usedTimes==0){let y=u.indexOf(g);u[y]=u[u.length-1],u.pop(),g.destroy()}},releaseShaderCache:function(g){l.remove(g)},programs:u,dispose:function(){l.dispose()}}}function iE(){let t=new WeakMap;return{get:function(e){let n=t.get(e);return n===void 0&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function rE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function By(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Hy(){let t=[],e=0,n=[],i=[],r=[];function s(a,o,l,u,c,h){let d=t[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:u,renderOrder:a.renderOrder,z:c,group:h},t[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=u,d.renderOrder=a.renderOrder,d.z=c,d.group=h),e++,d}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(a,o,l,u,c,h){let d=s(a,o,l,u,c,h);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):n.push(d)},unshift:function(a,o,l,u,c,h){let d=s(a,o,l,u,c,h);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):n.unshift(d)},finish:function(){for(let a=e,o=t.length;a<o;a++){let l=t[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){n.length>1&&n.sort(a||rE),i.length>1&&i.sort(o||By),r.length>1&&r.sort(o||By)}}}function sE(){let t=new WeakMap;return{get:function(e,n){let i=t.get(e),r;return i===void 0?(r=new Hy,t.set(e,[r])):n>=i.length?(r=new Hy,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function aE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new C,color:new Fe};break;case"SpotLight":n={position:new C,direction:new C,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new C,halfWidth:new C,halfHeight:new C}}return t[e.id]=n,n}}}var oE=0;function lE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function uE(t,e){let n=new aE,i=(function(){let l={};return{get:function(u){if(l[u.id]!==void 0)return l[u.id];let c;switch(u.type){case"DirectionalLight":case"SpotLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":c={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return l[u.id]=c,c}}})(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)r.probe.push(new C);let s=new C,a=new Pe,o=new Pe;return{setup:function(l,u){let c=0,h=0,d=0;for(let U=0;U<9;U++)r.probe[U].set(0,0,0);let f=0,v=0,_=0,g=0,y=0,p=0,m=0,S=0,w=0,x=0,M=0;l.sort(lE);let L=u===!0?Math.PI:1;for(let U=0,q=l.length;U<q;U++){let P=l[U],j=P.color,X=P.intensity,le=P.distance,ye=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=j.r*X*L,h+=j.g*X*L,d+=j.b*X*L;else if(P.isLightProbe){for(let re=0;re<9;re++)r.probe[re].addScaledVector(P.sh.coefficients[re],X);M++}else if(P.isDirectionalLight){let re=n.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity*L),P.castShadow){let K=P.shadow,te=i.get(P);te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,r.directionalShadow[f]=te,r.directionalShadowMap[f]=ye,r.directionalShadowMatrix[f]=P.shadow.matrix,p++}r.directional[f]=re,f++}else if(P.isSpotLight){let re=n.get(P);re.position.setFromMatrixPosition(P.matrixWorld),re.color.copy(j).multiplyScalar(X*L),re.distance=le,re.coneCos=Math.cos(P.angle),re.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),re.decay=P.decay,r.spot[_]=re;let K=P.shadow;if(P.map&&(r.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&x++),r.spotLightMatrix[_]=K.matrix,P.castShadow){let te=i.get(P);te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,r.spotShadow[_]=te,r.spotShadowMap[_]=ye,S++}_++}else if(P.isRectAreaLight){let re=n.get(P);re.color.copy(j).multiplyScalar(X),re.halfWidth.set(.5*P.width,0,0),re.halfHeight.set(0,.5*P.height,0),r.rectArea[g]=re,g++}else if(P.isPointLight){let re=n.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity*L),re.distance=P.distance,re.decay=P.decay,P.castShadow){let K=P.shadow,te=i.get(P);te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,r.pointShadow[v]=te,r.pointShadowMap[v]=ye,r.pointShadowMatrix[v]=P.shadow.matrix,m++}r.point[v]=re,v++}else if(P.isHemisphereLight){let re=n.get(P);re.skyColor.copy(P.color).multiplyScalar(X*L),re.groundColor.copy(P.groundColor).multiplyScalar(X*L),r.hemi[y]=re,y++}}g>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=c,r.ambient[1]=h,r.ambient[2]=d;let N=r.hash;N.directionalLength===f&&N.pointLength===v&&N.spotLength===_&&N.rectAreaLength===g&&N.hemiLength===y&&N.numDirectionalShadows===p&&N.numPointShadows===m&&N.numSpotShadows===S&&N.numSpotMaps===w&&N.numLightProbes===M||(r.directional.length=f,r.spot.length=_,r.rectArea.length=g,r.point.length=v,r.hemi.length=y,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=S,r.spotShadowMap.length=S,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=S+w-x,r.spotLightMap.length=w,r.numSpotLightShadowsWithMaps=x,r.numLightProbes=M,N.directionalLength=f,N.pointLength=v,N.spotLength=_,N.rectAreaLength=g,N.hemiLength=y,N.numDirectionalShadows=p,N.numPointShadows=m,N.numSpotShadows=S,N.numSpotMaps=w,N.numLightProbes=M,r.version=oE++)},setupView:function(l,u){let c=0,h=0,d=0,f=0,v=0,_=u.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){let p=l[g];if(p.isDirectionalLight){let m=r.directional[c];m.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(_),c++}else if(p.isSpotLight){let m=r.spot[d];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(_),m.direction.setFromMatrixPosition(p.matrixWorld),s.setFromMatrixPosition(p.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(_),d++}else if(p.isRectAreaLight){let m=r.rectArea[f];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(_),o.identity(),a.copy(p.matrixWorld),a.premultiply(_),o.extractRotation(a),m.halfWidth.set(.5*p.width,0,0),m.halfHeight.set(0,.5*p.height,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),f++}else if(p.isPointLight){let m=r.point[h];m.position.setFromMatrixPosition(p.matrixWorld),m.position.applyMatrix4(_),h++}else if(p.isHemisphereLight){let m=r.hemi[v];m.direction.setFromMatrixPosition(p.matrixWorld),m.direction.transformDirection(_),v++}}},state:r}}function Vy(t,e){let n=new uE(t,e),i=[],r=[];return{init:function(){i.length=0,r.length=0},state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:function(s){n.setup(i,s)},setupLightsView:function(s){n.setupView(i,s)},pushLight:function(s){i.push(s)},pushShadow:function(s){r.push(s)}}}function cE(t,e){let n=new WeakMap;return{get:function(i,r=0){let s=n.get(i),a;return s===void 0?(a=new Vy(t,e),n.set(i,[a])):r>=s.length?(a=new Vy(t,e),s.push(a)):a=s[r],a},dispose:function(){n=new WeakMap}}}var Lp=class extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ip=class extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hE(t,e,n){let i=new $a,r=new he,s=new he,a=new dt,o=new Lp({depthPacking:3201}),l=new Ip,u={},c=n.maxTextureSize,h={[$i]:Jt,[Jt]:$i,2:2},d=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new je;v.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Dt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n_;let y=this.type;function p(x,M){let L=e.update(_);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null&&(x.mapPass=new _i(r.x,r.y)),d.uniforms.shadow_pass.value=x.map.texture,d.uniforms.resolution.value=x.mapSize,d.uniforms.radius.value=x.radius,t.setRenderTarget(x.mapPass),t.clear(),t.renderBufferDirect(M,null,L,d,_,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value=x.mapSize,f.uniforms.radius.value=x.radius,t.setRenderTarget(x.map),t.clear(),t.renderBufferDirect(M,null,L,f,_,null)}function m(x,M,L,N){let U=null,q=L.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(q!==void 0)U=q;else if(U=L.isPointLight===!0?l:o,t.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let P=U.uuid,j=M.uuid,X=u[P];X===void 0&&(X={},u[P]=X);let le=X[j];le===void 0&&(le=U.clone(),X[j]=le,M.addEventListener("dispose",w)),U=le}return U.visible=M.visible,U.wireframe=M.wireframe,U.side=N===fi?M.shadowSide!==null?M.shadowSide:M.side:M.shadowSide!==null?M.shadowSide:h[M.side],U.alphaMap=M.alphaMap,U.alphaTest=M.alphaTest,U.map=M.map,U.clipShadows=M.clipShadows,U.clippingPlanes=M.clippingPlanes,U.clipIntersection=M.clipIntersection,U.displacementMap=M.displacementMap,U.displacementScale=M.displacementScale,U.displacementBias=M.displacementBias,U.wireframeLinewidth=M.wireframeLinewidth,U.linewidth=M.linewidth,L.isPointLight===!0&&U.isMeshDistanceMaterial===!0&&(t.properties.get(U).light=L),U}function S(x,M,L,N,U){if(x.visible===!1)return;if(x.layers.test(M.layers)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&U===fi)&&(!x.frustumCulled||i.intersectsObject(x))){x.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,x.matrixWorld);let P=e.update(x),j=x.material;if(Array.isArray(j)){let X=P.groups;for(let le=0,ye=X.length;le<ye;le++){let re=X[le],K=j[re.materialIndex];if(K&&K.visible){let te=m(x,K,N,U);x.onBeforeShadow(t,x,M,L,P,te,re),t.renderBufferDirect(L,null,P,te,x,re),x.onAfterShadow(t,x,M,L,P,te,re)}}}else if(j.visible){let X=m(x,j,N,U);x.onBeforeShadow(t,x,M,L,P,X,null),t.renderBufferDirect(L,null,P,X,x,null),x.onAfterShadow(t,x,M,L,P,X,null)}}let q=x.children;for(let P=0,j=q.length;P<j;P++)S(q[P],M,L,N,U)}function w(x){x.target.removeEventListener("dispose",w);for(let M in u){let L=u[M],N=x.target.uuid;N in L&&(L[N].dispose(),delete L[N])}}this.render=function(x,M,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;let N=t.getRenderTarget(),U=t.getActiveCubeFace(),q=t.getActiveMipmapLevel(),P=t.state;P.setBlending(0),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let j=y!==fi&&this.type===fi,X=y===fi&&this.type!==fi;for(let le=0,ye=x.length;le<ye;le++){let re=x[le],K=re.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let te=K.getFrameExtents();if(r.multiply(te),s.copy(K.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/te.x),r.x=s.x*te.x,K.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/te.y),r.y=s.y*te.y,K.mapSize.y=s.y)),K.map===null||j===!0||X===!0){let ee=this.type!==fi?{minFilter:Ht,magFilter:Ht}:{};K.map!==null&&K.map.dispose(),K.map=new _i(r.x,r.y,ee),K.map.texture.name=re.name+".shadowMap",K.camera.updateProjectionMatrix()}t.setRenderTarget(K.map),t.clear();let G=K.getViewportCount();for(let ee=0;ee<G;ee++){let pe=K.getViewport(ee);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),P.viewport(a),K.updateMatrices(re,ee),i=K.getFrustum(),S(M,L,K.camera,re,this.type)}K.isPointLightShadow!==!0&&this.type===fi&&p(K,L),K.needsUpdate=!1}y=this.type,g.needsUpdate=!1,t.setRenderTarget(N,U,q)}}function dE(t,e,n){let i=n.isWebGL2,r=new function(){let E=!1,k=new dt,I=null,z=new dt(0,0,0,0);return{setMask:function(A){I===A||E||(t.colorMask(A,A,A,A),I=A)},setLocked:function(A){E=A},setClear:function(A,W,se,oe,fe){fe===!0&&(A*=oe,W*=oe,se*=oe),k.set(A,W,se,oe),z.equals(k)===!1&&(t.clearColor(A,W,se,oe),z.copy(k))},reset:function(){E=!1,I=null,z.set(-1,0,0,0)}}},s=new function(){let E=!1,k=null,I=null,z=null;return{setTest:function(A){A?$(t.DEPTH_TEST):D(t.DEPTH_TEST)},setMask:function(A){k===A||E||(t.depthMask(A),k=A)},setFunc:function(A){if(I!==A){switch(A){case 0:t.depthFunc(t.NEVER);break;case 1:t.depthFunc(t.ALWAYS);break;case 2:t.depthFunc(t.LESS);break;case 3:default:t.depthFunc(t.LEQUAL);break;case 4:t.depthFunc(t.EQUAL);break;case 5:t.depthFunc(t.GEQUAL);break;case 6:t.depthFunc(t.GREATER);break;case 7:t.depthFunc(t.NOTEQUAL)}I=A}},setLocked:function(A){E=A},setClear:function(A){z!==A&&(t.clearDepth(A),z=A)},reset:function(){E=!1,k=null,I=null,z=null}}},a=new function(){let E=!1,k=null,I=null,z=null,A=null,W=null,se=null,oe=null,fe=null;return{setTest:function(de){E||(de?$(t.STENCIL_TEST):D(t.STENCIL_TEST))},setMask:function(de){k===de||E||(t.stencilMask(de),k=de)},setFunc:function(de,ge,Se){I===de&&z===ge&&A===Se||(t.stencilFunc(de,ge,Se),I=de,z=ge,A=Se)},setOp:function(de,ge,Se){W===de&&se===ge&&oe===Se||(t.stencilOp(de,ge,Se),W=de,se=ge,oe=Se)},setLocked:function(de){E=de},setClear:function(de){fe!==de&&(t.clearStencil(de),fe=de)},reset:function(){E=!1,k=null,I=null,z=null,A=null,W=null,se=null,oe=null,fe=null}}},o=new WeakMap,l=new WeakMap,u={},c={},h=new WeakMap,d=[],f=null,v=!1,_=null,g=null,y=null,p=null,m=null,S=null,w=null,x=new Fe(0,0,0),M=0,L=!1,N=null,U=null,q=null,P=null,j=null,X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,ye=0,re=t.getParameter(t.VERSION);re.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(re)[1]),le=ye>=1):re.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),le=ye>=2);let K=null,te={},G=t.getParameter(t.SCISSOR_BOX),ee=t.getParameter(t.VIEWPORT),pe=new dt().fromArray(G),b=new dt().fromArray(ee);function T(E,k,I,z){let A=new Uint8Array(4),W=t.createTexture();t.bindTexture(E,W),t.texParameteri(E,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(E,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let se=0;se<I;se++)!i||E!==t.TEXTURE_3D&&E!==t.TEXTURE_2D_ARRAY?t.texImage2D(k+se,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,A):t.texImage3D(k,0,t.RGBA,1,1,z,0,t.RGBA,t.UNSIGNED_BYTE,A);return W}let H={};function $(E){u[E]!==!0&&(t.enable(E),u[E]=!0)}function D(E){u[E]!==!1&&(t.disable(E),u[E]=!1)}H[t.TEXTURE_2D]=T(t.TEXTURE_2D,t.TEXTURE_2D,1),H[t.TEXTURE_CUBE_MAP]=T(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(H[t.TEXTURE_2D_ARRAY]=T(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),H[t.TEXTURE_3D]=T(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),$(t.DEPTH_TEST),s.setFunc(3),V(!1),ie(1),$(t.CULL_FACE),B(0);let Z={[br]:t.FUNC_ADD,101:t.FUNC_SUBTRACT,102:t.FUNC_REVERSE_SUBTRACT};if(i)Z[103]=t.MIN,Z[104]=t.MAX;else{let E=e.get("EXT_blend_minmax");E!==null&&(Z[103]=E.MIN_EXT,Z[104]=E.MAX_EXT)}let F={200:t.ZERO,201:t.ONE,202:t.SRC_COLOR,[hp]:t.SRC_ALPHA,210:t.SRC_ALPHA_SATURATE,208:t.DST_COLOR,206:t.DST_ALPHA,203:t.ONE_MINUS_SRC_COLOR,[dp]:t.ONE_MINUS_SRC_ALPHA,209:t.ONE_MINUS_DST_COLOR,207:t.ONE_MINUS_DST_ALPHA,211:t.CONSTANT_COLOR,212:t.ONE_MINUS_CONSTANT_COLOR,213:t.CONSTANT_ALPHA,214:t.ONE_MINUS_CONSTANT_ALPHA};function B(E,k,I,z,A,W,se,oe,fe,de){if(E!==0){if(v===!1&&($(t.BLEND),v=!0),E===5)A=A||k,W=W||I,se=se||z,k===g&&A===m||(t.blendEquationSeparate(Z[k],Z[A]),g=k,m=A),I===y&&z===p&&W===S&&se===w||(t.blendFuncSeparate(F[I],F[z],F[W],F[se]),y=I,p=z,S=W,w=se),oe.equals(x)!==!1&&fe===M||(t.blendColor(oe.r,oe.g,oe.b,fe),x.copy(oe),M=fe),_=E,L=!1;else if(E!==_||de!==L){if(g===br&&m===br||(t.blendEquation(t.FUNC_ADD),g=br,m=br),de)switch(E){case 1:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.ONE,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}else switch(E){case 1:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case 2:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case 3:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case 4:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E)}y=null,p=null,S=null,w=null,x.set(0,0,0),M=0,_=E,L=de}}else v===!0&&(D(t.BLEND),v=!1)}function V(E){N!==E&&(E?t.frontFace(t.CW):t.frontFace(t.CCW),N=E)}function ie(E){E!==0?($(t.CULL_FACE),E!==U&&(E===1?t.cullFace(t.BACK):E===2?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):D(t.CULL_FACE),U=E}function Q(E,k,I){E?($(t.POLYGON_OFFSET_FILL),P===k&&j===I||(t.polygonOffset(k,I),P=k,j=I)):D(t.POLYGON_OFFSET_FILL)}return{buffers:{color:r,depth:s,stencil:a},enable:$,disable:D,bindFramebuffer:function(E,k){return c[E]!==k&&(t.bindFramebuffer(E,k),c[E]=k,i&&(E===t.DRAW_FRAMEBUFFER&&(c[t.FRAMEBUFFER]=k),E===t.FRAMEBUFFER&&(c[t.DRAW_FRAMEBUFFER]=k)),!0)},drawBuffers:function(E,k){let I=d,z=!1;if(E)if(I=h.get(k),I===void 0&&(I=[],h.set(k,I)),E.isWebGLMultipleRenderTargets){let A=E.texture;if(I.length!==A.length||I[0]!==t.COLOR_ATTACHMENT0){for(let W=0,se=A.length;W<se;W++)I[W]=t.COLOR_ATTACHMENT0+W;I.length=A.length,z=!0}}else I[0]!==t.COLOR_ATTACHMENT0&&(I[0]=t.COLOR_ATTACHMENT0,z=!0);else I[0]!==t.BACK&&(I[0]=t.BACK,z=!0);z&&(n.isWebGL2?t.drawBuffers(I):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(I))},useProgram:function(E){return f!==E&&(t.useProgram(E),f=E,!0)},setBlending:B,setMaterial:function(E,k){E.side===2?D(t.CULL_FACE):$(t.CULL_FACE);let I=E.side===Jt;k&&(I=!I),V(I),E.blending===1&&E.transparent===!1?B(0):B(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),s.setFunc(E.depthFunc),s.setTest(E.depthTest),s.setMask(E.depthWrite),r.setMask(E.colorWrite);let z=E.stencilWrite;a.setTest(z),z&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Q(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?$(t.SAMPLE_ALPHA_TO_COVERAGE):D(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:V,setCullFace:ie,setLineWidth:function(E){E!==q&&(le&&t.lineWidth(E),q=E)},setPolygonOffset:Q,setScissorTest:function(E){E?$(t.SCISSOR_TEST):D(t.SCISSOR_TEST)},activeTexture:function(E){E===void 0&&(E=t.TEXTURE0+X-1),K!==E&&(t.activeTexture(E),K=E)},bindTexture:function(E,k,I){I===void 0&&(I=K===null?t.TEXTURE0+X-1:K);let z=te[I];z===void 0&&(z={type:void 0,texture:void 0},te[I]=z),z.type===E&&z.texture===k||(K!==I&&(t.activeTexture(I),K=I),t.bindTexture(E,k||H[E]),z.type=E,z.texture=k)},unbindTexture:function(){let E=te[K];E!==void 0&&E.type!==void 0&&(t.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexImage3D:function(){try{t.compressedTexImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage2D:function(){try{t.texImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texImage3D:function(){try{t.texImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},updateUBOMapping:function(E,k){let I=l.get(k);I===void 0&&(I=new WeakMap,l.set(k,I));let z=I.get(E);z===void 0&&(z=t.getUniformBlockIndex(k,E.name),I.set(E,z))},uniformBlockBinding:function(E,k){let I=l.get(k).get(E);o.get(k)!==I&&(t.uniformBlockBinding(k,I,E.__bindingPointIndex),o.set(k,I))},texStorage2D:function(){try{t.texStorage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texStorage3D:function(){try{t.texStorage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage2D:function(){try{t.texSubImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},texSubImage3D:function(){try{t.texSubImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(E){console.error("THREE.WebGLState:",E)}},scissor:function(E){pe.equals(E)===!1&&(t.scissor(E.x,E.y,E.z,E.w),pe.copy(E))},viewport:function(E){b.equals(E)===!1&&(t.viewport(E.x,E.y,E.z,E.w),b.copy(E))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),u={},K=null,te={},c={},h=new WeakMap,d=[],f=null,v=!1,_=null,g=null,y=null,p=null,m=null,S=null,w=null,x=new Fe(0,0,0),M=0,L=!1,N=null,U=null,q=null,P=null,j=null,pe.set(0,0,t.canvas.width,t.canvas.height),b.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),a.reset()}}}function pE(t,e,n,i,r,s,a){let o=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(b,T){return f?new OffscreenCanvas(b,T):Tu("canvas")}function _(b,T,H,$){let D=1;if((b.width>$||b.height>$)&&(D=$/Math.max(b.width,b.height)),D<1||T===!0){if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let Z=T?_p:Math.floor,F=Z(D*b.width),B=Z(D*b.height);h===void 0&&(h=v(F,B));let V=H?v(F,B):h;return V.width=F,V.height=B,V.getContext("2d").drawImage(b,0,0,F,B),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+F+"x"+B+")."),V}return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b}return b}function g(b){return sy(b.width)&&sy(b.height)}function y(b,T){return b.generateMipmaps&&T&&b.minFilter!==Ht&&b.minFilter!==on}function p(b){t.generateMipmap(b)}function m(b,T,H,$,D=!1){if(o===!1)return T;if(b!==null){if(t[b]!==void 0)return t[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Z=T;if(T===t.RED&&(H===t.FLOAT&&(Z=t.R32F),H===t.HALF_FLOAT&&(Z=t.R16F),H===t.UNSIGNED_BYTE&&(Z=t.R8)),T===t.RED_INTEGER&&(H===t.UNSIGNED_BYTE&&(Z=t.R8UI),H===t.UNSIGNED_SHORT&&(Z=t.R16UI),H===t.UNSIGNED_INT&&(Z=t.R32UI),H===t.BYTE&&(Z=t.R8I),H===t.SHORT&&(Z=t.R16I),H===t.INT&&(Z=t.R32I)),T===t.RG&&(H===t.FLOAT&&(Z=t.RG32F),H===t.HALF_FLOAT&&(Z=t.RG16F),H===t.UNSIGNED_BYTE&&(Z=t.RG8)),T===t.RGBA){let F=D?Su:Ve.getTransfer($);H===t.FLOAT&&(Z=t.RGBA32F),H===t.HALF_FLOAT&&(Z=t.RGBA16F),H===t.UNSIGNED_BYTE&&(Z=F===qe?t.SRGB8_ALPHA8:t.RGBA8),H===t.UNSIGNED_SHORT_4_4_4_4&&(Z=t.RGBA4),H===t.UNSIGNED_SHORT_5_5_5_1&&(Z=t.RGB5_A1)}return Z!==t.R16F&&Z!==t.R32F&&Z!==t.RG16F&&Z!==t.RG32F&&Z!==t.RGBA16F&&Z!==t.RGBA32F||e.get("EXT_color_buffer_float"),Z}function S(b,T,H){return y(b,H)===!0||b.isFramebufferTexture&&b.minFilter!==Ht&&b.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?T.mipmaps.length:1}function w(b){return b===Ht||b===Cv||b===Rd?t.NEAREST:t.LINEAR}function x(b){let T=b.target;T.removeEventListener("dispose",x),(function(H){let $=i.get(H);if($.__webglInit===void 0)return;let D=H.source,Z=d.get(D);if(Z){let F=Z[$.__cacheKey];F.usedTimes--,F.usedTimes===0&&L(H),Object.keys(Z).length===0&&d.delete(D)}i.remove(H)})(T),T.isVideoTexture&&c.delete(T)}function M(b){let T=b.target;T.removeEventListener("dispose",M),(function(H){let $=H.texture,D=i.get(H),Z=i.get($);if(Z.__webglTexture!==void 0&&(t.deleteTexture(Z.__webglTexture),a.memory.textures--),H.depthTexture&&H.depthTexture.dispose(),H.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(D.__webglFramebuffer[F]))for(let B=0;B<D.__webglFramebuffer[F].length;B++)t.deleteFramebuffer(D.__webglFramebuffer[F][B]);else t.deleteFramebuffer(D.__webglFramebuffer[F]);D.__webglDepthbuffer&&t.deleteRenderbuffer(D.__webglDepthbuffer[F])}else{if(Array.isArray(D.__webglFramebuffer))for(let F=0;F<D.__webglFramebuffer.length;F++)t.deleteFramebuffer(D.__webglFramebuffer[F]);else t.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&t.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&t.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let F=0;F<D.__webglColorRenderbuffer.length;F++)D.__webglColorRenderbuffer[F]&&t.deleteRenderbuffer(D.__webglColorRenderbuffer[F]);D.__webglDepthRenderbuffer&&t.deleteRenderbuffer(D.__webglDepthRenderbuffer)}if(H.isWebGLMultipleRenderTargets)for(let F=0,B=$.length;F<B;F++){let V=i.get($[F]);V.__webglTexture&&(t.deleteTexture(V.__webglTexture),a.memory.textures--),i.remove($[F])}i.remove($),i.remove(H)})(T)}function L(b){let T=i.get(b);t.deleteTexture(T.__webglTexture);let H=b.source;delete d.get(H)[T.__cacheKey],a.memory.textures--}let N=0;function U(b,T){let H=i.get(b);if(b.isVideoTexture&&(function($){let D=a.render.frame;c.get($)!==D&&(c.set($,D),$.update())})(b),b.isRenderTargetTexture===!1&&b.version>0&&H.__version!==b.version){let $=b.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if($.complete!==!1)return void ye(H,b,T);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}n.bindTexture(t.TEXTURE_2D,H.__webglTexture,t.TEXTURE0+T)}let q={[mp]:t.REPEAT,[gi]:t.CLAMP_TO_EDGE,[gp]:t.MIRRORED_REPEAT},P={[Ht]:t.NEAREST,[Cv]:t.NEAREST_MIPMAP_NEAREST,[Rd]:t.NEAREST_MIPMAP_LINEAR,[on]:t.LINEAR,[wS]:t.LINEAR_MIPMAP_NEAREST,[yu]:t.LINEAR_MIPMAP_LINEAR},j={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function X(b,T,H){if(H?(t.texParameteri(b,t.TEXTURE_WRAP_S,q[T.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,q[T.wrapT]),b!==t.TEXTURE_3D&&b!==t.TEXTURE_2D_ARRAY||t.texParameteri(b,t.TEXTURE_WRAP_R,q[T.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,P[T.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,P[T.minFilter])):(t.texParameteri(b,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(b,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),b!==t.TEXTURE_3D&&b!==t.TEXTURE_2D_ARRAY||t.texParameteri(b,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),T.wrapS===gi&&T.wrapT===gi||console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(b,t.TEXTURE_MAG_FILTER,w(T.magFilter)),t.texParameteri(b,t.TEXTURE_MIN_FILTER,w(T.minFilter)),T.minFilter!==Ht&&T.minFilter!==on&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),T.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let $=e.get("EXT_texture_filter_anisotropic");if(T.magFilter===Ht||T.minFilter!==Rd&&T.minFilter!==yu||T.type===Zi&&e.has("OES_texture_float_linear")===!1||o===!1&&T.type===Za&&e.has("OES_texture_half_float_linear")===!1)return;(T.anisotropy>1||i.get(T).__currentAnisotropy)&&(t.texParameterf(b,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy)}}function le(b,T){let H=!1;b.__webglInit===void 0&&(b.__webglInit=!0,T.addEventListener("dispose",x));let $=T.source,D=d.get($);D===void 0&&(D={},d.set($,D));let Z=(function(F){let B=[];return B.push(F.wrapS),B.push(F.wrapT),B.push(F.wrapR||0),B.push(F.magFilter),B.push(F.minFilter),B.push(F.anisotropy),B.push(F.internalFormat),B.push(F.format),B.push(F.type),B.push(F.generateMipmaps),B.push(F.premultiplyAlpha),B.push(F.flipY),B.push(F.unpackAlignment),B.push(F.colorSpace),B.join()})(T);if(Z!==b.__cacheKey){D[Z]===void 0&&(D[Z]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,H=!0),D[Z].usedTimes++;let F=D[b.__cacheKey];F!==void 0&&(D[b.__cacheKey].usedTimes--,F.usedTimes===0&&L(T)),b.__cacheKey=Z,b.__webglTexture=D[Z].texture}return H}function ye(b,T,H){let $=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=t.TEXTURE_3D);let D=le(b,T),Z=T.source;n.bindTexture($,b.__webglTexture,t.TEXTURE0+H);let F=i.get(Z);if(Z.version!==F.__version||D===!0){n.activeTexture(t.TEXTURE0+H);let B=Ve.getPrimaries(Ve.workingColorSpace),V=T.colorSpace===Yn?null:Ve.getPrimaries(T.colorSpace),ie=T.colorSpace===Yn||B===V?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Q=(function(ge){return!o&&(ge.wrapS!==gi||ge.wrapT!==gi||ge.minFilter!==Ht&&ge.minFilter!==on)})(T)&&g(T.image)===!1,E=_(T.image,Q,!1,r.maxTextureSize);E=pe(T,E);let k=g(E)||o,I=s.convert(T.format,T.colorSpace),z,A=s.convert(T.type),W=m(T.internalFormat,I,A,T.colorSpace,T.isVideoTexture);X($,T,k);let se=T.mipmaps,oe=o&&T.isVideoTexture!==!0&&W!==h_,fe=F.__version===void 0||D===!0,de=S(T,E,k);if(T.isDepthTexture)W=t.DEPTH_COMPONENT,o?W=T.type===Zi?t.DEPTH_COMPONENT32F:T.type===qi?t.DEPTH_COMPONENT24:T.type===Lr?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT16:T.type===Zi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),T.format===Ir&&W===t.DEPTH_COMPONENT&&T.type!==_f&&T.type!==qi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),T.type=qi,A=s.convert(T.type)),T.format===Ds&&W===t.DEPTH_COMPONENT&&(W=t.DEPTH_STENCIL,T.type!==Lr&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),T.type=Lr,A=s.convert(T.type))),fe&&(oe?n.texStorage2D(t.TEXTURE_2D,1,W,E.width,E.height):n.texImage2D(t.TEXTURE_2D,0,W,E.width,E.height,0,I,A,null));else if(T.isDataTexture)if(se.length>0&&k){oe&&fe&&n.texStorage2D(t.TEXTURE_2D,de,W,se[0].width,se[0].height);for(let ge=0,Se=se.length;ge<Se;ge++)z=se[ge],oe?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,z.width,z.height,I,A,z.data):n.texImage2D(t.TEXTURE_2D,ge,W,z.width,z.height,0,I,A,z.data);T.generateMipmaps=!1}else oe?(fe&&n.texStorage2D(t.TEXTURE_2D,de,W,E.width,E.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,I,A,E.data)):n.texImage2D(t.TEXTURE_2D,0,W,E.width,E.height,0,I,A,E.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,W,se[0].width,se[0].height,E.depth);for(let ge=0,Se=se.length;ge<Se;ge++)z=se[ge],T.format!==Xn?I!==null?oe?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,z.width,z.height,E.depth,I,z.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,W,z.width,z.height,E.depth,0,z.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,z.width,z.height,E.depth,I,A,z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,W,z.width,z.height,E.depth,0,I,A,z.data)}else{oe&&fe&&n.texStorage2D(t.TEXTURE_2D,de,W,se[0].width,se[0].height);for(let ge=0,Se=se.length;ge<Se;ge++)z=se[ge],T.format!==Xn?I!==null?oe?n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,z.width,z.height,I,z.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,W,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,z.width,z.height,I,A,z.data):n.texImage2D(t.TEXTURE_2D,ge,W,z.width,z.height,0,I,A,z.data)}else if(T.isDataArrayTexture)oe?(fe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,W,E.width,E.height,E.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,E.width,E.height,E.depth,I,A,E.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,W,E.width,E.height,E.depth,0,I,A,E.data);else if(T.isData3DTexture)oe?(fe&&n.texStorage3D(t.TEXTURE_3D,de,W,E.width,E.height,E.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,E.width,E.height,E.depth,I,A,E.data)):n.texImage3D(t.TEXTURE_3D,0,W,E.width,E.height,E.depth,0,I,A,E.data);else if(T.isFramebufferTexture){if(fe)if(oe)n.texStorage2D(t.TEXTURE_2D,de,W,E.width,E.height);else{let ge=E.width,Se=E.height;for(let it=0;it<de;it++)n.texImage2D(t.TEXTURE_2D,it,W,ge,Se,0,I,A,null),ge>>=1,Se>>=1}}else if(se.length>0&&k){oe&&fe&&n.texStorage2D(t.TEXTURE_2D,de,W,se[0].width,se[0].height);for(let ge=0,Se=se.length;ge<Se;ge++)z=se[ge],oe?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,I,A,z):n.texImage2D(t.TEXTURE_2D,ge,W,I,A,z);T.generateMipmaps=!1}else oe?(fe&&n.texStorage2D(t.TEXTURE_2D,de,W,E.width,E.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,I,A,E)):n.texImage2D(t.TEXTURE_2D,0,W,I,A,E);y(T,k)&&p($),F.__version=Z.version,T.onUpdate&&T.onUpdate(T)}b.__version=T.version}function re(b,T,H,$,D,Z){let F=s.convert(H.format,H.colorSpace),B=s.convert(H.type),V=m(H.internalFormat,F,B,H.colorSpace);if(!i.get(T).__hasExternalTextures){let ie=Math.max(1,T.width>>Z),Q=Math.max(1,T.height>>Z);D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?n.texImage3D(D,Z,V,ie,Q,T.depth,0,F,B,null):n.texImage2D(D,Z,V,ie,Q,0,F,B,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),ee(T)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,$,D,i.get(H).__webglTexture,0,G(T)):(D===t.TEXTURE_2D||D>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,$,D,i.get(H).__webglTexture,Z),n.bindFramebuffer(t.FRAMEBUFFER,null)}function K(b,T,H){if(t.bindRenderbuffer(t.RENDERBUFFER,b),T.depthBuffer&&!T.stencilBuffer){let $=o===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(H||ee(T)){let D=T.depthTexture;D&&D.isDepthTexture&&(D.type===Zi?$=t.DEPTH_COMPONENT32F:D.type===qi&&($=t.DEPTH_COMPONENT24));let Z=G(T);ee(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Z,$,T.width,T.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,$,T.width,T.height)}else t.renderbufferStorage(t.RENDERBUFFER,$,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,b)}else if(T.depthBuffer&&T.stencilBuffer){let $=G(T);H&&ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,$,t.DEPTH24_STENCIL8,T.width,T.height):ee(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,$,t.DEPTH24_STENCIL8,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,b)}else{let $=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let D=0;D<$.length;D++){let Z=$[D],F=s.convert(Z.format,Z.colorSpace),B=s.convert(Z.type),V=m(Z.internalFormat,F,B,Z.colorSpace),ie=G(T);H&&ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,V,T.width,T.height):ee(T)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ie,V,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,V,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function te(b){let T=i.get(b),H=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");(function($,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,$),!D.depthTexture||!D.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");i.get(D.depthTexture).__webglTexture&&D.depthTexture.image.width===D.width&&D.depthTexture.image.height===D.height||(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let Z=i.get(D.depthTexture).__webglTexture,F=G(D);if(D.depthTexture.format===Ir)ee(D)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Z,0,F):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Z,0);else{if(D.depthTexture.format!==Ds)throw new Error("Unknown depthTexture format");ee(D)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Z,0,F):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Z,0)}})(T.__webglFramebuffer,b)}else if(H){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]=t.createRenderbuffer(),K(T.__webglDepthbuffer[$],b,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer=t.createRenderbuffer(),K(T.__webglDepthbuffer,b,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function G(b){return Math.min(r.maxSamples,b.samples)}function ee(b){let T=i.get(b);return o&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(b,T){let H=b.colorSpace,$=b.format,D=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===vp||H!==yi&&H!==Yn&&(Ve.getTransfer(H)===qe?o===!1?e.has("EXT_sRGB")===!0&&$===Xn?(b.format=vp,b.minFilter=on,b.generateMipmaps=!1):T=bu.sRGBToLinear(T):$===Xn&&D===Pr||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}this.allocateTextureUnit=function(){let b=N;return b>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+r.maxTextures),N+=1,b},this.resetTextureUnits=function(){N=0},this.setTexture2D=U,this.setTexture2DArray=function(b,T){let H=i.get(b);b.version>0&&H.__version!==b.version?ye(H,b,T):n.bindTexture(t.TEXTURE_2D_ARRAY,H.__webglTexture,t.TEXTURE0+T)},this.setTexture3D=function(b,T){let H=i.get(b);b.version>0&&H.__version!==b.version?ye(H,b,T):n.bindTexture(t.TEXTURE_3D,H.__webglTexture,t.TEXTURE0+T)},this.setTextureCube=function(b,T){let H=i.get(b);b.version>0&&H.__version!==b.version?(function($,D,Z){if(D.image.length!==6)return;let F=le($,D),B=D.source;n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+Z);let V=i.get(B);if(B.version!==V.__version||F===!0){n.activeTexture(t.TEXTURE0+Z);let ie=Ve.getPrimaries(Ve.workingColorSpace),Q=D.colorSpace===Yn?null:Ve.getPrimaries(D.colorSpace),E=D.colorSpace===Yn||ie===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let k=D.isCompressedTexture||D.image[0].isCompressedTexture,I=D.image[0]&&D.image[0].isDataTexture,z=[];for(let xe=0;xe<6;xe++)z[xe]=k||I?I?D.image[xe].image:D.image[xe]:_(D.image[xe],!1,!0,r.maxCubemapSize),z[xe]=pe(D,z[xe]);let A=z[0],W=g(A)||o,se=s.convert(D.format,D.colorSpace),oe=s.convert(D.type),fe=m(D.internalFormat,se,oe,D.colorSpace),de=o&&D.isVideoTexture!==!0,ge=V.__version===void 0||F===!0,Se,it=S(D,A,W);if(X(t.TEXTURE_CUBE_MAP,D,W),k){de&&ge&&n.texStorage2D(t.TEXTURE_CUBE_MAP,it,fe,A.width,A.height);for(let xe=0;xe<6;xe++){Se=z[xe].mipmaps;for(let be=0;be<Se.length;be++){let Ee=Se[be];D.format!==Xn?se!==null?de?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be,0,0,Ee.width,Ee.height,se,Ee.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be,fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be,0,0,Ee.width,Ee.height,se,oe,Ee.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be,fe,Ee.width,Ee.height,0,se,oe,Ee.data)}}}else{Se=D.mipmaps,de&&ge&&(Se.length>0&&it++,n.texStorage2D(t.TEXTURE_CUBE_MAP,it,fe,z[0].width,z[0].height));for(let xe=0;xe<6;xe++)if(I){de?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,z[xe].width,z[xe].height,se,oe,z[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,z[xe].width,z[xe].height,0,se,oe,z[xe].data);for(let be=0;be<Se.length;be++){let Ee=Se[be].image[xe].image;de?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be+1,0,0,Ee.width,Ee.height,se,oe,Ee.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be+1,fe,Ee.width,Ee.height,0,se,oe,Ee.data)}}else{de?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,se,oe,z[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,fe,se,oe,z[xe]);for(let be=0;be<Se.length;be++){let Ee=Se[be];de?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be+1,0,0,se,oe,Ee.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,be+1,fe,se,oe,Ee.image[xe])}}}y(D,W)&&p(t.TEXTURE_CUBE_MAP),V.__version=B.version,D.onUpdate&&D.onUpdate(D)}$.__version=D.version})(H,b,T):n.bindTexture(t.TEXTURE_CUBE_MAP,H.__webglTexture,t.TEXTURE0+T)},this.rebindTextures=function(b,T,H){let $=i.get(b);T!==void 0&&re($.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),H!==void 0&&te(b)},this.setupRenderTarget=function(b){let T=b.texture,H=i.get(b),$=i.get(T);b.addEventListener("dispose",M),b.isWebGLMultipleRenderTargets!==!0&&($.__webglTexture===void 0&&($.__webglTexture=t.createTexture()),$.__version=T.version,a.memory.textures++);let D=b.isWebGLCubeRenderTarget===!0,Z=b.isWebGLMultipleRenderTargets===!0,F=g(b)||o;if(D){H.__webglFramebuffer=[];for(let B=0;B<6;B++)if(o&&T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[B]=[];for(let V=0;V<T.mipmaps.length;V++)H.__webglFramebuffer[B][V]=t.createFramebuffer()}else H.__webglFramebuffer[B]=t.createFramebuffer()}else{if(o&&T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let B=0;B<T.mipmaps.length;B++)H.__webglFramebuffer[B]=t.createFramebuffer()}else H.__webglFramebuffer=t.createFramebuffer();if(Z)if(r.drawBuffers){let B=b.texture;for(let V=0,ie=B.length;V<ie;V++){let Q=i.get(B[V]);Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&b.samples>0&&ee(b)===!1){let B=Z?T:[T];H.__webglMultisampledFramebuffer=t.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let V=0;V<B.length;V++){let ie=B[V];H.__webglColorRenderbuffer[V]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,H.__webglColorRenderbuffer[V]);let Q=s.convert(ie.format,ie.colorSpace),E=s.convert(ie.type),k=m(ie.internalFormat,Q,E,ie.colorSpace,b.isXRRenderTarget===!0),I=G(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,I,k,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+V,t.RENDERBUFFER,H.__webglColorRenderbuffer[V])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(H.__webglDepthRenderbuffer=t.createRenderbuffer(),K(H.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(D){n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture),X(t.TEXTURE_CUBE_MAP,T,F);for(let B=0;B<6;B++)if(o&&T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)re(H.__webglFramebuffer[B][V],b,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+B,V);else re(H.__webglFramebuffer[B],b,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+B,0);y(T,F)&&p(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Z){let B=b.texture;for(let V=0,ie=B.length;V<ie;V++){let Q=B[V],E=i.get(Q);n.bindTexture(t.TEXTURE_2D,E.__webglTexture),X(t.TEXTURE_2D,Q,F),re(H.__webglFramebuffer,b,Q,t.COLOR_ATTACHMENT0+V,t.TEXTURE_2D,0),y(Q,F)&&p(t.TEXTURE_2D)}n.unbindTexture()}else{let B=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(o?B=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(B,$.__webglTexture),X(B,T,F),o&&T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)re(H.__webglFramebuffer[V],b,T,t.COLOR_ATTACHMENT0,B,V);else re(H.__webglFramebuffer,b,T,t.COLOR_ATTACHMENT0,B,0);y(T,F)&&p(B),n.unbindTexture()}b.depthBuffer&&te(b)},this.updateRenderTargetMipmap=function(b){let T=g(b)||o,H=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let $=0,D=H.length;$<D;$++){let Z=H[$];if(y(Z,T)){let F=b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,B=i.get(Z).__webglTexture;n.bindTexture(F,B),p(F),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(b){if(o&&b.samples>0&&ee(b)===!1){let T=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],H=b.width,$=b.height,D=t.COLOR_BUFFER_BIT,Z=[],F=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,B=i.get(b),V=b.isWebGLMultipleRenderTargets===!0;if(V)for(let ie=0;ie<T.length;ie++)n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,B.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,B.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,B.__webglFramebuffer);for(let ie=0;ie<T.length;ie++){Z.push(t.COLOR_ATTACHMENT0+ie),b.depthBuffer&&Z.push(F);let Q=B.__ignoreDepthValues!==void 0&&B.__ignoreDepthValues;if(Q===!1&&(b.depthBuffer&&(D|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&(D|=t.STENCIL_BUFFER_BIT)),V&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,B.__webglColorRenderbuffer[ie]),Q===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[F]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[F])),V){let E=i.get(T[ie]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,E,0)}t.blitFramebuffer(0,0,H,$,0,0,H,$,D,t.NEAREST),u&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Z)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),V)for(let ie=0;ie<T.length;ie++){n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.RENDERBUFFER,B.__webglColorRenderbuffer[ie]);let Q=i.get(T[ie]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,B.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ie,t.TEXTURE_2D,Q,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,B.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ee}function fE(t,e,n){let i=n.isWebGL2;return{convert:function(r,s=""){let a,o=Ve.getTransfer(s);if(r===Pr)return t.UNSIGNED_BYTE;if(r===a_)return t.UNSIGNED_SHORT_4_4_4_4;if(r===o_)return t.UNSIGNED_SHORT_5_5_5_1;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===_f)return t.UNSIGNED_SHORT;if(r===s_)return t.INT;if(r===qi)return t.UNSIGNED_INT;if(r===Zi)return t.FLOAT;if(r===Za)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===1021)return t.ALPHA;if(r===Xn)return t.RGBA;if(r===1024)return t.LUMINANCE;if(r===1025)return t.LUMINANCE_ALPHA;if(r===Ir)return t.DEPTH_COMPONENT;if(r===Ds)return t.DEPTH_STENCIL;if(r===vp)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===1028)return t.RED;if(r===l_)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===u_)return t.RG_INTEGER;if(r===c_)return t.RGBA_INTEGER;if(r===Pd||r===Ld||r===Id||r===Nd)if(o===qe){if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a===null)return null;if(r===Pd)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ld)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Id)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Nd)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(a=e.get("WEBGL_compressed_texture_s3tc"),a===null)return null;if(r===Pd)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ld)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Id)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Nd)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(r===Rv||r===Pv||r===Lv||r===Iv){if(a=e.get("WEBGL_compressed_texture_pvrtc"),a===null)return null;if(r===Rv)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pv)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Lv)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Iv)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(r===h_)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Nv||r===Dv){if(a=e.get("WEBGL_compressed_texture_etc"),a===null)return null;if(r===Nv)return o===qe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Dv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}if(r===Uv||r===Ov||r===Fv||r===zv||r===kv||r===Bv||r===Hv||r===Vv||r===Gv||r===Wv||r===jv||r===Xv||r===Yv||r===qv){if(a=e.get("WEBGL_compressed_texture_astc"),a===null)return null;if(r===Uv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ov)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Fv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Vv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===qv)return o===qe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}if(r===Dd||r===Zv||r===Jv){if(a=e.get("EXT_texture_compression_bptc"),a===null)return null;if(r===Dd)return o===qe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Zv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(r===36283||r===Kv||r===$v||r===Qv){if(a=e.get("EXT_texture_compression_rgtc"),a===null)return null;if(r===Dd)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Kv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$v)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return r===Lr?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[r]!==void 0?t[r]:null}}}var Np=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vi=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},mE={type:"move"},ja=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let _ of e.hand.values()){let g=n.getJointPose(_,i),y=this._getHandJoint(u,_);g!==null&&(y.matrix.fromArray(g.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=g.radius),y.visible=g!==null}let c=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,v=.005;u.inputState.pinching&&d>f+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=f-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(mE)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Dp=class extends Qi{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,u=null,c=null,h=null,d=null,f=null,v=null,_=n.getContextAttributes(),g=null,y=null,p=[],m=[],S=new he,w=null,x=new Vt;x.layers.enable(1),x.viewport=new dt;let M=new Vt;M.layers.enable(2),M.viewport=new dt;let L=[x,M],N=new Np;N.layers.enable(1),N.layers.enable(2);let U=null,q=null;function P(G){let ee=m.indexOf(G.inputSource);if(ee===-1)return;let pe=p[ee];pe!==void 0&&(pe.update(G.inputSource,G.frame,u||a),pe.dispatchEvent({type:G.type,data:G.inputSource}))}function j(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",X);for(let G=0;G<p.length;G++){let ee=m[G];ee!==null&&(m[G]=null,p[G].disconnect(ee))}U=null,q=null,e.setRenderTarget(g),f=null,d=null,h=null,r=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}function X(G){for(let ee=0;ee<G.removed.length;ee++){let pe=G.removed[ee],b=m.indexOf(pe);b>=0&&(m[b]=null,p[b].disconnect(pe))}for(let ee=0;ee<G.added.length;ee++){let pe=G.added[ee],b=m.indexOf(pe);if(b===-1){for(let H=0;H<p.length;H++){if(H>=m.length){m.push(pe),b=H;break}if(m[H]===null){m[H]=pe,b=H;break}}if(b===-1)break}let T=p[b];T&&T.connect(pe)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=p[G];return ee===void 0&&(ee=new ja,p[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=p[G];return ee===void 0&&(ee=new ja,p[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=p[G];return ee===void 0&&(ee=new ja,p[G]=ee),ee.getHandSpace()},this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(G){u=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",j),r.addEventListener("inputsourceschange",X),_.xrCompatible!==!0&&await n.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(S),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ee={antialias:r.renderState.layers!==void 0||_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,ee),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new _i(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:Pr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ee=null,pe=null,b=null;_.depth&&(b=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ee=_.stencil?Ds:Ir,pe=_.stencil?Lr:qi);let T={colorFormat:n.RGBA8,depthFormat:b,scaleFactor:s};h=new XRWebGLBinding(r,n),d=h.createProjectionLayer(T),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new _i(d.textureWidth,d.textureHeight,{format:Xn,type:Pr,depthTexture:new Uu(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0}),e.properties.get(y).__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};let le=new C,ye=new C;function re(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;N.near=M.near=x.near=G.near,N.far=M.far=x.far=G.far,U===N.near&&q===N.far||(r.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,q=N.far);let ee=G.parent,pe=N.cameras;re(N,ee);for(let b=0;b<pe.length;b++)re(pe[b],ee);pe.length===2?(function(b,T,H){le.setFromMatrixPosition(T.matrixWorld),ye.setFromMatrixPosition(H.matrixWorld);let $=le.distanceTo(ye),D=T.projectionMatrix.elements,Z=H.projectionMatrix.elements,F=D[14]/(D[10]-1),B=D[14]/(D[10]+1),V=(D[9]+1)/D[5],ie=(D[9]-1)/D[5],Q=(D[8]-1)/D[0],E=(Z[8]+1)/Z[0],k=F*Q,I=F*E,z=$/(-Q+E),A=z*-Q;T.matrixWorld.decompose(b.position,b.quaternion,b.scale),b.translateX(A),b.translateZ(z),b.matrixWorld.compose(b.position,b.quaternion,b.scale),b.matrixWorldInverse.copy(b.matrixWorld).invert();let W=F+z,se=B+z,oe=k-A,fe=I+($-A),de=V*B/se*W,ge=ie*B/se*W;b.projectionMatrix.makePerspective(oe,fe,de,ge,W,se),b.projectionMatrixInverse.copy(b.projectionMatrix).invert()})(N,x,M):N.projectionMatrix.copy(x.projectionMatrix),(function(b,T,H){H===null?b.matrix.copy(T.matrixWorld):(b.matrix.copy(H.matrixWorld),b.matrix.invert(),b.matrix.multiply(T.matrixWorld)),b.matrix.decompose(b.position,b.quaternion,b.scale),b.updateMatrixWorld(!0),b.projectionMatrix.copy(T.projectionMatrix),b.projectionMatrixInverse.copy(T.projectionMatrixInverse),b.isPerspectiveCamera&&(b.fov=2*yp*Math.atan(1/b.projectionMatrix.elements[5]),b.zoom=1)})(G,N,ee)},this.getCamera=function(){return N},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let K=null,te=new g_;te.setAnimationLoop((function(G,ee){if(c=ee.getViewerPose(u||a),v=ee,c!==null){let pe=c.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let b=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,b=!0);for(let T=0;T<pe.length;T++){let H=pe[T],$=null;if(f!==null)$=f.getViewport(H);else{let Z=h.getViewSubImage(d,H);$=Z.viewport,T===0&&(e.setRenderTargetTextures(y,Z.colorTexture,d.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(y))}let D=L[T];D===void 0&&(D=new Vt,D.layers.enable(T),D.viewport=new dt,L[T]=D),D.matrix.fromArray(H.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(H.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set($.x,$.y,$.width,$.height),T===0&&(N.matrix.copy(D.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),b===!0&&N.cameras.push(D)}}for(let pe=0;pe<p.length;pe++){let b=m[pe],T=p[pe];b!==null&&T!==void 0&&T.update(b,ee,u||a)}K&&K(G,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),v=null})),this.setAnimationLoop=function(G){K=G},this.dispose=function(){}}};function gE(t,e){function n(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,n(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,n(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,n(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===Jt&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,n(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===Jt&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,n(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,n(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap){r.lightMap.value=s.lightMap;let o=t._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=s.lightMapIntensity*o,n(s.lightMap,r.lightMapTransform)}s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,m_(t)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(u,c){c.gradientMap&&(u.gradientMap.value=c.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(u,c){u.specular.value.copy(c.specular),u.shininess.value=Math.max(c.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(u,c){u.metalness.value=c.metalness,c.metalnessMap&&(u.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,u.metalnessMapTransform)),u.roughness.value=c.roughness,c.roughnessMap&&(u.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,u.roughnessMapTransform)),e.get(c).envMap&&(u.envMapIntensity.value=c.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(u,c,h){u.ior.value=c.ior,c.sheen>0&&(u.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),u.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(u.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,u.sheenColorMapTransform)),c.sheenRoughnessMap&&(u.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,u.sheenRoughnessMapTransform))),c.clearcoat>0&&(u.clearcoat.value=c.clearcoat,u.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(u.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,u.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(u.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Jt&&u.clearcoatNormalScale.value.negate())),c.iridescence>0&&(u.iridescence.value=c.iridescence,u.iridescenceIOR.value=c.iridescenceIOR,u.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],u.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(u.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,u.iridescenceMapTransform)),c.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),c.transmission>0&&(u.transmission.value=c.transmission,u.transmissionSamplerMap.value=h.texture,u.transmissionSamplerSize.value.set(h.width,h.height),c.transmissionMap&&(u.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,u.transmissionMapTransform)),u.thickness.value=c.thickness,c.thicknessMap&&(u.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=c.attenuationDistance,u.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(u.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(u.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=c.specularIntensity,u.specularColor.value.copy(c.specularColor),c.specularColorMap&&(u.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,u.specularColorMapTransform)),c.specularIntensityMap&&(u.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,u.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(u,c){c.matcap&&(u.matcap.value=c.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(u,c){let h=e.get(c).light;u.referencePosition.value.setFromMatrixPosition(h.matrixWorld),u.nearDistance.value=h.shadow.camera.near,u.farDistance.value=h.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(u,c){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,c.map&&(u.map.value=c.map,n(c.map,u.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(u,c){u.dashSize.value=c.dashSize,u.totalSize.value=c.dashSize+c.gapSize,u.scale.value=c.scale})(r,s)):s.isPointsMaterial?(function(u,c,h,d){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,u.size.value=c.size*h,u.scale.value=.5*d,c.map&&(u.map.value=c.map,n(c.map,u.uvTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,n(c.alphaMap,u.alphaMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(u,c){u.diffuse.value.copy(c.color),u.opacity.value=c.opacity,u.rotation.value=c.rotation,c.map&&(u.map.value=c.map,n(c.map,u.mapTransform)),c.alphaMap&&(u.alphaMap.value=c.alphaMap,n(c.alphaMap,u.alphaMapTransform)),c.alphaTest>0&&(u.alphaTest.value=c.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function vE(t,e,n,i){let r={},s={},a=[],o=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(h,d,f,v){let _=h.value,g=d+"_"+f;if(v[g]===void 0)return v[g]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let y=v[g];if(typeof _=="number"||typeof _=="boolean"){if(y!==_)return v[g]=_,!0}else if(y.equals(_)===!1)return y.copy(_),!0}return!1}function u(h){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",h),d}function c(h){let d=h.target;d.removeEventListener("dispose",c);let f=a.indexOf(d.__bindingPointIndex);a.splice(f,1),t.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(h,d){let f=d.program;i.uniformBlockBinding(h,f)},update:function(h,d){let f=r[h.id];f===void 0&&((function(g){let y=g.uniforms,p=0,m=16;for(let w=0,x=y.length;w<x;w++){let M=Array.isArray(y[w])?y[w]:[y[w]];for(let L=0,N=M.length;L<N;L++){let U=M[L],q=Array.isArray(U.value)?U.value:[U.value];for(let P=0,j=q.length;P<j;P++){let X=u(q[P]),le=p%m;le!==0&&m-le<X.boundary&&(p+=m-le),U.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=p,p+=X.storage}}}let S=p%m;S>0&&(p+=m-S),g.__size=p,g.__cache={}})(h),f=(function(g){let y=(function(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();g.__bindingPointIndex=y;let p=t.createBuffer(),m=g.__size,S=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,p),t.bufferData(t.UNIFORM_BUFFER,m,S),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,y,p),p})(h),r[h.id]=f,h.addEventListener("dispose",c));let v=d.program;i.updateUBOMapping(h,v);let _=e.render.frame;s[h.id]!==_&&((function(g){let y=r[g.id],p=g.uniforms,m=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let S=0,w=p.length;S<w;S++){let x=Array.isArray(p[S])?p[S]:[p[S]];for(let M=0,L=x.length;M<L;M++){let N=x[M];if(l(N,S,M,m)===!0){let U=N.__offset,q=Array.isArray(N.value)?N.value:[N.value],P=0;for(let j=0;j<q.length;j++){let X=q[j],le=u(X);typeof X=="number"||typeof X=="boolean"?(N.__data[0]=X,t.bufferSubData(t.UNIFORM_BUFFER,U+P,N.__data)):X.isMatrix3?(N.__data[0]=X.elements[0],N.__data[1]=X.elements[1],N.__data[2]=X.elements[2],N.__data[3]=0,N.__data[4]=X.elements[3],N.__data[5]=X.elements[4],N.__data[6]=X.elements[5],N.__data[7]=0,N.__data[8]=X.elements[6],N.__data[9]=X.elements[7],N.__data[10]=X.elements[8],N.__data[11]=0):(X.toArray(N.__data,P),P+=le.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,U,N.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)})(h),s[h.id]=_)},dispose:function(){for(let h in r)t.deleteBuffer(r[h]);a=[],r={},s={}}}}var Qa=class{constructor(e={}){let{canvas:n=bS(),context:i=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1}=e,d;this.isWebGLRenderer=!0,d=i!==null?i.getContextAttributes().alpha:a;let f=new Uint32Array(4),v=new Int32Array(4),_=null,g=null,y=[],p=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this._useLegacyLights=!1,this.toneMapping=Ji,this.toneMappingExposure=1;let m=this,S=!1,w=0,x=0,M=null,L=-1,N=null,U=new dt,q=new dt,P=null,j=new Fe(0),X=0,le=n.width,ye=n.height,re=1,K=null,te=null,G=new dt(0,0,le,ye),ee=new dt(0,0,le,ye),pe=!1,b=new $a,T=!1,H=!1,$=null,D=new Pe,Z=new he,F=new C,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function V(){return M===null?re:1}let ie,Q,E,k,I,z,A,W,se,oe,fe,de,ge,Se,it,xe,be,Ee,Kn,Si,Ut,yt,at,cn,J=i;function ho(R,Y){for(let ne=0;ne<R.length;ne++){let ue=R[ne],ae=n.getContext(ue,Y);if(ae!==null)return ae}return null}try{let R={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",Lf,!1),n.addEventListener("webglcontextrestored",If,!1),n.addEventListener("webglcontextcreationerror",Nf,!1),J===null){let Y=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&Y.shift(),J=ho(Y,R),J===null)throw ho(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&J instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),J.getShaderPrecisionFormat===void 0&&(J.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}function Gs(){ie=new $S(J),Q=new qS(J,ie,e),ie.init(Q),yt=new fE(J,ie,Q),E=new dE(J,ie,Q),k=new tM(J),I=new iE,z=new pE(J,ie,E,I,Q,yt,k),A=new JS(m),W=new KS(m),se=new WS(J,Q),at=new XS(J,ie,se,Q),oe=new QS(J,se,k,at),fe=new sM(J,oe,se,k),Kn=new rM(J,Q,z),xe=new ZS(I),de=new nE(m,A,W,ie,Q,at,xe),ge=new gE(m,I),Se=new sE,it=new cE(ie,Q),Ee=new jS(m,A,W,E,fe,d,l),be=new hE(m,fe,Q),cn=new vE(J,k,Q,E),Si=new YS(J,ie,k,Q),Ut=new eM(J,ie,k,Q),k.programs=de.programs,m.capabilities=Q,m.extensions=ie,m.properties=I,m.renderLists=Se,m.shadowMap=be,m.state=E,m.info=k}Gs();let Tt=new Dp(m,J);function Lf(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function If(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let R=k.autoReset,Y=be.enabled,ne=be.autoUpdate,ue=be.needsUpdate,ae=be.type;Gs(),k.autoReset=R,be.enabled=Y,be.autoUpdate=ne,be.needsUpdate=ue,be.type=ae}function Nf(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Df(R){let Y=R.target;Y.removeEventListener("dispose",Df),(function(ne){(function(ue){let ae=I.get(ue).programs;ae!==void 0&&(ae.forEach((function(ve){de.releaseProgram(ve)})),ue.isShaderMaterial&&de.releaseShaderCache(ue))})(ne),I.remove(ne)})(Y)}function Uf(R,Y,ne){R.transparent===!0&&R.side===2&&R.forceSinglePass===!1?(R.side=Jt,R.needsUpdate=!0,fo(R,Y,ne),R.side=$i,R.needsUpdate=!0,fo(R,Y,ne),R.side=2):fo(R,Y,ne)}this.xr=Tt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(R){R!==void 0&&(re=R,this.setSize(le,ye,!1))},this.getSize=function(R){return R.set(le,ye)},this.setSize=function(R,Y,ne=!0){Tt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(le=R,ye=Y,n.width=Math.floor(R*re),n.height=Math.floor(Y*re),ne===!0&&(n.style.width=R+"px",n.style.height=Y+"px"),this.setViewport(0,0,R,Y))},this.getDrawingBufferSize=function(R){return R.set(le*re,ye*re).floor()},this.setDrawingBufferSize=function(R,Y,ne){le=R,ye=Y,re=ne,n.width=Math.floor(R*ne),n.height=Math.floor(Y*ne),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(U)},this.getViewport=function(R){return R.copy(G)},this.setViewport=function(R,Y,ne,ue){R.isVector4?G.set(R.x,R.y,R.z,R.w):G.set(R,Y,ne,ue),E.viewport(U.copy(G).multiplyScalar(re).floor())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,Y,ne,ue){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,Y,ne,ue),E.scissor(q.copy(ee).multiplyScalar(re).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(R){E.setScissorTest(pe=R)},this.setOpaqueSort=function(R){K=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor.apply(Ee,arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha.apply(Ee,arguments)},this.clear=function(R=!0,Y=!0,ne=!0){let ue=0;if(R){let ae=!1;if(M!==null){let ve=M.texture.format;ae=ve===c_||ve===u_||ve===l_}if(ae){let ve=M.texture.type,Me=ve===Pr||ve===qi||ve===_f||ve===Lr||ve===a_||ve===o_,we=Ee.getClearColor(),Ce=Ee.getClearAlpha(),Ie=we.r,De=we.g,Ue=we.b;Me?(f[0]=Ie,f[1]=De,f[2]=Ue,f[3]=Ce,J.clearBufferuiv(J.COLOR,0,f)):(v[0]=Ie,v[1]=De,v[2]=Ue,v[3]=Ce,J.clearBufferiv(J.COLOR,0,v))}else ue|=J.COLOR_BUFFER_BIT}Y&&(ue|=J.DEPTH_BUFFER_BIT),ne&&(ue|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Lf,!1),n.removeEventListener("webglcontextrestored",If,!1),n.removeEventListener("webglcontextcreationerror",Nf,!1),Se.dispose(),it.dispose(),I.dispose(),A.dispose(),W.dispose(),fe.dispose(),at.dispose(),cn.dispose(),de.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Of),Tt.removeEventListener("sessionend",Ff),$&&($.dispose(),$=null),tr.stop()},this.renderBufferDirect=function(R,Y,ne,ue,ae,ve){Y===null&&(Y=B);let Me=ae.isMesh&&ae.matrixWorld.determinant()<0,we=(function(ut,hn,Gt,Oe,ze){hn.isScene!==!0&&(hn=B),z.resetTextureUnits();let Ws=hn.fog,sc=Oe.isMeshStandardMaterial?hn.environment:null,F_=M===null?m.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:yi,mo=(Oe.isMeshStandardMaterial?W:A).get(Oe.envMap||sc),z_=Oe.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,k_=!!Gt.attributes.tangent&&(!!Oe.normalMap||Oe.anisotropy>0),B_=!!Gt.morphAttributes.position,H_=!!Gt.morphAttributes.normal,V_=!!Gt.morphAttributes.color,Gf=Ji;Oe.toneMapped&&(M!==null&&M.isXRRenderTarget!==!0||(Gf=m.toneMapping));let Wf=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,G_=Wf!==void 0?Wf.length:0,Be=I.get(Oe),W_=g.state.lights;if(T===!0&&(H===!0||ut!==N)){let dn=ut===N&&Oe.id===L;xe.setState(Oe,ut,dn)}let En=!1;Oe.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==W_.state.version||Be.outputColorSpace!==F_||ze.isBatchedMesh&&Be.batching===!1?En=!0:ze.isBatchedMesh||Be.batching!==!0?ze.isInstancedMesh&&Be.instancing===!1?En=!0:ze.isInstancedMesh||Be.instancing!==!0?ze.isSkinnedMesh&&Be.skinning===!1?En=!0:ze.isSkinnedMesh||Be.skinning!==!0?ze.isInstancedMesh&&Be.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&Be.instancingColor===!1&&ze.instanceColor!==null||Be.envMap!==mo||Oe.fog===!0&&Be.fog!==Ws?En=!0:Be.numClippingPlanes===void 0||Be.numClippingPlanes===xe.numPlanes&&Be.numIntersection===xe.numIntersection?(Be.vertexAlphas!==z_||Be.vertexTangents!==k_||Be.morphTargets!==B_||Be.morphNormals!==H_||Be.morphColors!==V_||Be.toneMapping!==Gf||Q.isWebGL2===!0&&Be.morphTargetsCount!==G_)&&(En=!0):En=!0:En=!0:En=!0:En=!0:(En=!0,Be.__version=Oe.version);let ir=Be.currentProgram;En===!0&&(ir=fo(Oe,hn,ze));let jf=!1,js=!1,ac=!1,bt=ir.getUniforms(),rr=Be.uniforms;if(E.useProgram(ir.program)&&(jf=!0,js=!0,ac=!0),Oe.id!==L&&(L=Oe.id,js=!0),jf||N!==ut){bt.setValue(J,"projectionMatrix",ut.projectionMatrix),bt.setValue(J,"viewMatrix",ut.matrixWorldInverse);let dn=bt.map.cameraPosition;dn!==void 0&&dn.setValue(J,F.setFromMatrixPosition(ut.matrixWorld)),Q.logarithmicDepthBuffer&&bt.setValue(J,"logDepthBufFC",2/(Math.log(ut.far+1)/Math.LN2)),(Oe.isMeshPhongMaterial||Oe.isMeshToonMaterial||Oe.isMeshLambertMaterial||Oe.isMeshBasicMaterial||Oe.isMeshStandardMaterial||Oe.isShaderMaterial)&&bt.setValue(J,"isOrthographic",ut.isOrthographicCamera===!0),N!==ut&&(N=ut,js=!0,ac=!0)}if(ze.isSkinnedMesh){bt.setOptional(J,ze,"bindMatrix"),bt.setOptional(J,ze,"bindMatrixInverse");let dn=ze.skeleton;dn&&(Q.floatVertexTextures?(dn.boneTexture===null&&dn.computeBoneTexture(),bt.setValue(J,"boneTexture",dn.boneTexture,z)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}ze.isBatchedMesh&&(bt.setOptional(J,ze,"batchingTexture"),bt.setValue(J,"batchingTexture",ze._matricesTexture,z));let oc=Gt.morphAttributes;(oc.position!==void 0||oc.normal!==void 0||oc.color!==void 0&&Q.isWebGL2===!0)&&Kn.update(ze,Gt,ir),(js||Be.receiveShadow!==ze.receiveShadow)&&(Be.receiveShadow=ze.receiveShadow,bt.setValue(J,"receiveShadow",ze.receiveShadow)),Oe.isMeshGouraudMaterial&&Oe.envMap!==null&&(rr.envMap.value=mo,rr.flipEnvMap.value=mo.isCubeTexture&&mo.isRenderTargetTexture===!1?-1:1),js&&(bt.setValue(J,"toneMappingExposure",m.toneMappingExposure),Be.needsLights&&(wn=ac,(zn=rr).ambientLightColor.needsUpdate=wn,zn.lightProbe.needsUpdate=wn,zn.directionalLights.needsUpdate=wn,zn.directionalLightShadows.needsUpdate=wn,zn.pointLights.needsUpdate=wn,zn.pointLightShadows.needsUpdate=wn,zn.spotLights.needsUpdate=wn,zn.spotLightShadows.needsUpdate=wn,zn.rectAreaLights.needsUpdate=wn,zn.hemisphereLights.needsUpdate=wn),Ws&&Oe.fog===!0&&ge.refreshFogUniforms(rr,Ws),ge.refreshMaterialUniforms(rr,Oe,re,ye,$),Ls.upload(J,Hf(Be),rr,z));var zn,wn;if(Oe.isShaderMaterial&&Oe.uniformsNeedUpdate===!0&&(Ls.upload(J,Hf(Be),rr,z),Oe.uniformsNeedUpdate=!1),Oe.isSpriteMaterial&&bt.setValue(J,"center",ze.center),bt.setValue(J,"modelViewMatrix",ze.modelViewMatrix),bt.setValue(J,"normalMatrix",ze.normalMatrix),bt.setValue(J,"modelMatrix",ze.matrixWorld),Oe.isShaderMaterial||Oe.isRawShaderMaterial){let dn=Oe.uniformsGroups;for(let lc=0,j_=dn.length;lc<j_;lc++)if(Q.isWebGL2){let Xf=dn[lc];cn.update(Xf,ir),cn.bind(Xf,ir)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ir})(R,Y,ne,ue,ae);E.setMaterial(ue,Me);let Ce=ne.index,Ie=1;if(ue.wireframe===!0){if(Ce=oe.getWireframeAttribute(ne),Ce===void 0)return;Ie=2}let De=ne.drawRange,Ue=ne.attributes.position,Ke=De.start*Ie,Mn=(De.start+De.count)*Ie;ve!==null&&(Ke=Math.max(Ke,ve.start*Ie),Mn=Math.min(Mn,(ve.start+ve.count)*Ie)),Ce!==null?(Ke=Math.max(Ke,0),Mn=Math.min(Mn,Ce.count)):Ue!=null&&(Ke=Math.max(Ke,0),Mn=Math.min(Mn,Ue.count));let $n=Mn-Ke;if($n<0||$n===1/0)return;let nr;at.setup(ae,ue,we,ne,Ce);let $e=Si;if(Ce!==null&&(nr=se.get(Ce),$e=Ut,$e.setIndex(nr)),ae.isMesh)ue.wireframe===!0?(E.setLineWidth(ue.wireframeLinewidth*V()),$e.setMode(J.LINES)):$e.setMode(J.TRIANGLES);else if(ae.isLine){let ut=ue.linewidth;ut===void 0&&(ut=1),E.setLineWidth(ut*V()),ae.isLineSegments?$e.setMode(J.LINES):ae.isLineLoop?$e.setMode(J.LINE_LOOP):$e.setMode(J.LINE_STRIP)}else ae.isPoints?$e.setMode(J.POINTS):ae.isSprite&&$e.setMode(J.TRIANGLES);if(ae.isBatchedMesh)$e.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else if(ae.isInstancedMesh)$e.renderInstances(Ke,$n,ae.count);else if(ne.isInstancedBufferGeometry){let ut=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,hn=Math.min(ne.instanceCount,ut);$e.renderInstances(Ke,$n,hn)}else $e.render(Ke,$n)},this.compile=function(R,Y,ne=null){ne===null&&(ne=R),g=it.get(ne),g.init(),p.push(g),ne.traverseVisible((function(ae){ae.isLight&&ae.layers.test(Y.layers)&&(g.pushLight(ae),ae.castShadow&&g.pushShadow(ae))})),R!==ne&&R.traverseVisible((function(ae){ae.isLight&&ae.layers.test(Y.layers)&&(g.pushLight(ae),ae.castShadow&&g.pushShadow(ae))})),g.setupLights(m._useLegacyLights);let ue=new Set;return R.traverse((function(ae){let ve=ae.material;if(ve)if(Array.isArray(ve))for(let Me=0;Me<ve.length;Me++){let we=ve[Me];Uf(we,ne,ae),ue.add(we)}else Uf(ve,ne,ae),ue.add(ve)})),p.pop(),g=null,ue},this.compileAsync=function(R,Y,ne=null){let ue=this.compile(R,Y,ne);return new Promise((ae=>{function ve(){ue.forEach((function(Me){I.get(Me).currentProgram.isReady()&&ue.delete(Me)})),ue.size!==0?setTimeout(ve,10):ae(R)}ie.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)}))};let rc=null;function Of(){tr.stop()}function Ff(){tr.start()}let tr=new g_;function zf(R,Y,ne,ue){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)ne=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||b.intersectsSprite(R)){ue&&F.setFromMatrixPosition(R.matrixWorld).applyMatrix4(D);let ve=fe.update(R),Me=R.material;Me.visible&&_.push(R,ve,Me,ne,F.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||b.intersectsObject(R))){let ve=fe.update(R),Me=R.material;if(ue&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),F.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),F.copy(ve.boundingSphere.center)),F.applyMatrix4(R.matrixWorld).applyMatrix4(D)),Array.isArray(Me)){let we=ve.groups;for(let Ce=0,Ie=we.length;Ce<Ie;Ce++){let De=we[Ce],Ue=Me[De.materialIndex];Ue&&Ue.visible&&_.push(R,ve,Ue,ne,F.z,De)}}else Me.visible&&_.push(R,ve,Me,ne,F.z,null)}}let ae=R.children;for(let ve=0,Me=ae.length;ve<Me;ve++)zf(ae[ve],Y,ne,ue)}function kf(R,Y,ne,ue){let ae=R.opaque,ve=R.transmissive,Me=R.transparent;g.setupLightsView(ne),T===!0&&xe.setGlobalState(m.clippingPlanes,ne),ve.length>0&&(function(we,Ce,Ie,De){if((Ie.isScene===!0?Ie.overrideMaterial:null)!==null)return;let Ke=Q.isWebGL2;$===null&&($=new _i(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")?Za:Pr,minFilter:yu,samples:Ke?4:0})),m.getDrawingBufferSize(Z),Ke?$.setSize(Z.x,Z.y):$.setSize(_p(Z.x),_p(Z.y));let Mn=m.getRenderTarget();m.setRenderTarget($),m.getClearColor(j),X=m.getClearAlpha(),X<1&&m.setClearColor(16777215,.5),m.clear();let $n=m.toneMapping;m.toneMapping=Ji,po(we,Ie,De),z.updateMultisampleRenderTarget($),z.updateRenderTargetMipmap($);let nr=!1;for(let $e=0,ut=Ce.length;$e<ut;$e++){let hn=Ce[$e],Gt=hn.object,Oe=hn.geometry,ze=hn.material,Ws=hn.group;if(ze.side===2&&Gt.layers.test(De.layers)){let sc=ze.side;ze.side=Jt,ze.needsUpdate=!0,Bf(Gt,Ie,De,Oe,ze,Ws),ze.side=sc,ze.needsUpdate=!0,nr=!0}}nr===!0&&(z.updateMultisampleRenderTarget($),z.updateRenderTargetMipmap($)),m.setRenderTarget(Mn),m.setClearColor(j,X),m.toneMapping=$n})(ae,ve,Y,ne),ue&&E.viewport(U.copy(ue)),ae.length>0&&po(ae,Y,ne),ve.length>0&&po(ve,Y,ne),Me.length>0&&po(Me,Y,ne),E.buffers.depth.setTest(!0),E.buffers.depth.setMask(!0),E.buffers.color.setMask(!0),E.setPolygonOffset(!1)}function po(R,Y,ne){let ue=Y.isScene===!0?Y.overrideMaterial:null;for(let ae=0,ve=R.length;ae<ve;ae++){let Me=R[ae],we=Me.object,Ce=Me.geometry,Ie=ue===null?Me.material:ue,De=Me.group;we.layers.test(ne.layers)&&Bf(we,Y,ne,Ce,Ie,De)}}function Bf(R,Y,ne,ue,ae,ve){R.onBeforeRender(m,Y,ne,ue,ae,ve),R.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ae.onBeforeRender(m,Y,ne,ue,R,ve),ae.transparent===!0&&ae.side===2&&ae.forceSinglePass===!1?(ae.side=Jt,ae.needsUpdate=!0,m.renderBufferDirect(ne,Y,ue,ae,R,ve),ae.side=$i,ae.needsUpdate=!0,m.renderBufferDirect(ne,Y,ue,ae,R,ve),ae.side=2):m.renderBufferDirect(ne,Y,ue,ae,R,ve),R.onAfterRender(m,Y,ne,ue,ae,ve)}function fo(R,Y,ne){Y.isScene!==!0&&(Y=B);let ue=I.get(R),ae=g.state.lights,ve=g.state.shadowsArray,Me=ae.state.version,we=de.getParameters(R,ae.state,ve,Y,ne),Ce=de.getProgramCacheKey(we),Ie=ue.programs;ue.environment=R.isMeshStandardMaterial?Y.environment:null,ue.fog=Y.fog,ue.envMap=(R.isMeshStandardMaterial?W:A).get(R.envMap||ue.environment),Ie===void 0&&(R.addEventListener("dispose",Df),Ie=new Map,ue.programs=Ie);let De=Ie.get(Ce);if(De!==void 0){if(ue.currentProgram===De&&ue.lightsStateVersion===Me)return Vf(R,we),De}else we.uniforms=de.getUniforms(R),R.onBuild(ne,we,m),R.onBeforeCompile(we,m),De=de.acquireProgram(we,Ce),Ie.set(Ce,De),ue.uniforms=we.uniforms;let Ue=ue.uniforms;return(R.isShaderMaterial||R.isRawShaderMaterial)&&R.clipping!==!0||(Ue.clippingPlanes=xe.uniform),Vf(R,we),ue.needsLights=(function(Ke){return Ke.isMeshLambertMaterial||Ke.isMeshToonMaterial||Ke.isMeshPhongMaterial||Ke.isMeshStandardMaterial||Ke.isShadowMaterial||Ke.isShaderMaterial&&Ke.lights===!0})(R),ue.lightsStateVersion=Me,ue.needsLights&&(Ue.ambientLightColor.value=ae.state.ambient,Ue.lightProbe.value=ae.state.probe,Ue.directionalLights.value=ae.state.directional,Ue.directionalLightShadows.value=ae.state.directionalShadow,Ue.spotLights.value=ae.state.spot,Ue.spotLightShadows.value=ae.state.spotShadow,Ue.rectAreaLights.value=ae.state.rectArea,Ue.ltc_1.value=ae.state.rectAreaLTC1,Ue.ltc_2.value=ae.state.rectAreaLTC2,Ue.pointLights.value=ae.state.point,Ue.pointLightShadows.value=ae.state.pointShadow,Ue.hemisphereLights.value=ae.state.hemi,Ue.directionalShadowMap.value=ae.state.directionalShadowMap,Ue.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ue.spotShadowMap.value=ae.state.spotShadowMap,Ue.spotLightMatrix.value=ae.state.spotLightMatrix,Ue.spotLightMap.value=ae.state.spotLightMap,Ue.pointShadowMap.value=ae.state.pointShadowMap,Ue.pointShadowMatrix.value=ae.state.pointShadowMatrix),ue.currentProgram=De,ue.uniformsList=null,De}function Hf(R){if(R.uniformsList===null){let Y=R.currentProgram.getUniforms();R.uniformsList=Ls.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Vf(R,Y){let ne=I.get(R);ne.outputColorSpace=Y.outputColorSpace,ne.batching=Y.batching,ne.instancing=Y.instancing,ne.instancingColor=Y.instancingColor,ne.skinning=Y.skinning,ne.morphTargets=Y.morphTargets,ne.morphNormals=Y.morphNormals,ne.morphColors=Y.morphColors,ne.morphTargetsCount=Y.morphTargetsCount,ne.numClippingPlanes=Y.numClippingPlanes,ne.numIntersection=Y.numClipIntersection,ne.vertexAlphas=Y.vertexAlphas,ne.vertexTangents=Y.vertexTangents,ne.toneMapping=Y.toneMapping}tr.setAnimationLoop((function(R){rc&&rc(R)})),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(R){rc=R,Tt.setAnimationLoop(R),R===null?tr.stop():tr.start()},Tt.addEventListener("sessionstart",Of),Tt.addEventListener("sessionend",Ff),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(Y),Y=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(m,R,Y,M),g=it.get(R,p.length),g.init(),p.push(g),D.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),b.setFromProjectionMatrix(D),H=this.localClippingEnabled,T=xe.init(this.clippingPlanes,H),_=Se.get(R,y.length),_.init(),y.push(_),zf(R,Y,0,m.sortObjects),_.finish(),m.sortObjects===!0&&_.sort(K,te),this.info.render.frame++,T===!0&&xe.beginShadows();let ne=g.state.shadowsArray;if(be.render(ne,R,Y),T===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ee.render(_,R),g.setupLights(m._useLegacyLights),Y.isArrayCamera){let ue=Y.cameras;for(let ae=0,ve=ue.length;ae<ve;ae++){let Me=ue[ae];kf(_,R,Me,Me.viewport)}}else kf(_,R,Y);M!==null&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(m,R,Y),at.resetDefaultState(),L=-1,N=null,p.pop(),g=p.length>0?p[p.length-1]:null,y.pop(),_=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,Y,ne){I.get(R.texture).__webglTexture=Y,I.get(R.depthTexture).__webglTexture=ne;let ue=I.get(R);ue.__hasExternalTextures=!0,ue.__hasExternalTextures&&(ue.__autoAllocateDepthBuffer=ne===void 0,ue.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(R,Y){let ne=I.get(R);ne.__webglFramebuffer=Y,ne.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,ne=0){M=R,w=Y,x=ne;let ue=!0,ae=null,ve=!1,Me=!1;if(R){let we=I.get(R);we.__useDefaultFramebuffer!==void 0?(E.bindFramebuffer(J.FRAMEBUFFER,null),ue=!1):we.__webglFramebuffer===void 0?z.setupRenderTarget(R):we.__hasExternalTextures&&z.rebindTextures(R,I.get(R.texture).__webglTexture,I.get(R.depthTexture).__webglTexture);let Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Me=!0);let Ie=I.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(ae=Array.isArray(Ie[Y])?Ie[Y][ne]:Ie[Y],ve=!0):ae=Q.isWebGL2&&R.samples>0&&z.useMultisampledRTT(R)===!1?I.get(R).__webglMultisampledFramebuffer:Array.isArray(Ie)?Ie[ne]:Ie,U.copy(R.viewport),q.copy(R.scissor),P=R.scissorTest}else U.copy(G).multiplyScalar(re).floor(),q.copy(ee).multiplyScalar(re).floor(),P=pe;if(E.bindFramebuffer(J.FRAMEBUFFER,ae)&&Q.drawBuffers&&ue&&E.drawBuffers(R,ae),E.viewport(U),E.scissor(q),E.setScissorTest(P),ve){let we=I.get(R.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we.__webglTexture,ne)}else if(Me){let we=I.get(R.texture),Ce=Y||0;J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,we.__webglTexture,ne||0,Ce)}L=-1},this.readRenderTargetPixels=function(R,Y,ne,ue,ae,ve,Me){if(!R||!R.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=I.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Me!==void 0&&(we=we[Me]),we){E.bindFramebuffer(J.FRAMEBUFFER,we);try{let Ce=R.texture,Ie=Ce.format,De=Ce.type;if(Ie!==Xn&&yt.convert(Ie)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");let Ue=De===Za&&(ie.has("EXT_color_buffer_half_float")||Q.isWebGL2&&ie.has("EXT_color_buffer_float"));if(!(De===Pr||yt.convert(De)===J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE)||De===Zi&&(Q.isWebGL2||ie.has("OES_texture_float")||ie.has("WEBGL_color_buffer_float"))||Ue))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");Y>=0&&Y<=R.width-ue&&ne>=0&&ne<=R.height-ae&&J.readPixels(Y,ne,ue,ae,yt.convert(Ie),yt.convert(De),ve)}finally{let Ce=M!==null?I.get(M).__webglFramebuffer:null;E.bindFramebuffer(J.FRAMEBUFFER,Ce)}}},this.copyFramebufferToTexture=function(R,Y,ne=0){let ue=Math.pow(2,-ne),ae=Math.floor(Y.image.width*ue),ve=Math.floor(Y.image.height*ue);z.setTexture2D(Y,0),J.copyTexSubImage2D(J.TEXTURE_2D,ne,0,0,R.x,R.y,ae,ve),E.unbindTexture()},this.copyTextureToTexture=function(R,Y,ne,ue=0){let ae=Y.image.width,ve=Y.image.height,Me=yt.convert(ne.format),we=yt.convert(ne.type);z.setTexture2D(ne,0),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ne.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,ne.unpackAlignment),Y.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,ue,R.x,R.y,ae,ve,Me,we,Y.image.data):Y.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,ue,R.x,R.y,Y.mipmaps[0].width,Y.mipmaps[0].height,Me,Y.mipmaps[0].data):J.texSubImage2D(J.TEXTURE_2D,ue,R.x,R.y,Me,we,Y.image),ue===0&&ne.generateMipmaps&&J.generateMipmap(J.TEXTURE_2D),E.unbindTexture()},this.copyTextureToTexture3D=function(R,Y,ne,ue,ae=0){if(m.isWebGL1Renderer)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");let ve=R.max.x-R.min.x+1,Me=R.max.y-R.min.y+1,we=R.max.z-R.min.z+1,Ce=yt.convert(ue.format),Ie=yt.convert(ue.type),De;if(ue.isData3DTexture)z.setTexture3D(ue,0),De=J.TEXTURE_3D;else{if(!ue.isDataArrayTexture&&!ue.isCompressedArrayTexture)return void console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");z.setTexture2DArray(ue,0),De=J.TEXTURE_2D_ARRAY}J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ue.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,ue.unpackAlignment);let Ue=J.getParameter(J.UNPACK_ROW_LENGTH),Ke=J.getParameter(J.UNPACK_IMAGE_HEIGHT),Mn=J.getParameter(J.UNPACK_SKIP_PIXELS),$n=J.getParameter(J.UNPACK_SKIP_ROWS),nr=J.getParameter(J.UNPACK_SKIP_IMAGES),$e=ne.isCompressedTexture?ne.mipmaps[ae]:ne.image;J.pixelStorei(J.UNPACK_ROW_LENGTH,$e.width),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,$e.height),J.pixelStorei(J.UNPACK_SKIP_PIXELS,R.min.x),J.pixelStorei(J.UNPACK_SKIP_ROWS,R.min.y),J.pixelStorei(J.UNPACK_SKIP_IMAGES,R.min.z),ne.isDataTexture||ne.isData3DTexture?J.texSubImage3D(De,ae,Y.x,Y.y,Y.z,ve,Me,we,Ce,Ie,$e.data):ne.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),J.compressedTexSubImage3D(De,ae,Y.x,Y.y,Y.z,ve,Me,we,Ce,$e.data)):J.texSubImage3D(De,ae,Y.x,Y.y,Y.z,ve,Me,we,Ce,Ie,$e),J.pixelStorei(J.UNPACK_ROW_LENGTH,Ue),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ke),J.pixelStorei(J.UNPACK_SKIP_PIXELS,Mn),J.pixelStorei(J.UNPACK_SKIP_ROWS,$n),J.pixelStorei(J.UNPACK_SKIP_IMAGES,nr),ae===0&&ue.generateMipmaps&&J.generateMipmap(De),E.unbindTexture()},this.initTexture=function(R){R.isCubeTexture?z.setTextureCube(R,0):R.isData3DTexture?z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?z.setTexture2DArray(R,0):z.setTexture2D(R,0),E.unbindTexture()},this.resetState=function(){w=0,x=0,M=null,E.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===xf?"display-p3":"srgb",n.unpackColorSpace=Ve.workingColorSpace===$u?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Mt?Nr:d_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Nr?Mt:yi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Up=class extends Qa{};Up.prototype.isWebGL1Renderer=!0;var Ou=class t{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fu=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}};var JE=new C;var KE=new C,$E=new C,QE=new C,ew=new he,tw=new he,nw=new Pe,iw=new C,rw=new C,sw=new C,aw=new he,ow=new he,lw=new he;var uw=new C,cw=new C;var hw=new C,dw=new dt,pw=new dt,fw=new C,mw=new Pe,gw=new C,vw=new Jn,yw=new Pe,_w=new Dr;var xw=new Pe,Sw=new Pe;var Mw=new Pe,Ew=new Pe;var ww=new Zn,Tw=new Pe,bw=new Dt,Aw=new Jn;var Op=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,n){let i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1});let s=i[this.index];r.push(s),this.index++,s.start=e.start,s.count=e.count,s.z=n}reset(){this.list.length=0,this.index=0}};var Cw=new Pe,Rw=new Pe,Pw=new Pe,Lw=new Pe,Iw=new $a,Nw=new Zn,Dw=new Jn,Uw=new C,Ow=new Op,Fw=new Dt;var eo=class extends er{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gy=new C,Wy=new C,jy=new Pe,sp=new Dr,ou=new Jn,Fp=class extends ln{constructor(e=new je,n=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Gy.fromBufferAttribute(n,r-1),Wy.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Gy.distanceTo(Wy);e.setAttribute("lineDistance",new Te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ou.copy(i.boundingSphere),ou.applyMatrix4(r),ou.radius+=s,e.ray.intersectsSphere(ou)===!1)return;jy.copy(r).invert(),sp.copy(e.ray).applyMatrix4(jy);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=new C,c=new C,h=new C,d=new C,f=this.isLineSegments?2:1,v=i.index,_=i.attributes.position;if(v!==null)for(let g=Math.max(0,a.start),y=Math.min(v.count,a.start+a.count)-1;g<y;g+=f){let p=v.getX(g),m=v.getX(g+1);if(u.fromBufferAttribute(_,p),c.fromBufferAttribute(_,m),sp.distanceSqToSegment(u,c,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let S=e.ray.origin.distanceTo(d);S<e.near||S>e.far||n.push({distance:S,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}else for(let g=Math.max(0,a.start),y=Math.min(_.count,a.start+a.count)-1;g<y;g+=f){if(u.fromBufferAttribute(_,g),c.fromBufferAttribute(_,g+1),sp.distanceSqToSegment(u,c,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let p=e.ray.origin.distanceTo(d);p<e.near||p>e.far||n.push({distance:p,point:h.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},zw=new C,kw=new C;var zu=class extends Fp{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xy=new Pe,zp=new Dr,lu=new Jn,uu=new C,no=class extends ln{constructor(e=new je,n=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lu.copy(i.boundingSphere),lu.applyMatrix4(r),lu.radius+=s,e.ray.intersectsSphere(lu)===!1)return;Xy.copy(r).invert(),zp.copy(e.ray).applyMatrix4(Xy);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,c=i.attributes.position;if(u!==null)for(let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);h<d;h++){let f=u.getX(h);uu.fromBufferAttribute(c,f),Yy(uu,f,l,r,e,n,this)}else for(let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);h<d;h++)uu.fromBufferAttribute(c,h),Yy(uu,h,l,r,e,n,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yy(t,e,n,i,r,s,a){let o=zp.distanceSqToPoint(t);if(o<n){let l=new C;zp.closestPointToPoint(t,l),l.applyMatrix4(i);let u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var ku=class extends Sn{constructor(e,n,i,r,s,a,o,l,u){super(e,n,i,r,s,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),r=0,s=i.length,a;a=n||e*i[s-1];let o,l=0,u=s-1;for(;l<=u;)if(r=Math.floor(l+(u-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){u=r;break}u=r-1}if(r=u,i[r]===a)return r/(s-1);let c=i[r];return(r+(a-c)/(i[r+1]-c))/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new he:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new C,r=[],s=[],a=[],o=new C,l=new Pe;for(let f=0;f<=e;f++){let v=f/e;r[f]=this.getTangentAt(v,new C)}s[0]=new C,a[0]=new C;let u=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),d<=u&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Et(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(Et(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],f*v)),a[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},io=class extends Kt{constructor(e=0,n=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n){let i=n||new he,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=u-this.aY;l=d*c-f*h+this.aX,u=d*h+f*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kp=class extends io{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mf(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,u){r(a,o,u*(o-s),u*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,u,c,h){let d=(a-s)/u-(o-s)/(u+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+h)+(l-o)/h;d*=c,f*=c,r(a,o,d,f)},calc:function(s){let a=s*s;return t+e*s+n*a+i*(a*s)}}}var cu=new C,ap=new Mf,op=new Mf,lp=new Mf,Bp=class extends Kt{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new C){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,u=Math.floor(a),c=a-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/s)+1)*s:c===0&&u===s-1&&(u=s-2,c=1),this.closed||u>0?o=r[(u-1)%s]:(cu.subVectors(r[0],r[1]).add(r[0]),o=cu);let h=r[u%s],d=r[(u+1)%s];if(this.closed||u+2<s?l=r[(u+2)%s]:(cu.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=cu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(l),f);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),ap.initNonuniformCatmullRom(o.x,h.x,d.x,l.x,v,_,g),op.initNonuniformCatmullRom(o.y,h.y,d.y,l.y,v,_,g),lp.initNonuniformCatmullRom(o.z,h.z,d.z,l.z,v,_,g)}else this.curveType==="catmullrom"&&(ap.initCatmullRom(o.x,h.x,d.x,l.x,this.tension),op.initCatmullRom(o.y,h.y,d.y,l.y,this.tension),lp.initCatmullRom(o.z,h.z,d.z,l.z,this.tension));return i.set(ap.calc(c),op.calc(c),lp.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new C().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qy(t,e,n,i,r){let s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function Xa(t,e,n,i){return(function(r,s){let a=1-r;return a*a*s})(t,e)+(function(r,s){return 2*(1-r)*r*s})(t,n)+(function(r,s){return r*r*s})(t,i)}function Ya(t,e,n,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(t,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(t,n)+(function(s,a){return 3*(1-s)*s*s*a})(t,i)+(function(s,a){return s*s*s*a})(t,r)}var Bu=class extends Kt{constructor(e=new he,n=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new he){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hp=class extends Kt{constructor(e=new C,n=new C,i=new C,r=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new C){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,r.x,s.x,a.x,o.x),Ya(e,r.y,s.y,a.y,o.y),Ya(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hu=class extends Kt{constructor(e=new he,n=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new he){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new he){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vp=class extends Kt{constructor(e=new C,n=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new C){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new C){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vu=class extends Kt{constructor(e=new he,n=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new he){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Xa(e,r.x,s.x,a.x),Xa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gu=class extends Kt{constructor(e=new C,n=new C,i=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new C){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Xa(e,r.x,s.x,a.x),Xa(e,r.y,s.y,a.y),Xa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wu=class extends Kt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new he){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],u=r[a],c=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(qy(o,l.x,u.x,c.x,h.x),qy(o,l.y,u.y,c.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new he().fromArray(r))}return this}},ju=Object.freeze({__proto__:null,ArcCurve:kp,CatmullRomCurve3:Bp,CubicBezierCurve:Bu,CubicBezierCurve3:Hp,EllipseCurve:io,LineCurve:Hu,LineCurve3:Vp,QuadraticBezierCurve:Vu,QuadraticBezierCurve3:Gu,SplineCurve:Wu}),Gp=class extends Kt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ju[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),u=l===0?0:1-a/l;return o.getPointAt(u,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let u=0;u<l.length;u++){let c=l[u];i&&i.equals(c)||(n.push(c),i=c)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new ju[r.type]().fromJSON(r))}return this}},ro=class extends Gp{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Hu(this.currentPoint.clone(),new he(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new Vu(this.currentPoint.clone(),new he(e,n),new he(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Bu(this.currentPoint.clone(),new he(e,n),new he(i,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Wu(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,n+c,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let u=new io(e,n,i,r,s,a,o,l);if(this.curves.length>0){let h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);let c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xu=class t extends je{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],n=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=Et(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],u=[],c=1/n,h=new C,d=new he,f=new C,v=new C,_=new C,g=0,y=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:g=e[p+1].x-e[p].x,y=e[p+1].y-e[p].y,f.x=1*y,f.y=-g,f.z=0*y,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[p+1].x-e[p].x,y=e[p+1].y-e[p].y,f.x=1*y,f.y=-g,f.z=0*y,v.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(v)}for(let p=0;p<=n;p++){let m=i+p*c*r,S=Math.sin(m),w=Math.cos(m);for(let x=0;x<=e.length-1;x++){h.x=e[x].x*S,h.y=e[x].y,h.z=e[x].x*w,a.push(h.x,h.y,h.z),d.x=p/n,d.y=x/(e.length-1),o.push(d.x,d.y);let M=l[3*x+0]*S,L=l[3*x+1],N=l[3*x+0]*w;u.push(M,L,N)}}for(let p=0;p<n;p++)for(let m=0;m<e.length-1;m++){let S=m+p*e.length,w=S,x=S+e.length,M=S+e.length+1,L=S+1;s.push(w,x,L),s.push(M,L,x)}this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("uv",new Te(o,2)),this.setAttribute("normal",new Te(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},Wp=class t extends Xu{constructor(e=1,n=1,i=4,r=8){let s=new ro;s.absarc(0,-n/2,e,1.5*Math.PI,0),s.absarc(0,n/2,e,0,.5*Math.PI),super(s.getPoints(i),r),this.type="CapsuleGeometry",this.parameters={radius:e,length:n,capSegments:i,radialSegments:r}}static fromJSON(e){return new t(e.radius,e.length,e.capSegments,e.radialSegments)}},jp=class t extends je{constructor(e=1,n=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],l=[],u=new C,c=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){let f=i+h/n*r;u.x=e*Math.cos(f),u.y=e*Math.sin(f),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Te(a,3)),this.setAttribute("normal",new Te(o,3)),this.setAttribute("uv",new Te(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yu=class t extends je{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let u=this;r=Math.floor(r),s=Math.floor(s);let c=[],h=[],d=[],f=[],v=0,_=[],g=i/2,y=0;function p(m){let S=v,w=new he,x=new C,M=0,L=m===!0?e:n,N=m===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,g*N,0),d.push(0,N,0),f.push(.5,.5),v++;let U=v;for(let q=0;q<=r;q++){let P=q/r*l+o,j=Math.cos(P),X=Math.sin(P);x.x=L*X,x.y=g*N,x.z=L*j,h.push(x.x,x.y,x.z),d.push(0,N,0),w.x=.5*j+.5,w.y=.5*X*N+.5,f.push(w.x,w.y),v++}for(let q=0;q<r;q++){let P=S+q,j=U+q;m===!0?c.push(j,j+1,P):c.push(j+1,j,P),M+=3}u.addGroup(y,M,m===!0?1:2),y+=M}(function(){let m=new C,S=new C,w=0,x=(n-e)/i;for(let M=0;M<=s;M++){let L=[],N=M/s,U=N*(n-e)+e;for(let q=0;q<=r;q++){let P=q/r,j=P*l+o,X=Math.sin(j),le=Math.cos(j);S.x=U*X,S.y=-N*i+g,S.z=U*le,h.push(S.x,S.y,S.z),m.set(X,x,le).normalize(),d.push(m.x,m.y,m.z),f.push(P,1-N),L.push(v++)}_.push(L)}for(let M=0;M<r;M++)for(let L=0;L<s;L++){let N=_[L][M],U=_[L+1][M],q=_[L+1][M+1],P=_[L][M+1];c.push(N,U,P),c.push(U,q,P),w+=6}u.addGroup(y,w,0),y+=w})(),a===!1&&(e>0&&p(!0),n>0&&p(!1)),this.setIndex(c),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xp=class t extends Yu{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ur=class t extends je{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];function o(d,f,v,_){let g=_+1,y=[];for(let p=0;p<=g;p++){y[p]=[];let m=d.clone().lerp(v,p/g),S=f.clone().lerp(v,p/g),w=g-p;for(let x=0;x<=w;x++)y[p][x]=x===0&&p===g?m:m.clone().lerp(S,x/w)}for(let p=0;p<g;p++)for(let m=0;m<2*(g-p)-1;m++){let S=Math.floor(m/2);m%2==0?(l(y[p][S+1]),l(y[p+1][S]),l(y[p][S])):(l(y[p][S+1]),l(y[p+1][S+1]),l(y[p+1][S]))}}function l(d){s.push(d.x,d.y,d.z)}function u(d,f){let v=3*d;f.x=e[v+0],f.y=e[v+1],f.z=e[v+2]}function c(d,f,v,_){_<0&&d.x===1&&(a[f]=d.x-1),v.x===0&&v.z===0&&(a[f]=_/2/Math.PI+.5)}function h(d){return Math.atan2(d.z,-d.x)}(function(d){let f=new C,v=new C,_=new C;for(let g=0;g<n.length;g+=3)u(n[g+0],f),u(n[g+1],v),u(n[g+2],_),o(f,v,_,d)})(r),(function(d){let f=new C;for(let v=0;v<s.length;v+=3)f.x=s[v+0],f.y=s[v+1],f.z=s[v+2],f.normalize().multiplyScalar(d),s[v+0]=f.x,s[v+1]=f.y,s[v+2]=f.z})(i),(function(){let d=new C;for(let v=0;v<s.length;v+=3){d.x=s[v+0],d.y=s[v+1],d.z=s[v+2];let _=h(d)/2/Math.PI+.5,g=(f=d,Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))/Math.PI+.5);a.push(_,1-g)}var f;(function(){let v=new C,_=new C,g=new C,y=new C,p=new he,m=new he,S=new he;for(let w=0,x=0;w<s.length;w+=9,x+=6){v.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),g.set(s[w+6],s[w+7],s[w+8]),p.set(a[x+0],a[x+1]),m.set(a[x+2],a[x+3]),S.set(a[x+4],a[x+5]),y.copy(v).add(_).add(g).divideScalar(3);let M=h(y);c(p,x+0,v,M),c(m,x+2,_,M),c(S,x+4,g,M)}})(),(function(){for(let v=0;v<a.length;v+=6){let _=a[v+0],g=a[v+2],y=a[v+4],p=Math.max(_,g,y),m=Math.min(_,g,y);p>.9&&m<.1&&(_<.2&&(a[v+0]+=1),g<.2&&(a[v+2]+=1),y<.2&&(a[v+4]+=1))}})()})(),this.setAttribute("position",new Te(s,3)),this.setAttribute("normal",new Te(s.slice(),3)),this.setAttribute("uv",new Te(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},Yp=class t extends Ur{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},hu=new C,du=new C,up=new C,pu=new Rr,qp=class extends je{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),s=Math.cos(vu*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,u=[0,0,0],c=["a","b","c"],h=new Array(3),d={},f=[];for(let v=0;v<l;v+=3){a?(u[0]=a.getX(v),u[1]=a.getX(v+1),u[2]=a.getX(v+2)):(u[0]=v,u[1]=v+1,u[2]=v+2);let{a:_,b:g,c:y}=pu;if(_.fromBufferAttribute(o,u[0]),g.fromBufferAttribute(o,u[1]),y.fromBufferAttribute(o,u[2]),pu.getNormal(up),h[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let p=0;p<3;p++){let m=(p+1)%3,S=h[p],w=h[m],x=pu[c[p]],M=pu[c[m]],L=`${S}_${w}`,N=`${w}_${S}`;N in d&&d[N]?(up.dot(d[N].normal)<=s&&(f.push(x.x,x.y,x.z),f.push(M.x,M.y,M.z)),d[N]=null):L in d||(d[L]={index0:u[p],index1:u[m],normal:up.clone()})}}for(let v in d)if(d[v]){let{index0:_,index1:g}=d[v];hu.fromBufferAttribute(o,_),du.fromBufferAttribute(o,g),f.push(hu.x,hu.y,hu.z),f.push(du.x,du.y,du.z)}this.setAttribute("position",new Te(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},qu=class extends ro{constructor(e){super(e),this.uuid=Bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new ro().fromJSON(r))}return this}},yE=function(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=Zy(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,u,c,h,d,f;if(i&&(s=(function(v,_,g,y){let p=[],m,S,w,x,M;for(m=0,S=_.length;m<S;m++)w=_[m]*y,x=m<S-1?_[m+1]*y:v.length,M=Zy(v,w,x,y,!1),M===M.next&&(M.steiner=!0),p.push(bE(M));for(p.sort(EE),m=0;m<p.length;m++)g=wE(p[m],g);return g})(t,e,s,n)),t.length>80*n){o=u=t[0],l=c=t[1];for(let v=n;v<r;v+=n)h=t[v],d=t[v+1],h<o&&(o=h),d<l&&(l=d),h>u&&(u=h),d>c&&(c=d);f=Math.max(u-o,c-l),f=f!==0?32767/f:0}return so(s,a,n,o,l,f,0),a};function Zy(t,e,n,i,r){let s,a;if(r===(function(o,l,u,c){let h=0;for(let d=l,f=u-c;d<u;d+=c)h+=(o[f]-o[d])*(o[d+1]+o[f+1]),f=d;return h})(t,e,n,i)>0)for(s=e;s<n;s+=i)a=Jy(s,t[s],t[s+1],a);else for(s=n-i;s>=e;s-=i)a=Jy(s,t[s],t[s+1],a);return a&&ec(a,a.next)&&(oo(a),a=a.next),a}function Or(t,e){if(!t)return t;e||(e=t);let n,i=t;do if(n=!1,i.steiner||!ec(i,i.next)&&nt(i.prev,i,i.next)!==0)i=i.next;else{if(oo(i),i=e=i.prev,i===i.next)break;n=!0}while(n||i!==e);return e}function so(t,e,n,i,r,s,a){if(!t)return;!a&&s&&(function(c,h,d,f){let v=c;do v.z===0&&(v.z=Zp(v.x,v.y,h,d,f)),v.prevZ=v.prev,v.nextZ=v.next,v=v.next;while(v!==c);v.prevZ.nextZ=null,v.prevZ=null,(function(_){let g,y,p,m,S,w,x,M,L=1;do{for(y=_,_=null,S=null,w=0;y;){for(w++,p=y,x=0,g=0;g<L&&(x++,p=p.nextZ,p);g++);for(M=L;x>0||M>0&&p;)x!==0&&(M===0||!p||y.z<=p.z)?(m=y,y=y.nextZ,x--):(m=p,p=p.nextZ,M--),S?S.nextZ=m:_=m,m.prevZ=S,S=m;y=p}S.nextZ=null,L*=2}while(w>1)})(v)})(t,i,r,s);let o,l,u=t;for(;t.prev!==t.next;)if(o=t.prev,l=t.next,s?xE(t,i,r,s):_E(t))e.push(o.i/n|0),e.push(t.i/n|0),e.push(l.i/n|0),oo(t),t=l.next,u=l.next;else if((t=l)===u){a?a===1?so(t=SE(Or(t),e,n),e,n,i,r,s,2):a===2&&ME(t,e,n,i,r,s):so(Or(t),e,n,i,r,s,1);break}}function _E(t){let e=t.prev,n=t,i=t.next;if(nt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,u=i.y,c=r<s?r<a?r:a:s<a?s:a,h=o<l?o<u?o:u:l<u?l:u,d=r>s?r>a?r:a:s>a?s:a,f=o>l?o>u?o:u:l>u?l:u,v=i.next;for(;v!==e;){if(v.x>=c&&v.x<=d&&v.y>=h&&v.y<=f&&Rs(r,o,s,l,a,u,v.x,v.y)&&nt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function xE(t,e,n,i){let r=t.prev,s=t,a=t.next;if(nt(r,s,a)>=0)return!1;let o=r.x,l=s.x,u=a.x,c=r.y,h=s.y,d=a.y,f=o<l?o<u?o:u:l<u?l:u,v=c<h?c<d?c:d:h<d?h:d,_=o>l?o>u?o:u:l>u?l:u,g=c>h?c>d?c:d:h>d?h:d,y=Zp(f,v,e,n,i),p=Zp(_,g,e,n,i),m=t.prevZ,S=t.nextZ;for(;m&&m.z>=y&&S&&S.z<=p;){if(m.x>=f&&m.x<=_&&m.y>=v&&m.y<=g&&m!==r&&m!==a&&Rs(o,c,l,h,u,d,m.x,m.y)&&nt(m.prev,m,m.next)>=0||(m=m.prevZ,S.x>=f&&S.x<=_&&S.y>=v&&S.y<=g&&S!==r&&S!==a&&Rs(o,c,l,h,u,d,S.x,S.y)&&nt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;m&&m.z>=y;){if(m.x>=f&&m.x<=_&&m.y>=v&&m.y<=g&&m!==r&&m!==a&&Rs(o,c,l,h,u,d,m.x,m.y)&&nt(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;S&&S.z<=p;){if(S.x>=f&&S.x<=_&&S.y>=v&&S.y<=g&&S!==r&&S!==a&&Rs(o,c,l,h,u,d,S.x,S.y)&&nt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function SE(t,e,n){let i=t;do{let r=i.prev,s=i.next.next;!ec(r,s)&&M_(r,i,i.next,s)&&ao(r,s)&&ao(s,r)&&(e.push(r.i/n|0),e.push(i.i/n|0),e.push(s.i/n|0),oo(i),oo(i.next),i=t=s),i=i.next}while(i!==t);return Or(i)}function ME(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&AE(a,o)){let l=E_(a,o);return a=Or(a,a.next),l=Or(l,l.next),so(a,e,n,i,r,s,0),void so(l,e,n,i,r,s,0)}o=o.next}a=a.next}while(a!==t)}function EE(t,e){return t.x-e.x}function wE(t,e){let n=(function(r,s){let a,o=s,l=-1/0,u=r.x,c=r.y;do{if(c<=o.y&&c>=o.next.y&&o.next.y!==o.y){let g=o.x+(c-o.y)*(o.next.x-o.x)/(o.next.y-o.y);if(g<=u&&g>l&&(l=g,a=o.x<o.next.x?o:o.next,g===u))return a}o=o.next}while(o!==s);if(!a)return null;let h=a,d=a.x,f=a.y,v,_=1/0;o=a;do u>=o.x&&o.x>=d&&u!==o.x&&Rs(c<f?u:l,c,d,f,c<f?l:u,c,o.x,o.y)&&(v=Math.abs(c-o.y)/(u-o.x),ao(o,r)&&(v<_||v===_&&(o.x>a.x||o.x===a.x&&TE(a,o)))&&(a=o,_=v)),o=o.next;while(o!==h);return a})(t,e);if(!n)return e;let i=E_(n,t);return Or(i,i.next),Or(n,n.next)}function TE(t,e){return nt(t.prev,t,e.prev)<0&&nt(e.next,t,t.next)<0}function Zp(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function bE(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Rs(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function AE(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!(function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&M_(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1})(t,e)&&(ao(t,e)&&ao(e,t)&&(function(n,i){let r=n,s=!1,a=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==n);return s})(t,e)&&(nt(t.prev,t,e.prev)||nt(t,e.prev,e))||ec(t,e)&&nt(t.prev,t,t.next)>0&&nt(e.prev,e,e.next)>0)}function nt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ec(t,e){return t.x===e.x&&t.y===e.y}function M_(t,e,n,i){let r=mu(nt(t,e,n)),s=mu(nt(t,e,i)),a=mu(nt(n,i,t)),o=mu(nt(n,i,e));return r!==s&&a!==o||!(r!==0||!fu(t,n,e))||!(s!==0||!fu(t,i,e))||!(a!==0||!fu(n,t,i))||!(o!==0||!fu(n,e,i))}function fu(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function mu(t){return t>0?1:t<0?-1:0}function ao(t,e){return nt(t.prev,t,t.next)<0?nt(t,e,t.next)>=0&&nt(t,t.prev,e)>=0:nt(t,e,t.prev)<0||nt(t,t.next,e)<0}function E_(t,e){let n=new Jp(t.i,t.x,t.y),i=new Jp(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Jy(t,e,n,i){let r=new Jp(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function oo(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Jp(t,e,n){this.i=t,this.x=e,this.y=n,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}var Ki=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Ky(e),$y(i,e);let a=e.length;n.forEach(Ky);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,$y(i,n[l]);let o=yE(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Ky(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function $y(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var Kp=class t extends je{constructor(e=new qu([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],u=n.curveSegments!==void 0?n.curveSegments:12,c=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,d=n.bevelEnabled===void 0||n.bevelEnabled,f=n.bevelThickness!==void 0?n.bevelThickness:.2,v=n.bevelSize!==void 0?n.bevelSize:f-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,y=n.extrudePath,p=n.UVGenerator!==void 0?n.UVGenerator:CE,m,S,w,x,M,L=!1;y&&(m=y.getSpacedPoints(c),L=!0,d=!1,S=y.computeFrenetFrames(c,!1),w=new C,x=new C,M=new C),d||(g=0,f=0,v=0,_=0);let N=o.extractPoints(u),U=N.shape,q=N.holes;if(!Ki.isClockWise(U)){U=U.reverse();for(let F=0,B=q.length;F<B;F++){let V=q[F];Ki.isClockWise(V)&&(q[F]=V.reverse())}}let P=Ki.triangulateShape(U,q),j=U;for(let F=0,B=q.length;F<B;F++){let V=q[F];U=U.concat(V)}function X(F,B,V){return B||console.error("THREE.ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(B,V)}let le=U.length,ye=P.length;function re(F,B,V){let ie,Q,E,k=F.x-B.x,I=F.y-B.y,z=V.x-F.x,A=V.y-F.y,W=k*k+I*I,se=k*A-I*z;if(Math.abs(se)>Number.EPSILON){let oe=Math.sqrt(W),fe=Math.sqrt(z*z+A*A),de=B.x-I/oe,ge=B.y+k/oe,Se=((V.x-A/fe-de)*A-(V.y+z/fe-ge)*z)/(k*A-I*z);ie=de+k*Se-F.x,Q=ge+I*Se-F.y;let it=ie*ie+Q*Q;if(it<=2)return new he(ie,Q);E=Math.sqrt(it/2)}else{let oe=!1;k>Number.EPSILON?z>Number.EPSILON&&(oe=!0):k<-Number.EPSILON?z<-Number.EPSILON&&(oe=!0):Math.sign(I)===Math.sign(A)&&(oe=!0),oe?(ie=-I,Q=k,E=Math.sqrt(W)):(ie=k,Q=I,E=Math.sqrt(W/2))}return new he(ie/E,Q/E)}let K=[];for(let F=0,B=j.length,V=B-1,ie=F+1;F<B;F++,V++,ie++)V===B&&(V=0),ie===B&&(ie=0),K[F]=re(j[F],j[V],j[ie]);let te=[],G,ee=K.concat();for(let F=0,B=q.length;F<B;F++){let V=q[F];G=[];for(let ie=0,Q=V.length,E=Q-1,k=ie+1;ie<Q;ie++,E++,k++)E===Q&&(E=0),k===Q&&(k=0),G[ie]=re(V[ie],V[E],V[k]);te.push(G),ee=ee.concat(G)}for(let F=0;F<g;F++){let B=F/g,V=f*Math.cos(B*Math.PI/2),ie=v*Math.sin(B*Math.PI/2)+_;for(let Q=0,E=j.length;Q<E;Q++){let k=X(j[Q],K[Q],ie);T(k.x,k.y,-V)}for(let Q=0,E=q.length;Q<E;Q++){let k=q[Q];G=te[Q];for(let I=0,z=k.length;I<z;I++){let A=X(k[I],G[I],ie);T(A.x,A.y,-V)}}}let pe=v+_;for(let F=0;F<le;F++){let B=d?X(U[F],ee[F],pe):U[F];L?(x.copy(S.normals[0]).multiplyScalar(B.x),w.copy(S.binormals[0]).multiplyScalar(B.y),M.copy(m[0]).add(x).add(w),T(M.x,M.y,M.z)):T(B.x,B.y,0)}for(let F=1;F<=c;F++)for(let B=0;B<le;B++){let V=d?X(U[B],ee[B],pe):U[B];L?(x.copy(S.normals[F]).multiplyScalar(V.x),w.copy(S.binormals[F]).multiplyScalar(V.y),M.copy(m[F]).add(x).add(w),T(M.x,M.y,M.z)):T(V.x,V.y,h/c*F)}for(let F=g-1;F>=0;F--){let B=F/g,V=f*Math.cos(B*Math.PI/2),ie=v*Math.sin(B*Math.PI/2)+_;for(let Q=0,E=j.length;Q<E;Q++){let k=X(j[Q],K[Q],ie);T(k.x,k.y,h+V)}for(let Q=0,E=q.length;Q<E;Q++){let k=q[Q];G=te[Q];for(let I=0,z=k.length;I<z;I++){let A=X(k[I],G[I],ie);L?T(A.x,A.y+m[c-1].y,m[c-1].x+V):T(A.x,A.y,h+V)}}}function b(F,B){let V=F.length;for(;--V>=0;){let ie=V,Q=V-1;Q<0&&(Q=F.length-1);for(let E=0,k=c+2*g;E<k;E++){let I=le*E,z=le*(E+1);$(B+ie+I,B+Q+I,B+Q+z,B+ie+z)}}}function T(F,B,V){l.push(F),l.push(B),l.push(V)}function H(F,B,V){D(F),D(B),D(V);let ie=r.length/3,Q=p.generateTopUV(i,r,ie-3,ie-2,ie-1);Z(Q[0]),Z(Q[1]),Z(Q[2])}function $(F,B,V,ie){D(F),D(B),D(ie),D(B),D(V),D(ie);let Q=r.length/3,E=p.generateSideWallUV(i,r,Q-6,Q-3,Q-2,Q-1);Z(E[0]),Z(E[1]),Z(E[3]),Z(E[1]),Z(E[2]),Z(E[3])}function D(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function Z(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(d){let B=0,V=le*B;for(let ie=0;ie<ye;ie++){let Q=P[ie];H(Q[2]+V,Q[1]+V,Q[0]+V)}B=c+2*g,V=le*B;for(let ie=0;ie<ye;ie++){let Q=P[ie];H(Q[0]+V,Q[1]+V,Q[2]+V)}}else{for(let B=0;B<ye;B++){let V=P[B];H(V[2],V[1],V[0])}for(let B=0;B<ye;B++){let V=P[B];H(V[0]+le*c,V[1]+le*c,V[2]+le*c)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,B=0;b(j,B),B+=j.length;for(let V=0,ie=q.length;V<ie;V++){let Q=q[V];b(Q,B),B+=Q.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Te(r,3)),this.setAttribute("uv",new Te(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i,r){if(r.shapes=[],Array.isArray(n))for(let s=0,a=n.length;s<a;s++){let o=n[s];r.shapes.push(o.uuid)}else r.shapes.push(n.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ju[r.type]().fromJSON(r)),new t(i,e.options)}},CE={generateTopUV:function(t,e,n,i,r){let s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],u=e[3*r],c=e[3*r+1];return[new he(s,a),new he(o,l),new he(u,c)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[3*n],o=e[3*n+1],l=e[3*n+2],u=e[3*i],c=e[3*i+1],h=e[3*i+2],d=e[3*r],f=e[3*r+1],v=e[3*r+2],_=e[3*s],g=e[3*s+1],y=e[3*s+2];return Math.abs(o-c)<Math.abs(a-u)?[new he(a,1-l),new he(u,1-h),new he(d,1-v),new he(_,1-y)]:[new he(o,1-l),new he(c,1-h),new he(f,1-v),new he(g,1-y)]}},$p=class t extends Ur{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Qp=class t extends Ur{constructor(e=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},ef=class t extends je{constructor(e=.5,n=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],u=[],c=[],h=e,d=(n-e)/(r=Math.max(1,r)),f=new C,v=new he;for(let _=0;_<=r;_++){for(let g=0;g<=i;g++){let y=s+g/i*a;f.x=h*Math.cos(y),f.y=h*Math.sin(y),l.push(f.x,f.y,f.z),u.push(0,0,1),v.x=(f.x/n+1)/2,v.y=(f.y/n+1)/2,c.push(v.x,v.y)}h+=d}for(let _=0;_<r;_++){let g=_*(i+1);for(let y=0;y<i;y++){let p=y+g,m=p,S=p+i+1,w=p+i+2,x=p+1;o.push(m,S,x),o.push(S,w,x)}}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},tf=class t extends je{constructor(e=new qu([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)u(e);else for(let c=0;c<e.length;c++)u(e[c]),this.addGroup(o,l,c),o+=l,l=0;function u(c){let h=r.length/3,d=c.extractPoints(n),f=d.shape,v=d.holes;Ki.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,y=v.length;g<y;g++){let p=v[g];Ki.isClockWise(p)===!0&&(v[g]=p.reverse())}let _=Ki.triangulateShape(f,v);for(let g=0,y=v.length;g<y;g++){let p=v[g];f=f.concat(p)}for(let g=0,y=f.length;g<y;g++){let p=f[g];r.push(p.x,p.y,0),s.push(0,0,1),a.push(p.x,p.y)}for(let g=0,y=_.length;g<y;g++){let p=_[g],m=p[0]+h,S=p[1]+h,w=p[2]+h;i.push(m,S,w),l+=3}}this.setIndex(i),this.setAttribute("position",new Te(r,3)),this.setAttribute("normal",new Te(s,3)),this.setAttribute("uv",new Te(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i){if(i.shapes=[],Array.isArray(n))for(let r=0,s=n.length;r<s;r++){let a=n[r];i.shapes.push(a.uuid)}else i.shapes.push(n.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,n){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=n[e.shapes[r]];i.push(a)}return new t(i,e.curveSegments)}},nf=class t extends je{constructor(e=1,n=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),u=0,c=[],h=new C,d=new C,f=[],v=[],_=[],g=[];for(let y=0;y<=i;y++){let p=[],m=y/i,S=0;y===0&&a===0?S=.5/n:y===i&&l===Math.PI&&(S=-.5/n);for(let w=0;w<=n;w++){let x=w/n;h.x=-e*Math.cos(r+x*s)*Math.sin(a+m*o),h.y=e*Math.cos(a+m*o),h.z=e*Math.sin(r+x*s)*Math.sin(a+m*o),v.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(x+S,1-m),p.push(u++)}c.push(p)}for(let y=0;y<i;y++)for(let p=0;p<n;p++){let m=c[y][p+1],S=c[y][p],w=c[y+1][p],x=c[y+1][p+1];(y!==0||a>0)&&f.push(m,S,x),(y!==i-1||l<Math.PI)&&f.push(S,w,x)}this.setIndex(f),this.setAttribute("position",new Te(v,3)),this.setAttribute("normal",new Te(_,3)),this.setAttribute("uv",new Te(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rf=class t extends Ur{constructor(e=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},lo=class t extends je{constructor(e=1,n=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],u=[],c=new C,h=new C,d=new C;for(let f=0;f<=i;f++)for(let v=0;v<=r;v++){let _=v/r*s,g=f/i*Math.PI*2;h.x=(e+n*Math.cos(g))*Math.cos(_),h.y=(e+n*Math.cos(g))*Math.sin(_),h.z=n*Math.sin(g),o.push(h.x,h.y,h.z),c.x=e*Math.cos(_),c.y=e*Math.sin(_),d.subVectors(h,c).normalize(),l.push(d.x,d.y,d.z),u.push(v/r),u.push(f/i)}for(let f=1;f<=i;f++)for(let v=1;v<=r;v++){let _=(r+1)*f+v-1,g=(r+1)*(f-1)+v-1,y=(r+1)*(f-1)+v,p=(r+1)*f+v;a.push(_,g,p),a.push(g,y,p)}this.setIndex(a),this.setAttribute("position",new Te(o,3)),this.setAttribute("normal",new Te(l,3)),this.setAttribute("uv",new Te(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},sf=class t extends je{constructor(e=1,n=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],u=[],c=[],h=new C,d=new C,f=new C,v=new C,_=new C,g=new C,y=new C;for(let m=0;m<=i;++m){let S=m/i*s*Math.PI*2;p(S,s,a,e,f),p(S+.01,s,a,e,v),g.subVectors(v,f),y.addVectors(v,f),_.crossVectors(g,y),y.crossVectors(_,g),_.normalize(),y.normalize();for(let w=0;w<=r;++w){let x=w/r*Math.PI*2,M=-n*Math.cos(x),L=n*Math.sin(x);h.x=f.x+(M*y.x+L*_.x),h.y=f.y+(M*y.y+L*_.y),h.z=f.z+(M*y.z+L*_.z),l.push(h.x,h.y,h.z),d.subVectors(h,f).normalize(),u.push(d.x,d.y,d.z),c.push(m/i),c.push(w/r)}}for(let m=1;m<=i;m++)for(let S=1;S<=r;S++){let w=(r+1)*(m-1)+(S-1),x=(r+1)*m+(S-1),M=(r+1)*m+S,L=(r+1)*(m-1)+S;o.push(w,x,L),o.push(x,M,L)}function p(m,S,w,x,M){let L=Math.cos(m),N=Math.sin(m),U=w/S*m,q=Math.cos(U);M.x=x*(2+q)*.5*L,M.y=x*(2+q)*N*.5,M.z=x*Math.sin(U)*.5}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},uo=class t extends je{constructor(e=new Gu(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,u=new he,c=new C,h=[],d=[],f=[],v=[];function _(g){c=e.getPointAt(g/n,c);let y=a.normals[g],p=a.binormals[g];for(let m=0;m<=r;m++){let S=m/r*Math.PI*2,w=Math.sin(S),x=-Math.cos(S);l.x=x*y.x+w*p.x,l.y=x*y.y+w*p.y,l.z=x*y.z+w*p.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let g=0;g<n;g++)_(g);_(s===!1?n:0),(function(){for(let g=0;g<=n;g++)for(let y=0;y<=r;y++)u.x=g/n,u.y=y/r,f.push(u.x,u.y)})(),(function(){for(let g=1;g<=n;g++)for(let y=1;y<=r;y++){let p=(r+1)*(g-1)+(y-1),m=(r+1)*g+(y-1),S=(r+1)*g+y,w=(r+1)*(g-1)+y;v.push(p,m,w),v.push(m,S,w)}})()})(),this.setIndex(v),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(d,3)),this.setAttribute("uv",new Te(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new ju[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},af=class extends je{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let n=[],i=new Set,r=new C,s=new C;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let u=0,c=l.length;u<c;++u){let h=l[u],d=h.start;for(let f=d,v=d+h.count;f<v;f+=3)for(let _=0;_<3;_++){let g=o.getX(f+_),y=o.getX(f+(_+1)%3);r.fromBufferAttribute(a,g),s.fromBufferAttribute(a,y),Qy(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let u=0;u<3;u++){let c=3*o+u,h=3*o+(u+1)%3;r.fromBufferAttribute(a,c),s.fromBufferAttribute(a,h),Qy(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new Te(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Qy(t,e,n){let i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}var Bw=Object.freeze({__proto__:null,BoxGeometry:Os,CapsuleGeometry:Wp,CircleGeometry:jp,ConeGeometry:Xp,CylinderGeometry:Yu,DodecahedronGeometry:Yp,EdgesGeometry:qp,ExtrudeGeometry:Kp,IcosahedronGeometry:$p,LatheGeometry:Xu,OctahedronGeometry:Qp,PlaneGeometry:zs,PolyhedronGeometry:Ur,RingGeometry:ef,ShapeGeometry:tf,SphereGeometry:nf,TetrahedronGeometry:rf,TorusGeometry:lo,TorusKnotGeometry:sf,TubeGeometry:uo,WireframeGeometry:af});function gu(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function RE(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var ks=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let a;n:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break t}a=n.length;break n}if(e>=s)break e;{let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}a=i,i=0}}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},of=class extends ks{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ey,endingEnd:ey}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ty:s=e,o=2*n-i;break;case ny:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ty:a=e,l=2*i-n;break;case ny:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let u=.5*(i-n),c=this.valueSize;this._weightPrev=u/(n-o),this._weightNext=u/(l-i),this._offsetPrev=s*c,this._offsetNext=a*c}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(i-n)/(r-n),_=v*v,g=_*v,y=-d*g+2*d*_-d*v,p=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*v+1,m=(-1-f)*g+(1.5+f)*_+.5*v,S=f*g-f*_;for(let w=0;w!==o;++w)s[w]=y*a[c+w]+p*a[u+w]+m*a[l+w]+S*a[h+w];return s}},lf=class extends ks{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-n)/(r-n),h=1-c;for(let d=0;d!==o;++d)s[d]=a[u+d]*h+a[l+d]*c;return s}},uf=class extends ks{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},On=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gu(n,this.TimeBufferType),this.values=gu(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:gu(e.times,Array),values:gu(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new of(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case _u:n=this.InterpolantFactoryMethodDiscrete;break;case xu:n=this.InterpolantFactoryMethodLinear;break;case Ud:n=this.InterpolantFactoryMethodSmooth}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _u;case this.InterpolantFactoryMethodLinear:return xu;case this.InterpolantFactoryMethodSmooth:return Ud}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!=0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&RE(r))for(let o=0,l=r.length;o!==l;++o){let u=r[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ud,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,u=e[o];if(u!==e[o+1]&&(o!==1||u!==e[0]))if(r)l=!0;else{let c=o*i,h=c-i,d=c+i;for(let f=0;f!==i;++f){let v=n[c+f];if(v!==n[h+f]||v!==n[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,h=a*i;for(let d=0;d!==i;++d)n[h+d]=n[c+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,u=0;u!==i;++u)n[l+u]=n[o+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=new this.constructor(this.name,e,n);return i.createInterpolant=this.createInterpolant,i}};On.prototype.TimeBufferType=Float32Array,On.prototype.ValueBufferType=Float32Array,On.prototype.DefaultInterpolation=xu;var Ar=class extends On{};Ar.prototype.ValueTypeName="bool",Ar.prototype.ValueBufferType=Array,Ar.prototype.DefaultInterpolation=_u,Ar.prototype.InterpolantFactoryMethodLinear=void 0,Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var cf=class extends On{};cf.prototype.ValueTypeName="color";var hf=class extends On{};hf.prototype.ValueTypeName="number";var df=class extends ks{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),u=e*o;for(let c=u+o;u!==c;u+=4)qn.slerpFlat(s,0,a,u-o,a,u,l);return s}},qa=class extends On{InterpolantFactoryMethodLinear(e){return new df(this.times,this.values,this.getValueSize(),e)}};qa.prototype.ValueTypeName="quaternion",qa.prototype.DefaultInterpolation=xu,qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends On{};Cr.prototype.ValueTypeName="string",Cr.prototype.ValueBufferType=Array,Cr.prototype.DefaultInterpolation=_u,Cr.prototype.InterpolantFactoryMethodLinear=void 0,Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends On{};pf.prototype.ValueTypeName="vector";var ff=class{constructor(e,n,i){let r=this,s,a=!1,o=0,l=0,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(c){l++,a===!1&&r.onStart!==void 0&&r.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,r.onProgress!==void 0&&r.onProgress(c,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return s?s(c):c},this.setURLModifier=function(c){return s=c,this},this.addHandler=function(c,h){return u.push(c,h),this},this.removeHandler=function(c){let h=u.indexOf(c);return h!==-1&&u.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=u.length;h<d;h+=2){let f=u[h],v=u[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return v}return null}}},PE=new ff,mf=class{constructor(e){this.manager=e!==void 0?e:PE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise((function(r,s){i.load(e,r,n,s)}))}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};mf.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hw=new Pe,Vw=new C,Gw=new C;var Ww=new Pe,jw=new C,Xw=new C;var Yw=new Pe,qw=new Pe,Zw=new Pe;var Zu=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=e_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=e_();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function e_(){return(typeof performance>"u"?Date:performance).now()}var Jw=new C,Kw=new qn,$w=new C,Qw=new C;var eT=new C,tT=new qn,nT=new C,iT=new C;var Ef="\\[\\]\\.:\\/",LE=new RegExp("["+Ef+"]","g"),cp="[^"+Ef+"]",IE="[^"+Ef.replace("\\.","")+"]",NE=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",cp)+/(WCOD+)?/.source.replace("WCOD",IE)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cp)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cp)+"$"),DE=["material","materials","bones","map"],Je=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LE,"")}static parseTrackName(e){let n=NE.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);DE.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let u=n.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(u!==void 0){if(e[u]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[u]}}let a=e[r];if(a===void 0){let u=n.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+r+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=class{constructor(t,e,n){let i=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray],Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rT=new Float32Array(1);var Ju=class{constructor(e,n,i=0,r=1/0){this.ray=new Dr(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Ja,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}intersectObject(e,n=!0,i=[]){return gf(e,this,i,n),i.sort(t_),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)gf(e[r],this,i,n);return i.sort(t_),i}};function t_(t,e){return t.distance-e.distance}function gf(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),i===!0){let r=t.children;for(let s=0,a=r.length;s<a;s++)gf(r[s],e,n,!0)}}var sT=new he;var aT=new C,oT=new C;var lT=new C;var uT=new C,cT=new Pe,hT=new Pe;var dT=new C,pT=new Fe,fT=new Fe;var mT=new C,gT=new C,vT=new C;var yT=new C,_T=new Ka;var xT=new Zn;var ST=new C;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var tc='"IBM Plex Sans Arabic", Tajawal, "Segoe UI", Tahoma, "Noto Sans Arabic", system-ui, sans-serif',T_="#$%&*+<>/\\=?01|",b_=[{a:[46,18,22],b:[232,104,74],c:[255,200,140]},{a:[1,23,75],b:[219,179,103],c:[240,208,140]},{a:[38,14,54],b:[217,107,200],c:[255,170,230]},{a:[6,38,52],b:[63,198,214],c:[160,240,255]}],xi=(t,e=1)=>`rgba(${t[0]},${t[1]},${t[2]},${e})`;function UE(t,e,n,i,r){let s=b_[r],a=t.createLinearGradient(0,0,e,n);a.addColorStop(0,xi(s.a,1)),a.addColorStop(1,xi(s.a.map(o=>o*.4),1)),t.fillStyle=a,t.fillRect(0,0,e,n);for(let o=0;o<3;o++){let l=e*(.5+.38*Math.sin(i*.3+o*2.1+r)),u=n*(.5+.35*Math.cos(i*.25+o*1.7)),c=e*(.35+.1*o),h=t.createRadialGradient(l,u,0,l,u,c);h.addColorStop(0,xi(o===1?s.c:s.b,.38)),h.addColorStop(1,xi(s.b,0)),t.fillStyle=h,t.fillRect(0,0,e,n)}t.lineWidth=1.4;for(let o=0;o<16;o++){t.beginPath(),t.strokeStyle=xi(o%3?s.b:s.c,.16+.22*(o%4/3));for(let l=0;l<=e;l+=12){let u=n*.5+Math.sin(l*.011+i*(.5+r*.1)+o*.55)*n*.2+Math.sin(l*.027-i*.7+o)*n*.06*(o/8)+(o-8)*n*.045;l===0?t.moveTo(l,u):t.lineTo(l,u)}t.stroke()}if(r===0){t.fillStyle=xi(s.c,.35);for(let o=0;o<6;o++)for(let l=0;l<4;l++)t.fillRect(e*.62+o*18,n*.12+l*18+Math.sin(i+o+l)*3,5,5)}if(r===1){t.strokeStyle=xi(s.c,.5);for(let o=0;o<5;o++)t.beginPath(),t.arc(e*.78,n*.3,14+o*14+Math.sin(i*1.5+o)*3,0,6.3),t.stroke()}if(r===2)for(let o=0;o<9;o++){t.fillStyle=xi(s.c,.14);let l=12+o*37%30;t.fillRect(e*.55+o*26,n*.1,l,n*(.3+.2*Math.sin(i*.8+o)))}if(r===3){t.strokeStyle=xi(s.c,.45),t.beginPath();for(let o=0;o<60;o++){let l=o*.35+i*.4,u=4+o*2.2,c=e*.8+Math.cos(l)*u*.9,h=n*.3+Math.sin(l)*u*.9;o?t.lineTo(c,h):t.moveTo(c,h)}t.stroke()}for(let o=0;o<90;o++)t.fillStyle=`rgba(255,255,255,${Math.random()*.07})`,t.fillRect(Math.random()*e,Math.random()*n,2,2);t.fillStyle="rgba(0,0,0,0.12)";for(let o=0;o<n;o+=4)t.fillRect(0,o,e,1)}function OE(t,e){let n="",i=t.length;for(let r=0;r<i;r++){let s=t[r];n+=s===" "||r<e*i*1.15-1?s:T_[Math.random()*T_.length|0]}return n}function A_(t,e){let n=new Qa({canvas:t,antialias:!0,alpha:!0,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),n.setClearColor(0,0);let i=new Fu;i.fog=new Ou(265256,.028);let r=new Vt(42,1,.1,200),s={z:9,fov:42},a=new Zu,o=0,l=!1,u={x:0,y:0,sx:0,sy:0},c=!1,h=5.2,d=3.6,f=1.8,v=e.cards,_=640,g=440,y=`varying vec2 vUv; uniform float uT; uniform float uBend;
  void main(){ vUv = uv; vec3 p = position; p.z += (pow(abs(p.x),2.0)*uBend) + sin(p.x*1.3+uT*0.8)*0.04 + sin(p.y*1.1+uT*0.6)*0.03; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,p=`varying vec2 vUv; uniform sampler2D uTex; uniform float uT, uAlpha, uCA, uGlitch, uHover, uAspect; uniform vec3 uTint;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p)-b+r; return length(max(q,0.0))+min(max(q.x,q.y),0.0)-r; }
  void main(){
    vec2 uv = vUv; vec2 p = (uv-0.5)*vec2(uAspect,1.0);
    float d = sdRound(p, vec2(uAspect*0.5,0.5), 0.07);
    if(d>0.0) discard;
    float row = floor(uv.y*28.0); float gl = step(0.9, hash(vec2(row, floor(uT*9.0)))) * uGlitch;
    uv.x += (hash(vec2(row, floor(uT*9.0)))-0.5) * 0.08 * gl;
    float ca = (uCA + gl*0.012 + uHover*0.002);
    vec3 col = vec3(texture2D(uTex, uv+vec2(ca,0.0)).r, texture2D(uTex, uv).g, texture2D(uTex, uv-vec2(ca,0.0)).b);
    float sheen = smoothstep(0.0,1.0, sin((uv.x*1.6 - uv.y*1.1)*3.0 + uT*0.5)*0.5+0.5);
    vec3 glass = uTint*0.35 + vec3(0.85,0.7,0.4)*sheen*0.10;
    float edge = smoothstep(-0.018, 0.0, d);
    float topl = pow(clamp(1.0 - (uv.x*0.6 + (1.0-uv.y)*0.8), 0.0, 1.0), 1.5);
    vec3 outc = mix(glass, col, 0.86) + vec3(0.95,0.8,0.5)*edge*(0.35+0.6*topl+0.3*uHover);
    outc += vec3(0.9,0.75,0.45)*topl*0.07;
    float a = uAlpha * mix(0.9, 1.0, edge);
    gl_FragColor = vec4(outc, a);
  }`,m=new zs(1,1,32,20),S=v.map((k,I)=>{let z=document.createElement("canvas");z.width=_,z.height=g;let A=z.getContext("2d"),W=new ku(z);W.minFilter=on,W.generateMipmaps=!1;let se=new un({vertexShader:y,fragmentShader:p,transparent:!0,depthWrite:!1,side:vf,uniforms:{uTex:{value:W},uT:{value:0},uBend:{value:.012},uAlpha:{value:1},uCA:{value:.002},uGlitch:{value:0},uHover:{value:0},uAspect:{value:_/g},uTint:{value:new C(...b_[I].b.map(fe=>fe/255))}}}),oe=new Dt(m,se);return oe.userData.k=I,i.add(oe),{cv:z,cx:A,tex:W,mat:se,mesh:oe,rev:-10,last:-1,hover:0,ca:0}});function w(k,I,z){let{cx:A}=k,W=_,se=g,[,oe,fe,de]=v[I];UE(A,W,se,z,I);A.direction="rtl";A.textAlign="right";let ge=z-k.rev,Se=Math.min(1,ge/.9),it=Se<1?OE(fe.toUpperCase(),Se):fe.toUpperCase();A.font=`700 ${fe.length>18?40:46}px ${tc}`,A.textBaseline="top";let xe=it.split(" "),be=[],Ee="";xe.forEach(Ut=>{(Ee+" "+Ut).trim().length>14?(be.push(Ee.trim()),Ee=Ut):Ee+=" "+Ut}),be.push(Ee.trim());let Kn=Se<1?7*(1-Se)+1.5:1.5+Math.sin(z*2+I)*.6,Si=se*.34;if(A.globalCompositeOperation="lighter",be.forEach((Ut,yt)=>{let at=Si+yt*56,cn=Se<1&&Math.random()<.3?(Math.random()-.5)*18:0;A.fillStyle="rgba(230,120,60,0.75)",A.fillText(Ut,W-38-Kn+cn,at),A.fillStyle="rgba(70,120,255,0.75)",A.fillText(Ut,W-38+Kn+cn,at),A.fillStyle="rgba(255,247,230,0.97)",A.fillText(Ut,W-38+cn,at)}),A.globalCompositeOperation="source-over",Se<1)for(let Ut=0;Ut<4;Ut++){let yt=Math.random()*se,at=6+Math.random()*18,cn=(Math.random()-.5)*60;A.drawImage(k.cv,0,yt,W,at,cn,yt,W,at)}A.font=`500 15px ${tc}`,A.fillStyle="rgba(220,240,255,0.85)",A.direction="ltr",A.fillText(`0${I+1} / ${oe}`,W-38,34),A.direction="rtl",A.fillStyle="rgba(220,240,255,0.7)",A.font=`400 17px ${tc}`,A.fillText(de,W-38,se-84),A.fillStyle="rgba(224,186,114,0.98)",A.font=`700 17px ${tc}`,A.fillText("ادخل  \u2190",W-38,se-50),A.strokeStyle="rgba(220,240,255,0.5)",A.strokeRect(40,30,30,30),A.fillStyle="rgba(220,240,255,0.6)",A.fillRect(48,38,14,14),k.tex.needsUpdate=!0}let x=new vi;i.add(x);let M=(k,I)=>new un({transparent:!0,depthWrite:!1,blending:yf,side:vf,uniforms:{uT:{value:0},uA:{value:1}},vertexShader:`varying vec3 vN; varying vec3 vV; varying float vY; uniform float uT;
      void main(){ vec3 p = position; p.x += sin(p.y*0.9+uT*0.7)*0.18; p.z += cos(p.y*0.8+uT*0.6)*0.18; vec4 mv = modelViewMatrix*vec4(p,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); vY = p.y; gl_Position = projectionMatrix*mv; }`,fragmentShader:`varying vec3 vN; varying vec3 vV; varying float vY; uniform float uT, uA;
      void main(){ float f = pow(1.0-abs(dot(normalize(vN),normalize(vV))), 1.6); vec3 pal = 0.5+0.5*cos(6.2831*(vec3(0.0,0.33,0.67)*0.8 + f*0.9 + vY*0.08 + uT*0.05));
        vec3 c = mix(pal*vec3(${k}), vec3(${I}), f); gl_FragColor = vec4(c*(0.25+1.3*f), (0.12+0.7*f)*uA); }`}),L=M("0.92,0.76,0.44","1.0,0.9,0.62"),N=M("0.42,0.58,1.0","0.88,0.68,0.36");class U extends Kt{constructor(I,z,A){super(),this.ph=I,this.r=z,this.tw=A}getPoint(I,z=new C){let A=(I-.5)*11,W=I*this.tw+this.ph,se=this.r*(.8+.5*Math.sin(I*9+this.ph));return z.set(Math.cos(W)*se,A,Math.sin(W)*se)}}for(let k=0;k<4;k++)x.add(new Dt(new uo(new U(k*1.57,1.05+k*.15,11+k*2),420,.15-k*.02,10,!1),k%2?N:L));for(let k=0;k<22;k++){let I=new Dt(new lo(1.2+.6*Math.sin(k*.7),.035,8,70),L);I.position.y=(k-11)*.5,I.rotation.x=Math.PI/2+Math.sin(k*.9)*.5,I.rotation.y=k*.35,I.userData.i=k,x.add(I)}let q=3200,P=new Float32Array(q*3),j=new Float32Array(q*3),X=new Float32Array(q);for(let k=0;k<q;k++){let I=Math.random()*6.283*6,z=(Math.random()-.5)*12,A=.8+Math.random()*2.6*(.4+Math.abs(Math.sin(z*.5)));P[k*3]=Math.cos(I)*A,P[k*3+1]=z,P[k*3+2]=Math.sin(I)*A;let W=Math.random(),se=W<.4?[.86,.69,.4]:W<.75?[.25,.42,.88]:[1,.86,.56];j.set(se,k*3),X[k]=.5+Math.random()*1.6}let le=new je;le.setAttribute("position",new wt(P,3)),le.setAttribute("color",new wt(j,3)),le.setAttribute("size",new wt(X,1));let ye=new un({transparent:!0,depthWrite:!1,blending:yf,uniforms:{uT:{value:0},uPx:{value:n.getPixelRatio()}},vertexShader:`attribute vec3 color; attribute float size; varying vec3 vC; uniform float uT, uPx;
      void main(){ vec3 p = position; float a = uT*0.15 + p.y*0.25; float c = cos(a), s = sin(a); p.xz = mat2(c,-s,s,c)*p.xz; p.y += sin(uT*0.6 + position.x*2.0)*0.12; vec4 mv = modelViewMatrix*vec4(p,1.0); vC = color; gl_PointSize = size*uPx*(34.0/-mv.z); gl_Position = projectionMatrix*mv; }`,fragmentShader:"varying vec3 vC; void main(){ float d = length(gl_PointCoord-0.5); if(d>0.5) discard; gl_FragColor = vec4(vC, smoothstep(0.5,0.0,d)*0.9); }"});x.add(new no(le,ye)),x.rotation.z=.32,x.position.set(2.6,0,-4.5);let re=new vi;i.add(re);let K=[];for(let k=0;k<38;k++){let I=7+k%4,z=[],A=2.6+k%5*.5;for(let se=0;se<=I;se++){let oe=se/I*6.283,fe=A*(.85+.3*Math.sin(k*1.7+se*2.3));z.push(new C(Math.cos(oe)*fe,Math.sin(oe)*fe,0))}let W=new zu(new je().setFromPoints(z),new eo({color:k%3?13871193:3827670,transparent:!0,opacity:.35}));W.position.set(Math.sin(k*.9)*1.2,Math.cos(k*1.3)*.9,-12-k*2.4),W.rotation.z=k*.4,re.add(W),K.push(W)}let te=700,G=new Float32Array(te*3);for(let k=0;k<te;k++)G[k*3]=(Math.random()-.5)*30,G[k*3+1]=(Math.random()-.5)*16,G[k*3+2]=-Math.random()*110+6;let ee=new je;ee.setAttribute("position",new wt(G,3)),i.add(new no(ee,new to({size:.05,color:14727794,transparent:!0,opacity:.55,depthWrite:!1})));function pe(){let k=t.clientWidth||800,I=t.clientHeight||600;n.setSize(k,I,!1),r.aspect=k/I,c=k/I<1,s.baseZ=c?7.4:9,r.updateProjectionMatrix();let z=2*s.baseZ*Math.tan(42*Math.PI/360),A=z*r.aspect;h=c?Math.min(A*.86,3.4):Math.min(5.4,A*.44),d=h*g/_,f=c?0:A*.27,x.position.set(c?-.6:-A*.2,c?.9:0,-4.8),x.scale.setScalar(c?.7:1),S.forEach(W=>W.mesh.scale.set(h,d,1))}let b=new ResizeObserver(pe);b.observe(t),pe();let T=new Ju,H=new he;function $(k,I){let z=t.getBoundingClientRect();H.set((k-z.left)/z.width*2-1,-((I-z.top)/z.height)*2+1),T.setFromCamera(H,r);let A=T.intersectObjects(S.filter(W=>W.mat.uniforms.uAlpha.value>.25).map(W=>W.mesh),!1);return A.length?A[0].object.userData.k:-1}e.clickAt=(k,I)=>{let z=$(k,I);z>=0&&e.pick&&e.pick(z)},e.hoverAt=(k,I)=>{e.hov=e.z?-1:$(k,I),t.style.cursor=e.hov>=0?"pointer":""};let D=e.idx||0,Z=-1,F=0,B=0,V=16,ie=!1,Q=0;function E(){if(l)return;o=requestAnimationFrame(E);let k=Math.min(a.getDelta(),.05);F+=k;let I=F;u.sx+=(e.mx-u.sx)*.06,u.sy+=(e.my-u.sy)*.06;let z=(e.idx||0)-D;z-=4*Math.round(z/4),D+=z*Math.min(1,k*4.5),D=(D%4+4)%4,e.idx!==Z&&(S[e.idx].rev=I,S[e.idx].ca=.02,Z=e.idx);let A=e.z?-38:e.entered?s.baseZ:17,W=e.z?.9:1.6;V+=(A-V)*Math.min(1,k*W),Q+=((e.z?1:0)-Q)*Math.min(1,k*1.6),r.position.set(u.sx*.55*(1-Q),-u.sy*.35*(1-Q),V),r.lookAt(u.sx*.3*(1-Q),-u.sy*.15,V-10),r.rotation.z+=Math.sin(I*.4)*.006+Q*Math.sin(I*2)*.01;let se=42+Q*26*Math.min(1,Math.abs(V-s.baseZ)/12);Math.abs(se-r.fov)>.01&&(r.fov=se,r.updateProjectionMatrix()),e.camZ=V,S.forEach((oe,fe)=>{let de=fe-D;de-=4*Math.round(de/4);let ge=Math.abs(de),Se=oe.mat.uniforms;Se.uT.value=I;let it=e.hov===fe?1:0;oe.hover+=(it-oe.hover)*.15,Se.uHover.value=oe.hover;let xe=-f-de*h*(de<0?1.12:.98),be=Math.sin(I*.55+fe*1.7)*.14,Ee=-ge*1.7+oe.hover*.25;oe.mesh.position.set(xe,be,Ee),oe.mesh.rotation.y=de*.52+u.sx*-.16*(1-ge*.4),oe.mesh.rotation.x=u.sy*.1+Math.sin(I*.4+fe)*.03,oe.mesh.rotation.z=Math.sin(I*.3+fe)*.015-de*.02;let Kn=Math.max(0,Math.min(1,(r.position.z-Ee-.6)/2.2));Se.uAlpha.value=Math.max(0,Math.min(1,1.08-ge*(de<0?.8:.62)))*Kn*(e.entered?1:0+Math.min(1,(17-V)/6)),oe.ca+=(.0025-oe.ca)*.06,Se.uCA.value=oe.ca+Math.sin(I*1.3+fe)*6e-4,Se.uGlitch.value=(I-oe.rev<.9?1:0)+oe.hover*.3,oe.mesh.renderOrder=10-ge,ge<1.3&&I-oe.last>(ge<.5?1/30:1/8)&&(w(oe,fe,I),oe.last=I)}),L.uniforms.uT.value=N.uniforms.uT.value=ye.uniforms.uT.value=I,x.rotation.y=I*.18+u.sx*.3,x.position.y=Math.sin(I*.5)*.15+(c?.9:0),x.children.forEach(oe=>{oe.userData.i!==void 0&&(oe.rotation.z=I*.12*(oe.userData.i%2?1:-1)+oe.userData.i*.3,oe.rotation.x=Math.PI/2+Math.sin(I*.5+oe.userData.i*.9)*.55)}),x.scale.setScalar((c?.7:1)*(1+.04*Math.sin(I*1.2)+(e.burst||0)*.1)),e.burst=(e.burst||0)*.92,K.forEach((oe,fe)=>{oe.rotation.z+=k*.15*(fe%2?1:-1),oe.material.opacity=.22+.28*Q}),n.render(i,r)}return E(),{dispose(){l=!0,cancelAnimationFrame(o),b.disconnect(),n.dispose()}}}var Le=null,Fn=null,nc=null,co=!1;function FE(){let t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;Le=new t,Fn=Le.createGain(),Fn.gain.value=1e-4;let LM=Le.createDynamicsCompressor();LM.threshold.value=-30,LM.knee.value=24,LM.ratio.value=8,LM.attack.value=.02,LM.release.value=.4,Fn.connect(LM),LM.connect(Le.destination);let e=Le.createBiquadFilter();e.type="lowpass",e.frequency.value=380,e.Q.value=4,e.connect(Fn);let n=Le.createOscillator(),i=Le.createGain();n.frequency.value=.07,i.gain.value=260,n.connect(i),i.connect(e.frequency),n.start(),[[55,"sine",.22],[82.4,"sine",.2],[110.4,"sine",.16],[164.9,"sine",.07]].forEach(([g,y,p],m)=>{let S=Le.createOscillator(),w=Le.createGain();S.type=y,S.frequency.value=g,S.detune.value=(m%2?1:-1)*6,w.gain.value=p;let x=Le.createOscillator(),M=Le.createGain();x.frequency.value=.05+m*.03,M.gain.value=p*.5,x.connect(M),M.connect(w.gain),x.start(),S.connect(w),w.connect(e),S.start()});let r=Le.sampleRate*3,s=Le.createBuffer(1,r,Le.sampleRate),a=s.getChannelData(0),o=0;for(let g=0;g<r;g++)o=o*.97+(Math.random()*2-1)*.03,a[g]=o*6;let l=Le.createBufferSource();l.buffer=s,l.loop=!0;let u=Le.createBiquadFilter();u.type="bandpass",u.frequency.value=900,u.Q.value=.6;let c=Le.createGain();c.gain.value=.012,l.connect(u),u.connect(c),c.connect(Fn),l.start();let h=Le.createDelay(1.5);h.delayTime.value=.46;let d=Le.createGain();d.gain.value=.45;let f=Le.createGain();f.gain.value=.6,h.connect(d),d.connect(h),h.connect(f),f.connect(Fn),nc=Le.createGain(),nc.connect(Fn),nc.connect(h);let v=[293.66,349.23,392,440,523.25,587.33,698.46];return setInterval(()=>{if(!co||!Le)return;let g=Le.currentTime,y=v[Math.random()*v.length|0]*(Math.random()<.3?2:1),p=Le.createOscillator(),m=Le.createGain();p.type="sine",p.frequency.value=y,m.gain.setValueAtTime(1e-4,g),m.gain.exponentialRampToValueAtTime(.03,g+.35),m.gain.exponentialRampToValueAtTime(1e-4,g+3.4),p.connect(m),m.connect(nc),p.start(g),p.stop(g+3.5)},3200),!0}async function wf(t){if(t){if(!Le&&!FE())return!1;try{Le.resume()}catch{}Fn.gain.cancelScheduledValues(Le.currentTime),Fn.gain.setValueAtTime(Math.max(Fn.gain.value,1e-4),Le.currentTime),Fn.gain.setTargetAtTime(.075,Le.currentTime+.2,2.2),co=!0}else Le&&(Fn.gain.cancelScheduledValues(Le.currentTime),Fn.gain.setTargetAtTime(1e-4,Le.currentTime,.5),co=!1,setTimeout(()=>{!co&&Le&&Le.suspend()},2800));return!0}function ic(t="tick"){if(!co||!Le)return;let e=Le.currentTime,n=Le.createOscillator(),i=Le.createGain();n.type="sine",i.gain.value=1e-4,n.connect(i),i.connect(Fn);let r=t==="dive"?150:440,s=t==="dive"?90:520,a=t==="dive"?1.4:.35;n.frequency.setValueAtTime(r,e),n.frequency.exponentialRampToValueAtTime(s,e+a),i.gain.exponentialRampToValueAtTime(t==="dive"?.12:.07,e+(t==="dive"?.35:.1)),i.gain.exponentialRampToValueAtTime(1e-4,e+a),n.start(e),n.stop(e+a+.05)}var Hh=O.default.createElement,WA="966507808098";
var EXT={rest:["https://salt-link-hub.lovable.app/","افتح المطاعم والضيافة ←"],biz:["https://saudi-growth-atlas.lovable.app/","افتح الأعمال والتجارة ←"],inf:["https://salt-saudi-influencer-match.lovable.app/","افتح المؤثرين ←"],tech:["/tech/","افتح التقنية ←"]};
function goExt(k){var U0=EXT[k][0],w=null;if(U0.charAt(0)==="/"){location.href=U0;return}try{w=window.open(U0,"_blank")}catch(e){}
if(w)return;var o=document.createElement("div");o.style.cssText="position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(7,11,20,.72);backdrop-filter:blur(6px)";
var a=document.createElement("a");a.href=U0;a.target="_blank";a.rel="noopener";a.textContent=EXT[k][1];
a.style.cssText="font:600 20px 'IBM Plex Sans Arabic',sans-serif;color:#070B14;background:#22D3EE;padding:16px 28px;border-radius:999px;text-decoration:none;box-shadow:0 0 40px rgba(34,211,238,.5)";
a.addEventListener("click",function(){setTimeout(function(){o.remove()},300)});o.appendChild(a);document.body.appendChild(o)}
var UNITS=[
{k:"rest",en:"RESTAURANTS",t:"المطاعم والضيافة",ct:"المطاعم والضيافة",role:"تجربة العميل والتشغيل",d:"نساعد المطاعم ومشروعات الضيافة على تطوير الأداء، وتحسين تجربة العملاء، وبناء فرص نمو أكثر استدامة.",c:"#E8684A"},
{k:"biz",en:"BUSINESS",t:"الأعمال والتجارة الإلكترونية",ct:"الأعمال والتجارة",role:"الاستراتيجية والمبيعات",d:"نطوّر الأعمال من خلال الاستراتيجية، وتحليل البيانات، وتطوير المنتجات والأسواق، وتحسين محركات النمو والمبيعات.",c:"#DBB367"},
{k:"inf",en:"INFLUENCERS",t:"المؤثرون",ct:"المؤثرون",role:"الوصول والجمهور",d:"نربط العلامات التجارية بالجمهور المناسب من خلال استراتيجيات المؤثرين وإدارة الحملات وقياس أدائها.",c:"#D96BC8"},
{k:"tech",en:"TECH",t:"التقنية",ct:"التقنية",role:"الأنظمة والأتمتة",d:"نطوّر الحلول التقنية والذكاء الاصطناعي والأتمتة لتحويل العمليات المعقدة إلى أنظمة أكثر كفاءة.",c:"#3FC6D6"}];
var Vs=UNITS.map((u,i)=>[u.k,u.en,u.ct,u.role,i]);
var STEPS=[["نفهم","نبدأ بفهم طبيعة نشاطك، وأهدافك، والتحديات التي تعيق نموك."],["نحلّل","نحلّل البيانات والفرص ونحدد الأولويات التي تستحق الاستثمار."],["نخطّط","نضع خطة عملية تربط بين الاستراتيجية والموارد والتنفيذ."],["ننفّذ ونطوّر","نعمل معك على التنفيذ، ونتابع الأداء، ونطوّر الحلول وفق النتائج."]];
var CAPS=["تطوير الأعمال واستراتيجيات النمو","تحليل البيانات وذكاء الأعمال","التسويق عبر المؤثرين وإدارة الحملات","إدارة وسائل التواصل والحملات الإعلانية","تطوير المنتجات والأسواق","حلول الذكاء الاصطناعي والأتمتة","الإنتاج الإعلامي"];
var INTEG=[["دخول سوق جديد","تطوير الأسواق + تحليل البيانات + حملات إعلانية"],["إطلاق منتج","تطوير المنتج + المؤثرون + الإنتاج الإعلامي"],["رفع كفاءة التشغيل","ذكاء الأعمال + الأتمتة + حلول الذكاء الاصطناعي"]];
var MODELS=[["مشروعات محددة النطاق","نطاق ومخرجات واضحة لهدف محدد."],["شراكات شهرية","عمل مستمر ومتابعة دورية للأداء."],["شراكات قائمة على الأداء","ربط جزء من المقابل بالنتائج المتفق عليها."]];
var Cf=["المطاعم والضيافة","الأعمال والتجارة الإلكترونية","المؤثرون","التقنية","أكثر من مجال / لست متأكداً"],Rf=["لم أحدد بعد",MODELS[0][0],MODELS[1][0],MODELS[2][0]];
var ASK=[["ما طبيعة عمل Salt Plus؟","Salt Plus شريك نمو متكامل يجمع بين استراتيجية الأعمال وتحليل البيانات والتسويق والتقنية، عبر أربعة مجالات: المطاعم والضيافة، الأعمال والتجارة الإلكترونية، المؤثرون، والتقنية."],["ما الأسواق التي تعملون بها؟","نعمل حالياً في ثمانية أسواق: مصر، والمملكة العربية السعودية، والأردن، والكويت، وألمانيا، والولايات المتحدة الأمريكية، وليبيا، والإمارات العربية المتحدة."],["ما نماذج التعاون؟","ثلاثة نماذج: مشروعات محددة النطاق، وشراكات شهرية، وشراكات قائمة على الأداء."],["كيف نبدأ؟","تبدأ بمحادثة عن هدفك أو التحدي الذي تواجهه، ثم نحدد معاً الخطوة المناسبة ونموذج التعاون الأنسب."]];
var LOOK=[["مطعم أو مشروع ضيافة",0],["أعمال أو متجر إلكتروني",1],["مؤثرون وحملات",2],["تقنية وأتمتة",3]];
var NAVS=[["about","من نحن"],["work","أعمالنا"],["contact","تواصل معنا"],["blog","المدونة"]];
var N_=()=>Math.max(480,Math.min(window.innerHeight,Math.round((window.screen&&screen.availHeight||99999)*.82)));
var waLink=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
function D_(){
let[t,e]=(0,O.useState)(N_()),[n,i]=(0,O.useState)(!1),[r,s]=(0,O.useState)(!1),[o,l]=(0,O.useState)(!1),
[h,d]=(0,O.useState)({name:"",phone:"",type:Cf[0],model:Rf[0],desc:""}),[f,v]=(0,O.useState)({}),[_,g]=(0,O.useState)(!1),
y=(0,O.useRef)(null),p=(0,O.useRef)(null),w=(0,O.useRef)(null),
x=(0,O.useRef)({cards:Vs,idx:0,entered:!1,hov:-1,f:0,mx:0,my:0,shape:-1,inside:!1,burst:0,base:0,reduce:!1,z:0,hot:[],hotW:[0,1,2,3].map(()=>new C)}).current,
[N,U]=(0,O.useState)(0),[q,P]=(0,O.useState)(!1),[j,X]=(0,O.useState)(!1),[le,ye]=(0,O.useState)(!1),[re,K]=(0,O.useState)(-1),[te,G]=(0,O.useState)(null),[ee,pe]=(0,O.useState)(!1);
(0,O.useEffect)(()=>{let A=()=>e(N_());return addEventListener("resize",A),()=>removeEventListener("resize",A)},[]);
(0,O.useEffect)(()=>{x.reduce=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);let A;try{A=A_(p.current,x)}catch(se){console.error(se),l(!0)}let W=setTimeout(()=>i(!0),300);return()=>{clearTimeout(W),A&&A.dispose()}},[]);
(0,O.useEffect)(()=>{x.idx=N},[N]);
const F=()=>{x.z=0,pe(!1),G(null)};
(0,O.useEffect)(()=>{let A=W=>W.key==="Escape"&&te&&F();return addEventListener("keydown",A),()=>removeEventListener("keydown",A)},[te]);
const enter=A=>{x.entered=!0,s(!0),A&&(X(!0),wf(!0).then(W=>{W||X(!1)}).catch(()=>{}))};
const H=A=>{let W=(N+A+4)%4;U(W),ic()};
const dive=A=>{x.z||te||(P(!0),ic("dive"),setTimeout(()=>P(!1),1700),x.burst=1.5,x.z=1,pe(!0),EXT[UNITS[A].k]?setTimeout(()=>{goExt(UNITS[A].k)},x.reduce?50:1750):setTimeout(()=>G(UNITS[A].k),x.reduce?50:1250))};
x.pick=A=>{x.z||te||(A===N?dive(A):(U(A),ic()))};
const snd=()=>{let A=!j;X(A),wf(A).catch(()=>{})};
const B=A=>{if(A==="hero")return F();let W=UNITS.findIndex(u=>u.k===A);if(te){if(EXT[A]){goExt(A);return}W>=0&&U(W);G(A);return}if(W>=0)return U(W),dive(W);x.z=1,x.burst=1,pe(!0),setTimeout(()=>G(A),x.reduce?50:800)};
const V=A=>{let W=y.current.getBoundingClientRect();x.mx=(A.clientX-W.left)/W.width*2-1,x.my=(A.clientY-W.top)/W.height*2-1,x.inside=!0,A.pointerType==="mouse"&&x.hoverAt&&x.hoverAt(A.clientX,A.clientY),w.current&&A.pointerType==="mouse"&&(w.current.style.transform=`translate(${A.clientX-W.left}px,${A.clientY-W.top}px)`)};
const ie=A=>W=>d({...h,[A]:W.target.value});
const msg=`مرحباً Salt Plus، أريد مناقشة هدف نمو لأعمالي.\nالاسم: ${h.name.trim()}\n`+(h.phone.trim()?`رقم التواصل: ${h.phone.trim()}\n`:"")+`المجال: ${h.type}\nنموذج التعاون المفضل: ${h.model}\n\n${h.desc.trim()}`;
const url=waLink(msg);
const send=()=>{let A={};h.name.trim()||(A.name="اكتب اسمك من فضلك."),h.desc.trim().length<10&&(A.desc="اكتب لنا هدفك أو تحدّيك بإيجاز (10 أحرف على الأقل)."),v(A);let ok=Object.keys(A).length===0;g(ok),ok&&(fetch("https://script.google.com/macros/s/AKfycbyKiBA3Pz0wSZP4UhwTD1p_bxIQXr4qgqx-VFm6ocu5RVNGIADg_3XID0Z9J4pGSp2Ptg/exec",{method:"POST",mode:"no-cors",body:new URLSearchParams({name:h.name.trim(),phone:h.phone.trim(),type:h.type,model:h.model,message:h.desc.trim(),page:"home"})}).catch(function(){}),window.open(url,"_blank","noopener"))};
const z=A=>A.split(" ").map((W,se)=>Hh(O.default.Fragment,{key:se},Hh("span",{className:"nx-w"},Hh("span",{style:{animationDelay:.9+se*.07+"s"}},W))," "));
const stepsEl=cls=>Hh("div",{className:"nx-how "+cls},STEPS.map(([A,W],se)=>Hh("div",{key:A},Hh("b",{className:"nx-lat"},"0"+(se+1)),Hh("strong",null,A),Hh("span",null,W))));
const others=cur=>Hh("div",{className:"nx-traits nx-others"},UNITS.filter(u=>u.k!==cur).map(u=>Hh("button",{type:"button",key:u.k,onClick:()=>B(u.k),style:{borderColor:u.c,color:u.c}},u.t)));
const panels={};
UNITS.forEach((u,i)=>{panels[u.k]=Hh("div",{className:"nx-wrap",style:{"--g":u.c}},
 Hh("p",{className:"nx-eye nx-lat"},"0"+(i+1)+" / "+u.en),
 Hh("h2",null,u.t),
 Hh("p",{className:"nx-note"},"دوره في منظومة النمو: "+u.role),
 Hh("p",{className:"nx-p nx-big2"},u.d),
 Hh("p",{className:"nx-eye",style:{marginTop:34}},"طريقة العمل"),stepsEl("four"),
 Hh("a",{className:"nx-btn",href:waLink("مرحباً Salt Plus، أريد مناقشة هدف نمو في مجال: "+u.t),target:"_blank",rel:"noopener"},"ناقش هدف نموك على واتساب"," ",Hh("span",null,"←")),
 Hh("p",{className:"nx-eye",style:{marginTop:40}},"مجالات أخرى"),others(u.k))});
panels.about=Hh("div",{className:"nx-wrap"},
 Hh("p",{className:"nx-eye"},"من نحن"),
 Hh("h2",null,"شريكك المتكامل للنمو وتطوير الأعمال."),
 Hh("p",{className:"nx-p nx-big2"},"نجمع بين استراتيجية الأعمال، والتحليل، والتسويق، والتقنية لنساعدك على اكتشاف فرص النمو وتحويلها إلى خطوات قابلة للتنفيذ."),
 Hh("p",{className:"nx-eye",style:{marginTop:34}},"أربعة مجالات متخصصة. شريك واحد للنمو."),
 Hh("div",{className:"nx-units"},UNITS.map((u,i)=>Hh("button",{type:"button",key:u.k,className:"nx-unit",style:{"--g":u.c},onClick:()=>B(u.k)},Hh("b",{className:"nx-lat"},"0"+(i+1)),Hh("strong",null,u.t),Hh("span",null,u.role)))),
 Hh("p",{className:"nx-eye",style:{marginTop:40}},"طريقة العمل: من فهم التحدي إلى تنفيذ فرصة النمو"),stepsEl("four"),
 Hh("p",{className:"nx-eye",style:{marginTop:40}},"قدرات متعددة تعمل معًا لتحقيق هدف واحد"),
 Hh("p",{className:"nx-p"},"لا نقدّم خدمات منفصلة. نختار التركيبة المناسبة من القدرات حسب هدفك، ونربطها في خطة واحدة يتابعها فريق واحد."),
 Hh("div",{className:"nx-svc"},CAPS.map((A,se)=>Hh("article",{key:A,className:"nx-card nx-v"+se},Hh("div",{className:"nx-art","aria-hidden":"true"},Hh("i"),Hh("i"),Hh("i")),Hh("span",{className:"nx-n nx-lat"},"0"+(se+1)),Hh("h3",null,A)))),
 Hh("p",{className:"nx-eye",style:{marginTop:40}},"أمثلة على التكامل"),
 Hh("div",{className:"nx-how three"},INTEG.map(([A,W])=>Hh("div",{key:A},Hh("strong",null,A),Hh("span",null,W)))),
 Hh("p",{className:"nx-eye",style:{marginTop:40}},"الأسواق ونماذج التعاون"),
 Hh("p",{className:"nx-p"},"أسواقنا الحالية: مصر، والمملكة العربية السعودية، والأردن، والكويت، وألمانيا، والولايات المتحدة الأمريكية، وليبيا، والإمارات العربية المتحدة."),
 Hh("div",{className:"nx-how three"},MODELS.map(([A,W])=>Hh("div",{key:A},Hh("strong",null,A),Hh("span",null,W)))));
panels.work=Hh("div",{className:"nx-wrap"},
 Hh("p",{className:"nx-eye"},"أعمالنا"),
 Hh("h2",null,"ثقة بُنيت من خلال العمل."),
 Hh("p",{className:"nx-p"},"نؤمن أن الثقة لا تُبنى بالكلام، بل بالتجارب والشراكات والعمل الحقيقي."),
 Hh("div",{className:"nx-stats"},[["+400","عميل"],["+$80M","مبيعات"],["+35%","زيادة في الأرباح"]].map(([A,W])=>Hh("div",{className:"nx-stat",key:A},Hh("b",null,A),Hh("span",null,W)))),
 Hh("p",{className:"nx-eye",style:{marginTop:34}},"أعمال مختارة"),
 Hh("div",{className:"nx-soon"},Hh("strong",null,"ننشر دراسات الحالة بعد توثيقها واعتمادها"),Hh("span",null,"حتى نعرض ما حدث فعلاً دون مبالغة.")),
 Hh("p",{className:"nx-eye",style:{marginTop:34}},"آراء عملائنا"),
 Hh("div",{className:"nx-quotes"},[["تعاملت مع سولت بلس لعدة أشهر، وأبهرني مستوى احترافهم وإبداعهم وخبرتهم. إنهم يدركون تماماً كيف يميزوننا عن منافسينا ويدفعون أعمالنا نحو النمو.","جون، صاحب مطعم جولدن"],["كنت متردداً في البداية بشأن خدمات الامتياز التجاري من سولت بلس، لكنني سعيد للغاية بقراري. ساعدوني في بناء هوية تجارية قوية، واستقطاب شركاء امتياز جدد، ومضاعفة أرباحي بشكل ملحوظ.","إميلي"]].map(([A,W])=>Hh("figure",{className:"nx-quote",key:W},Hh("blockquote",null,"«"+A+"»"),Hh("figcaption",null,W)))));
panels.contact=Hh("div",{className:"nx-wrap"},
 Hh("p",{className:"nx-eye"},"تواصل معنا"),
 Hh("h2",null,"نبني ما هو قادم."),
 Hh("p",{className:"nx-p"},"إذا كان لديك تحدٍّ في النمو، أو فرصة تريد استغلالها، أو سوق جديد تريد دخوله، فلنبدأ من المشكلة الحقيقية."),
 Hh("div",{className:"nx-cts"},
  Hh("a",{className:"nx-ct",href:"mailto:support@saltplus.co"},Hh("small",null,"البريد الإلكتروني"),Hh("b",{dir:"ltr"},"support@saltplus.co")),
  Hh("a",{className:"nx-ct",href:"https://wa.me/966507808098",target:"_blank",rel:"noopener"},Hh("small",null,"هاتف / واتساب"),Hh("b",{dir:"ltr"},"+966 50 780 8098"),Hh("em",null,"WhatsApp ←")),
  Hh("div",{className:"nx-ct"},Hh("small",null,"العنوان"),Hh("b",null,"المملكة العربية السعودية — جدة — حي الزهرة — مبنى رقم 46"))),
 Hh("div",{className:"nx-contact"},
  Hh("form",{noValidate:!0,onSubmit:A=>{A.preventDefault(),send()}},
   Hh("label",null,"الاسم",Hh("input",{value:h.name,onChange:ie("name"),"aria-invalid":!!f.name,autoComplete:"name"}),f.name&&Hh("small",{role:"alert"},f.name)),
   Hh("label",null,"رقم التواصل (اختياري)",Hh("input",{value:h.phone,onChange:ie("phone"),autoComplete:"tel",inputMode:"tel",dir:"ltr",style:{textAlign:"right"}})),
   Hh("label",null,"المجال",Hh("select",{value:h.type,onChange:ie("type")},Cf.map(A=>Hh("option",{key:A},A)))),
   Hh("label",null,"نموذج التعاون",Hh("select",{value:h.model,onChange:ie("model")},Rf.map(A=>Hh("option",{key:A},A)))),
   Hh("label",{className:"nx-full"},"هدف نموك أو التحدي الذي تواجهه",Hh("textarea",{rows:4,value:h.desc,onChange:ie("desc"),"aria-invalid":!!f.desc}),f.desc&&Hh("small",{role:"alert"},f.desc)),
   Hh("div",{className:"nx-full"},Hh("button",{type:"submit",className:"nx-btn"},"افتح واتساب بالرسالة ",Hh("span",null,"←")))),
  Hh("aside",null,
   Hh("div",{className:"nx-demo"},Hh("b",null,"لا يُرسل شيء من هذه الصفحة."),"  عند الضغط على الزر يُفتح واتساب برسالة جاهزة، وتراجعها وترسلها بنفسك."),
   _?Hh("div",{"aria-live":"polite"},Hh("pre",{className:"nx-pre"},msg),Hh("p",{className:"nx-direct"},"لم يفتح واتساب؟ ",Hh("a",{href:url,target:"_blank",rel:"noopener"},"اضغط هنا"))):Hh("div",{className:"nx-pre nx-pre-empty"},"ستظهر هنا الرسالة الجاهزة قبل فتح واتساب."),
   Hh("p",{className:"nx-direct"},"واتساب مباشر: ",Hh("a",{href:"https://wa.me/"+WA,target:"_blank",rel:"noopener",dir:"ltr",className:"nx-tel"},"+966 50 780 8098")))),
 Hh("footer",{className:"nx-foot"},Hh("span",null,Hh("span",{className:"nx-lat"},"SALT PLUS"),"  |  ملح+  شريكك المتكامل للنمو وتطوير الأعمال"),Hh("span",null,"مصر · السعودية · الأردن · الكويت · ألمانيا · الولايات المتحدة · ليبيا · الإمارات")));
return Hh("div",{className:"nx-root",ref:y,style:{height:t},onPointerMove:V,onPointerLeave:()=>x.inside=!1,
 onPointerDown:A=>{x.burst=1.2,x.px=A.clientX},
 onPointerUp:A=>{x.px!=null&&!x.z&&!te&&Math.abs(A.clientX-x.px)>60&&!A.target.closest("button,.nx-panel,.nx-askbox")&&(H(A.clientX<x.px?-1:1),x.sw=!0),x.px=null},
 onClick:A=>{if(x.sw){x.sw=!1;return}A.target.closest("button,input,a,select,textarea,.nx-panel,.nx-askbox,.nx-load")||x.clickAt&&x.clickAt(A.clientX,A.clientY)}},
 Hh("canvas",{ref:p,className:"nx-canvas","aria-hidden":"true"}),
 o&&Hh("div",{className:"nx-fallback","aria-hidden":"true"}),
 Hh("div",{className:"nx-noise"}),
 Hh("div",{ref:w,className:"nx-cursor","aria-hidden":"true"}),
 Hh("div",{className:"nx-load"+(r?" off":""),"aria-hidden":r,role:"dialog","aria-label":"الدخول إلى Salt Plus"},
  Hh("img",{src:(window.__saltLogo||""),alt:"Salt Plus",className:"nx-load-logo"}),Hh("i",null),Hh("p",null,"شريكك المتكامل للنمو وتطوير الأعمال"),
  Hh("button",{type:"button",className:"nx-enter",onClick:()=>enter(!0),disabled:!n},n?"ادخل مع الصوت":"جارٍ التحميل..."),
  Hh("button",{type:"button",className:"nx-enter2",onClick:()=>enter(!1),disabled:!n},"ادخل بدون صوت")),
 Hh("header",{className:"nx-nav"},
  Hh("button",{type:"button",className:"nx-logo",onClick:()=>B("hero"),"aria-label":"Salt Plus، الرئيسية"},Hh("img",{src:(window.__saltLogo||""),alt:"Salt Plus",className:"nx-logo-img"})),
  Hh("nav",{"aria-label":"القائمة الرئيسية"},NAVS.map(([A,W])=>Hh("button",{type:"button",key:A,onClick:()=>A==="blog"?(window.location.href="/blog/"):B(A)},W)))),
 ee&&Hh("button",{type:"button",className:"nx-back",onClick:F},"→ العودة للمشهد"),
 Hh("div",{className:"nx-scroll"+(ee?" nx-off":"")},
  Hh("section",{id:"hero",className:"nx-sec nx-hero",style:{height:t}},
   Hh("div",{className:"nx-hero-in"},
    Hh("div",{className:"nx-head"},Hh("p",{className:"nx-eye"},"شريكك المتكامل للنمو"),Hh("h1",null,z("نكتشف فرص نمو أعمالك، وننفّذها معك.")),Hh("p",{className:"nx-sub"},"نجمع بين استراتيجية الأعمال، والتحليل، والتسويق، والتقنية لنساعدك على اكتشاف فرص النمو وتحويلها إلى خطوات قابلة للتنفيذ.")),
    Hh("div",{className:"nx-ctl",role:"group","aria-label":"تصفّح المجالات"},Hh("button",{type:"button",onClick:()=>H(-1),"aria-label":"المجال السابق"},"▸"),Hh("span",null,Vs[N][2]),Hh("button",{type:"button",onClick:()=>H(1),"aria-label":"المجال التالي"},"◂")),
    Hh("div",{className:"nx-hstrip",role:"group","aria-label":"شعارات عملاء وشركاء سولت بلس"},Hh("div",{className:"nx-mtrack"},[0,1].map(copy=>(window.__saltLogos||[]).map(l=>Hh("span",{className:"nx-mlogo",key:copy+l.id,"aria-hidden":copy?"true":undefined},Hh("img",{src:l.src,alt:copy?"":(l.name||"شعار عميل"),draggable:!1,style:{aspectRatio:l.w+"/"+l.h}})))))),
    Hh("div",{className:"nx-ask"},Hh("p",{className:"nx-q"},"ماذا تبحث عنه؟"),
     Hh("ul",null,LOOK.map(([A,W])=>Hh("li",{key:A},Hh("button",{type:"button",onClick:()=>B(UNITS[W].k)},"← "+A))).concat(Hh("li",{key:"bill"},Hh("button",{type:"button",onClick:()=>{location.href="/bill/"}},"← الفواتير")))),
     Hh("button",{type:"button",className:"nx-pill",onClick:()=>ye(!le)},"اسأل عن Salt Plus")),
    le&&Hh("div",{className:"nx-glass nx-askbox",role:"dialog","aria-label":"أسئلة سريعة"},Hh("b",null,"أسئلة سريعة"),Hh("small",null,"إجابات جاهزة فقط، لا يوجد ذكاء اصطناعي مباشر هنا."),ASK.map(([A,W],se)=>Hh("button",{type:"button",key:A,className:re===se?"on":"",onClick:()=>K(se)},A)),re>=0&&Hh("p",null,ASK[re][1]))))),
 q&&Hh("div",{className:"nx-portal","aria-hidden":"true"}),
 Hh("button",{type:"button",className:"nx-snd",onClick:snd,"aria-pressed":j},j?"الصوت يعمل":"الصوت متوقف"," ",Hh("i",{className:j?"on":""})),
 te&&Hh("div",{className:"nx-panel",role:"region","aria-label":te,key:te},panels[te]))}
(0,O_.createRoot)(window.__nxRoot).render(U_.default.createElement(D_,null));})();
/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
