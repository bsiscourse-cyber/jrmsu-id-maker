(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const c of a.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=t(o);fetch(o.href,a)}})();function Vy(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var rf={exports:{}},fa={},sf={exports:{}},Ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tg;function Hy(){if(tg)return Ct;tg=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),v=Symbol.iterator;function g(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var _={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function S(z,ne,De){this.props=z,this.context=ne,this.refs=w,this.updater=De||_}S.prototype.isReactComponent={},S.prototype.setState=function(z,ne){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,ne,"setState")},S.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function y(){}y.prototype=S.prototype;function C(z,ne,De){this.props=z,this.context=ne,this.refs=w,this.updater=De||_}var R=C.prototype=new y;R.constructor=C,M(R,S.prototype),R.isPureReactComponent=!0;var T=Array.isArray,B=Object.prototype.hasOwnProperty,I={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function F(z,ne,De){var ie,ve={},Me=null,pe=null;if(ne!=null)for(ie in ne.ref!==void 0&&(pe=ne.ref),ne.key!==void 0&&(Me=""+ne.key),ne)B.call(ne,ie)&&!D.hasOwnProperty(ie)&&(ve[ie]=ne[ie]);var Ce=arguments.length-2;if(Ce===1)ve.children=De;else if(1<Ce){for(var $e=Array(Ce),Oe=0;Oe<Ce;Oe++)$e[Oe]=arguments[Oe+2];ve.children=$e}if(z&&z.defaultProps)for(ie in Ce=z.defaultProps,Ce)ve[ie]===void 0&&(ve[ie]=Ce[ie]);return{$$typeof:i,type:z,key:Me,ref:pe,props:ve,_owner:I.current}}function b(z,ne){return{$$typeof:i,type:z.type,key:ne,ref:z.ref,props:z.props,_owner:z._owner}}function E(z){return typeof z=="object"&&z!==null&&z.$$typeof===i}function N(z){var ne={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(De){return ne[De]})}var G=/\/+/g;function H(z,ne){return typeof z=="object"&&z!==null&&z.key!=null?N(""+z.key):ne.toString(36)}function X(z,ne,De,ie,ve){var Me=typeof z;(Me==="undefined"||Me==="boolean")&&(z=null);var pe=!1;if(z===null)pe=!0;else switch(Me){case"string":case"number":pe=!0;break;case"object":switch(z.$$typeof){case i:case e:pe=!0}}if(pe)return pe=z,ve=ve(pe),z=ie===""?"."+H(pe,0):ie,T(ve)?(De="",z!=null&&(De=z.replace(G,"$&/")+"/"),X(ve,ne,De,"",function(Oe){return Oe})):ve!=null&&(E(ve)&&(ve=b(ve,De+(!ve.key||pe&&pe.key===ve.key?"":(""+ve.key).replace(G,"$&/")+"/")+z)),ne.push(ve)),1;if(pe=0,ie=ie===""?".":ie+":",T(z))for(var Ce=0;Ce<z.length;Ce++){Me=z[Ce];var $e=ie+H(Me,Ce);pe+=X(Me,ne,De,$e,ve)}else if($e=g(z),typeof $e=="function")for(z=$e.call(z),Ce=0;!(Me=z.next()).done;)Me=Me.value,$e=ie+H(Me,Ce++),pe+=X(Me,ne,De,$e,ve);else if(Me==="object")throw ne=String(z),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return pe}function ae(z,ne,De){if(z==null)return z;var ie=[],ve=0;return X(z,ie,"","",function(Me){return ne.call(De,Me,ve++)}),ie}function Q(z){if(z._status===-1){var ne=z._result;ne=ne(),ne.then(function(De){(z._status===0||z._status===-1)&&(z._status=1,z._result=De)},function(De){(z._status===0||z._status===-1)&&(z._status=2,z._result=De)}),z._status===-1&&(z._status=0,z._result=ne)}if(z._status===1)return z._result.default;throw z._result}var J={current:null},W={transition:null},se={ReactCurrentDispatcher:J,ReactCurrentBatchConfig:W,ReactCurrentOwner:I};function le(){throw Error("act(...) is not supported in production builds of React.")}return Ct.Children={map:ae,forEach:function(z,ne,De){ae(z,function(){ne.apply(this,arguments)},De)},count:function(z){var ne=0;return ae(z,function(){ne++}),ne},toArray:function(z){return ae(z,function(ne){return ne})||[]},only:function(z){if(!E(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Ct.Component=S,Ct.Fragment=t,Ct.Profiler=o,Ct.PureComponent=C,Ct.StrictMode=r,Ct.Suspense=d,Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=se,Ct.act=le,Ct.cloneElement=function(z,ne,De){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var ie=M({},z.props),ve=z.key,Me=z.ref,pe=z._owner;if(ne!=null){if(ne.ref!==void 0&&(Me=ne.ref,pe=I.current),ne.key!==void 0&&(ve=""+ne.key),z.type&&z.type.defaultProps)var Ce=z.type.defaultProps;for($e in ne)B.call(ne,$e)&&!D.hasOwnProperty($e)&&(ie[$e]=ne[$e]===void 0&&Ce!==void 0?Ce[$e]:ne[$e])}var $e=arguments.length-2;if($e===1)ie.children=De;else if(1<$e){Ce=Array($e);for(var Oe=0;Oe<$e;Oe++)Ce[Oe]=arguments[Oe+2];ie.children=Ce}return{$$typeof:i,type:z.type,key:ve,ref:Me,props:ie,_owner:pe}},Ct.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:a,_context:z},z.Consumer=z},Ct.createElement=F,Ct.createFactory=function(z){var ne=F.bind(null,z);return ne.type=z,ne},Ct.createRef=function(){return{current:null}},Ct.forwardRef=function(z){return{$$typeof:u,render:z}},Ct.isValidElement=E,Ct.lazy=function(z){return{$$typeof:p,_payload:{_status:-1,_result:z},_init:Q}},Ct.memo=function(z,ne){return{$$typeof:h,type:z,compare:ne===void 0?null:ne}},Ct.startTransition=function(z){var ne=W.transition;W.transition={};try{z()}finally{W.transition=ne}},Ct.unstable_act=le,Ct.useCallback=function(z,ne){return J.current.useCallback(z,ne)},Ct.useContext=function(z){return J.current.useContext(z)},Ct.useDebugValue=function(){},Ct.useDeferredValue=function(z){return J.current.useDeferredValue(z)},Ct.useEffect=function(z,ne){return J.current.useEffect(z,ne)},Ct.useId=function(){return J.current.useId()},Ct.useImperativeHandle=function(z,ne,De){return J.current.useImperativeHandle(z,ne,De)},Ct.useInsertionEffect=function(z,ne){return J.current.useInsertionEffect(z,ne)},Ct.useLayoutEffect=function(z,ne){return J.current.useLayoutEffect(z,ne)},Ct.useMemo=function(z,ne){return J.current.useMemo(z,ne)},Ct.useReducer=function(z,ne,De){return J.current.useReducer(z,ne,De)},Ct.useRef=function(z){return J.current.useRef(z)},Ct.useState=function(z){return J.current.useState(z)},Ct.useSyncExternalStore=function(z,ne,De){return J.current.useSyncExternalStore(z,ne,De)},Ct.useTransition=function(){return J.current.useTransition()},Ct.version="18.3.1",Ct}var ng;function _h(){return ng||(ng=1,sf.exports=Hy()),sf.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ig;function Gy(){if(ig)return fa;ig=1;var i=_h(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,h){var p,v={},g=null,_=null;h!==void 0&&(g=""+h),d.key!==void 0&&(g=""+d.key),d.ref!==void 0&&(_=d.ref);for(p in d)r.call(d,p)&&!a.hasOwnProperty(p)&&(v[p]=d[p]);if(u&&u.defaultProps)for(p in d=u.defaultProps,d)v[p]===void 0&&(v[p]=d[p]);return{$$typeof:e,type:u,key:g,ref:_,props:v,_owner:o.current}}return fa.Fragment=t,fa.jsx=c,fa.jsxs=c,fa}var rg;function Wy(){return rg||(rg=1,rf.exports=Gy()),rf.exports}var k=Wy(),lt=_h(),Ul={},of={exports:{}},Wn={},af={exports:{}},lf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sg;function Xy(){return sg||(sg=1,(function(i){function e(W,se){var le=W.length;W.push(se);e:for(;0<le;){var z=le-1>>>1,ne=W[z];if(0<o(ne,se))W[z]=se,W[le]=ne,le=z;else break e}}function t(W){return W.length===0?null:W[0]}function r(W){if(W.length===0)return null;var se=W[0],le=W.pop();if(le!==se){W[0]=le;e:for(var z=0,ne=W.length,De=ne>>>1;z<De;){var ie=2*(z+1)-1,ve=W[ie],Me=ie+1,pe=W[Me];if(0>o(ve,le))Me<ne&&0>o(pe,ve)?(W[z]=pe,W[Me]=le,z=Me):(W[z]=ve,W[ie]=le,z=ie);else if(Me<ne&&0>o(pe,le))W[z]=pe,W[Me]=le,z=Me;else break e}}return se}function o(W,se){var le=W.sortIndex-se.sortIndex;return le!==0?le:W.id-se.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;i.unstable_now=function(){return a.now()}}else{var c=Date,u=c.now();i.unstable_now=function(){return c.now()-u}}var d=[],h=[],p=1,v=null,g=3,_=!1,M=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(W){for(var se=t(h);se!==null;){if(se.callback===null)r(h);else if(se.startTime<=W)r(h),se.sortIndex=se.expirationTime,e(d,se);else break;se=t(h)}}function T(W){if(w=!1,R(W),!M)if(t(d)!==null)M=!0,Q(B);else{var se=t(h);se!==null&&J(T,se.startTime-W)}}function B(W,se){M=!1,w&&(w=!1,y(F),F=-1),_=!0;var le=g;try{for(R(se),v=t(d);v!==null&&(!(v.expirationTime>se)||W&&!N());){var z=v.callback;if(typeof z=="function"){v.callback=null,g=v.priorityLevel;var ne=z(v.expirationTime<=se);se=i.unstable_now(),typeof ne=="function"?v.callback=ne:v===t(d)&&r(d),R(se)}else r(d);v=t(d)}if(v!==null)var De=!0;else{var ie=t(h);ie!==null&&J(T,ie.startTime-se),De=!1}return De}finally{v=null,g=le,_=!1}}var I=!1,D=null,F=-1,b=5,E=-1;function N(){return!(i.unstable_now()-E<b)}function G(){if(D!==null){var W=i.unstable_now();E=W;var se=!0;try{se=D(!0,W)}finally{se?H():(I=!1,D=null)}}else I=!1}var H;if(typeof C=="function")H=function(){C(G)};else if(typeof MessageChannel<"u"){var X=new MessageChannel,ae=X.port2;X.port1.onmessage=G,H=function(){ae.postMessage(null)}}else H=function(){S(G,0)};function Q(W){D=W,I||(I=!0,H())}function J(W,se){F=S(function(){W(i.unstable_now())},se)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(W){W.callback=null},i.unstable_continueExecution=function(){M||_||(M=!0,Q(B))},i.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<W?Math.floor(1e3/W):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(d)},i.unstable_next=function(W){switch(g){case 1:case 2:case 3:var se=3;break;default:se=g}var le=g;g=se;try{return W()}finally{g=le}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(W,se){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var le=g;g=W;try{return se()}finally{g=le}},i.unstable_scheduleCallback=function(W,se,le){var z=i.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?z+le:z):le=z,W){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=le+ne,W={id:p++,callback:se,priorityLevel:W,startTime:le,expirationTime:ne,sortIndex:-1},le>z?(W.sortIndex=le,e(h,W),t(d)===null&&W===t(h)&&(w?(y(F),F=-1):w=!0,J(T,le-z))):(W.sortIndex=ne,e(d,W),M||_||(M=!0,Q(B))),W},i.unstable_shouldYield=N,i.unstable_wrapCallback=function(W){var se=g;return function(){var le=g;g=se;try{return W.apply(this,arguments)}finally{g=le}}}})(lf)),lf}var og;function jy(){return og||(og=1,af.exports=Xy()),af.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ag;function qy(){if(ag)return Wn;ag=1;var i=_h(),e=jy();function t(n){for(var s="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)s+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+s+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function a(n,s){c(n,s),c(n+"Capture",s)}function c(n,s){for(o[n]=s,n=0;n<s.length;n++)r.add(s[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},v={};function g(n){return d.call(v,n)?!0:d.call(p,n)?!1:h.test(n)?v[n]=!0:(p[n]=!0,!1)}function _(n,s,l,f){if(l!==null&&l.type===0)return!1;switch(typeof s){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,s,l,f){if(s===null||typeof s>"u"||_(n,s,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!s;case 4:return s===!1;case 5:return isNaN(s);case 6:return isNaN(s)||1>s}return!1}function w(n,s,l,f,m,x,A){this.acceptsBooleans=s===2||s===3||s===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=s,this.sanitizeURL=x,this.removeEmptyString=A}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var s=n[0];S[s]=new w(s,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var s=n.replace(y,C);S[s]=new w(s,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var s=n.replace(y,C);S[s]=new w(s,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var s=n.replace(y,C);S[s]=new w(s,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,s,l,f){var m=S.hasOwnProperty(s)?S[s]:null;(m!==null?m.type!==0:f||!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(M(s,l,m,f)&&(l=null),f||m===null?g(s)&&(l===null?n.removeAttribute(s):n.setAttribute(s,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(s=m.attributeName,f=m.attributeNamespace,l===null?n.removeAttribute(s):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?n.setAttributeNS(f,s,l):n.setAttribute(s,l))))}var T=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,B=Symbol.for("react.element"),I=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),F=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),E=Symbol.for("react.provider"),N=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),X=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),J=Symbol.for("react.offscreen"),W=Symbol.iterator;function se(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var le=Object.assign,z;function ne(n){if(z===void 0)try{throw Error()}catch(l){var s=l.stack.trim().match(/\n( *(at )?)/);z=s&&s[1]||""}return`
`+z+n}var De=!1;function ie(n,s){if(!n||De)return"";De=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(s)if(s=function(){throw Error()},Object.defineProperty(s.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(s,[])}catch(fe){var f=fe}Reflect.construct(n,[],s)}else{try{s.call()}catch(fe){f=fe}n.call(s.prototype)}else{try{throw Error()}catch(fe){f=fe}n()}}catch(fe){if(fe&&f&&typeof fe.stack=="string"){for(var m=fe.stack.split(`
`),x=f.stack.split(`
`),A=m.length-1,V=x.length-1;1<=A&&0<=V&&m[A]!==x[V];)V--;for(;1<=A&&0<=V;A--,V--)if(m[A]!==x[V]){if(A!==1||V!==1)do if(A--,V--,0>V||m[A]!==x[V]){var j=`
`+m[A].replace(" at new "," at ");return n.displayName&&j.includes("<anonymous>")&&(j=j.replace("<anonymous>",n.displayName)),j}while(1<=A&&0<=V);break}}}finally{De=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?ne(n):""}function ve(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=ie(n.type,!1),n;case 11:return n=ie(n.type.render,!1),n;case 1:return n=ie(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case D:return"Fragment";case I:return"Portal";case b:return"Profiler";case F:return"StrictMode";case H:return"Suspense";case X:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case N:return(n.displayName||"Context")+".Consumer";case E:return(n._context.displayName||"Context")+".Provider";case G:var s=n.render;return n=n.displayName,n||(n=s.displayName||s.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return s=n.displayName||null,s!==null?s:Me(n.type)||"Memo";case Q:s=n._payload,n=n._init;try{return Me(n(s))}catch{}}return null}function pe(n){var s=n.type;switch(n.tag){case 24:return"Cache";case 9:return(s.displayName||"Context")+".Consumer";case 10:return(s._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=s.render,n=n.displayName||n.name||"",s.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return s;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(s);case 8:return s===F?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof s=="function")return s.displayName||s.name||null;if(typeof s=="string")return s}return null}function Ce(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function $e(n){var s=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(s==="checkbox"||s==="radio")}function Oe(n){var s=$e(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,s),f=""+n[s];if(!n.hasOwnProperty(s)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,x=l.set;return Object.defineProperty(n,s,{configurable:!0,get:function(){return m.call(this)},set:function(A){f=""+A,x.call(this,A)}}),Object.defineProperty(n,s,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(A){f=""+A},stopTracking:function(){n._valueTracker=null,delete n[s]}}}}function _t(n){n._valueTracker||(n._valueTracker=Oe(n))}function Ae(n){if(!n)return!1;var s=n._valueTracker;if(!s)return!0;var l=s.getValue(),f="";return n&&(f=$e(n)?n.checked?"true":"false":n.value),n=f,n!==l?(s.setValue(n),!0):!1}function ye(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function O(n,s){var l=s.checked;return le({},s,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function Je(n,s){var l=s.defaultValue==null?"":s.defaultValue,f=s.checked!=null?s.checked:s.defaultChecked;l=Ce(s.value!=null?s.value:l),n._wrapperState={initialChecked:f,initialValue:l,controlled:s.type==="checkbox"||s.type==="radio"?s.checked!=null:s.value!=null}}function we(n,s){s=s.checked,s!=null&&R(n,"checked",s,!1)}function je(n,s){we(n,s);var l=Ce(s.value),f=s.type;if(l!=null)f==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}s.hasOwnProperty("value")?at(n,s.type,l):s.hasOwnProperty("defaultValue")&&at(n,s.type,Ce(s.defaultValue)),s.checked==null&&s.defaultChecked!=null&&(n.defaultChecked=!!s.defaultChecked)}function Ne(n,s,l){if(s.hasOwnProperty("value")||s.hasOwnProperty("defaultValue")){var f=s.type;if(!(f!=="submit"&&f!=="reset"||s.value!==void 0&&s.value!==null))return;s=""+n._wrapperState.initialValue,l||s===n.value||(n.value=s),n.defaultValue=s}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function at(n,s,l){(s!=="number"||ye(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var Ie=Array.isArray;function U(n,s,l,f){if(n=n.options,s){s={};for(var m=0;m<l.length;m++)s["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=s.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&f&&(n[l].defaultSelected=!0)}else{for(l=""+Ce(l),s=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,f&&(n[m].defaultSelected=!0);return}s!==null||n[m].disabled||(s=n[m])}s!==null&&(s.selected=!0)}}function P(n,s){if(s.dangerouslySetInnerHTML!=null)throw Error(t(91));return le({},s,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function re(n,s){var l=s.value;if(l==null){if(l=s.children,s=s.defaultValue,l!=null){if(s!=null)throw Error(t(92));if(Ie(l)){if(1<l.length)throw Error(t(93));l=l[0]}s=l}s==null&&(s=""),l=s}n._wrapperState={initialValue:Ce(l)}}function me(n,s){var l=Ce(s.value),f=Ce(s.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),s.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),f!=null&&(n.defaultValue=""+f)}function xe(n){var s=n.textContent;s===n._wrapperState.initialValue&&s!==""&&s!==null&&(n.value=s)}function he(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Qe(n,s){return n==null||n==="http://www.w3.org/1999/xhtml"?he(s):n==="http://www.w3.org/2000/svg"&&s==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ge,We=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(s,l,f,m){MSApp.execUnsafeLocalFunction(function(){return n(s,l,f,m)})}:n})(function(n,s){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=s;else{for(ge=ge||document.createElement("div"),ge.innerHTML="<svg>"+s.valueOf().toString()+"</svg>",s=ge.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;s.firstChild;)n.appendChild(s.firstChild)}});function mt(n,s){if(s){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=s;return}}n.textContent=s}var Re={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ke=["Webkit","ms","Moz","O"];Object.keys(Re).forEach(function(n){Ke.forEach(function(s){s=s+n.charAt(0).toUpperCase()+n.substring(1),Re[s]=Re[n]})});function ot(n,s,l){return s==null||typeof s=="boolean"||s===""?"":l||typeof s!="number"||s===0||Re.hasOwnProperty(n)&&Re[n]?(""+s).trim():s+"px"}function tt(n,s){n=n.style;for(var l in s)if(s.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=ot(l,s[l],f);l==="float"&&(l="cssFloat"),f?n.setProperty(l,m):n[l]=m}}var Ve=le({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function vt(n,s){if(s){if(Ve[n]&&(s.children!=null||s.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(s.dangerouslySetInnerHTML!=null){if(s.children!=null)throw Error(t(60));if(typeof s.dangerouslySetInnerHTML!="object"||!("__html"in s.dangerouslySetInnerHTML))throw Error(t(61))}if(s.style!=null&&typeof s.style!="object")throw Error(t(62))}}function ht(n,s){if(n.indexOf("-")===-1)return typeof s.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bt=null;function $(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ue=null,de=null,_e=null;function ze(n){if(n=Ko(n)){if(typeof Ue!="function")throw Error(t(280));var s=n.stateNode;s&&(s=Ka(s),Ue(n.stateNode,n.type,s))}}function Be(n){de?_e?_e.push(n):_e=[n]:de=n}function ct(){if(de){var n=de,s=_e;if(_e=de=null,ze(n),s)for(n=0;n<s.length;n++)ze(s[n])}}function kt(n,s){return n(s)}function Kt(){}var Pt=!1;function mn(n,s,l){if(Pt)return n(s,l);Pt=!0;try{return kt(n,s,l)}finally{Pt=!1,(de!==null||_e!==null)&&(Kt(),ct())}}function gn(n,s){var l=n.stateNode;if(l===null)return null;var f=Ka(l);if(f===null)return null;l=f[s];e:switch(s){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,s,typeof l));return l}var ki=!1;if(u)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){ki=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{ki=!1}function Yn(n,s,l,f,m,x,A,V,j){var fe=Array.prototype.slice.call(arguments,3);try{s.apply(l,fe)}catch(Te){this.onError(Te)}}var hi=!1,Pn=null,Bi=!1,pi=null,Cs={onError:function(n){hi=!0,Pn=n}};function zi(n,s,l,f,m,x,A,V,j){hi=!1,Pn=null,Yn.apply(Cs,arguments)}function $n(n,s,l,f,m,x,A,V,j){if(zi.apply(this,arguments),hi){if(hi){var fe=Pn;hi=!1,Pn=null}else throw Error(t(198));Bi||(Bi=!0,pi=fe)}}function On(n){var s=n,l=n;if(n.alternate)for(;s.return;)s=s.return;else{n=s;do s=n,(s.flags&4098)!==0&&(l=s.return),n=s.return;while(n)}return s.tag===3?l:null}function qr(n){if(n.tag===13){var s=n.memoizedState;if(s===null&&(n=n.alternate,n!==null&&(s=n.memoizedState)),s!==null)return s.dehydrated}return null}function lr(n){if(On(n)!==n)throw Error(t(188))}function Yr(n){var s=n.alternate;if(!s){if(s=On(n),s===null)throw Error(t(188));return s!==n?null:n}for(var l=n,f=s;;){var m=l.return;if(m===null)break;var x=m.alternate;if(x===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===x.child){for(x=m.child;x;){if(x===l)return lr(m),n;if(x===f)return lr(m),s;x=x.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=x;else{for(var A=!1,V=m.child;V;){if(V===l){A=!0,l=m,f=x;break}if(V===f){A=!0,f=m,l=x;break}V=V.sibling}if(!A){for(V=x.child;V;){if(V===l){A=!0,l=x,f=m;break}if(V===f){A=!0,f=x,l=m;break}V=V.sibling}if(!A)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:s}function cr(n){return n=Yr(n),n!==null?As(n):null}function As(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var s=As(n);if(s!==null)return s;n=n.sibling}return null}var $r=e.unstable_scheduleCallback,L=e.unstable_cancelCallback,K=e.unstable_shouldYield,ce=e.unstable_requestPaint,ee=e.unstable_now,Z=e.unstable_getCurrentPriorityLevel,be=e.unstable_ImmediatePriority,ke=e.unstable_UserBlockingPriority,Xe=e.unstable_NormalPriority,Ze=e.unstable_LowPriority,dt=e.unstable_IdlePriority,ue=null,Se=null;function qe(n){if(Se&&typeof Se.onCommitFiberRoot=="function")try{Se.onCommitFiberRoot(ue,n,void 0,(n.current.flags&128)===128)}catch{}}var He=Math.clz32?Math.clz32:gt,Tt=Math.log,Et=Math.LN2;function gt(n){return n>>>=0,n===0?32:31-(Tt(n)/Et|0)|0}var it=64,yt=4194304;function xt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function en(n,s){var l=n.pendingLanes;if(l===0)return 0;var f=0,m=n.suspendedLanes,x=n.pingedLanes,A=l&268435455;if(A!==0){var V=A&~m;V!==0?f=xt(V):(x&=A,x!==0&&(f=xt(x)))}else A=l&~m,A!==0?f=xt(A):x!==0&&(f=xt(x));if(f===0)return 0;if(s!==0&&s!==f&&(s&m)===0&&(m=f&-f,x=s&-s,m>=x||m===16&&(x&4194240)!==0))return s;if((f&4)!==0&&(f|=l&16),s=n.entangledLanes,s!==0)for(n=n.entanglements,s&=f;0<s;)l=31-He(s),m=1<<l,f|=n[l],s&=~m;return f}function ri(n,s){switch(n){case 1:case 2:case 4:return s+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return s+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vn(n,s){for(var l=n.suspendedLanes,f=n.pingedLanes,m=n.expirationTimes,x=n.pendingLanes;0<x;){var A=31-He(x),V=1<<A,j=m[A];j===-1?((V&l)===0||(V&f)!==0)&&(m[A]=ri(V,s)):j<=s&&(n.expiredLanes|=V),x&=~V}}function _n(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ut(){var n=it;return it<<=1,(it&4194240)===0&&(it=64),n}function Ot(n){for(var s=[],l=0;31>l;l++)s.push(n);return s}function zt(n,s,l){n.pendingLanes|=s,s!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,s=31-He(s),n[s]=l}function St(n,s){var l=n.pendingLanes&~s;n.pendingLanes=s,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=s,n.mutableReadLanes&=s,n.entangledLanes&=s,s=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-He(l),x=1<<m;s[m]=0,f[m]=-1,n[m]=-1,l&=~x}}function Vt(n,s){var l=n.entangledLanes|=s;for(n=n.entanglements;l;){var f=31-He(l),m=1<<f;m&s|n[f]&s&&(n[f]|=s),l&=~m}}var Nt=0;function kn(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ia,bi,Rs,bs,Ps,Kr=!1,Ua=[],ur=null,fr=null,dr=null,Io=new Map,Uo=new Map,hr=[],c_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function kh(n,s){switch(n){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":fr=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":Io.delete(s.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uo.delete(s.pointerId)}}function Fo(n,s,l,f,m,x){return n===null||n.nativeEvent!==x?(n={blockedOn:s,domEventName:l,eventSystemFlags:f,nativeEvent:x,targetContainers:[m]},s!==null&&(s=Ko(s),s!==null&&bi(s)),n):(n.eventSystemFlags|=f,s=n.targetContainers,m!==null&&s.indexOf(m)===-1&&s.push(m),n)}function u_(n,s,l,f,m){switch(s){case"focusin":return ur=Fo(ur,n,s,l,f,m),!0;case"dragenter":return fr=Fo(fr,n,s,l,f,m),!0;case"mouseover":return dr=Fo(dr,n,s,l,f,m),!0;case"pointerover":var x=m.pointerId;return Io.set(x,Fo(Io.get(x)||null,n,s,l,f,m)),!0;case"gotpointercapture":return x=m.pointerId,Uo.set(x,Fo(Uo.get(x)||null,n,s,l,f,m)),!0}return!1}function Bh(n){var s=Jr(n.target);if(s!==null){var l=On(s);if(l!==null){if(s=l.tag,s===13){if(s=qr(l),s!==null){n.blockedOn=s,Ps(n.priority,function(){Rs(l)});return}}else if(s===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Fa(n){if(n.blockedOn!==null)return!1;for(var s=n.targetContainers;0<s.length;){var l=Pc(n.domEventName,n.eventSystemFlags,s[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var f=new l.constructor(l.type,l);bt=f,l.target.dispatchEvent(f),bt=null}else return s=Ko(l),s!==null&&bi(s),n.blockedOn=l,!1;s.shift()}return!0}function zh(n,s,l){Fa(n)&&l.delete(s)}function f_(){Kr=!1,ur!==null&&Fa(ur)&&(ur=null),fr!==null&&Fa(fr)&&(fr=null),dr!==null&&Fa(dr)&&(dr=null),Io.forEach(zh),Uo.forEach(zh)}function Oo(n,s){n.blockedOn===s&&(n.blockedOn=null,Kr||(Kr=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,f_)))}function ko(n){function s(m){return Oo(m,n)}if(0<Ua.length){Oo(Ua[0],n);for(var l=1;l<Ua.length;l++){var f=Ua[l];f.blockedOn===n&&(f.blockedOn=null)}}for(ur!==null&&Oo(ur,n),fr!==null&&Oo(fr,n),dr!==null&&Oo(dr,n),Io.forEach(s),Uo.forEach(s),l=0;l<hr.length;l++)f=hr[l],f.blockedOn===n&&(f.blockedOn=null);for(;0<hr.length&&(l=hr[0],l.blockedOn===null);)Bh(l),l.blockedOn===null&&hr.shift()}var Ns=T.ReactCurrentBatchConfig,Oa=!0;function d_(n,s,l,f){var m=Nt,x=Ns.transition;Ns.transition=null;try{Nt=1,bc(n,s,l,f)}finally{Nt=m,Ns.transition=x}}function h_(n,s,l,f){var m=Nt,x=Ns.transition;Ns.transition=null;try{Nt=4,bc(n,s,l,f)}finally{Nt=m,Ns.transition=x}}function bc(n,s,l,f){if(Oa){var m=Pc(n,s,l,f);if(m===null)qc(n,s,f,ka,l),kh(n,f);else if(u_(m,n,s,l,f))f.stopPropagation();else if(kh(n,f),s&4&&-1<c_.indexOf(n)){for(;m!==null;){var x=Ko(m);if(x!==null&&Ia(x),x=Pc(n,s,l,f),x===null&&qc(n,s,f,ka,l),x===m)break;m=x}m!==null&&f.stopPropagation()}else qc(n,s,f,null,l)}}var ka=null;function Pc(n,s,l,f){if(ka=null,n=$(f),n=Jr(n),n!==null)if(s=On(n),s===null)n=null;else if(l=s.tag,l===13){if(n=qr(s),n!==null)return n;n=null}else if(l===3){if(s.stateNode.current.memoizedState.isDehydrated)return s.tag===3?s.stateNode.containerInfo:null;n=null}else s!==n&&(n=null);return ka=n,null}function Vh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Z()){case be:return 1;case ke:return 4;case Xe:case Ze:return 16;case dt:return 536870912;default:return 16}default:return 16}}var pr=null,Nc=null,Ba=null;function Hh(){if(Ba)return Ba;var n,s=Nc,l=s.length,f,m="value"in pr?pr.value:pr.textContent,x=m.length;for(n=0;n<l&&s[n]===m[n];n++);var A=l-n;for(f=1;f<=A&&s[l-f]===m[x-f];f++);return Ba=m.slice(n,1<f?1-f:void 0)}function za(n){var s=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&s===13&&(n=13)):n=s,n===10&&(n=13),32<=n||n===13?n:0}function Va(){return!0}function Gh(){return!1}function Kn(n){function s(l,f,m,x,A){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=x,this.target=A,this.currentTarget=null;for(var V in n)n.hasOwnProperty(V)&&(l=n[V],this[V]=l?l(x):x[V]);return this.isDefaultPrevented=(x.defaultPrevented!=null?x.defaultPrevented:x.returnValue===!1)?Va:Gh,this.isPropagationStopped=Gh,this}return le(s.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Va)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Va)},persist:function(){},isPersistent:Va}),s}var Ls={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lc=Kn(Ls),Bo=le({},Ls,{view:0,detail:0}),p_=Kn(Bo),Dc,Ic,zo,Ha=le({},Bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==zo&&(zo&&n.type==="mousemove"?(Dc=n.screenX-zo.screenX,Ic=n.screenY-zo.screenY):Ic=Dc=0,zo=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Ic}}),Wh=Kn(Ha),m_=le({},Ha,{dataTransfer:0}),g_=Kn(m_),v_=le({},Bo,{relatedTarget:0}),Uc=Kn(v_),__=le({},Ls,{animationName:0,elapsedTime:0,pseudoElement:0}),y_=Kn(__),x_=le({},Ls,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),S_=Kn(x_),M_=le({},Ls,{data:0}),Xh=Kn(M_),E_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},w_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},T_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function C_(n){var s=this.nativeEvent;return s.getModifierState?s.getModifierState(n):(n=T_[n])?!!s[n]:!1}function Fc(){return C_}var A_=le({},Bo,{key:function(n){if(n.key){var s=E_[n.key]||n.key;if(s!=="Unidentified")return s}return n.type==="keypress"?(n=za(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?w_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fc,charCode:function(n){return n.type==="keypress"?za(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?za(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),R_=Kn(A_),b_=le({},Ha,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jh=Kn(b_),P_=le({},Bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fc}),N_=Kn(P_),L_=le({},Ls,{propertyName:0,elapsedTime:0,pseudoElement:0}),D_=Kn(L_),I_=le({},Ha,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),U_=Kn(I_),F_=[9,13,27,32],Oc=u&&"CompositionEvent"in window,Vo=null;u&&"documentMode"in document&&(Vo=document.documentMode);var O_=u&&"TextEvent"in window&&!Vo,qh=u&&(!Oc||Vo&&8<Vo&&11>=Vo),Yh=" ",$h=!1;function Kh(n,s){switch(n){case"keyup":return F_.indexOf(s.keyCode)!==-1;case"keydown":return s.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ds=!1;function k_(n,s){switch(n){case"compositionend":return Jh(s);case"keypress":return s.which!==32?null:($h=!0,Yh);case"textInput":return n=s.data,n===Yh&&$h?null:n;default:return null}}function B_(n,s){if(Ds)return n==="compositionend"||!Oc&&Kh(n,s)?(n=Hh(),Ba=Nc=pr=null,Ds=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(s.ctrlKey||s.altKey||s.metaKey)||s.ctrlKey&&s.altKey){if(s.char&&1<s.char.length)return s.char;if(s.which)return String.fromCharCode(s.which)}return null;case"compositionend":return qh&&s.locale!=="ko"?null:s.data;default:return null}}var z_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zh(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s==="input"?!!z_[n.type]:s==="textarea"}function Qh(n,s,l,f){Be(f),s=qa(s,"onChange"),0<s.length&&(l=new Lc("onChange","change",null,l,f),n.push({event:l,listeners:s}))}var Ho=null,Go=null;function V_(n){vp(n,0)}function Ga(n){var s=ks(n);if(Ae(s))return n}function H_(n,s){if(n==="change")return s}var ep=!1;if(u){var kc;if(u){var Bc="oninput"in document;if(!Bc){var tp=document.createElement("div");tp.setAttribute("oninput","return;"),Bc=typeof tp.oninput=="function"}kc=Bc}else kc=!1;ep=kc&&(!document.documentMode||9<document.documentMode)}function np(){Ho&&(Ho.detachEvent("onpropertychange",ip),Go=Ho=null)}function ip(n){if(n.propertyName==="value"&&Ga(Go)){var s=[];Qh(s,Go,n,$(n)),mn(V_,s)}}function G_(n,s,l){n==="focusin"?(np(),Ho=s,Go=l,Ho.attachEvent("onpropertychange",ip)):n==="focusout"&&np()}function W_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Ga(Go)}function X_(n,s){if(n==="click")return Ga(s)}function j_(n,s){if(n==="input"||n==="change")return Ga(s)}function q_(n,s){return n===s&&(n!==0||1/n===1/s)||n!==n&&s!==s}var mi=typeof Object.is=="function"?Object.is:q_;function Wo(n,s){if(mi(n,s))return!0;if(typeof n!="object"||n===null||typeof s!="object"||s===null)return!1;var l=Object.keys(n),f=Object.keys(s);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(s,m)||!mi(n[m],s[m]))return!1}return!0}function rp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function sp(n,s){var l=rp(n);n=0;for(var f;l;){if(l.nodeType===3){if(f=n+l.textContent.length,n<=s&&f>=s)return{node:l,offset:s-n};n=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=rp(l)}}function op(n,s){return n&&s?n===s?!0:n&&n.nodeType===3?!1:s&&s.nodeType===3?op(n,s.parentNode):"contains"in n?n.contains(s):n.compareDocumentPosition?!!(n.compareDocumentPosition(s)&16):!1:!1}function ap(){for(var n=window,s=ye();s instanceof n.HTMLIFrameElement;){try{var l=typeof s.contentWindow.location.href=="string"}catch{l=!1}if(l)n=s.contentWindow;else break;s=ye(n.document)}return s}function zc(n){var s=n&&n.nodeName&&n.nodeName.toLowerCase();return s&&(s==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||s==="textarea"||n.contentEditable==="true")}function Y_(n){var s=ap(),l=n.focusedElem,f=n.selectionRange;if(s!==l&&l&&l.ownerDocument&&op(l.ownerDocument.documentElement,l)){if(f!==null&&zc(l)){if(s=f.start,n=f.end,n===void 0&&(n=s),"selectionStart"in l)l.selectionStart=s,l.selectionEnd=Math.min(n,l.value.length);else if(n=(s=l.ownerDocument||document)&&s.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,x=Math.min(f.start,m);f=f.end===void 0?x:Math.min(f.end,m),!n.extend&&x>f&&(m=f,f=x,x=m),m=sp(l,x);var A=sp(l,f);m&&A&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(s=s.createRange(),s.setStart(m.node,m.offset),n.removeAllRanges(),x>f?(n.addRange(s),n.extend(A.node,A.offset)):(s.setEnd(A.node,A.offset),n.addRange(s)))}}for(s=[],n=l;n=n.parentNode;)n.nodeType===1&&s.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<s.length;l++)n=s[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var $_=u&&"documentMode"in document&&11>=document.documentMode,Is=null,Vc=null,Xo=null,Hc=!1;function lp(n,s,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Hc||Is==null||Is!==ye(f)||(f=Is,"selectionStart"in f&&zc(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Xo&&Wo(Xo,f)||(Xo=f,f=qa(Vc,"onSelect"),0<f.length&&(s=new Lc("onSelect","select",null,s,l),n.push({event:s,listeners:f}),s.target=Is)))}function Wa(n,s){var l={};return l[n.toLowerCase()]=s.toLowerCase(),l["Webkit"+n]="webkit"+s,l["Moz"+n]="moz"+s,l}var Us={animationend:Wa("Animation","AnimationEnd"),animationiteration:Wa("Animation","AnimationIteration"),animationstart:Wa("Animation","AnimationStart"),transitionend:Wa("Transition","TransitionEnd")},Gc={},cp={};u&&(cp=document.createElement("div").style,"AnimationEvent"in window||(delete Us.animationend.animation,delete Us.animationiteration.animation,delete Us.animationstart.animation),"TransitionEvent"in window||delete Us.transitionend.transition);function Xa(n){if(Gc[n])return Gc[n];if(!Us[n])return n;var s=Us[n],l;for(l in s)if(s.hasOwnProperty(l)&&l in cp)return Gc[n]=s[l];return n}var up=Xa("animationend"),fp=Xa("animationiteration"),dp=Xa("animationstart"),hp=Xa("transitionend"),pp=new Map,mp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function mr(n,s){pp.set(n,s),a(s,[n])}for(var Wc=0;Wc<mp.length;Wc++){var Xc=mp[Wc],K_=Xc.toLowerCase(),J_=Xc[0].toUpperCase()+Xc.slice(1);mr(K_,"on"+J_)}mr(up,"onAnimationEnd"),mr(fp,"onAnimationIteration"),mr(dp,"onAnimationStart"),mr("dblclick","onDoubleClick"),mr("focusin","onFocus"),mr("focusout","onBlur"),mr(hp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Z_=new Set("cancel close invalid load scroll toggle".split(" ").concat(jo));function gp(n,s,l){var f=n.type||"unknown-event";n.currentTarget=l,$n(f,s,void 0,n),n.currentTarget=null}function vp(n,s){s=(s&4)!==0;for(var l=0;l<n.length;l++){var f=n[l],m=f.event;f=f.listeners;e:{var x=void 0;if(s)for(var A=f.length-1;0<=A;A--){var V=f[A],j=V.instance,fe=V.currentTarget;if(V=V.listener,j!==x&&m.isPropagationStopped())break e;gp(m,V,fe),x=j}else for(A=0;A<f.length;A++){if(V=f[A],j=V.instance,fe=V.currentTarget,V=V.listener,j!==x&&m.isPropagationStopped())break e;gp(m,V,fe),x=j}}}if(Bi)throw n=pi,Bi=!1,pi=null,n}function Gt(n,s){var l=s[Qc];l===void 0&&(l=s[Qc]=new Set);var f=n+"__bubble";l.has(f)||(_p(s,n,2,!1),l.add(f))}function jc(n,s,l){var f=0;s&&(f|=4),_p(l,n,f,s)}var ja="_reactListening"+Math.random().toString(36).slice(2);function qo(n){if(!n[ja]){n[ja]=!0,r.forEach(function(l){l!=="selectionchange"&&(Z_.has(l)||jc(l,!1,n),jc(l,!0,n))});var s=n.nodeType===9?n:n.ownerDocument;s===null||s[ja]||(s[ja]=!0,jc("selectionchange",!1,s))}}function _p(n,s,l,f){switch(Vh(s)){case 1:var m=d_;break;case 4:m=h_;break;default:m=bc}l=m.bind(null,s,l,n),m=void 0,!ki||s!=="touchstart"&&s!=="touchmove"&&s!=="wheel"||(m=!0),f?m!==void 0?n.addEventListener(s,l,{capture:!0,passive:m}):n.addEventListener(s,l,!0):m!==void 0?n.addEventListener(s,l,{passive:m}):n.addEventListener(s,l,!1)}function qc(n,s,l,f,m){var x=f;if((s&1)===0&&(s&2)===0&&f!==null)e:for(;;){if(f===null)return;var A=f.tag;if(A===3||A===4){var V=f.stateNode.containerInfo;if(V===m||V.nodeType===8&&V.parentNode===m)break;if(A===4)for(A=f.return;A!==null;){var j=A.tag;if((j===3||j===4)&&(j=A.stateNode.containerInfo,j===m||j.nodeType===8&&j.parentNode===m))return;A=A.return}for(;V!==null;){if(A=Jr(V),A===null)return;if(j=A.tag,j===5||j===6){f=x=A;continue e}V=V.parentNode}}f=f.return}mn(function(){var fe=x,Te=$(l),Pe=[];e:{var Ee=pp.get(n);if(Ee!==void 0){var Ye=Lc,nt=n;switch(n){case"keypress":if(za(l)===0)break e;case"keydown":case"keyup":Ye=R_;break;case"focusin":nt="focus",Ye=Uc;break;case"focusout":nt="blur",Ye=Uc;break;case"beforeblur":case"afterblur":Ye=Uc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ye=Wh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ye=g_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ye=N_;break;case up:case fp:case dp:Ye=y_;break;case hp:Ye=D_;break;case"scroll":Ye=p_;break;case"wheel":Ye=U_;break;case"copy":case"cut":case"paste":Ye=S_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ye=jh}var rt=(s&4)!==0,tn=!rt&&n==="scroll",te=rt?Ee!==null?Ee+"Capture":null:Ee;rt=[];for(var Y=fe,oe;Y!==null;){oe=Y;var Le=oe.stateNode;if(oe.tag===5&&Le!==null&&(oe=Le,te!==null&&(Le=gn(Y,te),Le!=null&&rt.push(Yo(Y,Le,oe)))),tn)break;Y=Y.return}0<rt.length&&(Ee=new Ye(Ee,nt,null,l,Te),Pe.push({event:Ee,listeners:rt}))}}if((s&7)===0){e:{if(Ee=n==="mouseover"||n==="pointerover",Ye=n==="mouseout"||n==="pointerout",Ee&&l!==bt&&(nt=l.relatedTarget||l.fromElement)&&(Jr(nt)||nt[Vi]))break e;if((Ye||Ee)&&(Ee=Te.window===Te?Te:(Ee=Te.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,Ye?(nt=l.relatedTarget||l.toElement,Ye=fe,nt=nt?Jr(nt):null,nt!==null&&(tn=On(nt),nt!==tn||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(Ye=null,nt=fe),Ye!==nt)){if(rt=Wh,Le="onMouseLeave",te="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(rt=jh,Le="onPointerLeave",te="onPointerEnter",Y="pointer"),tn=Ye==null?Ee:ks(Ye),oe=nt==null?Ee:ks(nt),Ee=new rt(Le,Y+"leave",Ye,l,Te),Ee.target=tn,Ee.relatedTarget=oe,Le=null,Jr(Te)===fe&&(rt=new rt(te,Y+"enter",nt,l,Te),rt.target=oe,rt.relatedTarget=tn,Le=rt),tn=Le,Ye&&nt)t:{for(rt=Ye,te=nt,Y=0,oe=rt;oe;oe=Fs(oe))Y++;for(oe=0,Le=te;Le;Le=Fs(Le))oe++;for(;0<Y-oe;)rt=Fs(rt),Y--;for(;0<oe-Y;)te=Fs(te),oe--;for(;Y--;){if(rt===te||te!==null&&rt===te.alternate)break t;rt=Fs(rt),te=Fs(te)}rt=null}else rt=null;Ye!==null&&yp(Pe,Ee,Ye,rt,!1),nt!==null&&tn!==null&&yp(Pe,tn,nt,rt,!0)}}e:{if(Ee=fe?ks(fe):window,Ye=Ee.nodeName&&Ee.nodeName.toLowerCase(),Ye==="select"||Ye==="input"&&Ee.type==="file")var st=H_;else if(Zh(Ee))if(ep)st=j_;else{st=W_;var ut=G_}else(Ye=Ee.nodeName)&&Ye.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(st=X_);if(st&&(st=st(n,fe))){Qh(Pe,st,l,Te);break e}ut&&ut(n,Ee,fe),n==="focusout"&&(ut=Ee._wrapperState)&&ut.controlled&&Ee.type==="number"&&at(Ee,"number",Ee.value)}switch(ut=fe?ks(fe):window,n){case"focusin":(Zh(ut)||ut.contentEditable==="true")&&(Is=ut,Vc=fe,Xo=null);break;case"focusout":Xo=Vc=Is=null;break;case"mousedown":Hc=!0;break;case"contextmenu":case"mouseup":case"dragend":Hc=!1,lp(Pe,l,Te);break;case"selectionchange":if($_)break;case"keydown":case"keyup":lp(Pe,l,Te)}var ft;if(Oc)e:{switch(n){case"compositionstart":var pt="onCompositionStart";break e;case"compositionend":pt="onCompositionEnd";break e;case"compositionupdate":pt="onCompositionUpdate";break e}pt=void 0}else Ds?Kh(n,l)&&(pt="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(pt="onCompositionStart");pt&&(qh&&l.locale!=="ko"&&(Ds||pt!=="onCompositionStart"?pt==="onCompositionEnd"&&Ds&&(ft=Hh()):(pr=Te,Nc="value"in pr?pr.value:pr.textContent,Ds=!0)),ut=qa(fe,pt),0<ut.length&&(pt=new Xh(pt,n,null,l,Te),Pe.push({event:pt,listeners:ut}),ft?pt.data=ft:(ft=Jh(l),ft!==null&&(pt.data=ft)))),(ft=O_?k_(n,l):B_(n,l))&&(fe=qa(fe,"onBeforeInput"),0<fe.length&&(Te=new Xh("onBeforeInput","beforeinput",null,l,Te),Pe.push({event:Te,listeners:fe}),Te.data=ft))}vp(Pe,s)})}function Yo(n,s,l){return{instance:n,listener:s,currentTarget:l}}function qa(n,s){for(var l=s+"Capture",f=[];n!==null;){var m=n,x=m.stateNode;m.tag===5&&x!==null&&(m=x,x=gn(n,l),x!=null&&f.unshift(Yo(n,x,m)),x=gn(n,s),x!=null&&f.push(Yo(n,x,m))),n=n.return}return f}function Fs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function yp(n,s,l,f,m){for(var x=s._reactName,A=[];l!==null&&l!==f;){var V=l,j=V.alternate,fe=V.stateNode;if(j!==null&&j===f)break;V.tag===5&&fe!==null&&(V=fe,m?(j=gn(l,x),j!=null&&A.unshift(Yo(l,j,V))):m||(j=gn(l,x),j!=null&&A.push(Yo(l,j,V)))),l=l.return}A.length!==0&&n.push({event:s,listeners:A})}var Q_=/\r\n?/g,ey=/\u0000|\uFFFD/g;function xp(n){return(typeof n=="string"?n:""+n).replace(Q_,`
`).replace(ey,"")}function Ya(n,s,l){if(s=xp(s),xp(n)!==s&&l)throw Error(t(425))}function $a(){}var Yc=null,$c=null;function Kc(n,s){return n==="textarea"||n==="noscript"||typeof s.children=="string"||typeof s.children=="number"||typeof s.dangerouslySetInnerHTML=="object"&&s.dangerouslySetInnerHTML!==null&&s.dangerouslySetInnerHTML.__html!=null}var Jc=typeof setTimeout=="function"?setTimeout:void 0,ty=typeof clearTimeout=="function"?clearTimeout:void 0,Sp=typeof Promise=="function"?Promise:void 0,ny=typeof queueMicrotask=="function"?queueMicrotask:typeof Sp<"u"?function(n){return Sp.resolve(null).then(n).catch(iy)}:Jc;function iy(n){setTimeout(function(){throw n})}function Zc(n,s){var l=s,f=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){n.removeChild(m),ko(s);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);ko(s)}function gr(n){for(;n!=null;n=n.nextSibling){var s=n.nodeType;if(s===1||s===3)break;if(s===8){if(s=n.data,s==="$"||s==="$!"||s==="$?")break;if(s==="/$")return null}}return n}function Mp(n){n=n.previousSibling;for(var s=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(s===0)return n;s--}else l==="/$"&&s++}n=n.previousSibling}return null}var Os=Math.random().toString(36).slice(2),Pi="__reactFiber$"+Os,$o="__reactProps$"+Os,Vi="__reactContainer$"+Os,Qc="__reactEvents$"+Os,ry="__reactListeners$"+Os,sy="__reactHandles$"+Os;function Jr(n){var s=n[Pi];if(s)return s;for(var l=n.parentNode;l;){if(s=l[Vi]||l[Pi]){if(l=s.alternate,s.child!==null||l!==null&&l.child!==null)for(n=Mp(n);n!==null;){if(l=n[Pi])return l;n=Mp(n)}return s}n=l,l=n.parentNode}return null}function Ko(n){return n=n[Pi]||n[Vi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ks(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ka(n){return n[$o]||null}var eu=[],Bs=-1;function vr(n){return{current:n}}function Wt(n){0>Bs||(n.current=eu[Bs],eu[Bs]=null,Bs--)}function Ht(n,s){Bs++,eu[Bs]=n.current,n.current=s}var _r={},Mn=vr(_r),Bn=vr(!1),Zr=_r;function zs(n,s){var l=n.type.contextTypes;if(!l)return _r;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===s)return f.__reactInternalMemoizedMaskedChildContext;var m={},x;for(x in l)m[x]=s[x];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=s,n.__reactInternalMemoizedMaskedChildContext=m),m}function zn(n){return n=n.childContextTypes,n!=null}function Ja(){Wt(Bn),Wt(Mn)}function Ep(n,s,l){if(Mn.current!==_r)throw Error(t(168));Ht(Mn,s),Ht(Bn,l)}function wp(n,s,l){var f=n.stateNode;if(s=s.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in s))throw Error(t(108,pe(n)||"Unknown",m));return le({},l,f)}function Za(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||_r,Zr=Mn.current,Ht(Mn,n),Ht(Bn,Bn.current),!0}function Tp(n,s,l){var f=n.stateNode;if(!f)throw Error(t(169));l?(n=wp(n,s,Zr),f.__reactInternalMemoizedMergedChildContext=n,Wt(Bn),Wt(Mn),Ht(Mn,n)):Wt(Bn),Ht(Bn,l)}var Hi=null,Qa=!1,tu=!1;function Cp(n){Hi===null?Hi=[n]:Hi.push(n)}function oy(n){Qa=!0,Cp(n)}function yr(){if(!tu&&Hi!==null){tu=!0;var n=0,s=Nt;try{var l=Hi;for(Nt=1;n<l.length;n++){var f=l[n];do f=f(!0);while(f!==null)}Hi=null,Qa=!1}catch(m){throw Hi!==null&&(Hi=Hi.slice(n+1)),$r(be,yr),m}finally{Nt=s,tu=!1}}return null}var Vs=[],Hs=0,el=null,tl=0,si=[],oi=0,Qr=null,Gi=1,Wi="";function es(n,s){Vs[Hs++]=tl,Vs[Hs++]=el,el=n,tl=s}function Ap(n,s,l){si[oi++]=Gi,si[oi++]=Wi,si[oi++]=Qr,Qr=n;var f=Gi;n=Wi;var m=32-He(f)-1;f&=~(1<<m),l+=1;var x=32-He(s)+m;if(30<x){var A=m-m%5;x=(f&(1<<A)-1).toString(32),f>>=A,m-=A,Gi=1<<32-He(s)+m|l<<m|f,Wi=x+n}else Gi=1<<x|l<<m|f,Wi=n}function nu(n){n.return!==null&&(es(n,1),Ap(n,1,0))}function iu(n){for(;n===el;)el=Vs[--Hs],Vs[Hs]=null,tl=Vs[--Hs],Vs[Hs]=null;for(;n===Qr;)Qr=si[--oi],si[oi]=null,Wi=si[--oi],si[oi]=null,Gi=si[--oi],si[oi]=null}var Jn=null,Zn=null,jt=!1,gi=null;function Rp(n,s){var l=ui(5,null,null,0);l.elementType="DELETED",l.stateNode=s,l.return=n,s=n.deletions,s===null?(n.deletions=[l],n.flags|=16):s.push(l)}function bp(n,s){switch(n.tag){case 5:var l=n.type;return s=s.nodeType!==1||l.toLowerCase()!==s.nodeName.toLowerCase()?null:s,s!==null?(n.stateNode=s,Jn=n,Zn=gr(s.firstChild),!0):!1;case 6:return s=n.pendingProps===""||s.nodeType!==3?null:s,s!==null?(n.stateNode=s,Jn=n,Zn=null,!0):!1;case 13:return s=s.nodeType!==8?null:s,s!==null?(l=Qr!==null?{id:Gi,overflow:Wi}:null,n.memoizedState={dehydrated:s,treeContext:l,retryLane:1073741824},l=ui(18,null,null,0),l.stateNode=s,l.return=n,n.child=l,Jn=n,Zn=null,!0):!1;default:return!1}}function ru(n){return(n.mode&1)!==0&&(n.flags&128)===0}function su(n){if(jt){var s=Zn;if(s){var l=s;if(!bp(n,s)){if(ru(n))throw Error(t(418));s=gr(l.nextSibling);var f=Jn;s&&bp(n,s)?Rp(f,l):(n.flags=n.flags&-4097|2,jt=!1,Jn=n)}}else{if(ru(n))throw Error(t(418));n.flags=n.flags&-4097|2,jt=!1,Jn=n}}}function Pp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Jn=n}function nl(n){if(n!==Jn)return!1;if(!jt)return Pp(n),jt=!0,!1;var s;if((s=n.tag!==3)&&!(s=n.tag!==5)&&(s=n.type,s=s!=="head"&&s!=="body"&&!Kc(n.type,n.memoizedProps)),s&&(s=Zn)){if(ru(n))throw Np(),Error(t(418));for(;s;)Rp(n,s),s=gr(s.nextSibling)}if(Pp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,s=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(s===0){Zn=gr(n.nextSibling);break e}s--}else l!=="$"&&l!=="$!"&&l!=="$?"||s++}n=n.nextSibling}Zn=null}}else Zn=Jn?gr(n.stateNode.nextSibling):null;return!0}function Np(){for(var n=Zn;n;)n=gr(n.nextSibling)}function Gs(){Zn=Jn=null,jt=!1}function ou(n){gi===null?gi=[n]:gi.push(n)}var ay=T.ReactCurrentBatchConfig;function Jo(n,s,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,n));var m=f,x=""+n;return s!==null&&s.ref!==null&&typeof s.ref=="function"&&s.ref._stringRef===x?s.ref:(s=function(A){var V=m.refs;A===null?delete V[x]:V[x]=A},s._stringRef=x,s)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function il(n,s){throw n=Object.prototype.toString.call(s),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":n))}function Lp(n){var s=n._init;return s(n._payload)}function Dp(n){function s(te,Y){if(n){var oe=te.deletions;oe===null?(te.deletions=[Y],te.flags|=16):oe.push(Y)}}function l(te,Y){if(!n)return null;for(;Y!==null;)s(te,Y),Y=Y.sibling;return null}function f(te,Y){for(te=new Map;Y!==null;)Y.key!==null?te.set(Y.key,Y):te.set(Y.index,Y),Y=Y.sibling;return te}function m(te,Y){return te=Ar(te,Y),te.index=0,te.sibling=null,te}function x(te,Y,oe){return te.index=oe,n?(oe=te.alternate,oe!==null?(oe=oe.index,oe<Y?(te.flags|=2,Y):oe):(te.flags|=2,Y)):(te.flags|=1048576,Y)}function A(te){return n&&te.alternate===null&&(te.flags|=2),te}function V(te,Y,oe,Le){return Y===null||Y.tag!==6?(Y=Ju(oe,te.mode,Le),Y.return=te,Y):(Y=m(Y,oe),Y.return=te,Y)}function j(te,Y,oe,Le){var st=oe.type;return st===D?Te(te,Y,oe.props.children,Le,oe.key):Y!==null&&(Y.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===Q&&Lp(st)===Y.type)?(Le=m(Y,oe.props),Le.ref=Jo(te,Y,oe),Le.return=te,Le):(Le=Al(oe.type,oe.key,oe.props,null,te.mode,Le),Le.ref=Jo(te,Y,oe),Le.return=te,Le)}function fe(te,Y,oe,Le){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==oe.containerInfo||Y.stateNode.implementation!==oe.implementation?(Y=Zu(oe,te.mode,Le),Y.return=te,Y):(Y=m(Y,oe.children||[]),Y.return=te,Y)}function Te(te,Y,oe,Le,st){return Y===null||Y.tag!==7?(Y=ls(oe,te.mode,Le,st),Y.return=te,Y):(Y=m(Y,oe),Y.return=te,Y)}function Pe(te,Y,oe){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=Ju(""+Y,te.mode,oe),Y.return=te,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case B:return oe=Al(Y.type,Y.key,Y.props,null,te.mode,oe),oe.ref=Jo(te,null,Y),oe.return=te,oe;case I:return Y=Zu(Y,te.mode,oe),Y.return=te,Y;case Q:var Le=Y._init;return Pe(te,Le(Y._payload),oe)}if(Ie(Y)||se(Y))return Y=ls(Y,te.mode,oe,null),Y.return=te,Y;il(te,Y)}return null}function Ee(te,Y,oe,Le){var st=Y!==null?Y.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return st!==null?null:V(te,Y,""+oe,Le);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case B:return oe.key===st?j(te,Y,oe,Le):null;case I:return oe.key===st?fe(te,Y,oe,Le):null;case Q:return st=oe._init,Ee(te,Y,st(oe._payload),Le)}if(Ie(oe)||se(oe))return st!==null?null:Te(te,Y,oe,Le,null);il(te,oe)}return null}function Ye(te,Y,oe,Le,st){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return te=te.get(oe)||null,V(Y,te,""+Le,st);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case B:return te=te.get(Le.key===null?oe:Le.key)||null,j(Y,te,Le,st);case I:return te=te.get(Le.key===null?oe:Le.key)||null,fe(Y,te,Le,st);case Q:var ut=Le._init;return Ye(te,Y,oe,ut(Le._payload),st)}if(Ie(Le)||se(Le))return te=te.get(oe)||null,Te(Y,te,Le,st,null);il(Y,Le)}return null}function nt(te,Y,oe,Le){for(var st=null,ut=null,ft=Y,pt=Y=0,dn=null;ft!==null&&pt<oe.length;pt++){ft.index>pt?(dn=ft,ft=null):dn=ft.sibling;var Dt=Ee(te,ft,oe[pt],Le);if(Dt===null){ft===null&&(ft=dn);break}n&&ft&&Dt.alternate===null&&s(te,ft),Y=x(Dt,Y,pt),ut===null?st=Dt:ut.sibling=Dt,ut=Dt,ft=dn}if(pt===oe.length)return l(te,ft),jt&&es(te,pt),st;if(ft===null){for(;pt<oe.length;pt++)ft=Pe(te,oe[pt],Le),ft!==null&&(Y=x(ft,Y,pt),ut===null?st=ft:ut.sibling=ft,ut=ft);return jt&&es(te,pt),st}for(ft=f(te,ft);pt<oe.length;pt++)dn=Ye(ft,te,pt,oe[pt],Le),dn!==null&&(n&&dn.alternate!==null&&ft.delete(dn.key===null?pt:dn.key),Y=x(dn,Y,pt),ut===null?st=dn:ut.sibling=dn,ut=dn);return n&&ft.forEach(function(Rr){return s(te,Rr)}),jt&&es(te,pt),st}function rt(te,Y,oe,Le){var st=se(oe);if(typeof st!="function")throw Error(t(150));if(oe=st.call(oe),oe==null)throw Error(t(151));for(var ut=st=null,ft=Y,pt=Y=0,dn=null,Dt=oe.next();ft!==null&&!Dt.done;pt++,Dt=oe.next()){ft.index>pt?(dn=ft,ft=null):dn=ft.sibling;var Rr=Ee(te,ft,Dt.value,Le);if(Rr===null){ft===null&&(ft=dn);break}n&&ft&&Rr.alternate===null&&s(te,ft),Y=x(Rr,Y,pt),ut===null?st=Rr:ut.sibling=Rr,ut=Rr,ft=dn}if(Dt.done)return l(te,ft),jt&&es(te,pt),st;if(ft===null){for(;!Dt.done;pt++,Dt=oe.next())Dt=Pe(te,Dt.value,Le),Dt!==null&&(Y=x(Dt,Y,pt),ut===null?st=Dt:ut.sibling=Dt,ut=Dt);return jt&&es(te,pt),st}for(ft=f(te,ft);!Dt.done;pt++,Dt=oe.next())Dt=Ye(ft,te,pt,Dt.value,Le),Dt!==null&&(n&&Dt.alternate!==null&&ft.delete(Dt.key===null?pt:Dt.key),Y=x(Dt,Y,pt),ut===null?st=Dt:ut.sibling=Dt,ut=Dt);return n&&ft.forEach(function(zy){return s(te,zy)}),jt&&es(te,pt),st}function tn(te,Y,oe,Le){if(typeof oe=="object"&&oe!==null&&oe.type===D&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case B:e:{for(var st=oe.key,ut=Y;ut!==null;){if(ut.key===st){if(st=oe.type,st===D){if(ut.tag===7){l(te,ut.sibling),Y=m(ut,oe.props.children),Y.return=te,te=Y;break e}}else if(ut.elementType===st||typeof st=="object"&&st!==null&&st.$$typeof===Q&&Lp(st)===ut.type){l(te,ut.sibling),Y=m(ut,oe.props),Y.ref=Jo(te,ut,oe),Y.return=te,te=Y;break e}l(te,ut);break}else s(te,ut);ut=ut.sibling}oe.type===D?(Y=ls(oe.props.children,te.mode,Le,oe.key),Y.return=te,te=Y):(Le=Al(oe.type,oe.key,oe.props,null,te.mode,Le),Le.ref=Jo(te,Y,oe),Le.return=te,te=Le)}return A(te);case I:e:{for(ut=oe.key;Y!==null;){if(Y.key===ut)if(Y.tag===4&&Y.stateNode.containerInfo===oe.containerInfo&&Y.stateNode.implementation===oe.implementation){l(te,Y.sibling),Y=m(Y,oe.children||[]),Y.return=te,te=Y;break e}else{l(te,Y);break}else s(te,Y);Y=Y.sibling}Y=Zu(oe,te.mode,Le),Y.return=te,te=Y}return A(te);case Q:return ut=oe._init,tn(te,Y,ut(oe._payload),Le)}if(Ie(oe))return nt(te,Y,oe,Le);if(se(oe))return rt(te,Y,oe,Le);il(te,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,Y!==null&&Y.tag===6?(l(te,Y.sibling),Y=m(Y,oe),Y.return=te,te=Y):(l(te,Y),Y=Ju(oe,te.mode,Le),Y.return=te,te=Y),A(te)):l(te,Y)}return tn}var Ws=Dp(!0),Ip=Dp(!1),rl=vr(null),sl=null,Xs=null,au=null;function lu(){au=Xs=sl=null}function cu(n){var s=rl.current;Wt(rl),n._currentValue=s}function uu(n,s,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&s)!==s?(n.childLanes|=s,f!==null&&(f.childLanes|=s)):f!==null&&(f.childLanes&s)!==s&&(f.childLanes|=s),n===l)break;n=n.return}}function js(n,s){sl=n,au=Xs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&s)!==0&&(Vn=!0),n.firstContext=null)}function ai(n){var s=n._currentValue;if(au!==n)if(n={context:n,memoizedValue:s,next:null},Xs===null){if(sl===null)throw Error(t(308));Xs=n,sl.dependencies={lanes:0,firstContext:n}}else Xs=Xs.next=n;return s}var ts=null;function fu(n){ts===null?ts=[n]:ts.push(n)}function Up(n,s,l,f){var m=s.interleaved;return m===null?(l.next=l,fu(s)):(l.next=m.next,m.next=l),s.interleaved=l,Xi(n,f)}function Xi(n,s){n.lanes|=s;var l=n.alternate;for(l!==null&&(l.lanes|=s),l=n,n=n.return;n!==null;)n.childLanes|=s,l=n.alternate,l!==null&&(l.childLanes|=s),l=n,n=n.return;return l.tag===3?l.stateNode:null}var xr=!1;function du(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Fp(n,s){n=n.updateQueue,s.updateQueue===n&&(s.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,s){return{eventTime:n,lane:s,tag:0,payload:null,callback:null,next:null}}function Sr(n,s,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(Lt&2)!==0){var m=f.pending;return m===null?s.next=s:(s.next=m.next,m.next=s),f.pending=s,Xi(n,l)}return m=f.interleaved,m===null?(s.next=s,fu(f)):(s.next=m.next,m.next=s),f.interleaved=s,Xi(n,l)}function ol(n,s,l){if(s=s.updateQueue,s!==null&&(s=s.shared,(l&4194240)!==0)){var f=s.lanes;f&=n.pendingLanes,l|=f,s.lanes=l,Vt(n,l)}}function Op(n,s){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,x=null;if(l=l.firstBaseUpdate,l!==null){do{var A={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};x===null?m=x=A:x=x.next=A,l=l.next}while(l!==null);x===null?m=x=s:x=x.next=s}else m=x=s;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:x,shared:f.shared,effects:f.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=s:n.next=s,l.lastBaseUpdate=s}function al(n,s,l,f){var m=n.updateQueue;xr=!1;var x=m.firstBaseUpdate,A=m.lastBaseUpdate,V=m.shared.pending;if(V!==null){m.shared.pending=null;var j=V,fe=j.next;j.next=null,A===null?x=fe:A.next=fe,A=j;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,V=Te.lastBaseUpdate,V!==A&&(V===null?Te.firstBaseUpdate=fe:V.next=fe,Te.lastBaseUpdate=j))}if(x!==null){var Pe=m.baseState;A=0,Te=fe=j=null,V=x;do{var Ee=V.lane,Ye=V.eventTime;if((f&Ee)===Ee){Te!==null&&(Te=Te.next={eventTime:Ye,lane:0,tag:V.tag,payload:V.payload,callback:V.callback,next:null});e:{var nt=n,rt=V;switch(Ee=s,Ye=l,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){Pe=nt.call(Ye,Pe,Ee);break e}Pe=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,Ee=typeof nt=="function"?nt.call(Ye,Pe,Ee):nt,Ee==null)break e;Pe=le({},Pe,Ee);break e;case 2:xr=!0}}V.callback!==null&&V.lane!==0&&(n.flags|=64,Ee=m.effects,Ee===null?m.effects=[V]:Ee.push(V))}else Ye={eventTime:Ye,lane:Ee,tag:V.tag,payload:V.payload,callback:V.callback,next:null},Te===null?(fe=Te=Ye,j=Pe):Te=Te.next=Ye,A|=Ee;if(V=V.next,V===null){if(V=m.shared.pending,V===null)break;Ee=V,V=Ee.next,Ee.next=null,m.lastBaseUpdate=Ee,m.shared.pending=null}}while(!0);if(Te===null&&(j=Pe),m.baseState=j,m.firstBaseUpdate=fe,m.lastBaseUpdate=Te,s=m.shared.interleaved,s!==null){m=s;do A|=m.lane,m=m.next;while(m!==s)}else x===null&&(m.shared.lanes=0);rs|=A,n.lanes=A,n.memoizedState=Pe}}function kp(n,s,l){if(n=s.effects,s.effects=null,n!==null)for(s=0;s<n.length;s++){var f=n[s],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var Zo={},Ni=vr(Zo),Qo=vr(Zo),ea=vr(Zo);function ns(n){if(n===Zo)throw Error(t(174));return n}function hu(n,s){switch(Ht(ea,s),Ht(Qo,n),Ht(Ni,Zo),n=s.nodeType,n){case 9:case 11:s=(s=s.documentElement)?s.namespaceURI:Qe(null,"");break;default:n=n===8?s.parentNode:s,s=n.namespaceURI||null,n=n.tagName,s=Qe(s,n)}Wt(Ni),Ht(Ni,s)}function qs(){Wt(Ni),Wt(Qo),Wt(ea)}function Bp(n){ns(ea.current);var s=ns(Ni.current),l=Qe(s,n.type);s!==l&&(Ht(Qo,n),Ht(Ni,l))}function pu(n){Qo.current===n&&(Wt(Ni),Wt(Qo))}var qt=vr(0);function ll(n){for(var s=n;s!==null;){if(s.tag===13){var l=s.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return s}else if(s.tag===19&&s.memoizedProps.revealOrder!==void 0){if((s.flags&128)!==0)return s}else if(s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return null;s=s.return}s.sibling.return=s.return,s=s.sibling}return null}var mu=[];function gu(){for(var n=0;n<mu.length;n++)mu[n]._workInProgressVersionPrimary=null;mu.length=0}var cl=T.ReactCurrentDispatcher,vu=T.ReactCurrentBatchConfig,is=0,Yt=null,on=null,un=null,ul=!1,ta=!1,na=0,ly=0;function En(){throw Error(t(321))}function _u(n,s){if(s===null)return!1;for(var l=0;l<s.length&&l<n.length;l++)if(!mi(n[l],s[l]))return!1;return!0}function yu(n,s,l,f,m,x){if(is=x,Yt=s,s.memoizedState=null,s.updateQueue=null,s.lanes=0,cl.current=n===null||n.memoizedState===null?dy:hy,n=l(f,m),ta){x=0;do{if(ta=!1,na=0,25<=x)throw Error(t(301));x+=1,un=on=null,s.updateQueue=null,cl.current=py,n=l(f,m)}while(ta)}if(cl.current=hl,s=on!==null&&on.next!==null,is=0,un=on=Yt=null,ul=!1,s)throw Error(t(300));return n}function xu(){var n=na!==0;return na=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?Yt.memoizedState=un=n:un=un.next=n,un}function li(){if(on===null){var n=Yt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var s=un===null?Yt.memoizedState:un.next;if(s!==null)un=s,on=n;else{if(n===null)throw Error(t(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},un===null?Yt.memoizedState=un=n:un=un.next=n}return un}function ia(n,s){return typeof s=="function"?s(n):s}function Su(n){var s=li(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=on,m=f.baseQueue,x=l.pending;if(x!==null){if(m!==null){var A=m.next;m.next=x.next,x.next=A}f.baseQueue=m=x,l.pending=null}if(m!==null){x=m.next,f=f.baseState;var V=A=null,j=null,fe=x;do{var Te=fe.lane;if((is&Te)===Te)j!==null&&(j=j.next={lane:0,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null}),f=fe.hasEagerState?fe.eagerState:n(f,fe.action);else{var Pe={lane:Te,action:fe.action,hasEagerState:fe.hasEagerState,eagerState:fe.eagerState,next:null};j===null?(V=j=Pe,A=f):j=j.next=Pe,Yt.lanes|=Te,rs|=Te}fe=fe.next}while(fe!==null&&fe!==x);j===null?A=f:j.next=V,mi(f,s.memoizedState)||(Vn=!0),s.memoizedState=f,s.baseState=A,s.baseQueue=j,l.lastRenderedState=f}if(n=l.interleaved,n!==null){m=n;do x=m.lane,Yt.lanes|=x,rs|=x,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[s.memoizedState,l.dispatch]}function Mu(n){var s=li(),l=s.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=l.dispatch,m=l.pending,x=s.memoizedState;if(m!==null){l.pending=null;var A=m=m.next;do x=n(x,A.action),A=A.next;while(A!==m);mi(x,s.memoizedState)||(Vn=!0),s.memoizedState=x,s.baseQueue===null&&(s.baseState=x),l.lastRenderedState=x}return[x,f]}function zp(){}function Vp(n,s){var l=Yt,f=li(),m=s(),x=!mi(f.memoizedState,m);if(x&&(f.memoizedState=m,Vn=!0),f=f.queue,Eu(Wp.bind(null,l,f,n),[n]),f.getSnapshot!==s||x||un!==null&&un.memoizedState.tag&1){if(l.flags|=2048,ra(9,Gp.bind(null,l,f,m,s),void 0,null),fn===null)throw Error(t(349));(is&30)!==0||Hp(l,s,m)}return m}function Hp(n,s,l){n.flags|=16384,n={getSnapshot:s,value:l},s=Yt.updateQueue,s===null?(s={lastEffect:null,stores:null},Yt.updateQueue=s,s.stores=[n]):(l=s.stores,l===null?s.stores=[n]:l.push(n))}function Gp(n,s,l,f){s.value=l,s.getSnapshot=f,Xp(s)&&jp(n)}function Wp(n,s,l){return l(function(){Xp(s)&&jp(n)})}function Xp(n){var s=n.getSnapshot;n=n.value;try{var l=s();return!mi(n,l)}catch{return!0}}function jp(n){var s=Xi(n,1);s!==null&&xi(s,n,1,-1)}function qp(n){var s=Li();return typeof n=="function"&&(n=n()),s.memoizedState=s.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:n},s.queue=n,n=n.dispatch=fy.bind(null,Yt,n),[s.memoizedState,n]}function ra(n,s,l,f){return n={tag:n,create:s,destroy:l,deps:f,next:null},s=Yt.updateQueue,s===null?(s={lastEffect:null,stores:null},Yt.updateQueue=s,s.lastEffect=n.next=n):(l=s.lastEffect,l===null?s.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,s.lastEffect=n)),n}function Yp(){return li().memoizedState}function fl(n,s,l,f){var m=Li();Yt.flags|=n,m.memoizedState=ra(1|s,l,void 0,f===void 0?null:f)}function dl(n,s,l,f){var m=li();f=f===void 0?null:f;var x=void 0;if(on!==null){var A=on.memoizedState;if(x=A.destroy,f!==null&&_u(f,A.deps)){m.memoizedState=ra(s,l,x,f);return}}Yt.flags|=n,m.memoizedState=ra(1|s,l,x,f)}function $p(n,s){return fl(8390656,8,n,s)}function Eu(n,s){return dl(2048,8,n,s)}function Kp(n,s){return dl(4,2,n,s)}function Jp(n,s){return dl(4,4,n,s)}function Zp(n,s){if(typeof s=="function")return n=n(),s(n),function(){s(null)};if(s!=null)return n=n(),s.current=n,function(){s.current=null}}function Qp(n,s,l){return l=l!=null?l.concat([n]):null,dl(4,4,Zp.bind(null,s,n),l)}function wu(){}function em(n,s){var l=li();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&_u(s,f[1])?f[0]:(l.memoizedState=[n,s],n)}function tm(n,s){var l=li();s=s===void 0?null:s;var f=l.memoizedState;return f!==null&&s!==null&&_u(s,f[1])?f[0]:(n=n(),l.memoizedState=[n,s],n)}function nm(n,s,l){return(is&21)===0?(n.baseState&&(n.baseState=!1,Vn=!0),n.memoizedState=l):(mi(l,s)||(l=Ut(),Yt.lanes|=l,rs|=l,n.baseState=!0),s)}function cy(n,s){var l=Nt;Nt=l!==0&&4>l?l:4,n(!0);var f=vu.transition;vu.transition={};try{n(!1),s()}finally{Nt=l,vu.transition=f}}function im(){return li().memoizedState}function uy(n,s,l){var f=Tr(n);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},rm(n))sm(s,l);else if(l=Up(n,s,l,f),l!==null){var m=Ln();xi(l,n,f,m),om(l,s,f)}}function fy(n,s,l){var f=Tr(n),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(rm(n))sm(s,m);else{var x=n.alternate;if(n.lanes===0&&(x===null||x.lanes===0)&&(x=s.lastRenderedReducer,x!==null))try{var A=s.lastRenderedState,V=x(A,l);if(m.hasEagerState=!0,m.eagerState=V,mi(V,A)){var j=s.interleaved;j===null?(m.next=m,fu(s)):(m.next=j.next,j.next=m),s.interleaved=m;return}}catch{}finally{}l=Up(n,s,m,f),l!==null&&(m=Ln(),xi(l,n,f,m),om(l,s,f))}}function rm(n){var s=n.alternate;return n===Yt||s!==null&&s===Yt}function sm(n,s){ta=ul=!0;var l=n.pending;l===null?s.next=s:(s.next=l.next,l.next=s),n.pending=s}function om(n,s,l){if((l&4194240)!==0){var f=s.lanes;f&=n.pendingLanes,l|=f,s.lanes=l,Vt(n,l)}}var hl={readContext:ai,useCallback:En,useContext:En,useEffect:En,useImperativeHandle:En,useInsertionEffect:En,useLayoutEffect:En,useMemo:En,useReducer:En,useRef:En,useState:En,useDebugValue:En,useDeferredValue:En,useTransition:En,useMutableSource:En,useSyncExternalStore:En,useId:En,unstable_isNewReconciler:!1},dy={readContext:ai,useCallback:function(n,s){return Li().memoizedState=[n,s===void 0?null:s],n},useContext:ai,useEffect:$p,useImperativeHandle:function(n,s,l){return l=l!=null?l.concat([n]):null,fl(4194308,4,Zp.bind(null,s,n),l)},useLayoutEffect:function(n,s){return fl(4194308,4,n,s)},useInsertionEffect:function(n,s){return fl(4,2,n,s)},useMemo:function(n,s){var l=Li();return s=s===void 0?null:s,n=n(),l.memoizedState=[n,s],n},useReducer:function(n,s,l){var f=Li();return s=l!==void 0?l(s):s,f.memoizedState=f.baseState=s,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:s},f.queue=n,n=n.dispatch=uy.bind(null,Yt,n),[f.memoizedState,n]},useRef:function(n){var s=Li();return n={current:n},s.memoizedState=n},useState:qp,useDebugValue:wu,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=qp(!1),s=n[0];return n=cy.bind(null,n[1]),Li().memoizedState=n,[s,n]},useMutableSource:function(){},useSyncExternalStore:function(n,s,l){var f=Yt,m=Li();if(jt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=s(),fn===null)throw Error(t(349));(is&30)!==0||Hp(f,s,l)}m.memoizedState=l;var x={value:l,getSnapshot:s};return m.queue=x,$p(Wp.bind(null,f,x,n),[n]),f.flags|=2048,ra(9,Gp.bind(null,f,x,l,s),void 0,null),l},useId:function(){var n=Li(),s=fn.identifierPrefix;if(jt){var l=Wi,f=Gi;l=(f&~(1<<32-He(f)-1)).toString(32)+l,s=":"+s+"R"+l,l=na++,0<l&&(s+="H"+l.toString(32)),s+=":"}else l=ly++,s=":"+s+"r"+l.toString(32)+":";return n.memoizedState=s},unstable_isNewReconciler:!1},hy={readContext:ai,useCallback:em,useContext:ai,useEffect:Eu,useImperativeHandle:Qp,useInsertionEffect:Kp,useLayoutEffect:Jp,useMemo:tm,useReducer:Su,useRef:Yp,useState:function(){return Su(ia)},useDebugValue:wu,useDeferredValue:function(n){var s=li();return nm(s,on.memoizedState,n)},useTransition:function(){var n=Su(ia)[0],s=li().memoizedState;return[n,s]},useMutableSource:zp,useSyncExternalStore:Vp,useId:im,unstable_isNewReconciler:!1},py={readContext:ai,useCallback:em,useContext:ai,useEffect:Eu,useImperativeHandle:Qp,useInsertionEffect:Kp,useLayoutEffect:Jp,useMemo:tm,useReducer:Mu,useRef:Yp,useState:function(){return Mu(ia)},useDebugValue:wu,useDeferredValue:function(n){var s=li();return on===null?s.memoizedState=n:nm(s,on.memoizedState,n)},useTransition:function(){var n=Mu(ia)[0],s=li().memoizedState;return[n,s]},useMutableSource:zp,useSyncExternalStore:Vp,useId:im,unstable_isNewReconciler:!1};function vi(n,s){if(n&&n.defaultProps){s=le({},s),n=n.defaultProps;for(var l in n)s[l]===void 0&&(s[l]=n[l]);return s}return s}function Tu(n,s,l,f){s=n.memoizedState,l=l(f,s),l=l==null?s:le({},s,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var pl={isMounted:function(n){return(n=n._reactInternals)?On(n)===n:!1},enqueueSetState:function(n,s,l){n=n._reactInternals;var f=Ln(),m=Tr(n),x=ji(f,m);x.payload=s,l!=null&&(x.callback=l),s=Sr(n,x,m),s!==null&&(xi(s,n,m,f),ol(s,n,m))},enqueueReplaceState:function(n,s,l){n=n._reactInternals;var f=Ln(),m=Tr(n),x=ji(f,m);x.tag=1,x.payload=s,l!=null&&(x.callback=l),s=Sr(n,x,m),s!==null&&(xi(s,n,m,f),ol(s,n,m))},enqueueForceUpdate:function(n,s){n=n._reactInternals;var l=Ln(),f=Tr(n),m=ji(l,f);m.tag=2,s!=null&&(m.callback=s),s=Sr(n,m,f),s!==null&&(xi(s,n,f,l),ol(s,n,f))}};function am(n,s,l,f,m,x,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,x,A):s.prototype&&s.prototype.isPureReactComponent?!Wo(l,f)||!Wo(m,x):!0}function lm(n,s,l){var f=!1,m=_r,x=s.contextType;return typeof x=="object"&&x!==null?x=ai(x):(m=zn(s)?Zr:Mn.current,f=s.contextTypes,x=(f=f!=null)?zs(n,m):_r),s=new s(l,x),n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=pl,n.stateNode=s,s._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=x),s}function cm(n,s,l,f){n=s.state,typeof s.componentWillReceiveProps=="function"&&s.componentWillReceiveProps(l,f),typeof s.UNSAFE_componentWillReceiveProps=="function"&&s.UNSAFE_componentWillReceiveProps(l,f),s.state!==n&&pl.enqueueReplaceState(s,s.state,null)}function Cu(n,s,l,f){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},du(n);var x=s.contextType;typeof x=="object"&&x!==null?m.context=ai(x):(x=zn(s)?Zr:Mn.current,m.context=zs(n,x)),m.state=n.memoizedState,x=s.getDerivedStateFromProps,typeof x=="function"&&(Tu(n,s,x,l),m.state=n.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(s=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),s!==m.state&&pl.enqueueReplaceState(m,m.state,null),al(n,l,m,f),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Ys(n,s){try{var l="",f=s;do l+=ve(f),f=f.return;while(f);var m=l}catch(x){m=`
Error generating stack: `+x.message+`
`+x.stack}return{value:n,source:s,stack:m,digest:null}}function Au(n,s,l){return{value:n,source:null,stack:l??null,digest:s??null}}function Ru(n,s){try{console.error(s.value)}catch(l){setTimeout(function(){throw l})}}var my=typeof WeakMap=="function"?WeakMap:Map;function um(n,s,l){l=ji(-1,l),l.tag=3,l.payload={element:null};var f=s.value;return l.callback=function(){Sl||(Sl=!0,Gu=f),Ru(n,s)},l}function fm(n,s,l){l=ji(-1,l),l.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var m=s.value;l.payload=function(){return f(m)},l.callback=function(){Ru(n,s)}}var x=n.stateNode;return x!==null&&typeof x.componentDidCatch=="function"&&(l.callback=function(){Ru(n,s),typeof f!="function"&&(Er===null?Er=new Set([this]):Er.add(this));var A=s.stack;this.componentDidCatch(s.value,{componentStack:A!==null?A:""})}),l}function dm(n,s,l){var f=n.pingCache;if(f===null){f=n.pingCache=new my;var m=new Set;f.set(s,m)}else m=f.get(s),m===void 0&&(m=new Set,f.set(s,m));m.has(l)||(m.add(l),n=by.bind(null,n,s,l),s.then(n,n))}function hm(n){do{var s;if((s=n.tag===13)&&(s=n.memoizedState,s=s!==null?s.dehydrated!==null:!0),s)return n;n=n.return}while(n!==null);return null}function pm(n,s,l,f,m){return(n.mode&1)===0?(n===s?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(s=ji(-1,1),s.tag=2,Sr(l,s,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var gy=T.ReactCurrentOwner,Vn=!1;function Nn(n,s,l,f){s.child=n===null?Ip(s,null,l,f):Ws(s,n.child,l,f)}function mm(n,s,l,f,m){l=l.render;var x=s.ref;return js(s,m),f=yu(n,s,l,f,x,m),l=xu(),n!==null&&!Vn?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~m,qi(n,s,m)):(jt&&l&&nu(s),s.flags|=1,Nn(n,s,f,m),s.child)}function gm(n,s,l,f,m){if(n===null){var x=l.type;return typeof x=="function"&&!Ku(x)&&x.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(s.tag=15,s.type=x,vm(n,s,x,f,m)):(n=Al(l.type,null,f,s,s.mode,m),n.ref=s.ref,n.return=s,s.child=n)}if(x=n.child,(n.lanes&m)===0){var A=x.memoizedProps;if(l=l.compare,l=l!==null?l:Wo,l(A,f)&&n.ref===s.ref)return qi(n,s,m)}return s.flags|=1,n=Ar(x,f),n.ref=s.ref,n.return=s,s.child=n}function vm(n,s,l,f,m){if(n!==null){var x=n.memoizedProps;if(Wo(x,f)&&n.ref===s.ref)if(Vn=!1,s.pendingProps=f=x,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Vn=!0);else return s.lanes=n.lanes,qi(n,s,m)}return bu(n,s,l,f,m)}function _m(n,s,l){var f=s.pendingProps,m=f.children,x=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((s.mode&1)===0)s.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(Ks,Qn),Qn|=l;else{if((l&1073741824)===0)return n=x!==null?x.baseLanes|l:l,s.lanes=s.childLanes=1073741824,s.memoizedState={baseLanes:n,cachePool:null,transitions:null},s.updateQueue=null,Ht(Ks,Qn),Qn|=n,null;s.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=x!==null?x.baseLanes:l,Ht(Ks,Qn),Qn|=f}else x!==null?(f=x.baseLanes|l,s.memoizedState=null):f=l,Ht(Ks,Qn),Qn|=f;return Nn(n,s,m,l),s.child}function ym(n,s){var l=s.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(s.flags|=512,s.flags|=2097152)}function bu(n,s,l,f,m){var x=zn(l)?Zr:Mn.current;return x=zs(s,x),js(s,m),l=yu(n,s,l,f,x,m),f=xu(),n!==null&&!Vn?(s.updateQueue=n.updateQueue,s.flags&=-2053,n.lanes&=~m,qi(n,s,m)):(jt&&f&&nu(s),s.flags|=1,Nn(n,s,l,m),s.child)}function xm(n,s,l,f,m){if(zn(l)){var x=!0;Za(s)}else x=!1;if(js(s,m),s.stateNode===null)gl(n,s),lm(s,l,f),Cu(s,l,f,m),f=!0;else if(n===null){var A=s.stateNode,V=s.memoizedProps;A.props=V;var j=A.context,fe=l.contextType;typeof fe=="object"&&fe!==null?fe=ai(fe):(fe=zn(l)?Zr:Mn.current,fe=zs(s,fe));var Te=l.getDerivedStateFromProps,Pe=typeof Te=="function"||typeof A.getSnapshotBeforeUpdate=="function";Pe||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(V!==f||j!==fe)&&cm(s,A,f,fe),xr=!1;var Ee=s.memoizedState;A.state=Ee,al(s,f,A,m),j=s.memoizedState,V!==f||Ee!==j||Bn.current||xr?(typeof Te=="function"&&(Tu(s,l,Te,f),j=s.memoizedState),(V=xr||am(s,l,V,f,Ee,j,fe))?(Pe||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(s.flags|=4194308)):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),s.memoizedProps=f,s.memoizedState=j),A.props=f,A.state=j,A.context=fe,f=V):(typeof A.componentDidMount=="function"&&(s.flags|=4194308),f=!1)}else{A=s.stateNode,Fp(n,s),V=s.memoizedProps,fe=s.type===s.elementType?V:vi(s.type,V),A.props=fe,Pe=s.pendingProps,Ee=A.context,j=l.contextType,typeof j=="object"&&j!==null?j=ai(j):(j=zn(l)?Zr:Mn.current,j=zs(s,j));var Ye=l.getDerivedStateFromProps;(Te=typeof Ye=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(V!==Pe||Ee!==j)&&cm(s,A,f,j),xr=!1,Ee=s.memoizedState,A.state=Ee,al(s,f,A,m);var nt=s.memoizedState;V!==Pe||Ee!==nt||Bn.current||xr?(typeof Ye=="function"&&(Tu(s,l,Ye,f),nt=s.memoizedState),(fe=xr||am(s,l,fe,f,Ee,nt,j)||!1)?(Te||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(f,nt,j),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(f,nt,j)),typeof A.componentDidUpdate=="function"&&(s.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(s.flags|=1024)):(typeof A.componentDidUpdate!="function"||V===n.memoizedProps&&Ee===n.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||V===n.memoizedProps&&Ee===n.memoizedState||(s.flags|=1024),s.memoizedProps=f,s.memoizedState=nt),A.props=f,A.state=nt,A.context=j,f=fe):(typeof A.componentDidUpdate!="function"||V===n.memoizedProps&&Ee===n.memoizedState||(s.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||V===n.memoizedProps&&Ee===n.memoizedState||(s.flags|=1024),f=!1)}return Pu(n,s,l,f,x,m)}function Pu(n,s,l,f,m,x){ym(n,s);var A=(s.flags&128)!==0;if(!f&&!A)return m&&Tp(s,l,!1),qi(n,s,x);f=s.stateNode,gy.current=s;var V=A&&typeof l.getDerivedStateFromError!="function"?null:f.render();return s.flags|=1,n!==null&&A?(s.child=Ws(s,n.child,null,x),s.child=Ws(s,null,V,x)):Nn(n,s,V,x),s.memoizedState=f.state,m&&Tp(s,l,!0),s.child}function Sm(n){var s=n.stateNode;s.pendingContext?Ep(n,s.pendingContext,s.pendingContext!==s.context):s.context&&Ep(n,s.context,!1),hu(n,s.containerInfo)}function Mm(n,s,l,f,m){return Gs(),ou(m),s.flags|=256,Nn(n,s,l,f),s.child}var Nu={dehydrated:null,treeContext:null,retryLane:0};function Lu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Em(n,s,l){var f=s.pendingProps,m=qt.current,x=!1,A=(s.flags&128)!==0,V;if((V=A)||(V=n!==null&&n.memoizedState===null?!1:(m&2)!==0),V?(x=!0,s.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ht(qt,m&1),n===null)return su(s),n=s.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((s.mode&1)===0?s.lanes=1:n.data==="$!"?s.lanes=8:s.lanes=1073741824,null):(A=f.children,n=f.fallback,x?(f=s.mode,x=s.child,A={mode:"hidden",children:A},(f&1)===0&&x!==null?(x.childLanes=0,x.pendingProps=A):x=Rl(A,f,0,null),n=ls(n,f,l,null),x.return=s,n.return=s,x.sibling=n,s.child=x,s.child.memoizedState=Lu(l),s.memoizedState=Nu,n):Du(s,A));if(m=n.memoizedState,m!==null&&(V=m.dehydrated,V!==null))return vy(n,s,A,f,V,m,l);if(x){x=f.fallback,A=s.mode,m=n.child,V=m.sibling;var j={mode:"hidden",children:f.children};return(A&1)===0&&s.child!==m?(f=s.child,f.childLanes=0,f.pendingProps=j,s.deletions=null):(f=Ar(m,j),f.subtreeFlags=m.subtreeFlags&14680064),V!==null?x=Ar(V,x):(x=ls(x,A,l,null),x.flags|=2),x.return=s,f.return=s,f.sibling=x,s.child=f,f=x,x=s.child,A=n.child.memoizedState,A=A===null?Lu(l):{baseLanes:A.baseLanes|l,cachePool:null,transitions:A.transitions},x.memoizedState=A,x.childLanes=n.childLanes&~l,s.memoizedState=Nu,f}return x=n.child,n=x.sibling,f=Ar(x,{mode:"visible",children:f.children}),(s.mode&1)===0&&(f.lanes=l),f.return=s,f.sibling=null,n!==null&&(l=s.deletions,l===null?(s.deletions=[n],s.flags|=16):l.push(n)),s.child=f,s.memoizedState=null,f}function Du(n,s){return s=Rl({mode:"visible",children:s},n.mode,0,null),s.return=n,n.child=s}function ml(n,s,l,f){return f!==null&&ou(f),Ws(s,n.child,null,l),n=Du(s,s.pendingProps.children),n.flags|=2,s.memoizedState=null,n}function vy(n,s,l,f,m,x,A){if(l)return s.flags&256?(s.flags&=-257,f=Au(Error(t(422))),ml(n,s,A,f)):s.memoizedState!==null?(s.child=n.child,s.flags|=128,null):(x=f.fallback,m=s.mode,f=Rl({mode:"visible",children:f.children},m,0,null),x=ls(x,m,A,null),x.flags|=2,f.return=s,x.return=s,f.sibling=x,s.child=f,(s.mode&1)!==0&&Ws(s,n.child,null,A),s.child.memoizedState=Lu(A),s.memoizedState=Nu,x);if((s.mode&1)===0)return ml(n,s,A,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var V=f.dgst;return f=V,x=Error(t(419)),f=Au(x,f,void 0),ml(n,s,A,f)}if(V=(A&n.childLanes)!==0,Vn||V){if(f=fn,f!==null){switch(A&-A){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|A))!==0?0:m,m!==0&&m!==x.retryLane&&(x.retryLane=m,Xi(n,m),xi(f,n,m,-1))}return $u(),f=Au(Error(t(421))),ml(n,s,A,f)}return m.data==="$?"?(s.flags|=128,s.child=n.child,s=Py.bind(null,n),m._reactRetry=s,null):(n=x.treeContext,Zn=gr(m.nextSibling),Jn=s,jt=!0,gi=null,n!==null&&(si[oi++]=Gi,si[oi++]=Wi,si[oi++]=Qr,Gi=n.id,Wi=n.overflow,Qr=s),s=Du(s,f.children),s.flags|=4096,s)}function wm(n,s,l){n.lanes|=s;var f=n.alternate;f!==null&&(f.lanes|=s),uu(n.return,s,l)}function Iu(n,s,l,f,m){var x=n.memoizedState;x===null?n.memoizedState={isBackwards:s,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(x.isBackwards=s,x.rendering=null,x.renderingStartTime=0,x.last=f,x.tail=l,x.tailMode=m)}function Tm(n,s,l){var f=s.pendingProps,m=f.revealOrder,x=f.tail;if(Nn(n,s,f.children,l),f=qt.current,(f&2)!==0)f=f&1|2,s.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=s.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&wm(n,l,s);else if(n.tag===19)wm(n,l,s);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===s)break e;for(;n.sibling===null;){if(n.return===null||n.return===s)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(Ht(qt,f),(s.mode&1)===0)s.memoizedState=null;else switch(m){case"forwards":for(l=s.child,m=null;l!==null;)n=l.alternate,n!==null&&ll(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=s.child,s.child=null):(m=l.sibling,l.sibling=null),Iu(s,!1,m,l,x);break;case"backwards":for(l=null,m=s.child,s.child=null;m!==null;){if(n=m.alternate,n!==null&&ll(n)===null){s.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}Iu(s,!0,l,null,x);break;case"together":Iu(s,!1,null,null,void 0);break;default:s.memoizedState=null}return s.child}function gl(n,s){(s.mode&1)===0&&n!==null&&(n.alternate=null,s.alternate=null,s.flags|=2)}function qi(n,s,l){if(n!==null&&(s.dependencies=n.dependencies),rs|=s.lanes,(l&s.childLanes)===0)return null;if(n!==null&&s.child!==n.child)throw Error(t(153));if(s.child!==null){for(n=s.child,l=Ar(n,n.pendingProps),s.child=l,l.return=s;n.sibling!==null;)n=n.sibling,l=l.sibling=Ar(n,n.pendingProps),l.return=s;l.sibling=null}return s.child}function _y(n,s,l){switch(s.tag){case 3:Sm(s),Gs();break;case 5:Bp(s);break;case 1:zn(s.type)&&Za(s);break;case 4:hu(s,s.stateNode.containerInfo);break;case 10:var f=s.type._context,m=s.memoizedProps.value;Ht(rl,f._currentValue),f._currentValue=m;break;case 13:if(f=s.memoizedState,f!==null)return f.dehydrated!==null?(Ht(qt,qt.current&1),s.flags|=128,null):(l&s.child.childLanes)!==0?Em(n,s,l):(Ht(qt,qt.current&1),n=qi(n,s,l),n!==null?n.sibling:null);Ht(qt,qt.current&1);break;case 19:if(f=(l&s.childLanes)!==0,(n.flags&128)!==0){if(f)return Tm(n,s,l);s.flags|=128}if(m=s.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ht(qt,qt.current),f)break;return null;case 22:case 23:return s.lanes=0,_m(n,s,l)}return qi(n,s,l)}var Cm,Uu,Am,Rm;Cm=function(n,s){for(var l=s.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===s)break;for(;l.sibling===null;){if(l.return===null||l.return===s)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},Uu=function(){},Am=function(n,s,l,f){var m=n.memoizedProps;if(m!==f){n=s.stateNode,ns(Ni.current);var x=null;switch(l){case"input":m=O(n,m),f=O(n,f),x=[];break;case"select":m=le({},m,{value:void 0}),f=le({},f,{value:void 0}),x=[];break;case"textarea":m=P(n,m),f=P(n,f),x=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=$a)}vt(l,f);var A;l=null;for(fe in m)if(!f.hasOwnProperty(fe)&&m.hasOwnProperty(fe)&&m[fe]!=null)if(fe==="style"){var V=m[fe];for(A in V)V.hasOwnProperty(A)&&(l||(l={}),l[A]="")}else fe!=="dangerouslySetInnerHTML"&&fe!=="children"&&fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&fe!=="autoFocus"&&(o.hasOwnProperty(fe)?x||(x=[]):(x=x||[]).push(fe,null));for(fe in f){var j=f[fe];if(V=m!=null?m[fe]:void 0,f.hasOwnProperty(fe)&&j!==V&&(j!=null||V!=null))if(fe==="style")if(V){for(A in V)!V.hasOwnProperty(A)||j&&j.hasOwnProperty(A)||(l||(l={}),l[A]="");for(A in j)j.hasOwnProperty(A)&&V[A]!==j[A]&&(l||(l={}),l[A]=j[A])}else l||(x||(x=[]),x.push(fe,l)),l=j;else fe==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,V=V?V.__html:void 0,j!=null&&V!==j&&(x=x||[]).push(fe,j)):fe==="children"?typeof j!="string"&&typeof j!="number"||(x=x||[]).push(fe,""+j):fe!=="suppressContentEditableWarning"&&fe!=="suppressHydrationWarning"&&(o.hasOwnProperty(fe)?(j!=null&&fe==="onScroll"&&Gt("scroll",n),x||V===j||(x=[])):(x=x||[]).push(fe,j))}l&&(x=x||[]).push("style",l);var fe=x;(s.updateQueue=fe)&&(s.flags|=4)}},Rm=function(n,s,l,f){l!==f&&(s.flags|=4)};function sa(n,s){if(!jt)switch(n.tailMode){case"hidden":s=n.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?s||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function wn(n){var s=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(s)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=f,n.childLanes=l,s}function yy(n,s,l){var f=s.pendingProps;switch(iu(s),s.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return wn(s),null;case 1:return zn(s.type)&&Ja(),wn(s),null;case 3:return f=s.stateNode,qs(),Wt(Bn),Wt(Mn),gu(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(nl(s)?s.flags|=4:n===null||n.memoizedState.isDehydrated&&(s.flags&256)===0||(s.flags|=1024,gi!==null&&(ju(gi),gi=null))),Uu(n,s),wn(s),null;case 5:pu(s);var m=ns(ea.current);if(l=s.type,n!==null&&s.stateNode!=null)Am(n,s,l,f,m),n.ref!==s.ref&&(s.flags|=512,s.flags|=2097152);else{if(!f){if(s.stateNode===null)throw Error(t(166));return wn(s),null}if(n=ns(Ni.current),nl(s)){f=s.stateNode,l=s.type;var x=s.memoizedProps;switch(f[Pi]=s,f[$o]=x,n=(s.mode&1)!==0,l){case"dialog":Gt("cancel",f),Gt("close",f);break;case"iframe":case"object":case"embed":Gt("load",f);break;case"video":case"audio":for(m=0;m<jo.length;m++)Gt(jo[m],f);break;case"source":Gt("error",f);break;case"img":case"image":case"link":Gt("error",f),Gt("load",f);break;case"details":Gt("toggle",f);break;case"input":Je(f,x),Gt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!x.multiple},Gt("invalid",f);break;case"textarea":re(f,x),Gt("invalid",f)}vt(l,x),m=null;for(var A in x)if(x.hasOwnProperty(A)){var V=x[A];A==="children"?typeof V=="string"?f.textContent!==V&&(x.suppressHydrationWarning!==!0&&Ya(f.textContent,V,n),m=["children",V]):typeof V=="number"&&f.textContent!==""+V&&(x.suppressHydrationWarning!==!0&&Ya(f.textContent,V,n),m=["children",""+V]):o.hasOwnProperty(A)&&V!=null&&A==="onScroll"&&Gt("scroll",f)}switch(l){case"input":_t(f),Ne(f,x,!0);break;case"textarea":_t(f),xe(f);break;case"select":case"option":break;default:typeof x.onClick=="function"&&(f.onclick=$a)}f=m,s.updateQueue=f,f!==null&&(s.flags|=4)}else{A=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=he(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=A.createElement(l,{is:f.is}):(n=A.createElement(l),l==="select"&&(A=n,f.multiple?A.multiple=!0:f.size&&(A.size=f.size))):n=A.createElementNS(n,l),n[Pi]=s,n[$o]=f,Cm(n,s,!1,!1),s.stateNode=n;e:{switch(A=ht(l,f),l){case"dialog":Gt("cancel",n),Gt("close",n),m=f;break;case"iframe":case"object":case"embed":Gt("load",n),m=f;break;case"video":case"audio":for(m=0;m<jo.length;m++)Gt(jo[m],n);m=f;break;case"source":Gt("error",n),m=f;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),m=f;break;case"details":Gt("toggle",n),m=f;break;case"input":Je(n,f),m=O(n,f),Gt("invalid",n);break;case"option":m=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},m=le({},f,{value:void 0}),Gt("invalid",n);break;case"textarea":re(n,f),m=P(n,f),Gt("invalid",n);break;default:m=f}vt(l,m),V=m;for(x in V)if(V.hasOwnProperty(x)){var j=V[x];x==="style"?tt(n,j):x==="dangerouslySetInnerHTML"?(j=j?j.__html:void 0,j!=null&&We(n,j)):x==="children"?typeof j=="string"?(l!=="textarea"||j!=="")&&mt(n,j):typeof j=="number"&&mt(n,""+j):x!=="suppressContentEditableWarning"&&x!=="suppressHydrationWarning"&&x!=="autoFocus"&&(o.hasOwnProperty(x)?j!=null&&x==="onScroll"&&Gt("scroll",n):j!=null&&R(n,x,j,A))}switch(l){case"input":_t(n),Ne(n,f,!1);break;case"textarea":_t(n),xe(n);break;case"option":f.value!=null&&n.setAttribute("value",""+Ce(f.value));break;case"select":n.multiple=!!f.multiple,x=f.value,x!=null?U(n,!!f.multiple,x,!1):f.defaultValue!=null&&U(n,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=$a)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(s.flags|=4)}s.ref!==null&&(s.flags|=512,s.flags|=2097152)}return wn(s),null;case 6:if(n&&s.stateNode!=null)Rm(n,s,n.memoizedProps,f);else{if(typeof f!="string"&&s.stateNode===null)throw Error(t(166));if(l=ns(ea.current),ns(Ni.current),nl(s)){if(f=s.stateNode,l=s.memoizedProps,f[Pi]=s,(x=f.nodeValue!==l)&&(n=Jn,n!==null))switch(n.tag){case 3:Ya(f.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ya(f.nodeValue,l,(n.mode&1)!==0)}x&&(s.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[Pi]=s,s.stateNode=f}return wn(s),null;case 13:if(Wt(qt),f=s.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(jt&&Zn!==null&&(s.mode&1)!==0&&(s.flags&128)===0)Np(),Gs(),s.flags|=98560,x=!1;else if(x=nl(s),f!==null&&f.dehydrated!==null){if(n===null){if(!x)throw Error(t(318));if(x=s.memoizedState,x=x!==null?x.dehydrated:null,!x)throw Error(t(317));x[Pi]=s}else Gs(),(s.flags&128)===0&&(s.memoizedState=null),s.flags|=4;wn(s),x=!1}else gi!==null&&(ju(gi),gi=null),x=!0;if(!x)return s.flags&65536?s:null}return(s.flags&128)!==0?(s.lanes=l,s):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(s.child.flags|=8192,(s.mode&1)!==0&&(n===null||(qt.current&1)!==0?an===0&&(an=3):$u())),s.updateQueue!==null&&(s.flags|=4),wn(s),null);case 4:return qs(),Uu(n,s),n===null&&qo(s.stateNode.containerInfo),wn(s),null;case 10:return cu(s.type._context),wn(s),null;case 17:return zn(s.type)&&Ja(),wn(s),null;case 19:if(Wt(qt),x=s.memoizedState,x===null)return wn(s),null;if(f=(s.flags&128)!==0,A=x.rendering,A===null)if(f)sa(x,!1);else{if(an!==0||n!==null&&(n.flags&128)!==0)for(n=s.child;n!==null;){if(A=ll(n),A!==null){for(s.flags|=128,sa(x,!1),f=A.updateQueue,f!==null&&(s.updateQueue=f,s.flags|=4),s.subtreeFlags=0,f=l,l=s.child;l!==null;)x=l,n=f,x.flags&=14680066,A=x.alternate,A===null?(x.childLanes=0,x.lanes=n,x.child=null,x.subtreeFlags=0,x.memoizedProps=null,x.memoizedState=null,x.updateQueue=null,x.dependencies=null,x.stateNode=null):(x.childLanes=A.childLanes,x.lanes=A.lanes,x.child=A.child,x.subtreeFlags=0,x.deletions=null,x.memoizedProps=A.memoizedProps,x.memoizedState=A.memoizedState,x.updateQueue=A.updateQueue,x.type=A.type,n=A.dependencies,x.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ht(qt,qt.current&1|2),s.child}n=n.sibling}x.tail!==null&&ee()>Js&&(s.flags|=128,f=!0,sa(x,!1),s.lanes=4194304)}else{if(!f)if(n=ll(A),n!==null){if(s.flags|=128,f=!0,l=n.updateQueue,l!==null&&(s.updateQueue=l,s.flags|=4),sa(x,!0),x.tail===null&&x.tailMode==="hidden"&&!A.alternate&&!jt)return wn(s),null}else 2*ee()-x.renderingStartTime>Js&&l!==1073741824&&(s.flags|=128,f=!0,sa(x,!1),s.lanes=4194304);x.isBackwards?(A.sibling=s.child,s.child=A):(l=x.last,l!==null?l.sibling=A:s.child=A,x.last=A)}return x.tail!==null?(s=x.tail,x.rendering=s,x.tail=s.sibling,x.renderingStartTime=ee(),s.sibling=null,l=qt.current,Ht(qt,f?l&1|2:l&1),s):(wn(s),null);case 22:case 23:return Yu(),f=s.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(s.flags|=8192),f&&(s.mode&1)!==0?(Qn&1073741824)!==0&&(wn(s),s.subtreeFlags&6&&(s.flags|=8192)):wn(s),null;case 24:return null;case 25:return null}throw Error(t(156,s.tag))}function xy(n,s){switch(iu(s),s.tag){case 1:return zn(s.type)&&Ja(),n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 3:return qs(),Wt(Bn),Wt(Mn),gu(),n=s.flags,(n&65536)!==0&&(n&128)===0?(s.flags=n&-65537|128,s):null;case 5:return pu(s),null;case 13:if(Wt(qt),n=s.memoizedState,n!==null&&n.dehydrated!==null){if(s.alternate===null)throw Error(t(340));Gs()}return n=s.flags,n&65536?(s.flags=n&-65537|128,s):null;case 19:return Wt(qt),null;case 4:return qs(),null;case 10:return cu(s.type._context),null;case 22:case 23:return Yu(),null;case 24:return null;default:return null}}var vl=!1,Tn=!1,Sy=typeof WeakSet=="function"?WeakSet:Set,et=null;function $s(n,s){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){Jt(n,s,f)}else l.current=null}function Fu(n,s,l){try{l()}catch(f){Jt(n,s,f)}}var bm=!1;function My(n,s){if(Yc=Oa,n=ap(),zc(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,x=f.focusNode;f=f.focusOffset;try{l.nodeType,x.nodeType}catch{l=null;break e}var A=0,V=-1,j=-1,fe=0,Te=0,Pe=n,Ee=null;t:for(;;){for(var Ye;Pe!==l||m!==0&&Pe.nodeType!==3||(V=A+m),Pe!==x||f!==0&&Pe.nodeType!==3||(j=A+f),Pe.nodeType===3&&(A+=Pe.nodeValue.length),(Ye=Pe.firstChild)!==null;)Ee=Pe,Pe=Ye;for(;;){if(Pe===n)break t;if(Ee===l&&++fe===m&&(V=A),Ee===x&&++Te===f&&(j=A),(Ye=Pe.nextSibling)!==null)break;Pe=Ee,Ee=Pe.parentNode}Pe=Ye}l=V===-1||j===-1?null:{start:V,end:j}}else l=null}l=l||{start:0,end:0}}else l=null;for($c={focusedElem:n,selectionRange:l},Oa=!1,et=s;et!==null;)if(s=et,n=s.child,(s.subtreeFlags&1028)!==0&&n!==null)n.return=s,et=n;else for(;et!==null;){s=et;try{var nt=s.alternate;if((s.flags&1024)!==0)switch(s.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,tn=nt.memoizedState,te=s.stateNode,Y=te.getSnapshotBeforeUpdate(s.elementType===s.type?rt:vi(s.type,rt),tn);te.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var oe=s.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){Jt(s,s.return,Le)}if(n=s.sibling,n!==null){n.return=s.return,et=n;break}et=s.return}return nt=bm,bm=!1,nt}function oa(n,s,l){var f=s.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&n)===n){var x=m.destroy;m.destroy=void 0,x!==void 0&&Fu(s,l,x)}m=m.next}while(m!==f)}}function _l(n,s){if(s=s.updateQueue,s=s!==null?s.lastEffect:null,s!==null){var l=s=s.next;do{if((l.tag&n)===n){var f=l.create;l.destroy=f()}l=l.next}while(l!==s)}}function Ou(n){var s=n.ref;if(s!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof s=="function"?s(n):s.current=n}}function Pm(n){var s=n.alternate;s!==null&&(n.alternate=null,Pm(s)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(s=n.stateNode,s!==null&&(delete s[Pi],delete s[$o],delete s[Qc],delete s[ry],delete s[sy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Nm(n){return n.tag===5||n.tag===3||n.tag===4}function Lm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Nm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ku(n,s,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,s?l.nodeType===8?l.parentNode.insertBefore(n,s):l.insertBefore(n,s):(l.nodeType===8?(s=l.parentNode,s.insertBefore(n,l)):(s=l,s.appendChild(n)),l=l._reactRootContainer,l!=null||s.onclick!==null||(s.onclick=$a));else if(f!==4&&(n=n.child,n!==null))for(ku(n,s,l),n=n.sibling;n!==null;)ku(n,s,l),n=n.sibling}function Bu(n,s,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,s?l.insertBefore(n,s):l.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(Bu(n,s,l),n=n.sibling;n!==null;)Bu(n,s,l),n=n.sibling}var yn=null,_i=!1;function Mr(n,s,l){for(l=l.child;l!==null;)Dm(n,s,l),l=l.sibling}function Dm(n,s,l){if(Se&&typeof Se.onCommitFiberUnmount=="function")try{Se.onCommitFiberUnmount(ue,l)}catch{}switch(l.tag){case 5:Tn||$s(l,s);case 6:var f=yn,m=_i;yn=null,Mr(n,s,l),yn=f,_i=m,yn!==null&&(_i?(n=yn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):yn.removeChild(l.stateNode));break;case 18:yn!==null&&(_i?(n=yn,l=l.stateNode,n.nodeType===8?Zc(n.parentNode,l):n.nodeType===1&&Zc(n,l),ko(n)):Zc(yn,l.stateNode));break;case 4:f=yn,m=_i,yn=l.stateNode.containerInfo,_i=!0,Mr(n,s,l),yn=f,_i=m;break;case 0:case 11:case 14:case 15:if(!Tn&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var x=m,A=x.destroy;x=x.tag,A!==void 0&&((x&2)!==0||(x&4)!==0)&&Fu(l,s,A),m=m.next}while(m!==f)}Mr(n,s,l);break;case 1:if(!Tn&&($s(l,s),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(V){Jt(l,s,V)}Mr(n,s,l);break;case 21:Mr(n,s,l);break;case 22:l.mode&1?(Tn=(f=Tn)||l.memoizedState!==null,Mr(n,s,l),Tn=f):Mr(n,s,l);break;default:Mr(n,s,l)}}function Im(n){var s=n.updateQueue;if(s!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new Sy),s.forEach(function(f){var m=Ny.bind(null,n,f);l.has(f)||(l.add(f),f.then(m,m))})}}function yi(n,s){var l=s.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var x=n,A=s,V=A;e:for(;V!==null;){switch(V.tag){case 5:yn=V.stateNode,_i=!1;break e;case 3:yn=V.stateNode.containerInfo,_i=!0;break e;case 4:yn=V.stateNode.containerInfo,_i=!0;break e}V=V.return}if(yn===null)throw Error(t(160));Dm(x,A,m),yn=null,_i=!1;var j=m.alternate;j!==null&&(j.return=null),m.return=null}catch(fe){Jt(m,s,fe)}}if(s.subtreeFlags&12854)for(s=s.child;s!==null;)Um(s,n),s=s.sibling}function Um(n,s){var l=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(yi(s,n),Di(n),f&4){try{oa(3,n,n.return),_l(3,n)}catch(rt){Jt(n,n.return,rt)}try{oa(5,n,n.return)}catch(rt){Jt(n,n.return,rt)}}break;case 1:yi(s,n),Di(n),f&512&&l!==null&&$s(l,l.return);break;case 5:if(yi(s,n),Di(n),f&512&&l!==null&&$s(l,l.return),n.flags&32){var m=n.stateNode;try{mt(m,"")}catch(rt){Jt(n,n.return,rt)}}if(f&4&&(m=n.stateNode,m!=null)){var x=n.memoizedProps,A=l!==null?l.memoizedProps:x,V=n.type,j=n.updateQueue;if(n.updateQueue=null,j!==null)try{V==="input"&&x.type==="radio"&&x.name!=null&&we(m,x),ht(V,A);var fe=ht(V,x);for(A=0;A<j.length;A+=2){var Te=j[A],Pe=j[A+1];Te==="style"?tt(m,Pe):Te==="dangerouslySetInnerHTML"?We(m,Pe):Te==="children"?mt(m,Pe):R(m,Te,Pe,fe)}switch(V){case"input":je(m,x);break;case"textarea":me(m,x);break;case"select":var Ee=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!x.multiple;var Ye=x.value;Ye!=null?U(m,!!x.multiple,Ye,!1):Ee!==!!x.multiple&&(x.defaultValue!=null?U(m,!!x.multiple,x.defaultValue,!0):U(m,!!x.multiple,x.multiple?[]:"",!1))}m[$o]=x}catch(rt){Jt(n,n.return,rt)}}break;case 6:if(yi(s,n),Di(n),f&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,x=n.memoizedProps;try{m.nodeValue=x}catch(rt){Jt(n,n.return,rt)}}break;case 3:if(yi(s,n),Di(n),f&4&&l!==null&&l.memoizedState.isDehydrated)try{ko(s.containerInfo)}catch(rt){Jt(n,n.return,rt)}break;case 4:yi(s,n),Di(n);break;case 13:yi(s,n),Di(n),m=n.child,m.flags&8192&&(x=m.memoizedState!==null,m.stateNode.isHidden=x,!x||m.alternate!==null&&m.alternate.memoizedState!==null||(Hu=ee())),f&4&&Im(n);break;case 22:if(Te=l!==null&&l.memoizedState!==null,n.mode&1?(Tn=(fe=Tn)||Te,yi(s,n),Tn=fe):yi(s,n),Di(n),f&8192){if(fe=n.memoizedState!==null,(n.stateNode.isHidden=fe)&&!Te&&(n.mode&1)!==0)for(et=n,Te=n.child;Te!==null;){for(Pe=et=Te;et!==null;){switch(Ee=et,Ye=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:oa(4,Ee,Ee.return);break;case 1:$s(Ee,Ee.return);var nt=Ee.stateNode;if(typeof nt.componentWillUnmount=="function"){f=Ee,l=Ee.return;try{s=f,nt.props=s.memoizedProps,nt.state=s.memoizedState,nt.componentWillUnmount()}catch(rt){Jt(f,l,rt)}}break;case 5:$s(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){km(Pe);continue}}Ye!==null?(Ye.return=Ee,et=Ye):km(Pe)}Te=Te.sibling}e:for(Te=null,Pe=n;;){if(Pe.tag===5){if(Te===null){Te=Pe;try{m=Pe.stateNode,fe?(x=m.style,typeof x.setProperty=="function"?x.setProperty("display","none","important"):x.display="none"):(V=Pe.stateNode,j=Pe.memoizedProps.style,A=j!=null&&j.hasOwnProperty("display")?j.display:null,V.style.display=ot("display",A))}catch(rt){Jt(n,n.return,rt)}}}else if(Pe.tag===6){if(Te===null)try{Pe.stateNode.nodeValue=fe?"":Pe.memoizedProps}catch(rt){Jt(n,n.return,rt)}}else if((Pe.tag!==22&&Pe.tag!==23||Pe.memoizedState===null||Pe===n)&&Pe.child!==null){Pe.child.return=Pe,Pe=Pe.child;continue}if(Pe===n)break e;for(;Pe.sibling===null;){if(Pe.return===null||Pe.return===n)break e;Te===Pe&&(Te=null),Pe=Pe.return}Te===Pe&&(Te=null),Pe.sibling.return=Pe.return,Pe=Pe.sibling}}break;case 19:yi(s,n),Di(n),f&4&&Im(n);break;case 21:break;default:yi(s,n),Di(n)}}function Di(n){var s=n.flags;if(s&2){try{e:{for(var l=n.return;l!==null;){if(Nm(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(mt(m,""),f.flags&=-33);var x=Lm(n);Bu(n,x,m);break;case 3:case 4:var A=f.stateNode.containerInfo,V=Lm(n);ku(n,V,A);break;default:throw Error(t(161))}}catch(j){Jt(n,n.return,j)}n.flags&=-3}s&4096&&(n.flags&=-4097)}function Ey(n,s,l){et=n,Fm(n)}function Fm(n,s,l){for(var f=(n.mode&1)!==0;et!==null;){var m=et,x=m.child;if(m.tag===22&&f){var A=m.memoizedState!==null||vl;if(!A){var V=m.alternate,j=V!==null&&V.memoizedState!==null||Tn;V=vl;var fe=Tn;if(vl=A,(Tn=j)&&!fe)for(et=m;et!==null;)A=et,j=A.child,A.tag===22&&A.memoizedState!==null?Bm(m):j!==null?(j.return=A,et=j):Bm(m);for(;x!==null;)et=x,Fm(x),x=x.sibling;et=m,vl=V,Tn=fe}Om(n)}else(m.subtreeFlags&8772)!==0&&x!==null?(x.return=m,et=x):Om(n)}}function Om(n){for(;et!==null;){var s=et;if((s.flags&8772)!==0){var l=s.alternate;try{if((s.flags&8772)!==0)switch(s.tag){case 0:case 11:case 15:Tn||_l(5,s);break;case 1:var f=s.stateNode;if(s.flags&4&&!Tn)if(l===null)f.componentDidMount();else{var m=s.elementType===s.type?l.memoizedProps:vi(s.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var x=s.updateQueue;x!==null&&kp(s,x,f);break;case 3:var A=s.updateQueue;if(A!==null){if(l=null,s.child!==null)switch(s.child.tag){case 5:l=s.child.stateNode;break;case 1:l=s.child.stateNode}kp(s,A,l)}break;case 5:var V=s.stateNode;if(l===null&&s.flags&4){l=V;var j=s.memoizedProps;switch(s.type){case"button":case"input":case"select":case"textarea":j.autoFocus&&l.focus();break;case"img":j.src&&(l.src=j.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(s.memoizedState===null){var fe=s.alternate;if(fe!==null){var Te=fe.memoizedState;if(Te!==null){var Pe=Te.dehydrated;Pe!==null&&ko(Pe)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Tn||s.flags&512&&Ou(s)}catch(Ee){Jt(s,s.return,Ee)}}if(s===n){et=null;break}if(l=s.sibling,l!==null){l.return=s.return,et=l;break}et=s.return}}function km(n){for(;et!==null;){var s=et;if(s===n){et=null;break}var l=s.sibling;if(l!==null){l.return=s.return,et=l;break}et=s.return}}function Bm(n){for(;et!==null;){var s=et;try{switch(s.tag){case 0:case 11:case 15:var l=s.return;try{_l(4,s)}catch(j){Jt(s,l,j)}break;case 1:var f=s.stateNode;if(typeof f.componentDidMount=="function"){var m=s.return;try{f.componentDidMount()}catch(j){Jt(s,m,j)}}var x=s.return;try{Ou(s)}catch(j){Jt(s,x,j)}break;case 5:var A=s.return;try{Ou(s)}catch(j){Jt(s,A,j)}}}catch(j){Jt(s,s.return,j)}if(s===n){et=null;break}var V=s.sibling;if(V!==null){V.return=s.return,et=V;break}et=s.return}}var wy=Math.ceil,yl=T.ReactCurrentDispatcher,zu=T.ReactCurrentOwner,ci=T.ReactCurrentBatchConfig,Lt=0,fn=null,nn=null,xn=0,Qn=0,Ks=vr(0),an=0,aa=null,rs=0,xl=0,Vu=0,la=null,Hn=null,Hu=0,Js=1/0,Yi=null,Sl=!1,Gu=null,Er=null,Ml=!1,wr=null,El=0,ca=0,Wu=null,wl=-1,Tl=0;function Ln(){return(Lt&6)!==0?ee():wl!==-1?wl:wl=ee()}function Tr(n){return(n.mode&1)===0?1:(Lt&2)!==0&&xn!==0?xn&-xn:ay.transition!==null?(Tl===0&&(Tl=Ut()),Tl):(n=Nt,n!==0||(n=window.event,n=n===void 0?16:Vh(n.type)),n)}function xi(n,s,l,f){if(50<ca)throw ca=0,Wu=null,Error(t(185));zt(n,l,f),((Lt&2)===0||n!==fn)&&(n===fn&&((Lt&2)===0&&(xl|=l),an===4&&Cr(n,xn)),Gn(n,f),l===1&&Lt===0&&(s.mode&1)===0&&(Js=ee()+500,Qa&&yr()))}function Gn(n,s){var l=n.callbackNode;vn(n,s);var f=en(n,n===fn?xn:0);if(f===0)l!==null&&L(l),n.callbackNode=null,n.callbackPriority=0;else if(s=f&-f,n.callbackPriority!==s){if(l!=null&&L(l),s===1)n.tag===0?oy(Vm.bind(null,n)):Cp(Vm.bind(null,n)),ny(function(){(Lt&6)===0&&yr()}),l=null;else{switch(kn(f)){case 1:l=be;break;case 4:l=ke;break;case 16:l=Xe;break;case 536870912:l=dt;break;default:l=Xe}l=$m(l,zm.bind(null,n))}n.callbackPriority=s,n.callbackNode=l}}function zm(n,s){if(wl=-1,Tl=0,(Lt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(Zs()&&n.callbackNode!==l)return null;var f=en(n,n===fn?xn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||s)s=Cl(n,f);else{s=f;var m=Lt;Lt|=2;var x=Gm();(fn!==n||xn!==s)&&(Yi=null,Js=ee()+500,os(n,s));do try{Ay();break}catch(V){Hm(n,V)}while(!0);lu(),yl.current=x,Lt=m,nn!==null?s=0:(fn=null,xn=0,s=an)}if(s!==0){if(s===2&&(m=_n(n),m!==0&&(f=m,s=Xu(n,m))),s===1)throw l=aa,os(n,0),Cr(n,f),Gn(n,ee()),l;if(s===6)Cr(n,f);else{if(m=n.current.alternate,(f&30)===0&&!Ty(m)&&(s=Cl(n,f),s===2&&(x=_n(n),x!==0&&(f=x,s=Xu(n,x))),s===1))throw l=aa,os(n,0),Cr(n,f),Gn(n,ee()),l;switch(n.finishedWork=m,n.finishedLanes=f,s){case 0:case 1:throw Error(t(345));case 2:as(n,Hn,Yi);break;case 3:if(Cr(n,f),(f&130023424)===f&&(s=Hu+500-ee(),10<s)){if(en(n,0)!==0)break;if(m=n.suspendedLanes,(m&f)!==f){Ln(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=Jc(as.bind(null,n,Hn,Yi),s);break}as(n,Hn,Yi);break;case 4:if(Cr(n,f),(f&4194240)===f)break;for(s=n.eventTimes,m=-1;0<f;){var A=31-He(f);x=1<<A,A=s[A],A>m&&(m=A),f&=~x}if(f=m,f=ee()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*wy(f/1960))-f,10<f){n.timeoutHandle=Jc(as.bind(null,n,Hn,Yi),f);break}as(n,Hn,Yi);break;case 5:as(n,Hn,Yi);break;default:throw Error(t(329))}}}return Gn(n,ee()),n.callbackNode===l?zm.bind(null,n):null}function Xu(n,s){var l=la;return n.current.memoizedState.isDehydrated&&(os(n,s).flags|=256),n=Cl(n,s),n!==2&&(s=Hn,Hn=l,s!==null&&ju(s)),n}function ju(n){Hn===null?Hn=n:Hn.push.apply(Hn,n)}function Ty(n){for(var s=n;;){if(s.flags&16384){var l=s.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],x=m.getSnapshot;m=m.value;try{if(!mi(x(),m))return!1}catch{return!1}}}if(l=s.child,s.subtreeFlags&16384&&l!==null)l.return=s,s=l;else{if(s===n)break;for(;s.sibling===null;){if(s.return===null||s.return===n)return!0;s=s.return}s.sibling.return=s.return,s=s.sibling}}return!0}function Cr(n,s){for(s&=~Vu,s&=~xl,n.suspendedLanes|=s,n.pingedLanes&=~s,n=n.expirationTimes;0<s;){var l=31-He(s),f=1<<l;n[l]=-1,s&=~f}}function Vm(n){if((Lt&6)!==0)throw Error(t(327));Zs();var s=en(n,0);if((s&1)===0)return Gn(n,ee()),null;var l=Cl(n,s);if(n.tag!==0&&l===2){var f=_n(n);f!==0&&(s=f,l=Xu(n,f))}if(l===1)throw l=aa,os(n,0),Cr(n,s),Gn(n,ee()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=s,as(n,Hn,Yi),Gn(n,ee()),null}function qu(n,s){var l=Lt;Lt|=1;try{return n(s)}finally{Lt=l,Lt===0&&(Js=ee()+500,Qa&&yr())}}function ss(n){wr!==null&&wr.tag===0&&(Lt&6)===0&&Zs();var s=Lt;Lt|=1;var l=ci.transition,f=Nt;try{if(ci.transition=null,Nt=1,n)return n()}finally{Nt=f,ci.transition=l,Lt=s,(Lt&6)===0&&yr()}}function Yu(){Qn=Ks.current,Wt(Ks)}function os(n,s){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,ty(l)),nn!==null)for(l=nn.return;l!==null;){var f=l;switch(iu(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&Ja();break;case 3:qs(),Wt(Bn),Wt(Mn),gu();break;case 5:pu(f);break;case 4:qs();break;case 13:Wt(qt);break;case 19:Wt(qt);break;case 10:cu(f.type._context);break;case 22:case 23:Yu()}l=l.return}if(fn=n,nn=n=Ar(n.current,null),xn=Qn=s,an=0,aa=null,Vu=xl=rs=0,Hn=la=null,ts!==null){for(s=0;s<ts.length;s++)if(l=ts[s],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,x=l.pending;if(x!==null){var A=x.next;x.next=m,f.next=A}l.pending=f}ts=null}return n}function Hm(n,s){do{var l=nn;try{if(lu(),cl.current=hl,ul){for(var f=Yt.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}ul=!1}if(is=0,un=on=Yt=null,ta=!1,na=0,zu.current=null,l===null||l.return===null){an=1,aa=s,nn=null;break}e:{var x=n,A=l.return,V=l,j=s;if(s=xn,V.flags|=32768,j!==null&&typeof j=="object"&&typeof j.then=="function"){var fe=j,Te=V,Pe=Te.tag;if((Te.mode&1)===0&&(Pe===0||Pe===11||Pe===15)){var Ee=Te.alternate;Ee?(Te.updateQueue=Ee.updateQueue,Te.memoizedState=Ee.memoizedState,Te.lanes=Ee.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var Ye=hm(A);if(Ye!==null){Ye.flags&=-257,pm(Ye,A,V,x,s),Ye.mode&1&&dm(x,fe,s),s=Ye,j=fe;var nt=s.updateQueue;if(nt===null){var rt=new Set;rt.add(j),s.updateQueue=rt}else nt.add(j);break e}else{if((s&1)===0){dm(x,fe,s),$u();break e}j=Error(t(426))}}else if(jt&&V.mode&1){var tn=hm(A);if(tn!==null){(tn.flags&65536)===0&&(tn.flags|=256),pm(tn,A,V,x,s),ou(Ys(j,V));break e}}x=j=Ys(j,V),an!==4&&(an=2),la===null?la=[x]:la.push(x),x=A;do{switch(x.tag){case 3:x.flags|=65536,s&=-s,x.lanes|=s;var te=um(x,j,s);Op(x,te);break e;case 1:V=j;var Y=x.type,oe=x.stateNode;if((x.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Er===null||!Er.has(oe)))){x.flags|=65536,s&=-s,x.lanes|=s;var Le=fm(x,V,s);Op(x,Le);break e}}x=x.return}while(x!==null)}Xm(l)}catch(st){s=st,nn===l&&l!==null&&(nn=l=l.return);continue}break}while(!0)}function Gm(){var n=yl.current;return yl.current=hl,n===null?hl:n}function $u(){(an===0||an===3||an===2)&&(an=4),fn===null||(rs&268435455)===0&&(xl&268435455)===0||Cr(fn,xn)}function Cl(n,s){var l=Lt;Lt|=2;var f=Gm();(fn!==n||xn!==s)&&(Yi=null,os(n,s));do try{Cy();break}catch(m){Hm(n,m)}while(!0);if(lu(),Lt=l,yl.current=f,nn!==null)throw Error(t(261));return fn=null,xn=0,an}function Cy(){for(;nn!==null;)Wm(nn)}function Ay(){for(;nn!==null&&!K();)Wm(nn)}function Wm(n){var s=Ym(n.alternate,n,Qn);n.memoizedProps=n.pendingProps,s===null?Xm(n):nn=s,zu.current=null}function Xm(n){var s=n;do{var l=s.alternate;if(n=s.return,(s.flags&32768)===0){if(l=yy(l,s,Qn),l!==null){nn=l;return}}else{if(l=xy(l,s),l!==null){l.flags&=32767,nn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,nn=null;return}}if(s=s.sibling,s!==null){nn=s;return}nn=s=n}while(s!==null);an===0&&(an=5)}function as(n,s,l){var f=Nt,m=ci.transition;try{ci.transition=null,Nt=1,Ry(n,s,l,f)}finally{ci.transition=m,Nt=f}return null}function Ry(n,s,l,f){do Zs();while(wr!==null);if((Lt&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var x=l.lanes|l.childLanes;if(St(n,x),n===fn&&(nn=fn=null,xn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Ml||(Ml=!0,$m(Xe,function(){return Zs(),null})),x=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||x){x=ci.transition,ci.transition=null;var A=Nt;Nt=1;var V=Lt;Lt|=4,zu.current=null,My(n,l),Um(l,n),Y_($c),Oa=!!Yc,$c=Yc=null,n.current=l,Ey(l),ce(),Lt=V,Nt=A,ci.transition=x}else n.current=l;if(Ml&&(Ml=!1,wr=n,El=m),x=n.pendingLanes,x===0&&(Er=null),qe(l.stateNode),Gn(n,ee()),s!==null)for(f=n.onRecoverableError,l=0;l<s.length;l++)m=s[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(Sl)throw Sl=!1,n=Gu,Gu=null,n;return(El&1)!==0&&n.tag!==0&&Zs(),x=n.pendingLanes,(x&1)!==0?n===Wu?ca++:(ca=0,Wu=n):ca=0,yr(),null}function Zs(){if(wr!==null){var n=kn(El),s=ci.transition,l=Nt;try{if(ci.transition=null,Nt=16>n?16:n,wr===null)var f=!1;else{if(n=wr,wr=null,El=0,(Lt&6)!==0)throw Error(t(331));var m=Lt;for(Lt|=4,et=n.current;et!==null;){var x=et,A=x.child;if((et.flags&16)!==0){var V=x.deletions;if(V!==null){for(var j=0;j<V.length;j++){var fe=V[j];for(et=fe;et!==null;){var Te=et;switch(Te.tag){case 0:case 11:case 15:oa(8,Te,x)}var Pe=Te.child;if(Pe!==null)Pe.return=Te,et=Pe;else for(;et!==null;){Te=et;var Ee=Te.sibling,Ye=Te.return;if(Pm(Te),Te===fe){et=null;break}if(Ee!==null){Ee.return=Ye,et=Ee;break}et=Ye}}}var nt=x.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var tn=rt.sibling;rt.sibling=null,rt=tn}while(rt!==null)}}et=x}}if((x.subtreeFlags&2064)!==0&&A!==null)A.return=x,et=A;else e:for(;et!==null;){if(x=et,(x.flags&2048)!==0)switch(x.tag){case 0:case 11:case 15:oa(9,x,x.return)}var te=x.sibling;if(te!==null){te.return=x.return,et=te;break e}et=x.return}}var Y=n.current;for(et=Y;et!==null;){A=et;var oe=A.child;if((A.subtreeFlags&2064)!==0&&oe!==null)oe.return=A,et=oe;else e:for(A=Y;et!==null;){if(V=et,(V.flags&2048)!==0)try{switch(V.tag){case 0:case 11:case 15:_l(9,V)}}catch(st){Jt(V,V.return,st)}if(V===A){et=null;break e}var Le=V.sibling;if(Le!==null){Le.return=V.return,et=Le;break e}et=V.return}}if(Lt=m,yr(),Se&&typeof Se.onPostCommitFiberRoot=="function")try{Se.onPostCommitFiberRoot(ue,n)}catch{}f=!0}return f}finally{Nt=l,ci.transition=s}}return!1}function jm(n,s,l){s=Ys(l,s),s=um(n,s,1),n=Sr(n,s,1),s=Ln(),n!==null&&(zt(n,1,s),Gn(n,s))}function Jt(n,s,l){if(n.tag===3)jm(n,n,l);else for(;s!==null;){if(s.tag===3){jm(s,n,l);break}else if(s.tag===1){var f=s.stateNode;if(typeof s.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(Er===null||!Er.has(f))){n=Ys(l,n),n=fm(s,n,1),s=Sr(s,n,1),n=Ln(),s!==null&&(zt(s,1,n),Gn(s,n));break}}s=s.return}}function by(n,s,l){var f=n.pingCache;f!==null&&f.delete(s),s=Ln(),n.pingedLanes|=n.suspendedLanes&l,fn===n&&(xn&l)===l&&(an===4||an===3&&(xn&130023424)===xn&&500>ee()-Hu?os(n,0):Vu|=l),Gn(n,s)}function qm(n,s){s===0&&((n.mode&1)===0?s=1:(s=yt,yt<<=1,(yt&130023424)===0&&(yt=4194304)));var l=Ln();n=Xi(n,s),n!==null&&(zt(n,s,l),Gn(n,l))}function Py(n){var s=n.memoizedState,l=0;s!==null&&(l=s.retryLane),qm(n,l)}function Ny(n,s){var l=0;switch(n.tag){case 13:var f=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(s),qm(n,l)}var Ym;Ym=function(n,s,l){if(n!==null)if(n.memoizedProps!==s.pendingProps||Bn.current)Vn=!0;else{if((n.lanes&l)===0&&(s.flags&128)===0)return Vn=!1,_y(n,s,l);Vn=(n.flags&131072)!==0}else Vn=!1,jt&&(s.flags&1048576)!==0&&Ap(s,tl,s.index);switch(s.lanes=0,s.tag){case 2:var f=s.type;gl(n,s),n=s.pendingProps;var m=zs(s,Mn.current);js(s,l),m=yu(null,s,f,n,m,l);var x=xu();return s.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(s.tag=1,s.memoizedState=null,s.updateQueue=null,zn(f)?(x=!0,Za(s)):x=!1,s.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,du(s),m.updater=pl,s.stateNode=m,m._reactInternals=s,Cu(s,f,n,l),s=Pu(null,s,f,!0,x,l)):(s.tag=0,jt&&x&&nu(s),Nn(null,s,m,l),s=s.child),s;case 16:f=s.elementType;e:{switch(gl(n,s),n=s.pendingProps,m=f._init,f=m(f._payload),s.type=f,m=s.tag=Dy(f),n=vi(f,n),m){case 0:s=bu(null,s,f,n,l);break e;case 1:s=xm(null,s,f,n,l);break e;case 11:s=mm(null,s,f,n,l);break e;case 14:s=gm(null,s,f,vi(f.type,n),l);break e}throw Error(t(306,f,""))}return s;case 0:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:vi(f,m),bu(n,s,f,m,l);case 1:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:vi(f,m),xm(n,s,f,m,l);case 3:e:{if(Sm(s),n===null)throw Error(t(387));f=s.pendingProps,x=s.memoizedState,m=x.element,Fp(n,s),al(s,f,null,l);var A=s.memoizedState;if(f=A.element,x.isDehydrated)if(x={element:f,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},s.updateQueue.baseState=x,s.memoizedState=x,s.flags&256){m=Ys(Error(t(423)),s),s=Mm(n,s,f,l,m);break e}else if(f!==m){m=Ys(Error(t(424)),s),s=Mm(n,s,f,l,m);break e}else for(Zn=gr(s.stateNode.containerInfo.firstChild),Jn=s,jt=!0,gi=null,l=Ip(s,null,f,l),s.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Gs(),f===m){s=qi(n,s,l);break e}Nn(n,s,f,l)}s=s.child}return s;case 5:return Bp(s),n===null&&su(s),f=s.type,m=s.pendingProps,x=n!==null?n.memoizedProps:null,A=m.children,Kc(f,m)?A=null:x!==null&&Kc(f,x)&&(s.flags|=32),ym(n,s),Nn(n,s,A,l),s.child;case 6:return n===null&&su(s),null;case 13:return Em(n,s,l);case 4:return hu(s,s.stateNode.containerInfo),f=s.pendingProps,n===null?s.child=Ws(s,null,f,l):Nn(n,s,f,l),s.child;case 11:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:vi(f,m),mm(n,s,f,m,l);case 7:return Nn(n,s,s.pendingProps,l),s.child;case 8:return Nn(n,s,s.pendingProps.children,l),s.child;case 12:return Nn(n,s,s.pendingProps.children,l),s.child;case 10:e:{if(f=s.type._context,m=s.pendingProps,x=s.memoizedProps,A=m.value,Ht(rl,f._currentValue),f._currentValue=A,x!==null)if(mi(x.value,A)){if(x.children===m.children&&!Bn.current){s=qi(n,s,l);break e}}else for(x=s.child,x!==null&&(x.return=s);x!==null;){var V=x.dependencies;if(V!==null){A=x.child;for(var j=V.firstContext;j!==null;){if(j.context===f){if(x.tag===1){j=ji(-1,l&-l),j.tag=2;var fe=x.updateQueue;if(fe!==null){fe=fe.shared;var Te=fe.pending;Te===null?j.next=j:(j.next=Te.next,Te.next=j),fe.pending=j}}x.lanes|=l,j=x.alternate,j!==null&&(j.lanes|=l),uu(x.return,l,s),V.lanes|=l;break}j=j.next}}else if(x.tag===10)A=x.type===s.type?null:x.child;else if(x.tag===18){if(A=x.return,A===null)throw Error(t(341));A.lanes|=l,V=A.alternate,V!==null&&(V.lanes|=l),uu(A,l,s),A=x.sibling}else A=x.child;if(A!==null)A.return=x;else for(A=x;A!==null;){if(A===s){A=null;break}if(x=A.sibling,x!==null){x.return=A.return,A=x;break}A=A.return}x=A}Nn(n,s,m.children,l),s=s.child}return s;case 9:return m=s.type,f=s.pendingProps.children,js(s,l),m=ai(m),f=f(m),s.flags|=1,Nn(n,s,f,l),s.child;case 14:return f=s.type,m=vi(f,s.pendingProps),m=vi(f.type,m),gm(n,s,f,m,l);case 15:return vm(n,s,s.type,s.pendingProps,l);case 17:return f=s.type,m=s.pendingProps,m=s.elementType===f?m:vi(f,m),gl(n,s),s.tag=1,zn(f)?(n=!0,Za(s)):n=!1,js(s,l),lm(s,f,m),Cu(s,f,m,l),Pu(null,s,f,!0,n,l);case 19:return Tm(n,s,l);case 22:return _m(n,s,l)}throw Error(t(156,s.tag))};function $m(n,s){return $r(n,s)}function Ly(n,s,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=s,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,s,l,f){return new Ly(n,s,l,f)}function Ku(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Dy(n){if(typeof n=="function")return Ku(n)?1:0;if(n!=null){if(n=n.$$typeof,n===G)return 11;if(n===ae)return 14}return 2}function Ar(n,s){var l=n.alternate;return l===null?(l=ui(n.tag,s,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=s,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,s=n.dependencies,l.dependencies=s===null?null:{lanes:s.lanes,firstContext:s.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Al(n,s,l,f,m,x){var A=2;if(f=n,typeof n=="function")Ku(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case D:return ls(l.children,m,x,s);case F:A=8,m|=8;break;case b:return n=ui(12,l,s,m|2),n.elementType=b,n.lanes=x,n;case H:return n=ui(13,l,s,m),n.elementType=H,n.lanes=x,n;case X:return n=ui(19,l,s,m),n.elementType=X,n.lanes=x,n;case J:return Rl(l,m,x,s);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case E:A=10;break e;case N:A=9;break e;case G:A=11;break e;case ae:A=14;break e;case Q:A=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return s=ui(A,l,s,m),s.elementType=n,s.type=f,s.lanes=x,s}function ls(n,s,l,f){return n=ui(7,n,f,s),n.lanes=l,n}function Rl(n,s,l,f){return n=ui(22,n,f,s),n.elementType=J,n.lanes=l,n.stateNode={isHidden:!1},n}function Ju(n,s,l){return n=ui(6,n,null,s),n.lanes=l,n}function Zu(n,s,l){return s=ui(4,n.children!==null?n.children:[],n.key,s),s.lanes=l,s.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},s}function Iy(n,s,l,f,m){this.tag=s,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ot(0),this.expirationTimes=Ot(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ot(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Qu(n,s,l,f,m,x,A,V,j){return n=new Iy(n,s,l,V,j),s===1?(s=1,x===!0&&(s|=8)):s=0,x=ui(3,null,null,s),n.current=x,x.stateNode=n,x.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},du(x),n}function Uy(n,s,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:f==null?null:""+f,children:n,containerInfo:s,implementation:l}}function Km(n){if(!n)return _r;n=n._reactInternals;e:{if(On(n)!==n||n.tag!==1)throw Error(t(170));var s=n;do{switch(s.tag){case 3:s=s.stateNode.context;break e;case 1:if(zn(s.type)){s=s.stateNode.__reactInternalMemoizedMergedChildContext;break e}}s=s.return}while(s!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(zn(l))return wp(n,l,s)}return s}function Jm(n,s,l,f,m,x,A,V,j){return n=Qu(l,f,!0,n,m,x,A,V,j),n.context=Km(null),l=n.current,f=Ln(),m=Tr(l),x=ji(f,m),x.callback=s??null,Sr(l,x,m),n.current.lanes=m,zt(n,m,f),Gn(n,f),n}function bl(n,s,l,f){var m=s.current,x=Ln(),A=Tr(m);return l=Km(l),s.context===null?s.context=l:s.pendingContext=l,s=ji(x,A),s.payload={element:n},f=f===void 0?null:f,f!==null&&(s.callback=f),n=Sr(m,s,A),n!==null&&(xi(n,m,A,x),ol(n,m,A)),A}function Pl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Zm(n,s){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<s?l:s}}function ef(n,s){Zm(n,s),(n=n.alternate)&&Zm(n,s)}function Fy(){return null}var Qm=typeof reportError=="function"?reportError:function(n){console.error(n)};function tf(n){this._internalRoot=n}Nl.prototype.render=tf.prototype.render=function(n){var s=this._internalRoot;if(s===null)throw Error(t(409));bl(n,s,null,null)},Nl.prototype.unmount=tf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var s=n.containerInfo;ss(function(){bl(null,n,null,null)}),s[Vi]=null}};function Nl(n){this._internalRoot=n}Nl.prototype.unstable_scheduleHydration=function(n){if(n){var s=bs();n={blockedOn:null,target:n,priority:s};for(var l=0;l<hr.length&&s!==0&&s<hr[l].priority;l++);hr.splice(l,0,n),l===0&&Bh(n)}};function nf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Ll(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function eg(){}function Oy(n,s,l,f,m){if(m){if(typeof f=="function"){var x=f;f=function(){var fe=Pl(A);x.call(fe)}}var A=Jm(s,f,n,0,null,!1,!1,"",eg);return n._reactRootContainer=A,n[Vi]=A.current,qo(n.nodeType===8?n.parentNode:n),ss(),A}for(;m=n.lastChild;)n.removeChild(m);if(typeof f=="function"){var V=f;f=function(){var fe=Pl(j);V.call(fe)}}var j=Qu(n,0,!1,null,null,!1,!1,"",eg);return n._reactRootContainer=j,n[Vi]=j.current,qo(n.nodeType===8?n.parentNode:n),ss(function(){bl(s,j,l,f)}),j}function Dl(n,s,l,f,m){var x=l._reactRootContainer;if(x){var A=x;if(typeof m=="function"){var V=m;m=function(){var j=Pl(A);V.call(j)}}bl(s,A,n,m)}else A=Oy(l,s,n,m,f);return Pl(A)}Ia=function(n){switch(n.tag){case 3:var s=n.stateNode;if(s.current.memoizedState.isDehydrated){var l=xt(s.pendingLanes);l!==0&&(Vt(s,l|1),Gn(s,ee()),(Lt&6)===0&&(Js=ee()+500,yr()))}break;case 13:ss(function(){var f=Xi(n,1);if(f!==null){var m=Ln();xi(f,n,1,m)}}),ef(n,1)}},bi=function(n){if(n.tag===13){var s=Xi(n,134217728);if(s!==null){var l=Ln();xi(s,n,134217728,l)}ef(n,134217728)}},Rs=function(n){if(n.tag===13){var s=Tr(n),l=Xi(n,s);if(l!==null){var f=Ln();xi(l,n,s,f)}ef(n,s)}},bs=function(){return Nt},Ps=function(n,s){var l=Nt;try{return Nt=n,s()}finally{Nt=l}},Ue=function(n,s,l){switch(s){case"input":if(je(n,l),s=l.name,l.type==="radio"&&s!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+s)+'][type="radio"]'),s=0;s<l.length;s++){var f=l[s];if(f!==n&&f.form===n.form){var m=Ka(f);if(!m)throw Error(t(90));Ae(f),je(f,m)}}}break;case"textarea":me(n,l);break;case"select":s=l.value,s!=null&&U(n,!!l.multiple,s,!1)}},kt=qu,Kt=ss;var ky={usingClientEntryPoint:!1,Events:[Ko,ks,Ka,Be,ct,qu]},ua={findFiberByHostInstance:Jr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},By={bundleType:ua.bundleType,version:ua.version,rendererPackageName:ua.rendererPackageName,rendererConfig:ua.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=cr(n),n===null?null:n.stateNode},findFiberByHostInstance:ua.findFiberByHostInstance||Fy,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{ue=Il.inject(By),Se=Il}catch{}}return Wn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ky,Wn.createPortal=function(n,s){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!nf(s))throw Error(t(200));return Uy(n,s,null,l)},Wn.createRoot=function(n,s){if(!nf(n))throw Error(t(299));var l=!1,f="",m=Qm;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(f=s.identifierPrefix),s.onRecoverableError!==void 0&&(m=s.onRecoverableError)),s=Qu(n,1,!1,null,null,l,!1,f,m),n[Vi]=s.current,qo(n.nodeType===8?n.parentNode:n),new tf(s)},Wn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var s=n._reactInternals;if(s===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=cr(s),n=n===null?null:n.stateNode,n},Wn.flushSync=function(n){return ss(n)},Wn.hydrate=function(n,s,l){if(!Ll(s))throw Error(t(200));return Dl(null,n,s,!0,l)},Wn.hydrateRoot=function(n,s,l){if(!nf(n))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,x="",A=Qm;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(x=l.identifierPrefix),l.onRecoverableError!==void 0&&(A=l.onRecoverableError)),s=Jm(s,null,n,1,l??null,m,!1,x,A),n[Vi]=s.current,qo(n),f)for(n=0;n<f.length;n++)l=f[n],m=l._getVersion,m=m(l._source),s.mutableSourceEagerHydrationData==null?s.mutableSourceEagerHydrationData=[l,m]:s.mutableSourceEagerHydrationData.push(l,m);return new Nl(s)},Wn.render=function(n,s,l){if(!Ll(s))throw Error(t(200));return Dl(null,n,s,!1,l)},Wn.unmountComponentAtNode=function(n){if(!Ll(n))throw Error(t(40));return n._reactRootContainer?(ss(function(){Dl(null,null,n,!1,function(){n._reactRootContainer=null,n[Vi]=null})}),!0):!1},Wn.unstable_batchedUpdates=qu,Wn.unstable_renderSubtreeIntoContainer=function(n,s,l,f){if(!Ll(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Dl(n,s,l,!1,f)},Wn.version="18.3.1-next-f1338f8080-20240426",Wn}var lg;function Yy(){if(lg)return of.exports;lg=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),of.exports=qy(),of.exports}var cg;function $y(){if(cg)return Ul;cg=1;var i=Yy();return Ul.createRoot=i.createRoot,Ul.hydrateRoot=i.hydrateRoot,Ul}var Ky=$y();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yh="174",Jy=0,ug=1,Zy=2,rv=1,Qy=2,nr=3,Wr=0,qn=1,wi=2,zr=0,xo=1,fg=2,dg=3,hg=4,ex=5,ys=100,tx=101,nx=102,ix=103,rx=104,sx=200,ox=201,ax=202,lx=203,Md=204,Ed=205,cx=206,ux=207,fx=208,dx=209,hx=210,px=211,mx=212,gx=213,vx=214,wd=0,Td=1,Cd=2,wo=3,Ad=4,Rd=5,bd=6,Pd=7,sv=0,_x=1,yx=2,Vr=0,xx=1,Sx=2,Mx=3,Ex=4,wx=5,Tx=6,ov=7,av=300,To=301,Co=302,Nd=303,Ld=304,wc=306,Xr=1e3,kr=1001,Dd=1002,ni=1003,Cx=1004,Fl=1005,Ci=1006,cf=1007,Br=1008,or=1009,lv=1010,cv=1011,wa=1012,xh=1013,Ss=1014,ir=1015,Ra=1016,Sh=1017,Mh=1018,Ao=1020,uv=35902,fv=1021,dv=1022,Ai=1023,hv=1024,pv=1025,So=1026,Ro=1027,mv=1028,Eh=1029,gv=1030,wh=1031,Th=1033,cc=33776,uc=33777,fc=33778,dc=33779,Id=35840,Ud=35841,Fd=35842,Od=35843,kd=36196,Bd=37492,zd=37496,Vd=37808,Hd=37809,Gd=37810,Wd=37811,Xd=37812,jd=37813,qd=37814,Yd=37815,$d=37816,Kd=37817,Jd=37818,Zd=37819,Qd=37820,eh=37821,hc=36492,th=36494,nh=36495,vv=36283,ih=36284,rh=36285,sh=36286,Ax=3200,Rx=3201,_v=0,bx=1,Or="",In="srgb",bo="srgb-linear",yc="linear",Bt="srgb",Qs=7680,pg=519,Px=512,Nx=513,Lx=514,yv=515,Dx=516,Ix=517,Ux=518,Fx=519,mg=35044,gg="300 es",rr=2e3,xc=2001;class No{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const a=o.indexOf(t);a!==-1&&o.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let a=0,c=o.length;a<c;a++)o[a].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=Math.PI/180,oh=180/Math.PI;function Lo(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function Ox(i,e){return(i%e+e)%e}function ff(i,e,t){return(1-t)*i+t*e}function da(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Fe{constructor(e=0,t=0){Fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(At(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),a=this.x-e.x,c=this.y-e.y;return this.x=a*r-c*o+e.x,this.y=a*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Mt{constructor(e,t,r,o,a,c,u,d,h){Mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,u,d,h)}set(e,t,r,o,a,c,u,d,h){const p=this.elements;return p[0]=e,p[1]=o,p[2]=u,p[3]=t,p[4]=a,p[5]=d,p[6]=r,p[7]=c,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],u=r[3],d=r[6],h=r[1],p=r[4],v=r[7],g=r[2],_=r[5],M=r[8],w=o[0],S=o[3],y=o[6],C=o[1],R=o[4],T=o[7],B=o[2],I=o[5],D=o[8];return a[0]=c*w+u*C+d*B,a[3]=c*S+u*R+d*I,a[6]=c*y+u*T+d*D,a[1]=h*w+p*C+v*B,a[4]=h*S+p*R+v*I,a[7]=h*y+p*T+v*D,a[2]=g*w+_*C+M*B,a[5]=g*S+_*R+M*I,a[8]=g*y+_*T+M*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8];return t*c*p-t*u*h-r*a*p+r*u*d+o*a*h-o*c*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],v=p*c-u*h,g=u*d-p*a,_=h*a-c*d,M=t*v+r*g+o*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=v*w,e[1]=(o*h-p*r)*w,e[2]=(u*r-o*c)*w,e[3]=g*w,e[4]=(p*t-o*d)*w,e[5]=(o*a-u*t)*w,e[6]=_*w,e[7]=(r*d-h*t)*w,e[8]=(c*t-r*a)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,a,c,u){const d=Math.cos(a),h=Math.sin(a);return this.set(r*d,r*h,-r*(d*c+h*u)+c+e,-o*h,o*d,-o*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const df=new Mt;function xv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kx(){const i=Sc("canvas");return i.style.display="block",i}const vg={};function gs(i){i in vg||(vg[i]=!0,console.warn(i))}function Bx(i,e,t){return new Promise(function(r,o){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:r()}}setTimeout(a,t)})}function zx(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vx(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const _g=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hx(){const i={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(o,a,c){return this.enabled===!1||a===c||!a||!c||(this.spaces[a].transfer===Bt&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[a].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[a].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Bt&&(o.r=Mo(o.r),o.g=Mo(o.g),o.b=Mo(o.b))),o},fromWorkingColorSpace:function(o,a){return this.convert(o,this.workingColorSpace,a)},toWorkingColorSpace:function(o,a){return this.convert(o,a,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Or?yc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,a=this.workingColorSpace){return o.fromArray(this.spaces[a].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,a,c){return o.copy(this.spaces[a].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return i.define({[bo]:{primaries:e,whitePoint:r,transfer:yc,toXYZ:_g,fromXYZ:yg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:r,transfer:Bt,toXYZ:_g,fromXYZ:yg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}const It=Hx();function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let eo;class Gx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{eo===void 0&&(eo=Sc("canvas")),eo.width=e.width,eo.height=e.height;const r=eo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=eo}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),a=o.data;for(let c=0;c<a.length;c++)a[c]=sr(a[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wx=0;class Ch{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=Lo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let a;if(Array.isArray(o)){a=[];for(let c=0,u=o.length;c<u;c++)o[c].isDataTexture?a.push(hf(o[c].image)):a.push(hf(o[c]))}else a=hf(o);r.url=a}return t||(e.images[this.uuid]=r),r}}function hf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xx=0;class Rn extends No{constructor(e=Rn.DEFAULT_IMAGE,t=Rn.DEFAULT_MAPPING,r=kr,o=kr,a=Ci,c=Br,u=Ai,d=or,h=Rn.DEFAULT_ANISOTROPY,p=Or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=Lo(),this.name="",this.source=new Ch(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=a,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==av)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xr:e.x=e.x-Math.floor(e.x);break;case kr:e.x=e.x<0?0:1;break;case Dd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xr:e.y=e.y-Math.floor(e.y);break;case kr:e.y=e.y<0?0:1;break;case Dd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=av;Rn.DEFAULT_ANISOTROPY=1;class Qt{constructor(e=0,t=0,r=0,o=1){Qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*a,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*a,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*a,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,a;const d=e.elements,h=d[0],p=d[4],v=d[8],g=d[1],_=d[5],M=d[9],w=d[2],S=d[6],y=d[10];if(Math.abs(p-g)<.01&&Math.abs(v-w)<.01&&Math.abs(M-S)<.01){if(Math.abs(p+g)<.1&&Math.abs(v+w)<.1&&Math.abs(M+S)<.1&&Math.abs(h+_+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,T=(_+1)/2,B=(y+1)/2,I=(p+g)/4,D=(v+w)/4,F=(M+S)/4;return R>T&&R>B?R<.01?(r=0,o=.707106781,a=.707106781):(r=Math.sqrt(R),o=I/r,a=D/r):T>B?T<.01?(r=.707106781,o=0,a=.707106781):(o=Math.sqrt(T),r=I/o,a=F/o):B<.01?(r=.707106781,o=.707106781,a=0):(a=Math.sqrt(B),r=D/a,o=F/a),this.set(r,o,a,t),this}let C=Math.sqrt((S-M)*(S-M)+(v-w)*(v-w)+(g-p)*(g-p));return Math.abs(C)<.001&&(C=1),this.x=(S-M)/C,this.y=(v-w)/C,this.z=(g-p)/C,this.w=Math.acos((h+_+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jx extends No{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ci,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const a=new Rn(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);a.flipY=!1,a.generateMipmaps=r.generateMipmaps,a.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let u=0;u<c;u++)this.textures[u]=a.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,a=this.textures.length;o<a;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Ch(o)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ms extends jx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Sv extends Rn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=ni,this.minFilter=ni,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class qx extends Rn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=ni,this.minFilter=ni,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ar{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,a,c,u){let d=r[o+0],h=r[o+1],p=r[o+2],v=r[o+3];const g=a[c+0],_=a[c+1],M=a[c+2],w=a[c+3];if(u===0){e[t+0]=d,e[t+1]=h,e[t+2]=p,e[t+3]=v;return}if(u===1){e[t+0]=g,e[t+1]=_,e[t+2]=M,e[t+3]=w;return}if(v!==w||d!==g||h!==_||p!==M){let S=1-u;const y=d*g+h*_+p*M+v*w,C=y>=0?1:-1,R=1-y*y;if(R>Number.EPSILON){const B=Math.sqrt(R),I=Math.atan2(B,y*C);S=Math.sin(S*I)/B,u=Math.sin(u*I)/B}const T=u*C;if(d=d*S+g*T,h=h*S+_*T,p=p*S+M*T,v=v*S+w*T,S===1-u){const B=1/Math.sqrt(d*d+h*h+p*p+v*v);d*=B,h*=B,p*=B,v*=B}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,o,a,c){const u=r[o],d=r[o+1],h=r[o+2],p=r[o+3],v=a[c],g=a[c+1],_=a[c+2],M=a[c+3];return e[t]=u*M+p*v+d*_-h*g,e[t+1]=d*M+p*g+h*v-u*_,e[t+2]=h*M+p*_+u*g-d*v,e[t+3]=p*M-u*v-d*g-h*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,a=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(r/2),p=u(o/2),v=u(a/2),g=d(r/2),_=d(o/2),M=d(a/2);switch(c){case"XYZ":this._x=g*p*v+h*_*M,this._y=h*_*v-g*p*M,this._z=h*p*M+g*_*v,this._w=h*p*v-g*_*M;break;case"YXZ":this._x=g*p*v+h*_*M,this._y=h*_*v-g*p*M,this._z=h*p*M-g*_*v,this._w=h*p*v+g*_*M;break;case"ZXY":this._x=g*p*v-h*_*M,this._y=h*_*v+g*p*M,this._z=h*p*M+g*_*v,this._w=h*p*v-g*_*M;break;case"ZYX":this._x=g*p*v-h*_*M,this._y=h*_*v+g*p*M,this._z=h*p*M-g*_*v,this._w=h*p*v+g*_*M;break;case"YZX":this._x=g*p*v+h*_*M,this._y=h*_*v+g*p*M,this._z=h*p*M-g*_*v,this._w=h*p*v-g*_*M;break;case"XZY":this._x=g*p*v-h*_*M,this._y=h*_*v-g*p*M,this._z=h*p*M+g*_*v,this._w=h*p*v+g*_*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],a=t[8],c=t[1],u=t[5],d=t[9],h=t[2],p=t[6],v=t[10],g=r+u+v;if(g>0){const _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(p-d)*_,this._y=(a-h)*_,this._z=(c-o)*_}else if(r>u&&r>v){const _=2*Math.sqrt(1+r-u-v);this._w=(p-d)/_,this._x=.25*_,this._y=(o+c)/_,this._z=(a+h)/_}else if(u>v){const _=2*Math.sqrt(1+u-r-v);this._w=(a-h)/_,this._x=(o+c)/_,this._y=.25*_,this._z=(d+p)/_}else{const _=2*Math.sqrt(1+v-r-u);this._w=(c-o)/_,this._x=(a+h)/_,this._y=(d+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,a=e._z,c=e._w,u=t._x,d=t._y,h=t._z,p=t._w;return this._x=r*p+c*u+o*h-a*d,this._y=o*p+c*d+a*u-r*h,this._z=a*p+c*h+r*d-o*u,this._w=c*p-r*u-o*d-a*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,a=this._z,c=this._w;let u=c*e._w+r*e._x+o*e._y+a*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=c,this._x=r,this._y=o,this._z=a,this;const d=1-u*u;if(d<=Number.EPSILON){const _=1-t;return this._w=_*c+t*this._w,this._x=_*r+t*this._x,this._y=_*o+t*this._y,this._z=_*a+t*this._z,this.normalize(),this}const h=Math.sqrt(d),p=Math.atan2(h,u),v=Math.sin((1-t)*p)/h,g=Math.sin(t*p)/h;return this._w=c*v+this._w*g,this._x=r*v+this._x*g,this._y=o*v+this._y*g,this._z=a*v+this._z*g,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),a=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6]*o,this.y=a[1]*t+a[4]*r+a[7]*o,this.z=a[2]*t+a[5]*r+a[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,a=e.elements,c=1/(a[3]*t+a[7]*r+a[11]*o+a[15]);return this.x=(a[0]*t+a[4]*r+a[8]*o+a[12])*c,this.y=(a[1]*t+a[5]*r+a[9]*o+a[13])*c,this.z=(a[2]*t+a[6]*r+a[10]*o+a[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,a=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*o-u*r),p=2*(u*t-a*o),v=2*(a*r-c*t);return this.x=t+d*h+c*v-u*p,this.y=r+d*p+u*h-a*v,this.z=o+d*v+a*p-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,a=e.elements;return this.x=a[0]*t+a[4]*r+a[8]*o,this.y=a[1]*t+a[5]*r+a[9]*o,this.z=a[2]*t+a[6]*r+a[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,a=e.z,c=t.x,u=t.y,d=t.z;return this.x=o*d-a*u,this.y=a*c-r*d,this.z=r*u-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(At(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pf=new q,xg=new ar;class ba{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const a=r.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=a.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Si):Si.fromBufferAttribute(a,c),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ol.copy(r.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const o=e.children;for(let a=0,c=o.length;a<c;a++)this.expandByObject(o[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),kl.subVectors(this.max,ha),to.subVectors(e.a,ha),no.subVectors(e.b,ha),io.subVectors(e.c,ha),br.subVectors(no,to),Pr.subVectors(io,no),cs.subVectors(to,io);let t=[0,-br.z,br.y,0,-Pr.z,Pr.y,0,-cs.z,cs.y,br.z,0,-br.x,Pr.z,0,-Pr.x,cs.z,0,-cs.x,-br.y,br.x,0,-Pr.y,Pr.x,0,-cs.y,cs.x,0];return!mf(t,to,no,io,kl)||(t=[1,0,0,0,1,0,0,0,1],!mf(t,to,no,io,kl))?!1:(Bl.crossVectors(br,Pr),t=[Bl.x,Bl.y,Bl.z],mf(t,to,no,io,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const $i=[new q,new q,new q,new q,new q,new q,new q,new q],Si=new q,Ol=new ba,to=new q,no=new q,io=new q,br=new q,Pr=new q,cs=new q,ha=new q,kl=new q,Bl=new q,us=new q;function mf(i,e,t,r,o){for(let a=0,c=i.length-3;a<=c;a+=3){us.fromArray(i,a);const u=o.x*Math.abs(us.x)+o.y*Math.abs(us.y)+o.z*Math.abs(us.z),d=e.dot(us),h=t.dot(us),p=r.dot(us);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>u)return!1}return!0}const Yx=new ba,pa=new q,gf=new q;class Ah{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Yx.setFromPoints(e).getCenter(r);let o=0;for(let a=0,c=e.length;a<c;a++)o=Math.max(o,r.distanceToSquared(e[a]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);const t=pa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(pa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(gf)),this.expandByPoint(pa.copy(e.center).sub(gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ki=new q,vf=new q,zl=new q,Nr=new q,_f=new q,Vl=new q,yf=new q;class Mv{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){vf.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(vf);const a=e.distanceTo(t)*.5,c=-this.direction.dot(zl),u=Nr.dot(this.direction),d=-Nr.dot(zl),h=Nr.lengthSq(),p=Math.abs(1-c*c);let v,g,_,M;if(p>0)if(v=c*d-u,g=c*u-d,M=a*p,v>=0)if(g>=-M)if(g<=M){const w=1/p;v*=w,g*=w,_=v*(v+c*g+2*u)+g*(c*v+g+2*d)+h}else g=a,v=Math.max(0,-(c*g+u)),_=-v*v+g*(g+2*d)+h;else g=-a,v=Math.max(0,-(c*g+u)),_=-v*v+g*(g+2*d)+h;else g<=-M?(v=Math.max(0,-(-c*a+u)),g=v>0?-a:Math.min(Math.max(-a,-d),a),_=-v*v+g*(g+2*d)+h):g<=M?(v=0,g=Math.min(Math.max(-a,-d),a),_=g*(g+2*d)+h):(v=Math.max(0,-(c*a+u)),g=v>0?a:Math.min(Math.max(-a,-d),a),_=-v*v+g*(g+2*d)+h);else g=c>0?-a:a,v=Math.max(0,-(c*g+u)),_=-v*v+g*(g+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(vf).addScaledVector(zl,g),_}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);const r=Ki.dot(this.direction),o=Ki.dot(Ki)-r*r,a=e.radius*e.radius;if(o>a)return null;const c=Math.sqrt(a-o),u=r-c,d=r+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,a,c,u,d;const h=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,g=this.origin;return h>=0?(r=(e.min.x-g.x)*h,o=(e.max.x-g.x)*h):(r=(e.max.x-g.x)*h,o=(e.min.x-g.x)*h),p>=0?(a=(e.min.y-g.y)*p,c=(e.max.y-g.y)*p):(a=(e.max.y-g.y)*p,c=(e.min.y-g.y)*p),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),v>=0?(u=(e.min.z-g.z)*v,d=(e.max.z-g.z)*v):(u=(e.max.z-g.z)*v,d=(e.min.z-g.z)*v),r>d||u>o)||((u>r||r!==r)&&(r=u),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,r,o,a){_f.subVectors(t,e),Vl.subVectors(r,e),yf.crossVectors(_f,Vl);let c=this.direction.dot(yf),u;if(c>0){if(o)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Nr.subVectors(this.origin,e);const d=u*this.direction.dot(Vl.crossVectors(Nr,Vl));if(d<0)return null;const h=u*this.direction.dot(_f.cross(Nr));if(h<0||d+h>c)return null;const p=-u*Nr.dot(yf);return p<0?null:this.at(p/c,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,r,o,a,c,u,d,h,p,v,g,_,M,w,S){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,a,c,u,d,h,p,v,g,_,M,w,S)}set(e,t,r,o,a,c,u,d,h,p,v,g,_,M,w,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=a,y[5]=c,y[9]=u,y[13]=d,y[2]=h,y[6]=p,y[10]=v,y[14]=g,y[3]=_,y[7]=M,y[11]=w,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/ro.setFromMatrixColumn(e,0).length(),a=1/ro.setFromMatrixColumn(e,1).length(),c=1/ro.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*a,t[5]=r[5]*a,t[6]=r[6]*a,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,a=e.z,c=Math.cos(r),u=Math.sin(r),d=Math.cos(o),h=Math.sin(o),p=Math.cos(a),v=Math.sin(a);if(e.order==="XYZ"){const g=c*p,_=c*v,M=u*p,w=u*v;t[0]=d*p,t[4]=-d*v,t[8]=h,t[1]=_+M*h,t[5]=g-w*h,t[9]=-u*d,t[2]=w-g*h,t[6]=M+_*h,t[10]=c*d}else if(e.order==="YXZ"){const g=d*p,_=d*v,M=h*p,w=h*v;t[0]=g+w*u,t[4]=M*u-_,t[8]=c*h,t[1]=c*v,t[5]=c*p,t[9]=-u,t[2]=_*u-M,t[6]=w+g*u,t[10]=c*d}else if(e.order==="ZXY"){const g=d*p,_=d*v,M=h*p,w=h*v;t[0]=g-w*u,t[4]=-c*v,t[8]=M+_*u,t[1]=_+M*u,t[5]=c*p,t[9]=w-g*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const g=c*p,_=c*v,M=u*p,w=u*v;t[0]=d*p,t[4]=M*h-_,t[8]=g*h+w,t[1]=d*v,t[5]=w*h+g,t[9]=_*h-M,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const g=c*d,_=c*h,M=u*d,w=u*h;t[0]=d*p,t[4]=w-g*v,t[8]=M*v+_,t[1]=v,t[5]=c*p,t[9]=-u*p,t[2]=-h*p,t[6]=_*v+M,t[10]=g-w*v}else if(e.order==="XZY"){const g=c*d,_=c*h,M=u*d,w=u*h;t[0]=d*p,t[4]=-v,t[8]=h*p,t[1]=g*v+w,t[5]=c*p,t[9]=_*v-M,t[2]=M*v-_,t[6]=u*p,t[10]=w*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($x,e,Kx)}lookAt(e,t,r){const o=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Lr.crossVectors(r,ei),Lr.lengthSq()===0&&(Math.abs(r.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Lr.crossVectors(r,ei)),Lr.normalize(),Hl.crossVectors(ei,Lr),o[0]=Lr.x,o[4]=Hl.x,o[8]=ei.x,o[1]=Lr.y,o[5]=Hl.y,o[9]=ei.y,o[2]=Lr.z,o[6]=Hl.z,o[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,a=this.elements,c=r[0],u=r[4],d=r[8],h=r[12],p=r[1],v=r[5],g=r[9],_=r[13],M=r[2],w=r[6],S=r[10],y=r[14],C=r[3],R=r[7],T=r[11],B=r[15],I=o[0],D=o[4],F=o[8],b=o[12],E=o[1],N=o[5],G=o[9],H=o[13],X=o[2],ae=o[6],Q=o[10],J=o[14],W=o[3],se=o[7],le=o[11],z=o[15];return a[0]=c*I+u*E+d*X+h*W,a[4]=c*D+u*N+d*ae+h*se,a[8]=c*F+u*G+d*Q+h*le,a[12]=c*b+u*H+d*J+h*z,a[1]=p*I+v*E+g*X+_*W,a[5]=p*D+v*N+g*ae+_*se,a[9]=p*F+v*G+g*Q+_*le,a[13]=p*b+v*H+g*J+_*z,a[2]=M*I+w*E+S*X+y*W,a[6]=M*D+w*N+S*ae+y*se,a[10]=M*F+w*G+S*Q+y*le,a[14]=M*b+w*H+S*J+y*z,a[3]=C*I+R*E+T*X+B*W,a[7]=C*D+R*N+T*ae+B*se,a[11]=C*F+R*G+T*Q+B*le,a[15]=C*b+R*H+T*J+B*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],a=e[12],c=e[1],u=e[5],d=e[9],h=e[13],p=e[2],v=e[6],g=e[10],_=e[14],M=e[3],w=e[7],S=e[11],y=e[15];return M*(+a*d*v-o*h*v-a*u*g+r*h*g+o*u*_-r*d*_)+w*(+t*d*_-t*h*g+a*c*g-o*c*_+o*h*p-a*d*p)+S*(+t*h*v-t*u*_-a*c*v+r*c*_+a*u*p-r*h*p)+y*(-o*u*p-t*d*v+t*u*g+o*c*v-r*c*g+r*d*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],a=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],v=e[9],g=e[10],_=e[11],M=e[12],w=e[13],S=e[14],y=e[15],C=v*S*h-w*g*h+w*d*_-u*S*_-v*d*y+u*g*y,R=M*g*h-p*S*h-M*d*_+c*S*_+p*d*y-c*g*y,T=p*w*h-M*v*h+M*u*_-c*w*_-p*u*y+c*v*y,B=M*v*d-p*w*d-M*u*g+c*w*g+p*u*S-c*v*S,I=t*C+r*R+o*T+a*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/I;return e[0]=C*D,e[1]=(w*g*a-v*S*a-w*o*_+r*S*_+v*o*y-r*g*y)*D,e[2]=(u*S*a-w*d*a+w*o*h-r*S*h-u*o*y+r*d*y)*D,e[3]=(v*d*a-u*g*a-v*o*h+r*g*h+u*o*_-r*d*_)*D,e[4]=R*D,e[5]=(p*S*a-M*g*a+M*o*_-t*S*_-p*o*y+t*g*y)*D,e[6]=(M*d*a-c*S*a-M*o*h+t*S*h+c*o*y-t*d*y)*D,e[7]=(c*g*a-p*d*a+p*o*h-t*g*h-c*o*_+t*d*_)*D,e[8]=T*D,e[9]=(M*v*a-p*w*a-M*r*_+t*w*_+p*r*y-t*v*y)*D,e[10]=(c*w*a-M*u*a+M*r*h-t*w*h-c*r*y+t*u*y)*D,e[11]=(p*u*a-c*v*a-p*r*h+t*v*h+c*r*_-t*u*_)*D,e[12]=B*D,e[13]=(p*w*o-M*v*o+M*r*g-t*w*g-p*r*S+t*v*S)*D,e[14]=(M*u*o-c*w*o-M*r*d+t*w*d+c*r*S-t*u*S)*D,e[15]=(c*v*o-p*u*o+p*r*d-t*v*d-c*r*g+t*u*g)*D,this}scale(e){const t=this.elements,r=e.x,o=e.y,a=e.z;return t[0]*=r,t[4]*=o,t[8]*=a,t[1]*=r,t[5]*=o,t[9]*=a,t[2]*=r,t[6]*=o,t[10]*=a,t[3]*=r,t[7]*=o,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),a=1-r,c=e.x,u=e.y,d=e.z,h=a*c,p=a*u;return this.set(h*c+r,h*u-o*d,h*d+o*u,0,h*u+o*d,p*u+r,p*d-o*c,0,h*d-o*u,p*d+o*c,a*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,a,c){return this.set(1,r,a,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,a=t._x,c=t._y,u=t._z,d=t._w,h=a+a,p=c+c,v=u+u,g=a*h,_=a*p,M=a*v,w=c*p,S=c*v,y=u*v,C=d*h,R=d*p,T=d*v,B=r.x,I=r.y,D=r.z;return o[0]=(1-(w+y))*B,o[1]=(_+T)*B,o[2]=(M-R)*B,o[3]=0,o[4]=(_-T)*I,o[5]=(1-(g+y))*I,o[6]=(S+C)*I,o[7]=0,o[8]=(M+R)*D,o[9]=(S-C)*D,o[10]=(1-(g+w))*D,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let a=ro.set(o[0],o[1],o[2]).length();const c=ro.set(o[4],o[5],o[6]).length(),u=ro.set(o[8],o[9],o[10]).length();this.determinant()<0&&(a=-a),e.x=o[12],e.y=o[13],e.z=o[14],Mi.copy(this);const h=1/a,p=1/c,v=1/u;return Mi.elements[0]*=h,Mi.elements[1]*=h,Mi.elements[2]*=h,Mi.elements[4]*=p,Mi.elements[5]*=p,Mi.elements[6]*=p,Mi.elements[8]*=v,Mi.elements[9]*=v,Mi.elements[10]*=v,t.setFromRotationMatrix(Mi),r.x=a,r.y=c,r.z=u,this}makePerspective(e,t,r,o,a,c,u=rr){const d=this.elements,h=2*a/(t-e),p=2*a/(r-o),v=(t+e)/(t-e),g=(r+o)/(r-o);let _,M;if(u===rr)_=-(c+a)/(c-a),M=-2*c*a/(c-a);else if(u===xc)_=-c/(c-a),M=-c*a/(c-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return d[0]=h,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=p,d[9]=g,d[13]=0,d[2]=0,d[6]=0,d[10]=_,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,a,c,u=rr){const d=this.elements,h=1/(t-e),p=1/(r-o),v=1/(c-a),g=(t+e)*h,_=(r+o)*p;let M,w;if(u===rr)M=(c+a)*v,w=-2*v;else if(u===xc)M=a*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-g,d[1]=0,d[5]=2*p,d[9]=0,d[13]=-_,d[2]=0,d[6]=0,d[10]=w,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const ro=new q,Mi=new Xt,$x=new q(0,0,0),Kx=new q(1,1,1),Lr=new q,Hl=new q,ei=new q,Sg=new Xt,Mg=new ar;class Fi{constructor(e=0,t=0,r=0,o=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,a=o[0],c=o[4],u=o[8],d=o[1],h=o[5],p=o[9],v=o[2],g=o[6],_=o[10];switch(t){case"XYZ":this._y=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-c,a)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-At(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,_),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-v,a),this._z=0);break;case"ZXY":this._x=Math.asin(At(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-At(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-v,a)):(this._x=0,this._y=Math.atan2(u,_));break;case"XZY":this._z=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Sg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sg,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Mg.setFromEuler(this),this.setFromQuaternion(Mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class Rh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jx=0;const Eg=new q,so=new ar,Ji=new Xt,Gl=new q,ma=new q,Zx=new q,Qx=new ar,wg=new q(1,0,0),Tg=new q(0,1,0),Cg=new q(0,0,1),Ag={type:"added"},eS={type:"removed"},oo={type:"childadded",child:null},xf={type:"childremoved",child:null};class bn extends No{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new q,t=new Fi,r=new ar,o=new q(1,1,1);function a(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(a),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Xt},normalMatrix:{value:new Mt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(wg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(Cg,e)}translateOnAxis(e,t){return Eg.copy(e).applyQuaternion(this.quaternion),this.position.add(Eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(Cg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Gl.copy(e):Gl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ma,Gl,this.up):Ji.lookAt(Gl,ma,this.up),this.quaternion.setFromRotationMatrix(Ji),o&&(Ji.extractRotation(o.matrixWorld),so.setFromRotationMatrix(Ji),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ag),oo.child=e,this.dispatchEvent(oo),oo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eS),xf.child=e,this.dispatchEvent(xf),xf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ag),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,Zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let a=0,c=o.length;a<c;a++)o[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function a(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=a(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const v=d[h];a(e.shapes,v)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(a(e.materials,this.material[d]));o.material=u}else o.material=a(e.materials,this.material);if(this.children.length>0){o.children=[];for(let u=0;u<this.children.length;u++)o.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];o.animations.push(a(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),p=c(e.images),v=c(e.shapes),g=c(e.skeletons),_=c(e.animations),M=c(e.nodes);u.length>0&&(r.geometries=u),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),p.length>0&&(r.images=p),v.length>0&&(r.shapes=v),g.length>0&&(r.skeletons=g),_.length>0&&(r.animations=_),M.length>0&&(r.nodes=M)}return r.object=o,r;function c(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}bn.DEFAULT_UP=new q(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new q,Zi=new q,Sf=new q,Qi=new q,ao=new q,lo=new q,Rg=new q,Mf=new q,Ef=new q,wf=new q,Tf=new Qt,Cf=new Qt,Af=new Qt;class Ti{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ei.subVectors(e,t),o.cross(Ei);const a=o.lengthSq();return a>0?o.multiplyScalar(1/Math.sqrt(a)):o.set(0,0,0)}static getBarycoord(e,t,r,o,a){Ei.subVectors(o,t),Zi.subVectors(r,t),Sf.subVectors(e,t);const c=Ei.dot(Ei),u=Ei.dot(Zi),d=Ei.dot(Sf),h=Zi.dot(Zi),p=Zi.dot(Sf),v=c*h-u*u;if(v===0)return a.set(0,0,0),null;const g=1/v,_=(h*d-u*p)*g,M=(c*p-u*d)*g;return a.set(1-_-M,M,_)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,r,o,a,c,u,d){return this.getBarycoord(e,t,r,o,Qi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,Qi.x),d.addScaledVector(c,Qi.y),d.addScaledVector(u,Qi.z),d)}static getInterpolatedAttribute(e,t,r,o,a,c){return Tf.setScalar(0),Cf.setScalar(0),Af.setScalar(0),Tf.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,r),Af.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Tf,a.x),c.addScaledVector(Cf,a.y),c.addScaledVector(Af,a.z),c}static isFrontFacing(e,t,r,o){return Ei.subVectors(r,t),Zi.subVectors(e,t),Ei.cross(Zi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),Ei.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,a){return Ti.getInterpolation(e,this.a,this.b,this.c,t,r,o,a)}containsPoint(e){return Ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,a=this.c;let c,u;ao.subVectors(o,r),lo.subVectors(a,r),Mf.subVectors(e,r);const d=ao.dot(Mf),h=lo.dot(Mf);if(d<=0&&h<=0)return t.copy(r);Ef.subVectors(e,o);const p=ao.dot(Ef),v=lo.dot(Ef);if(p>=0&&v<=p)return t.copy(o);const g=d*v-p*h;if(g<=0&&d>=0&&p<=0)return c=d/(d-p),t.copy(r).addScaledVector(ao,c);wf.subVectors(e,a);const _=ao.dot(wf),M=lo.dot(wf);if(M>=0&&_<=M)return t.copy(a);const w=_*h-d*M;if(w<=0&&h>=0&&M<=0)return u=h/(h-M),t.copy(r).addScaledVector(lo,u);const S=p*M-_*v;if(S<=0&&v-p>=0&&_-M>=0)return Rg.subVectors(a,o),u=(v-p)/(v-p+(_-M)),t.copy(o).addScaledVector(Rg,u);const y=1/(S+w+g);return c=w*y,u=g*y,t.copy(r).addScaledVector(ao,c).addScaledVector(lo,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ev={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Rf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Rt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=It.workingColorSpace){return this.r=e,this.g=t,this.b=r,It.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=It.workingColorSpace){if(e=Ox(e,1),t=At(t,0,1),r=At(r,0,1),t===0)this.r=this.g=this.b=r;else{const a=r<=.5?r*(1+t):r+t-r*t,c=2*r-a;this.r=Rf(c,a,e+1/3),this.g=Rf(c,a,e),this.b=Rf(c,a,e-1/3)}return It.toWorkingColorSpace(this,o),this}setStyle(e,t=In){function r(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const c=o[1],u=o[2];switch(c){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return r(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=o[1],c=a.length;if(c===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){const r=Ev[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Mo(e.r),this.g=Mo(e.g),this.b=Mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return It.fromWorkingColorSpace(An.copy(this),e),Math.round(At(An.r*255,0,255))*65536+Math.round(At(An.g*255,0,255))*256+Math.round(At(An.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(An.copy(this),t);const r=An.r,o=An.g,a=An.b,c=Math.max(r,o,a),u=Math.min(r,o,a);let d,h;const p=(u+c)/2;if(u===c)d=0,h=0;else{const v=c-u;switch(h=p<=.5?v/(c+u):v/(2-c-u),c){case r:d=(o-a)/v+(o<a?6:0);break;case o:d=(a-r)/v+2;break;case a:d=(r-o)/v+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=In){It.fromWorkingColorSpace(An.copy(this),e);const t=An.r,r=An.g,o=An.b;return e!==In?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Wl);const r=ff(Dr.h,Wl.h,t),o=ff(Dr.s,Wl.s,t),a=ff(Dr.l,Wl.l,t);return this.setHSL(r,o,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,a=e.elements;return this.r=a[0]*t+a[3]*r+a[6]*o,this.g=a[1]*t+a[4]*r+a[7]*o,this.b=a[2]*t+a[5]*r+a[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Rt;Rt.NAMES=Ev;let tS=0;class Pa extends No{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tS++}),this.uuid=Lo(),this.name="",this.type="Material",this.blending=xo,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Md,this.blendDst=Ed,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=wo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==xo&&(r.blending=this.blending),this.side!==Wr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Md&&(r.blendSrc=this.blendSrc),this.blendDst!==Ed&&(r.blendDst=this.blendDst),this.blendEquation!==ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==wo&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pg&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(a){const c=[];for(const u in a){const d=a[u];delete d.metadata,c.push(d)}return c}if(t){const a=o(e.textures),c=o(e.images);a.length>0&&(r.textures=a),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let a=0;a!==o;++a)r[a]=t[a].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bh extends Pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=sv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rn=new q,Xl=new Fe;let nS=0;class ii{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=mg,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,a=this.itemSize;o<a;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=da(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Xn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=da(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=da(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=da(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=da(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),r=Xn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),r=Xn(r,this.array),o=Xn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,a){return e*=this.itemSize,this.normalized&&(t=Xn(t,this.array),r=Xn(r,this.array),o=Xn(o,this.array),a=Xn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mg&&(e.usage=this.usage),e}}class wv extends ii{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Tv extends ii{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Un extends ii{constructor(e,t,r){super(new Float32Array(e),t,r)}}let iS=0;const fi=new Xt,bf=new bn,co=new q,ti=new ba,ga=new ba,hn=new q;class Ri extends No{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iS++}),this.uuid=Lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xv(e)?Tv:wv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const a=new Mt().getNormalMatrix(e);r.applyNormalMatrix(a),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,r){return fi.makeTranslation(e,t,r),this.applyMatrix4(fi),this}scale(e,t,r){return fi.makeScale(e,t,r),this.applyMatrix4(fi),this}lookAt(e){return bf.lookAt(e),bf.updateMatrix(),this.applyMatrix4(bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(co).negate(),this.translate(co.x,co.y,co.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,a=e.length;o<a;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Un(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const a=e[o];t.setXYZ(o,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ti.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ah);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let a=0,c=t.length;a<c;a++){const u=t[a];ga.setFromBufferAttribute(u),this.morphTargetsRelative?(hn.addVectors(ti.min,ga.min),ti.expandByPoint(hn),hn.addVectors(ti.max,ga.max),ti.expandByPoint(hn)):(ti.expandByPoint(ga.min),ti.expandByPoint(ga.max))}ti.getCenter(r);let o=0;for(let a=0,c=e.count;a<c;a++)hn.fromBufferAttribute(e,a),o=Math.max(o,r.distanceToSquared(hn));if(t)for(let a=0,c=t.length;a<c;a++){const u=t[a],d=this.morphTargetsRelative;for(let h=0,p=u.count;h<p;h++)hn.fromBufferAttribute(u,h),d&&(co.fromBufferAttribute(e,h),hn.add(co)),o=Math.max(o,r.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let F=0;F<r.count;F++)u[F]=new q,d[F]=new q;const h=new q,p=new q,v=new q,g=new Fe,_=new Fe,M=new Fe,w=new q,S=new q;function y(F,b,E){h.fromBufferAttribute(r,F),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,E),g.fromBufferAttribute(a,F),_.fromBufferAttribute(a,b),M.fromBufferAttribute(a,E),p.sub(h),v.sub(h),_.sub(g),M.sub(g);const N=1/(_.x*M.y-M.x*_.y);isFinite(N)&&(w.copy(p).multiplyScalar(M.y).addScaledVector(v,-_.y).multiplyScalar(N),S.copy(v).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(N),u[F].add(w),u[b].add(w),u[E].add(w),d[F].add(S),d[b].add(S),d[E].add(S))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let F=0,b=C.length;F<b;++F){const E=C[F],N=E.start,G=E.count;for(let H=N,X=N+G;H<X;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const R=new q,T=new q,B=new q,I=new q;function D(F){B.fromBufferAttribute(o,F),I.copy(B);const b=u[F];R.copy(b),R.sub(B.multiplyScalar(B.dot(b))).normalize(),T.crossVectors(I,b);const N=T.dot(d[F])<0?-1:1;c.setXYZW(F,R.x,R.y,R.z,N)}for(let F=0,b=C.length;F<b;++F){const E=C[F],N=E.start,G=E.count;for(let H=N,X=N+G;H<X;H+=3)D(e.getX(H+0)),D(e.getX(H+1)),D(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ii(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let g=0,_=r.count;g<_;g++)r.setXYZ(g,0,0,0);const o=new q,a=new q,c=new q,u=new q,d=new q,h=new q,p=new q,v=new q;if(e)for(let g=0,_=e.count;g<_;g+=3){const M=e.getX(g+0),w=e.getX(g+1),S=e.getX(g+2);o.fromBufferAttribute(t,M),a.fromBufferAttribute(t,w),c.fromBufferAttribute(t,S),p.subVectors(c,a),v.subVectors(o,a),p.cross(v),u.fromBufferAttribute(r,M),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,S),u.add(p),d.add(p),h.add(p),r.setXYZ(M,u.x,u.y,u.z),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(S,h.x,h.y,h.z)}else for(let g=0,_=t.count;g<_;g+=3)o.fromBufferAttribute(t,g+0),a.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),p.subVectors(c,a),v.subVectors(o,a),p.cross(v),r.setXYZ(g+0,p.x,p.y,p.z),r.setXYZ(g+1,p.x,p.y,p.z),r.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(u,d){const h=u.array,p=u.itemSize,v=u.normalized,g=new h.constructor(d.length*p);let _=0,M=0;for(let w=0,S=d.length;w<S;w++){u.isInterleavedBufferAttribute?_=d[w]*u.data.stride+u.offset:_=d[w]*p;for(let y=0;y<p;y++)g[M++]=h[_++]}return new ii(g,p,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ri,r=this.index.array,o=this.attributes;for(const u in o){const d=o[u],h=e(d,r);t.setAttribute(u,h)}const a=this.morphAttributes;for(const u in a){const d=[],h=a[u];for(let p=0,v=h.length;p<v;p++){const g=h[p],_=e(g,r);d.push(_)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let a=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let v=0,g=h.length;v<g;v++){const _=h[v];p.push(_.toJSON(e.data))}p.length>0&&(o[d]=p,a=!0)}a&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const h in o){const p=o[h];this.setAttribute(h,p.clone(t))}const a=e.morphAttributes;for(const h in a){const p=[],v=a[h];for(let g=0,_=v.length;g<_;g++)p.push(v[g].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,p=c.length;h<p;h++){const v=c[h];this.addGroup(v.start,v.count,v.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bg=new Xt,fs=new Mv,jl=new Ah,Pg=new q,ql=new q,Yl=new q,$l=new q,Pf=new q,Kl=new q,Ng=new q,Jl=new q;class Sn extends bn{constructor(e=new Ri,t=new bh){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,c=o.length;a<c;a++){const u=o[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,a=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const u=this.morphTargetInfluences;if(a&&u){Kl.set(0,0,0);for(let d=0,h=a.length;d<h;d++){const p=u[d],v=a[d];p!==0&&(Pf.fromBufferAttribute(v,e),c?Kl.addScaledVector(Pf,p):Kl.addScaledVector(Pf.sub(t),p))}t.add(Kl)}return t}raycast(e,t){const r=this.geometry,o=this.material,a=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),jl.copy(r.boundingSphere),jl.applyMatrix4(a),fs.copy(e.ray).recast(e.near),!(jl.containsPoint(fs.origin)===!1&&(fs.intersectSphere(jl,Pg)===null||fs.origin.distanceToSquared(Pg)>(e.far-e.near)**2))&&(bg.copy(a).invert(),fs.copy(e.ray).applyMatrix4(bg),!(r.boundingBox!==null&&fs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,r){let o;const a=this.geometry,c=this.material,u=a.index,d=a.attributes.position,h=a.attributes.uv,p=a.attributes.uv1,v=a.attributes.normal,g=a.groups,_=a.drawRange;if(u!==null)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const S=g[M],y=c[S.materialIndex],C=Math.max(S.start,_.start),R=Math.min(u.count,Math.min(S.start+S.count,_.start+_.count));for(let T=C,B=R;T<B;T+=3){const I=u.getX(T),D=u.getX(T+1),F=u.getX(T+2);o=Zl(this,y,e,r,h,p,v,I,D,F),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,_.start),w=Math.min(u.count,_.start+_.count);for(let S=M,y=w;S<y;S+=3){const C=u.getX(S),R=u.getX(S+1),T=u.getX(S+2);o=Zl(this,c,e,r,h,p,v,C,R,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,w=g.length;M<w;M++){const S=g[M],y=c[S.materialIndex],C=Math.max(S.start,_.start),R=Math.min(d.count,Math.min(S.start+S.count,_.start+_.count));for(let T=C,B=R;T<B;T+=3){const I=T,D=T+1,F=T+2;o=Zl(this,y,e,r,h,p,v,I,D,F),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,_.start),w=Math.min(d.count,_.start+_.count);for(let S=M,y=w;S<y;S+=3){const C=S,R=S+1,T=S+2;o=Zl(this,c,e,r,h,p,v,C,R,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function rS(i,e,t,r,o,a,c,u){let d;if(e.side===qn?d=r.intersectTriangle(c,a,o,!0,u):d=r.intersectTriangle(o,a,c,e.side===Wr,u),d===null)return null;Jl.copy(u),Jl.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Jl);return h<t.near||h>t.far?null:{distance:h,point:Jl.clone(),object:i}}function Zl(i,e,t,r,o,a,c,u,d,h){i.getVertexPosition(u,ql),i.getVertexPosition(d,Yl),i.getVertexPosition(h,$l);const p=rS(i,e,t,r,ql,Yl,$l,Ng);if(p){const v=new q;Ti.getBarycoord(Ng,ql,Yl,$l,v),o&&(p.uv=Ti.getInterpolatedAttribute(o,u,d,h,v,new Fe)),a&&(p.uv1=Ti.getInterpolatedAttribute(a,u,d,h,v,new Fe)),c&&(p.normal=Ti.getInterpolatedAttribute(c,u,d,h,v,new q),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const g={a:u,b:d,c:h,normal:new q,materialIndex:0};Ti.getNormal(ql,Yl,$l,g.normal),p.face=g,p.barycoord=v}return p}class Na extends Ri{constructor(e=1,t=1,r=1,o=1,a=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:a,depthSegments:c};const u=this;o=Math.floor(o),a=Math.floor(a),c=Math.floor(c);const d=[],h=[],p=[],v=[];let g=0,_=0;M("z","y","x",-1,-1,r,t,e,c,a,0),M("z","y","x",1,-1,r,t,-e,c,a,1),M("x","z","y",1,1,e,r,t,o,c,2),M("x","z","y",1,-1,e,r,-t,o,c,3),M("x","y","z",1,-1,e,t,r,o,a,4),M("x","y","z",-1,-1,e,t,-r,o,a,5),this.setIndex(d),this.setAttribute("position",new Un(h,3)),this.setAttribute("normal",new Un(p,3)),this.setAttribute("uv",new Un(v,2));function M(w,S,y,C,R,T,B,I,D,F,b){const E=T/D,N=B/F,G=T/2,H=B/2,X=I/2,ae=D+1,Q=F+1;let J=0,W=0;const se=new q;for(let le=0;le<Q;le++){const z=le*N-H;for(let ne=0;ne<ae;ne++){const De=ne*E-G;se[w]=De*C,se[S]=z*R,se[y]=X,h.push(se.x,se.y,se.z),se[w]=0,se[S]=0,se[y]=I>0?1:-1,p.push(se.x,se.y,se.z),v.push(ne/D),v.push(1-le/F),J+=1}}for(let le=0;le<F;le++)for(let z=0;z<D;z++){const ne=g+z+ae*le,De=g+z+ae*(le+1),ie=g+(z+1)+ae*(le+1),ve=g+(z+1)+ae*le;d.push(ne,De,ve),d.push(De,ie,ve),W+=6}u.addGroup(_,W,b),_+=W,g+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Na(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Po(i){const e={};for(const t in i){e[t]={};for(const r in i[t]){const o=i[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Dn(i){const e={};for(let t=0;t<i.length;t++){const r=Po(i[t]);for(const o in r)e[o]=r[o]}return e}function sS(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cv(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const oS={clone:Po,merge:Dn};var aS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jr extends Pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aS,this.fragmentShader=lS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Po(e.uniforms),this.uniformsGroups=sS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Av extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=rr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ir=new q,Lg=new Fe,Dg=new Fe;class di extends Av{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=oh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(uf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oh*2*Math.atan(Math.tan(uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Lg,Dg),t.subVectors(Dg,Lg)}setViewOffset(e,t,r,o,a,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(uf*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,a=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;a+=c.offsetX*o/d,t-=c.offsetY*r/h,o*=c.width/d,r*=c.height/h}const u=this.filmOffset;u!==0&&(a+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const uo=-90,fo=1;class cS extends bn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new di(uo,fo,e,t);o.layers=this.layers,this.add(o);const a=new di(uo,fo,e,t);a.layers=this.layers,this.add(a);const c=new di(uo,fo,e,t);c.layers=this.layers,this.add(c);const u=new di(uo,fo,e,t);u.layers=this.layers,this.add(u);const d=new di(uo,fo,e,t);d.layers=this.layers,this.add(d);const h=new di(uo,fo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,a,c,u,d]=t;for(const h of t)this.remove(h);if(e===rr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===xc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,c,u,d,h,p]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,a),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,u),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,o),e.render(t,p),e.setRenderTarget(v,g,_),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Rv extends Rn{constructor(e,t,r,o,a,c,u,d,h,p){e=e!==void 0?e:[],t=t!==void 0?t:To,super(e,t,r,o,a,c,u,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uS extends Ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Rv(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ci}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Na(5,5,5),a=new jr({name:"CubemapFromEquirect",uniforms:Po(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:qn,blending:zr});a.uniforms.tEquirect.value=t;const c=new Sn(o,a),u=t.minFilter;return t.minFilter===Br&&(t.minFilter=Ci),new cS(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,o){const a=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(a)}}class vo extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fS={type:"move"};class Nf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,a=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const w of e.hand.values()){const S=t.getJointPose(w,r),y=this._getHandJoint(h,w);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const p=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],g=p.position.distanceTo(v.position),_=.02,M=.005;h.inputState.pinching&&g>_+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=_-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,r),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1));u!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&a!==null&&(o=a),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(fS)))}return u!==null&&(u.visible=o!==null),d!==null&&(d.visible=a!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new vo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}class bv extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dS extends Rn{constructor(e=null,t=1,r=1,o,a,c,u,d,h=ni,p=ni,v,g){super(null,c,u,d,h,p,o,a,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lf=new q,hS=new q,pS=new Mt;class vs{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Lf.subVectors(r,t).cross(hS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Lf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/o;return a<0||a>1?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||pS.getNormalMatrix(e),o=this.coplanarPoint(Lf).applyMatrix4(e),a=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ds=new Ah,Ql=new q;class Ph{constructor(e=new vs,t=new vs,r=new vs,o=new vs,a=new vs,c=new vs){this.planes=[e,t,r,o,a,c]}set(e,t,r,o,a,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(r),u[3].copy(o),u[4].copy(a),u[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=rr){const r=this.planes,o=e.elements,a=o[0],c=o[1],u=o[2],d=o[3],h=o[4],p=o[5],v=o[6],g=o[7],_=o[8],M=o[9],w=o[10],S=o[11],y=o[12],C=o[13],R=o[14],T=o[15];if(r[0].setComponents(d-a,g-h,S-_,T-y).normalize(),r[1].setComponents(d+a,g+h,S+_,T+y).normalize(),r[2].setComponents(d+c,g+p,S+M,T+C).normalize(),r[3].setComponents(d-c,g-p,S-M,T-C).normalize(),r[4].setComponents(d-u,g-v,S-w,T-R).normalize(),t===rr)r[5].setComponents(d+u,g+v,S+w,T+R).normalize();else if(t===xc)r[5].setComponents(u,v,w,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){return ds.center.set(0,0,0),ds.radius=.7071067811865476,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Ql.x=o.normal.x>0?e.max.x:e.min.x,Ql.y=o.normal.y>0?e.max.y:e.min.y,Ql.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Ql)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ah extends Rn{constructor(e,t,r,o,a,c,u,d,h){super(e,t,r,o,a,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pv extends Rn{constructor(e,t,r,o,a,c,u,d,h,p=So){if(p!==So&&p!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===So&&(r=Ss),r===void 0&&p===Ro&&(r=Ao),super(null,o,a,c,u,d,p,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:ni,this.minFilter=d!==void 0?d:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ch(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),a=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),a+=r.distanceTo(o),t.push(a),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const r=this.getLengths();let o=0;const a=r.length;let c;t?c=t:c=e*r[a-1];let u=0,d=a-1,h;for(;u<=d;)if(o=Math.floor(u+(d-u)/2),h=r[o]-c,h<0)u=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,r[o]===c)return o/(a-1);const p=r[o],g=r[o+1]-p,_=(c-p)/g;return(o+_)/(a-1)}getTangent(e,t){let o=e-1e-4,a=e+1e-4;o<0&&(o=0),a>1&&(a=1);const c=this.getPoint(o),u=this.getPoint(a),d=t||(c.isVector2?new Fe:new q);return d.copy(u).sub(c).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t=!1){const r=new q,o=[],a=[],c=[],u=new q,d=new Xt;for(let _=0;_<=e;_++){const M=_/e;o[_]=this.getTangentAt(M,new q)}a[0]=new q,c[0]=new q;let h=Number.MAX_VALUE;const p=Math.abs(o[0].x),v=Math.abs(o[0].y),g=Math.abs(o[0].z);p<=h&&(h=p,r.set(1,0,0)),v<=h&&(h=v,r.set(0,1,0)),g<=h&&r.set(0,0,1),u.crossVectors(o[0],r).normalize(),a[0].crossVectors(o[0],u),c[0].crossVectors(o[0],a[0]);for(let _=1;_<=e;_++){if(a[_]=a[_-1].clone(),c[_]=c[_-1].clone(),u.crossVectors(o[_-1],o[_]),u.length()>Number.EPSILON){u.normalize();const M=Math.acos(At(o[_-1].dot(o[_]),-1,1));a[_].applyMatrix4(d.makeRotationAxis(u,M))}c[_].crossVectors(o[_],a[_])}if(t===!0){let _=Math.acos(At(a[0].dot(a[e]),-1,1));_/=e,o[0].dot(u.crossVectors(a[0],a[e]))>0&&(_=-_);for(let M=1;M<=e;M++)a[M].applyMatrix4(d.makeRotationAxis(o[M],_*M)),c[M].crossVectors(o[M],a[M])}return{tangents:o,normals:a,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Nh extends Oi{constructor(e=0,t=0,r=1,o=1,a=0,c=Math.PI*2,u=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=a,this.aEndAngle=c,this.aClockwise=u,this.aRotation=d}getPoint(e,t=new Fe){const r=t,o=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const c=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=o;for(;a>o;)a-=o;a<Number.EPSILON&&(c?a=0:a=o),this.aClockwise===!0&&!c&&(a===o?a=-o:a=a-o);const u=this.aStartAngle+e*a;let d=this.aX+this.xRadius*Math.cos(u),h=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){const p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),g=d-this.aX,_=h-this.aY;d=g*p-_*v+this.aX,h=g*v+_*p+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mS extends Nh{constructor(e,t,r,o,a,c){super(e,t,r,r,o,a,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Lh(){let i=0,e=0,t=0,r=0;function o(a,c,u,d){i=a,e=u,t=-3*a+3*c-2*u-d,r=2*a-2*c+u+d}return{initCatmullRom:function(a,c,u,d,h){o(c,u,h*(u-a),h*(d-c))},initNonuniformCatmullRom:function(a,c,u,d,h,p,v){let g=(c-a)/h-(u-a)/(h+p)+(u-c)/p,_=(u-c)/p-(d-c)/(p+v)+(d-u)/v;g*=p,_*=p,o(c,u,g,_)},calc:function(a){const c=a*a,u=c*a;return i+e*a+t*c+r*u}}}const ec=new q,Df=new Lh,If=new Lh,Uf=new Lh;class Nv extends Oi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new q){const r=t,o=this.points,a=o.length,c=(a-(this.closed?0:1))*e;let u=Math.floor(c),d=c-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/a)+1)*a:d===0&&u===a-1&&(u=a-2,d=1);let h,p;this.closed||u>0?h=o[(u-1)%a]:(ec.subVectors(o[0],o[1]).add(o[0]),h=ec);const v=o[u%a],g=o[(u+1)%a];if(this.closed||u+2<a?p=o[(u+2)%a]:(ec.subVectors(o[a-1],o[a-2]).add(o[a-1]),p=ec),this.curveType==="centripetal"||this.curveType==="chordal"){const _=this.curveType==="chordal"?.5:.25;let M=Math.pow(h.distanceToSquared(v),_),w=Math.pow(v.distanceToSquared(g),_),S=Math.pow(g.distanceToSquared(p),_);w<1e-4&&(w=1),M<1e-4&&(M=w),S<1e-4&&(S=w),Df.initNonuniformCatmullRom(h.x,v.x,g.x,p.x,M,w,S),If.initNonuniformCatmullRom(h.y,v.y,g.y,p.y,M,w,S),Uf.initNonuniformCatmullRom(h.z,v.z,g.z,p.z,M,w,S)}else this.curveType==="catmullrom"&&(Df.initCatmullRom(h.x,v.x,g.x,p.x,this.tension),If.initCatmullRom(h.y,v.y,g.y,p.y,this.tension),Uf.initCatmullRom(h.z,v.z,g.z,p.z,this.tension));return r.set(Df.calc(d),If.calc(d),Uf.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new q().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ig(i,e,t,r,o){const a=(r-e)*.5,c=(o-t)*.5,u=i*i,d=i*u;return(2*t-2*r+a+c)*d+(-3*t+3*r-2*a-c)*u+a*i+t}function gS(i,e){const t=1-i;return t*t*e}function vS(i,e){return 2*(1-i)*i*e}function _S(i,e){return i*i*e}function xa(i,e,t,r){return gS(i,e)+vS(i,t)+_S(i,r)}function yS(i,e){const t=1-i;return t*t*t*e}function xS(i,e){const t=1-i;return 3*t*t*i*e}function SS(i,e){return 3*(1-i)*i*i*e}function MS(i,e){return i*i*i*e}function Sa(i,e,t,r,o){return yS(i,e)+xS(i,t)+SS(i,r)+MS(i,o)}class Lv extends Oi{constructor(e=new Fe,t=new Fe,r=new Fe,o=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new Fe){const r=t,o=this.v0,a=this.v1,c=this.v2,u=this.v3;return r.set(Sa(e,o.x,a.x,c.x,u.x),Sa(e,o.y,a.y,c.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ES extends Oi{constructor(e=new q,t=new q,r=new q,o=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new q){const r=t,o=this.v0,a=this.v1,c=this.v2,u=this.v3;return r.set(Sa(e,o.x,a.x,c.x,u.x),Sa(e,o.y,a.y,c.y,u.y),Sa(e,o.z,a.z,c.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dv extends Oi{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wS extends Oi{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iv extends Oi{constructor(e=new Fe,t=new Fe,r=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Fe){const r=t,o=this.v0,a=this.v1,c=this.v2;return r.set(xa(e,o.x,a.x,c.x),xa(e,o.y,a.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class TS extends Oi{constructor(e=new q,t=new q,r=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new q){const r=t,o=this.v0,a=this.v1,c=this.v2;return r.set(xa(e,o.x,a.x,c.x),xa(e,o.y,a.y,c.y),xa(e,o.z,a.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uv extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){const r=t,o=this.points,a=(o.length-1)*e,c=Math.floor(a),u=a-c,d=o[c===0?c:c-1],h=o[c],p=o[c>o.length-2?o.length-1:c+1],v=o[c>o.length-3?o.length-1:c+2];return r.set(Ig(u,d.x,h.x,p.x,v.x),Ig(u,d.y,h.y,p.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new Fe().fromArray(o))}return this}}var lh=Object.freeze({__proto__:null,ArcCurve:mS,CatmullRomCurve3:Nv,CubicBezierCurve:Lv,CubicBezierCurve3:ES,EllipseCurve:Nh,LineCurve:Dv,LineCurve3:wS,QuadraticBezierCurve:Iv,QuadraticBezierCurve3:TS,SplineCurve:Uv});class CS extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lh[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let a=0;for(;a<o.length;){if(o[a]>=r){const c=o[a]-r,u=this.curves[a],d=u.getLength(),h=d===0?0:1-c/d;return u.getPointAt(h,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,a=this.curves;o<a.length;o++){const c=a[o],u=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(u);for(let h=0;h<d.length;h++){const p=d[h];r&&r.equals(p)||(t.push(p),r=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new lh[o.type]().fromJSON(o))}return this}}class ch extends CS{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new Dv(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const a=new Iv(this.currentPoint.clone(),new Fe(e,t),new Fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,a,c){const u=new Lv(this.currentPoint.clone(),new Fe(e,t),new Fe(r,o),new Fe(a,c));return this.curves.push(u),this.currentPoint.set(a,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new Uv(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,a,c){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+u,t+d,r,o,a,c),this}absarc(e,t,r,o,a,c){return this.absellipse(e,t,r,r,o,a,c),this}ellipse(e,t,r,o,a,c,u,d){const h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+h,t+p,r,o,a,c,u,d),this}absellipse(e,t,r,o,a,c,u,d){const h=new Nh(e,t,r,o,a,c,u,d);if(this.curves.length>0){const v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);const p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Tc extends ch{constructor(e){super(e),this.uuid=Lo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new ch().fromJSON(o))}return this}}class AS{static triangulate(e,t,r=2){const o=t&&t.length,a=o?t[0]*r:e.length;let c=Fv(e,0,a,r,!0);const u=[];if(!c||c.next===c.prev)return u;let d,h,p,v,g,_,M;if(o&&(c=LS(e,t,c,r)),e.length>80*r){d=p=e[0],h=v=e[1];for(let w=r;w<a;w+=r)g=e[w],_=e[w+1],g<d&&(d=g),_<h&&(h=_),g>p&&(p=g),_>v&&(v=_);M=Math.max(p-d,v-h),M=M!==0?32767/M:0}return Ta(c,u,r,d,h,M,0),u}}function Fv(i,e,t,r,o){let a,c;if(o===GS(i,e,t,r)>0)for(a=e;a<t;a+=r)c=Ug(a,i[a],i[a+1],c);else for(a=t-r;a>=e;a-=r)c=Ug(a,i[a],i[a+1],c);return c&&Cc(c,c.next)&&(Aa(c),c=c.next),c}function Es(i,e){if(!i)return i;e||(e=i);let t=i,r;do if(r=!1,!t.steiner&&(Cc(t,t.next)||$t(t.prev,t,t.next)===0)){if(Aa(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Ta(i,e,t,r,o,a,c){if(!i)return;!c&&a&&OS(i,r,o,a);let u=i,d,h;for(;i.prev!==i.next;){if(d=i.prev,h=i.next,a?bS(i,r,o,a):RS(i)){e.push(d.i/t|0),e.push(i.i/t|0),e.push(h.i/t|0),Aa(i),i=h.next,u=h.next;continue}if(i=h,i===u){c?c===1?(i=PS(Es(i),e,t),Ta(i,e,t,r,o,a,2)):c===2&&NS(i,e,t,r,o,a):Ta(Es(i),e,t,r,o,a,1);break}}}function RS(i){const e=i.prev,t=i,r=i.next;if($t(e,t,r)>=0)return!1;const o=e.x,a=t.x,c=r.x,u=e.y,d=t.y,h=r.y,p=o<a?o<c?o:c:a<c?a:c,v=u<d?u<h?u:h:d<h?d:h,g=o>a?o>c?o:c:a>c?a:c,_=u>d?u>h?u:h:d>h?d:h;let M=r.next;for(;M!==e;){if(M.x>=p&&M.x<=g&&M.y>=v&&M.y<=_&&_o(o,u,a,d,c,h,M.x,M.y)&&$t(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function bS(i,e,t,r){const o=i.prev,a=i,c=i.next;if($t(o,a,c)>=0)return!1;const u=o.x,d=a.x,h=c.x,p=o.y,v=a.y,g=c.y,_=u<d?u<h?u:h:d<h?d:h,M=p<v?p<g?p:g:v<g?v:g,w=u>d?u>h?u:h:d>h?d:h,S=p>v?p>g?p:g:v>g?v:g,y=uh(_,M,e,t,r),C=uh(w,S,e,t,r);let R=i.prevZ,T=i.nextZ;for(;R&&R.z>=y&&T&&T.z<=C;){if(R.x>=_&&R.x<=w&&R.y>=M&&R.y<=S&&R!==o&&R!==c&&_o(u,p,d,v,h,g,R.x,R.y)&&$t(R.prev,R,R.next)>=0||(R=R.prevZ,T.x>=_&&T.x<=w&&T.y>=M&&T.y<=S&&T!==o&&T!==c&&_o(u,p,d,v,h,g,T.x,T.y)&&$t(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;R&&R.z>=y;){if(R.x>=_&&R.x<=w&&R.y>=M&&R.y<=S&&R!==o&&R!==c&&_o(u,p,d,v,h,g,R.x,R.y)&&$t(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;T&&T.z<=C;){if(T.x>=_&&T.x<=w&&T.y>=M&&T.y<=S&&T!==o&&T!==c&&_o(u,p,d,v,h,g,T.x,T.y)&&$t(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function PS(i,e,t){let r=i;do{const o=r.prev,a=r.next.next;!Cc(o,a)&&Ov(o,r,r.next,a)&&Ca(o,a)&&Ca(a,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(a.i/t|0),Aa(r),Aa(r.next),r=i=a),r=r.next}while(r!==i);return Es(r)}function NS(i,e,t,r,o,a){let c=i;do{let u=c.next.next;for(;u!==c.prev;){if(c.i!==u.i&&zS(c,u)){let d=kv(c,u);c=Es(c,c.next),d=Es(d,d.next),Ta(c,e,t,r,o,a,0),Ta(d,e,t,r,o,a,0);return}u=u.next}c=c.next}while(c!==i)}function LS(i,e,t,r){const o=[];let a,c,u,d,h;for(a=0,c=e.length;a<c;a++)u=e[a]*r,d=a<c-1?e[a+1]*r:i.length,h=Fv(i,u,d,r,!1),h===h.next&&(h.steiner=!0),o.push(BS(h));for(o.sort(DS),a=0;a<o.length;a++)t=IS(o[a],t);return t}function DS(i,e){return i.x-e.x}function IS(i,e){const t=US(i,e);if(!t)return e;const r=kv(t,i);return Es(r,r.next),Es(t,t.next)}function US(i,e){let t=e,r=-1/0,o;const a=i.x,c=i.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const g=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=a&&g>r&&(r=g,o=t.x<t.next.x?t:t.next,g===a))return o}t=t.next}while(t!==e);if(!o)return null;const u=o,d=o.x,h=o.y;let p=1/0,v;t=o;do a>=t.x&&t.x>=d&&a!==t.x&&_o(c<h?a:r,c,d,h,c<h?r:a,c,t.x,t.y)&&(v=Math.abs(c-t.y)/(a-t.x),Ca(t,i)&&(v<p||v===p&&(t.x>o.x||t.x===o.x&&FS(o,t)))&&(o=t,p=v)),t=t.next;while(t!==u);return o}function FS(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function OS(i,e,t,r){let o=i;do o.z===0&&(o.z=uh(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==i);o.prevZ.nextZ=null,o.prevZ=null,kS(o)}function kS(i){let e,t,r,o,a,c,u,d,h=1;do{for(t=i,i=null,a=null,c=0;t;){for(c++,r=t,u=0,e=0;e<h&&(u++,r=r.nextZ,!!r);e++);for(d=h;u>0||d>0&&r;)u!==0&&(d===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,u--):(o=r,r=r.nextZ,d--),a?a.nextZ=o:i=o,o.prevZ=a,a=o;t=r}a.nextZ=null,h*=2}while(c>1);return i}function uh(i,e,t,r,o){return i=(i-t)*o|0,e=(e-r)*o|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function BS(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _o(i,e,t,r,o,a,c,u){return(o-c)*(e-u)>=(i-c)*(a-u)&&(i-c)*(r-u)>=(t-c)*(e-u)&&(t-c)*(a-u)>=(o-c)*(r-u)}function zS(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!VS(i,e)&&(Ca(i,e)&&Ca(e,i)&&HS(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||Cc(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Cc(i,e){return i.x===e.x&&i.y===e.y}function Ov(i,e,t,r){const o=nc($t(i,e,t)),a=nc($t(i,e,r)),c=nc($t(t,r,i)),u=nc($t(t,r,e));return!!(o!==a&&c!==u||o===0&&tc(i,t,e)||a===0&&tc(i,r,e)||c===0&&tc(t,i,r)||u===0&&tc(t,e,r))}function tc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function nc(i){return i>0?1:i<0?-1:0}function VS(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ov(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ca(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function HS(i,e){let t=i,r=!1;const o=(i.x+e.x)/2,a=(i.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&o<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==i);return r}function kv(i,e){const t=new fh(i.i,i.x,i.y),r=new fh(e.i,e.x,e.y),o=i.next,a=e.prev;return i.next=e,e.prev=i,t.next=o,o.prev=t,r.next=t,t.prev=r,a.next=r,r.prev=a,r}function Ug(i,e,t,r){const o=new fh(i,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Aa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function GS(i,e,t,r){let o=0;for(let a=e,c=t-r;a<t;a+=r)o+=(i[c]-i[a])*(i[a+1]+i[c+1]),c=a;return o}class Hr{static area(e){const t=e.length;let r=0;for(let o=t-1,a=0;a<t;o=a++)r+=e[o].x*e[a].y-e[a].x*e[o].y;return r*.5}static isClockWise(e){return Hr.area(e)<0}static triangulateShape(e,t){const r=[],o=[],a=[];Fg(e),Og(r,e);let c=e.length;t.forEach(Fg);for(let d=0;d<t.length;d++)o.push(c),c+=t[d].length,Og(r,t[d]);const u=AS.triangulate(r,o);for(let d=0;d<u.length;d+=3)a.push(u.slice(d,d+3));return a}}function Fg(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Og(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ac extends Ri{constructor(e=new Tc([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],a=[];for(let u=0,d=e.length;u<d;u++){const h=e[u];c(h)}this.setAttribute("position",new Un(o,3)),this.setAttribute("uv",new Un(a,2)),this.computeVertexNormals();function c(u){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,v=t.depth!==void 0?t.depth:1;let g=t.bevelEnabled!==void 0?t.bevelEnabled:!0,_=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:_-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3;const y=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:WS;let R,T=!1,B,I,D,F;y&&(R=y.getSpacedPoints(p),T=!0,g=!1,B=y.computeFrenetFrames(p,!1),I=new q,D=new q,F=new q),g||(S=0,_=0,M=0,w=0);const b=u.extractPoints(h);let E=b.shape;const N=b.holes;if(!Hr.isClockWise(E)){E=E.reverse();for(let Ae=0,ye=N.length;Ae<ye;Ae++){const O=N[Ae];Hr.isClockWise(O)&&(N[Ae]=O.reverse())}}const H=Hr.triangulateShape(E,N),X=E;for(let Ae=0,ye=N.length;Ae<ye;Ae++){const O=N[Ae];E=E.concat(O)}function ae(Ae,ye,O){return ye||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ae.clone().addScaledVector(ye,O)}const Q=E.length,J=H.length;function W(Ae,ye,O){let Je,we,je;const Ne=Ae.x-ye.x,at=Ae.y-ye.y,Ie=O.x-Ae.x,U=O.y-Ae.y,P=Ne*Ne+at*at,re=Ne*U-at*Ie;if(Math.abs(re)>Number.EPSILON){const me=Math.sqrt(P),xe=Math.sqrt(Ie*Ie+U*U),he=ye.x-at/me,Qe=ye.y+Ne/me,ge=O.x-U/xe,We=O.y+Ie/xe,mt=((ge-he)*U-(We-Qe)*Ie)/(Ne*U-at*Ie);Je=he+Ne*mt-Ae.x,we=Qe+at*mt-Ae.y;const Re=Je*Je+we*we;if(Re<=2)return new Fe(Je,we);je=Math.sqrt(Re/2)}else{let me=!1;Ne>Number.EPSILON?Ie>Number.EPSILON&&(me=!0):Ne<-Number.EPSILON?Ie<-Number.EPSILON&&(me=!0):Math.sign(at)===Math.sign(U)&&(me=!0),me?(Je=-at,we=Ne,je=Math.sqrt(P)):(Je=Ne,we=at,je=Math.sqrt(P/2))}return new Fe(Je/je,we/je)}const se=[];for(let Ae=0,ye=X.length,O=ye-1,Je=Ae+1;Ae<ye;Ae++,O++,Je++)O===ye&&(O=0),Je===ye&&(Je=0),se[Ae]=W(X[Ae],X[O],X[Je]);const le=[];let z,ne=se.concat();for(let Ae=0,ye=N.length;Ae<ye;Ae++){const O=N[Ae];z=[];for(let Je=0,we=O.length,je=we-1,Ne=Je+1;Je<we;Je++,je++,Ne++)je===we&&(je=0),Ne===we&&(Ne=0),z[Je]=W(O[Je],O[je],O[Ne]);le.push(z),ne=ne.concat(z)}for(let Ae=0;Ae<S;Ae++){const ye=Ae/S,O=_*Math.cos(ye*Math.PI/2),Je=M*Math.sin(ye*Math.PI/2)+w;for(let we=0,je=X.length;we<je;we++){const Ne=ae(X[we],se[we],Je);pe(Ne.x,Ne.y,-O)}for(let we=0,je=N.length;we<je;we++){const Ne=N[we];z=le[we];for(let at=0,Ie=Ne.length;at<Ie;at++){const U=ae(Ne[at],z[at],Je);pe(U.x,U.y,-O)}}}const De=M+w;for(let Ae=0;Ae<Q;Ae++){const ye=g?ae(E[Ae],ne[Ae],De):E[Ae];T?(D.copy(B.normals[0]).multiplyScalar(ye.x),I.copy(B.binormals[0]).multiplyScalar(ye.y),F.copy(R[0]).add(D).add(I),pe(F.x,F.y,F.z)):pe(ye.x,ye.y,0)}for(let Ae=1;Ae<=p;Ae++)for(let ye=0;ye<Q;ye++){const O=g?ae(E[ye],ne[ye],De):E[ye];T?(D.copy(B.normals[Ae]).multiplyScalar(O.x),I.copy(B.binormals[Ae]).multiplyScalar(O.y),F.copy(R[Ae]).add(D).add(I),pe(F.x,F.y,F.z)):pe(O.x,O.y,v/p*Ae)}for(let Ae=S-1;Ae>=0;Ae--){const ye=Ae/S,O=_*Math.cos(ye*Math.PI/2),Je=M*Math.sin(ye*Math.PI/2)+w;for(let we=0,je=X.length;we<je;we++){const Ne=ae(X[we],se[we],Je);pe(Ne.x,Ne.y,v+O)}for(let we=0,je=N.length;we<je;we++){const Ne=N[we];z=le[we];for(let at=0,Ie=Ne.length;at<Ie;at++){const U=ae(Ne[at],z[at],Je);T?pe(U.x,U.y+R[p-1].y,R[p-1].x+O):pe(U.x,U.y,v+O)}}}ie(),ve();function ie(){const Ae=o.length/3;if(g){let ye=0,O=Q*ye;for(let Je=0;Je<J;Je++){const we=H[Je];Ce(we[2]+O,we[1]+O,we[0]+O)}ye=p+S*2,O=Q*ye;for(let Je=0;Je<J;Je++){const we=H[Je];Ce(we[0]+O,we[1]+O,we[2]+O)}}else{for(let ye=0;ye<J;ye++){const O=H[ye];Ce(O[2],O[1],O[0])}for(let ye=0;ye<J;ye++){const O=H[ye];Ce(O[0]+Q*p,O[1]+Q*p,O[2]+Q*p)}}r.addGroup(Ae,o.length/3-Ae,0)}function ve(){const Ae=o.length/3;let ye=0;Me(X,ye),ye+=X.length;for(let O=0,Je=N.length;O<Je;O++){const we=N[O];Me(we,ye),ye+=we.length}r.addGroup(Ae,o.length/3-Ae,1)}function Me(Ae,ye){let O=Ae.length;for(;--O>=0;){const Je=O;let we=O-1;we<0&&(we=Ae.length-1);for(let je=0,Ne=p+S*2;je<Ne;je++){const at=Q*je,Ie=Q*(je+1),U=ye+Je+at,P=ye+we+at,re=ye+we+Ie,me=ye+Je+Ie;$e(U,P,re,me)}}}function pe(Ae,ye,O){d.push(Ae),d.push(ye),d.push(O)}function Ce(Ae,ye,O){Oe(Ae),Oe(ye),Oe(O);const Je=o.length/3,we=C.generateTopUV(r,o,Je-3,Je-2,Je-1);_t(we[0]),_t(we[1]),_t(we[2])}function $e(Ae,ye,O,Je){Oe(Ae),Oe(ye),Oe(Je),Oe(ye),Oe(O),Oe(Je);const we=o.length/3,je=C.generateSideWallUV(r,o,we-6,we-3,we-2,we-1);_t(je[0]),_t(je[1]),_t(je[3]),_t(je[1]),_t(je[2]),_t(je[3])}function Oe(Ae){o.push(d[Ae*3+0]),o.push(d[Ae*3+1]),o.push(d[Ae*3+2])}function _t(Ae){a.push(Ae.x),a.push(Ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return XS(t,r,e)}static fromJSON(e,t){const r=[];for(let a=0,c=e.shapes.length;a<c;a++){const u=t[e.shapes[a]];r.push(u)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new lh[o.type]().fromJSON(o)),new Ac(r,e.options)}}const WS={generateTopUV:function(i,e,t,r,o){const a=e[t*3],c=e[t*3+1],u=e[r*3],d=e[r*3+1],h=e[o*3],p=e[o*3+1];return[new Fe(a,c),new Fe(u,d),new Fe(h,p)]},generateSideWallUV:function(i,e,t,r,o,a){const c=e[t*3],u=e[t*3+1],d=e[t*3+2],h=e[r*3],p=e[r*3+1],v=e[r*3+2],g=e[o*3],_=e[o*3+1],M=e[o*3+2],w=e[a*3],S=e[a*3+1],y=e[a*3+2];return Math.abs(u-p)<Math.abs(c-h)?[new Fe(c,1-d),new Fe(h,1-v),new Fe(g,1-M),new Fe(w,1-y)]:[new Fe(u,1-d),new Fe(p,1-v),new Fe(_,1-M),new Fe(S,1-y)]}};function XS(i,e,t){if(t.shapes=[],Array.isArray(i))for(let r=0,o=i.length;r<o;r++){const a=i[r];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class La extends Ri{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const a=e/2,c=t/2,u=Math.floor(r),d=Math.floor(o),h=u+1,p=d+1,v=e/u,g=t/d,_=[],M=[],w=[],S=[];for(let y=0;y<p;y++){const C=y*g-c;for(let R=0;R<h;R++){const T=R*v-a;M.push(T,-C,0),w.push(0,0,1),S.push(R/u),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let C=0;C<u;C++){const R=C+h*y,T=C+h*(y+1),B=C+1+h*(y+1),I=C+1+h*y;_.push(R,T,I),_.push(T,B,I)}this.setIndex(_),this.setAttribute("position",new Un(M,3)),this.setAttribute("normal",new Un(w,3)),this.setAttribute("uv",new Un(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new La(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dh extends Ri{constructor(e=new Tc([new Fe(0,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const r=[],o=[],a=[],c=[];let u=0,d=0;if(Array.isArray(e)===!1)h(e);else for(let p=0;p<e.length;p++)h(e[p]),this.addGroup(u,d,p),u+=d,d=0;this.setIndex(r),this.setAttribute("position",new Un(o,3)),this.setAttribute("normal",new Un(a,3)),this.setAttribute("uv",new Un(c,2));function h(p){const v=o.length/3,g=p.extractPoints(t);let _=g.shape;const M=g.holes;Hr.isClockWise(_)===!1&&(_=_.reverse());for(let S=0,y=M.length;S<y;S++){const C=M[S];Hr.isClockWise(C)===!0&&(M[S]=C.reverse())}const w=Hr.triangulateShape(_,M);for(let S=0,y=M.length;S<y;S++){const C=M[S];_=_.concat(C)}for(let S=0,y=_.length;S<y;S++){const C=_[S];o.push(C.x,C.y,0),a.push(0,0,1),c.push(C.x,C.y)}for(let S=0,y=w.length;S<y;S++){const C=w[S],R=C[0]+v,T=C[1]+v,B=C[2]+v;r.push(R,T,B),d+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return jS(t,e)}static fromJSON(e,t){const r=[];for(let o=0,a=e.shapes.length;o<a;o++){const c=t[e.shapes[o]];r.push(c)}return new Dh(r,e.curveSegments)}}function jS(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,r=i.length;t<r;t++){const o=i[t];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e}class Mc extends Ri{constructor(e=1,t=.4,r=12,o=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:a},r=Math.floor(r),o=Math.floor(o);const c=[],u=[],d=[],h=[],p=new q,v=new q,g=new q;for(let _=0;_<=r;_++)for(let M=0;M<=o;M++){const w=M/o*a,S=_/r*Math.PI*2;v.x=(e+t*Math.cos(S))*Math.cos(w),v.y=(e+t*Math.cos(S))*Math.sin(w),v.z=t*Math.sin(S),u.push(v.x,v.y,v.z),p.x=e*Math.cos(w),p.y=e*Math.sin(w),g.subVectors(v,p).normalize(),d.push(g.x,g.y,g.z),h.push(M/o),h.push(_/r)}for(let _=1;_<=r;_++)for(let M=1;M<=o;M++){const w=(o+1)*_+M-1,S=(o+1)*(_-1)+M-1,y=(o+1)*(_-1)+M,C=(o+1)*_+M;c.push(w,S,C),c.push(S,y,C)}this.setIndex(c),this.setAttribute("position",new Un(u,3)),this.setAttribute("normal",new Un(d,3)),this.setAttribute("uv",new Un(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bv extends Pa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_v,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ic extends Bv{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qS extends Pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class YS extends Pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $S extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Ff=new Xt,kg=new q,Bg=new q;class KS{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ph,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;kg.setFromMatrixPosition(e.matrixWorld),t.position.copy(kg),Bg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bg),t.updateMatrixWorld(),Ff.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class zv extends Av{constructor(e=-1,t=1,r=1,o=-1,a=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=a,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,a,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=a,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let a=r-e,c=r+e,u=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=h*this.view.offsetX,c=a+h*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,c,u,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class JS extends KS{constructor(){super(new zv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zg extends $S{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new JS}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ZS extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Vg=new Xt;class QS{constructor(e,t,r=0,o=1/0){this.ray=new Mv(e,t),this.near=r,this.far=o,this.camera=null,this.layers=new Rh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vg),this}intersectObject(e,t=!0,r=[]){return dh(e,this,r,t),r.sort(Hg),r}intersectObjects(e,t=!0,r=[]){for(let o=0,a=e.length;o<a;o++)dh(e[o],this,r,t);return r.sort(Hg),r}}function Hg(i,e){return i.distance-e.distance}function dh(i,e,t,r){let o=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(o=!1),o===!0&&r===!0){const a=i.children;for(let c=0,u=a.length;c<u;c++)dh(a[c],e,t,!0)}}function Gg(i,e,t,r){const o=eM(r);switch(t){case fv:return i*e;case hv:return i*e;case pv:return i*e*2;case mv:return i*e/o.components*o.byteLength;case Eh:return i*e/o.components*o.byteLength;case gv:return i*e*2/o.components*o.byteLength;case wh:return i*e*2/o.components*o.byteLength;case dv:return i*e*3/o.components*o.byteLength;case Ai:return i*e*4/o.components*o.byteLength;case Th:return i*e*4/o.components*o.byteLength;case cc:case uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ud:case Od:return Math.max(i,16)*Math.max(e,8)/4;case Id:case Fd:return Math.max(i,8)*Math.max(e,8)/2;case kd:case Bd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $d:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hc:case th:case nh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vv:case ih:return Math.ceil(i/4)*Math.ceil(e/4)*8;case rh:case sh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eM(i){switch(i){case or:case lv:return{byteLength:1,components:1};case wa:case cv:case Ra:return{byteLength:2,components:1};case Sh:case Mh:return{byteLength:2,components:4};case Ss:case xh:case ir:return{byteLength:4,components:1};case uv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vv(){let i=null,e=!1,t=null,r=null;function o(a,c){t(a,c),r=i.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=i.requestAnimationFrame(o),e=!0)},stop:function(){i.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function tM(i){const e=new WeakMap;function t(u,d){const h=u.array,p=u.usage,v=h.byteLength,g=i.createBuffer();i.bindBuffer(d,g),i.bufferData(d,h,p),u.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:v}}function r(u,d,h){const p=d.array,v=d.updateRanges;if(i.bindBuffer(h,u),v.length===0)i.bufferSubData(h,0,p);else{v.sort((_,M)=>_.start-M.start);let g=0;for(let _=1;_<v.length;_++){const M=v[g],w=v[_];w.start<=M.start+M.count+1?M.count=Math.max(M.count,w.start+w.count-M.start):(++g,v[g]=w)}v.length=g+1;for(let _=0,M=v.length;_<M;_++){const w=v[_];i.bufferSubData(h,w.start*p.BYTES_PER_ELEMENT,p,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function a(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(i.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,d));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,u,d),h.version=u.version}}return{get:o,remove:a,update:c}}var nM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iM=`#ifdef USE_ALPHAHASH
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
#endif`,rM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lM=`#ifdef USE_AOMAP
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
#endif`,cM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mM=`#ifdef USE_IRIDESCENCE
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
#endif`,gM=`#ifdef USE_BUMPMAP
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
#endif`,vM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,SM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,MM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,EM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,TM=`#define PI 3.141592653589793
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
} // validated`,CM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,AM=`vec3 transformedNormal = objectNormal;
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
#endif`,RM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,PM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,NM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LM="gl_FragColor = linearToOutputTexel( gl_FragColor );",DM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IM=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,UM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,FM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,BM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,HM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,GM=`#ifdef USE_GRADIENTMAP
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
}`,WM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,XM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qM=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,YM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,$M=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,KM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ZM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,QM=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,e1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,t1=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,n1=`#if defined( RE_IndirectDiffuse )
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
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f1=`#if defined( USE_POINTS_UV )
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
#endif`,d1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,w1=`#ifdef USE_NORMALMAP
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
#endif`,T1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,N1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,k1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,B1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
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
#endif`,G1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W1=`#ifdef USE_SKINNING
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
#endif`,X1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y1=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,$1=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,K1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nE=`uniform sampler2D t2D;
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
}`,iE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aE=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,lE=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cE=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,uE=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hE=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pE=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mE=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,gE=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,vE=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,_E=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,yE=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,xE=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,SE=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,ME=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,EE=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,wE=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,TE=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,CE=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,AE=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,RE=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,bE=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,PE=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,NE=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,LE=`uniform vec3 color;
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
}`,DE=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,IE=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,wt={alphahash_fragment:nM,alphahash_pars_fragment:iM,alphamap_fragment:rM,alphamap_pars_fragment:sM,alphatest_fragment:oM,alphatest_pars_fragment:aM,aomap_fragment:lM,aomap_pars_fragment:cM,batching_pars_vertex:uM,batching_vertex:fM,begin_vertex:dM,beginnormal_vertex:hM,bsdfs:pM,iridescence_fragment:mM,bumpmap_pars_fragment:gM,clipping_planes_fragment:vM,clipping_planes_pars_fragment:_M,clipping_planes_pars_vertex:yM,clipping_planes_vertex:xM,color_fragment:SM,color_pars_fragment:MM,color_pars_vertex:EM,color_vertex:wM,common:TM,cube_uv_reflection_fragment:CM,defaultnormal_vertex:AM,displacementmap_pars_vertex:RM,displacementmap_vertex:bM,emissivemap_fragment:PM,emissivemap_pars_fragment:NM,colorspace_fragment:LM,colorspace_pars_fragment:DM,envmap_fragment:IM,envmap_common_pars_fragment:UM,envmap_pars_fragment:FM,envmap_pars_vertex:OM,envmap_physical_pars_fragment:YM,envmap_vertex:kM,fog_vertex:BM,fog_pars_vertex:zM,fog_fragment:VM,fog_pars_fragment:HM,gradientmap_pars_fragment:GM,lightmap_pars_fragment:WM,lights_lambert_fragment:XM,lights_lambert_pars_fragment:jM,lights_pars_begin:qM,lights_toon_fragment:$M,lights_toon_pars_fragment:KM,lights_phong_fragment:JM,lights_phong_pars_fragment:ZM,lights_physical_fragment:QM,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:s1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:a1,map_fragment:l1,map_pars_fragment:c1,map_particle_fragment:u1,map_particle_pars_fragment:f1,metalnessmap_fragment:d1,metalnessmap_pars_fragment:h1,morphinstance_vertex:p1,morphcolor_vertex:m1,morphnormal_vertex:g1,morphtarget_pars_vertex:v1,morphtarget_vertex:_1,normal_fragment_begin:y1,normal_fragment_maps:x1,normal_pars_fragment:S1,normal_pars_vertex:M1,normal_vertex:E1,normalmap_pars_fragment:w1,clearcoat_normal_fragment_begin:T1,clearcoat_normal_fragment_maps:C1,clearcoat_pars_fragment:A1,iridescence_pars_fragment:R1,opaque_fragment:b1,packing:P1,premultiplied_alpha_fragment:N1,project_vertex:L1,dithering_fragment:D1,dithering_pars_fragment:I1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:k1,shadowmap_vertex:B1,shadowmask_pars_fragment:z1,skinbase_vertex:V1,skinning_pars_vertex:H1,skinning_vertex:G1,skinnormal_vertex:W1,specularmap_fragment:X1,specularmap_pars_fragment:j1,tonemapping_fragment:q1,tonemapping_pars_fragment:Y1,transmission_fragment:$1,transmission_pars_fragment:K1,uv_pars_fragment:J1,uv_pars_vertex:Z1,uv_vertex:Q1,worldpos_vertex:eE,background_vert:tE,background_frag:nE,backgroundCube_vert:iE,backgroundCube_frag:rE,cube_vert:sE,cube_frag:oE,depth_vert:aE,depth_frag:lE,distanceRGBA_vert:cE,distanceRGBA_frag:uE,equirect_vert:fE,equirect_frag:dE,linedashed_vert:hE,linedashed_frag:pE,meshbasic_vert:mE,meshbasic_frag:gE,meshlambert_vert:vE,meshlambert_frag:_E,meshmatcap_vert:yE,meshmatcap_frag:xE,meshnormal_vert:SE,meshnormal_frag:ME,meshphong_vert:EE,meshphong_frag:wE,meshphysical_vert:TE,meshphysical_frag:CE,meshtoon_vert:AE,meshtoon_frag:RE,points_vert:bE,points_frag:PE,shadow_vert:NE,shadow_frag:LE,sprite_vert:DE,sprite_frag:IE},Ge={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},Ui={basic:{uniforms:Dn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:Dn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:Dn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:Dn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:Dn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Rt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:Dn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:Dn([Ge.points,Ge.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:Dn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:Dn([Ge.common,Ge.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:Dn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:Dn([Ge.sprite,Ge.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:Dn([Ge.common,Ge.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:Dn([Ge.lights,Ge.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};Ui.physical={uniforms:Dn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const rc={r:0,b:0,g:0},hs=new Fi,UE=new Xt;function FE(i,e,t,r,o,a,c){const u=new Rt(0);let d=a===!0?0:1,h,p,v=null,g=0,_=null;function M(R){let T=R.isScene===!0?R.background:null;return T&&T.isTexture&&(T=(R.backgroundBlurriness>0?t:e).get(T)),T}function w(R){let T=!1;const B=M(R);B===null?y(u,d):B&&B.isColor&&(y(B,1),T=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?r.buffers.color.setClear(0,0,0,1,c):I==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(i.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,T){const B=M(T);B&&(B.isCubeTexture||B.mapping===wc)?(p===void 0&&(p=new Sn(new Na(1,1,1),new jr({name:"BackgroundCubeMaterial",uniforms:Po(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,D,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(p)),hs.copy(T.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),p.material.uniforms.envMap.value=B,p.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(UE.makeRotationFromEuler(hs)),p.material.toneMapped=It.getTransfer(B.colorSpace)!==Bt,(v!==B||g!==B.version||_!==i.toneMapping)&&(p.material.needsUpdate=!0,v=B,g=B.version,_=i.toneMapping),p.layers.enableAll(),R.unshift(p,p.geometry,p.material,0,0,null)):B&&B.isTexture&&(h===void 0&&(h=new Sn(new La(2,2),new jr({name:"BackgroundMaterial",uniforms:Po(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=B,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=It.getTransfer(B.colorSpace)!==Bt,B.matrixAutoUpdate===!0&&B.updateMatrix(),h.material.uniforms.uvTransform.value.copy(B.matrix),(v!==B||g!==B.version||_!==i.toneMapping)&&(h.material.needsUpdate=!0,v=B,g=B.version,_=i.toneMapping),h.layers.enableAll(),R.unshift(h,h.geometry,h.material,0,0,null))}function y(R,T){R.getRGB(rc,Cv(i)),r.buffers.color.setClear(rc.r,rc.g,rc.b,T,c)}function C(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return u},setClearColor:function(R,T=1){u.set(R),d=T,y(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(R){d=R,y(u,d)},render:w,addToRenderList:S,dispose:C}}function OE(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),r={},o=g(null);let a=o,c=!1;function u(E,N,G,H,X){let ae=!1;const Q=v(H,G,N);a!==Q&&(a=Q,h(a.object)),ae=_(E,H,G,X),ae&&M(E,H,G,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(ae||c)&&(c=!1,T(E,N,G,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function d(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function p(E){return i.deleteVertexArray(E)}function v(E,N,G){const H=G.wireframe===!0;let X=r[E.id];X===void 0&&(X={},r[E.id]=X);let ae=X[N.id];ae===void 0&&(ae={},X[N.id]=ae);let Q=ae[H];return Q===void 0&&(Q=g(d()),ae[H]=Q),Q}function g(E){const N=[],G=[],H=[];for(let X=0;X<t;X++)N[X]=0,G[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:G,attributeDivisors:H,object:E,attributes:{},index:null}}function _(E,N,G,H){const X=a.attributes,ae=N.attributes;let Q=0;const J=G.getAttributes();for(const W in J)if(J[W].location>=0){const le=X[W];let z=ae[W];if(z===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),le===void 0||le.attribute!==z||z&&le.data!==z.data)return!0;Q++}return a.attributesNum!==Q||a.index!==H}function M(E,N,G,H){const X={},ae=N.attributes;let Q=0;const J=G.getAttributes();for(const W in J)if(J[W].location>=0){let le=ae[W];le===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(le=E.instanceColor));const z={};z.attribute=le,le&&le.data&&(z.data=le.data),X[W]=z,Q++}a.attributes=X,a.attributesNum=Q,a.index=H}function w(){const E=a.newAttributes;for(let N=0,G=E.length;N<G;N++)E[N]=0}function S(E){y(E,0)}function y(E,N){const G=a.newAttributes,H=a.enabledAttributes,X=a.attributeDivisors;G[E]=1,H[E]===0&&(i.enableVertexAttribArray(E),H[E]=1),X[E]!==N&&(i.vertexAttribDivisor(E,N),X[E]=N)}function C(){const E=a.newAttributes,N=a.enabledAttributes;for(let G=0,H=N.length;G<H;G++)N[G]!==E[G]&&(i.disableVertexAttribArray(G),N[G]=0)}function R(E,N,G,H,X,ae,Q){Q===!0?i.vertexAttribIPointer(E,N,G,X,ae):i.vertexAttribPointer(E,N,G,H,X,ae)}function T(E,N,G,H){w();const X=H.attributes,ae=G.getAttributes(),Q=N.defaultAttributeValues;for(const J in ae){const W=ae[J];if(W.location>=0){let se=X[J];if(se===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const le=se.normalized,z=se.itemSize,ne=e.get(se);if(ne===void 0)continue;const De=ne.buffer,ie=ne.type,ve=ne.bytesPerElement,Me=ie===i.INT||ie===i.UNSIGNED_INT||se.gpuType===xh;if(se.isInterleavedBufferAttribute){const pe=se.data,Ce=pe.stride,$e=se.offset;if(pe.isInstancedInterleavedBuffer){for(let Oe=0;Oe<W.locationSize;Oe++)y(W.location+Oe,pe.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Oe=0;Oe<W.locationSize;Oe++)S(W.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Oe=0;Oe<W.locationSize;Oe++)R(W.location+Oe,z/W.locationSize,ie,le,Ce*ve,($e+z/W.locationSize*Oe)*ve,Me)}else{if(se.isInstancedBufferAttribute){for(let pe=0;pe<W.locationSize;pe++)y(W.location+pe,se.meshPerAttribute);E.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let pe=0;pe<W.locationSize;pe++)S(W.location+pe);i.bindBuffer(i.ARRAY_BUFFER,De);for(let pe=0;pe<W.locationSize;pe++)R(W.location+pe,z/W.locationSize,ie,le,z*ve,z/W.locationSize*pe*ve,Me)}}else if(Q!==void 0){const le=Q[J];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(W.location,le);break;case 3:i.vertexAttrib3fv(W.location,le);break;case 4:i.vertexAttrib4fv(W.location,le);break;default:i.vertexAttrib1fv(W.location,le)}}}}C()}function B(){F();for(const E in r){const N=r[E];for(const G in N){const H=N[G];for(const X in H)p(H[X].object),delete H[X];delete N[G]}delete r[E]}}function I(E){if(r[E.id]===void 0)return;const N=r[E.id];for(const G in N){const H=N[G];for(const X in H)p(H[X].object),delete H[X];delete N[G]}delete r[E.id]}function D(E){for(const N in r){const G=r[N];if(G[E.id]===void 0)continue;const H=G[E.id];for(const X in H)p(H[X].object),delete H[X];delete G[E.id]}}function F(){b(),c=!0,a!==o&&(a=o,h(a.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:u,reset:F,resetDefaultState:b,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:D,initAttributes:w,enableAttribute:S,disableUnusedAttributes:C}}function kE(i,e,t){let r;function o(h){r=h}function a(h,p){i.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,v){v!==0&&(i.drawArraysInstanced(r,h,p,v),t.update(p,r,v))}function u(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,v);let _=0;for(let M=0;M<v;M++)_+=p[M];t.update(_,r,1)}function d(h,p,v,g){if(v===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let M=0;M<h.length;M++)c(h[M],p[M],g[M]);else{_.multiDrawArraysInstancedWEBGL(r,h,0,p,0,g,0,v);let M=0;for(let w=0;w<v;w++)M+=p[w]*g[w];t.update(M,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function BE(i,e,t,r){let o;function a(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const D=e.get("EXT_texture_filter_anisotropic");o=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(D){return!(D!==Ai&&r.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(D){const F=D===Ra&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==or&&r.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ir&&!F)}function d(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const v=t.logarithmicDepthBuffer===!0,g=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=M>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:v,reverseDepthBuffer:g,maxTextures:_,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:C,maxVaryings:R,maxFragmentUniforms:T,vertexTextures:B,maxSamples:I}}function zE(i){const e=this;let t=null,r=0,o=!1,a=!1;const c=new vs,u=new Mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const _=v.length!==0||g||r!==0||o;return o=g,r=v.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(v,g){t=p(v,g,0)},this.setState=function(v,g,_){const M=v.clippingPlanes,w=v.clipIntersection,S=v.clipShadows,y=i.get(v);if(!o||M===null||M.length===0||a&&!S)a?p(null):h();else{const C=a?0:r,R=C*4;let T=y.clippingState||null;d.value=T,T=p(M,g,R,_);for(let B=0;B!==R;++B)T[B]=t[B];y.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=C}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(v,g,_,M){const w=v!==null?v.length:0;let S=null;if(w!==0){if(S=d.value,M!==!0||S===null){const y=_+w*4,C=g.matrixWorldInverse;u.getNormalMatrix(C),(S===null||S.length<y)&&(S=new Float32Array(y));for(let R=0,T=_;R!==w;++R,T+=4)c.copy(v[R]).applyMatrix4(C,u),c.normal.toArray(S,T),S[T+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function VE(i){let e=new WeakMap;function t(c,u){return u===Nd?c.mapping=To:u===Ld&&(c.mapping=Co),c}function r(c){if(c&&c.isTexture){const u=c.mapping;if(u===Nd||u===Ld)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new uS(d.height);return h.fromEquirectangularTexture(i,c),e.set(c,h),c.addEventListener("dispose",o),t(h.texture,c.mapping)}else return null}}return c}function o(c){const u=c.target;u.removeEventListener("dispose",o);const d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function a(){e=new WeakMap}return{get:r,dispose:a}}const yo=4,Wg=[.125,.215,.35,.446,.526,.582],xs=20,Of=new zv,Xg=new Rt;let kf=null,Bf=0,zf=0,Vf=!1;const _s=(1+Math.sqrt(5))/2,ho=1/_s,jg=[new q(-_s,ho,0),new q(_s,ho,0),new q(-ho,0,_s),new q(ho,0,_s),new q(0,_s,-ho),new q(0,_s,ho),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],HE=new q;class hh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100,a={}){const{size:c=256,position:u=HE}=a;kf=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,r,o,d,u),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$g(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kf,Bf,zf),this._renderer.xr.enabled=Vf,e.scissorTest=!1,sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===To||e.mapping===Co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kf=this._renderer.getRenderTarget(),Bf=this._renderer.getActiveCubeFace(),zf=this._renderer.getActiveMipmapLevel(),Vf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Ci,minFilter:Ci,generateMipmaps:!1,type:Ra,format:Ai,colorSpace:bo,depthBuffer:!1},o=qg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qg(e,t,r);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=GE(a)),this._blurMaterial=WE(a,e,t)}return o}_compileMaterial(e){const t=new Sn(this._lodPlanes[0],e);this._renderer.compile(t,Of)}_sceneToCubeUV(e,t,r,o,a){const d=new di(90,1,t,r),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,_=v.toneMapping;v.getClearColor(Xg),v.toneMapping=Vr,v.autoClear=!1;const M=new bh({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),w=new Sn(new Na,M);let S=!1;const y=e.background;y?y.isColor&&(M.color.copy(y),e.background=null,S=!0):(M.color.copy(Xg),S=!0);for(let C=0;C<6;C++){const R=C%3;R===0?(d.up.set(0,h[C],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x+p[C],a.y,a.z)):R===1?(d.up.set(0,0,h[C]),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y+p[C],a.z)):(d.up.set(0,h[C],0),d.position.set(a.x,a.y,a.z),d.lookAt(a.x,a.y,a.z+p[C]));const T=this._cubeSize;sc(o,R*T,C>2?T:0,T,T),v.setRenderTarget(o),S&&v.render(w,d),v.render(e,d)}w.geometry.dispose(),w.material.dispose(),v.toneMapping=_,v.autoClear=g,e.background=y}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===To||e.mapping===Co;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=$g()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yg());const a=o?this._cubemapMaterial:this._equirectMaterial,c=new Sn(this._lodPlanes[0],a),u=a.uniforms;u.envMap.value=e;const d=this._cubeSize;sc(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(c,Of)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let a=1;a<o;a++){const c=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),u=jg[(o-a-1)%jg.length];this._blur(e,a-1,a,c,u)}t.autoClear=r}_blur(e,t,r,o,a){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",a),this._halfBlur(c,e,r,r,o,"longitudinal",a)}_halfBlur(e,t,r,o,a,c,u){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,v=new Sn(this._lodPlanes[o],h),g=h.uniforms,_=this._sizeLods[r]-1,M=isFinite(a)?Math.PI/(2*_):2*Math.PI/(2*xs-1),w=a/M,S=isFinite(a)?1+Math.floor(p*w):xs;S>xs&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${xs}`);const y=[];let C=0;for(let D=0;D<xs;++D){const F=D/w,b=Math.exp(-F*F/2);y.push(b),D===0?C+=b:D<S&&(C+=2*b)}for(let D=0;D<y.length;D++)y[D]=y[D]/C;g.envMap.value=e.texture,g.samples.value=S,g.weights.value=y,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);const{_lodMax:R}=this;g.dTheta.value=M,g.mipInt.value=R-r;const T=this._sizeLods[o],B=3*T*(o>R-yo?o-R+yo:0),I=4*(this._cubeSize-T);sc(t,B,I,3*T,2*T),d.setRenderTarget(t),d.render(v,Of)}}function GE(i){const e=[],t=[],r=[];let o=i;const a=i-yo+1+Wg.length;for(let c=0;c<a;c++){const u=Math.pow(2,o);t.push(u);let d=1/u;c>i-yo?d=Wg[c-i+yo-1]:c===0&&(d=0),r.push(d);const h=1/(u-2),p=-h,v=1+h,g=[p,p,v,p,v,v,p,p,v,v,p,v],_=6,M=6,w=3,S=2,y=1,C=new Float32Array(w*M*_),R=new Float32Array(S*M*_),T=new Float32Array(y*M*_);for(let I=0;I<_;I++){const D=I%3*2/3-1,F=I>2?0:-1,b=[D,F,0,D+2/3,F,0,D+2/3,F+1,0,D,F,0,D+2/3,F+1,0,D,F+1,0];C.set(b,w*M*I),R.set(g,S*M*I);const E=[I,I,I,I,I,I];T.set(E,y*M*I)}const B=new Ri;B.setAttribute("position",new ii(C,w)),B.setAttribute("uv",new ii(R,S)),B.setAttribute("faceIndex",new ii(T,y)),e.push(B),o>yo&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function qg(i,e,t){const r=new Ms(i,e,t);return r.texture.mapping=wc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function sc(i,e,t,r,o){i.viewport.set(e,t,r,o),i.scissor.set(e,t,r,o)}function WE(i,e,t){const r=new Float32Array(xs),o=new q(0,1,0);return new jr({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Yg(){return new jr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ih(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function $g(){return new jr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Ih(){return`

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
	`}function XE(i){let e=new WeakMap,t=null;function r(u){if(u&&u.isTexture){const d=u.mapping,h=d===Nd||d===Ld,p=d===To||d===Co;if(h||p){let v=e.get(u);const g=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return t===null&&(t=new hh(i)),v=h?t.fromEquirectangular(u,v):t.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),v.texture;if(v!==void 0)return v.texture;{const _=u.image;return h&&_&&_.height>0||p&&_&&o(_)?(t===null&&(t=new hh(i)),v=h?t.fromEquirectangular(u):t.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,e.set(u,v),u.addEventListener("dispose",a),v.texture):null}}}return u}function o(u){let d=0;const h=6;for(let p=0;p<h;p++)u[p]!==void 0&&d++;return d===h}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function jE(i){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&gs("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function qE(i,e,t,r){const o={},a=new WeakMap;function c(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",c),delete o[g.id];const _=a.get(g);_&&(e.remove(_),a.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(v,g){return o[g.id]===!0||(g.addEventListener("dispose",c),o[g.id]=!0,t.memory.geometries++),g}function d(v){const g=v.attributes;for(const _ in g)e.update(g[_],i.ARRAY_BUFFER)}function h(v){const g=[],_=v.index,M=v.attributes.position;let w=0;if(_!==null){const C=_.array;w=_.version;for(let R=0,T=C.length;R<T;R+=3){const B=C[R+0],I=C[R+1],D=C[R+2];g.push(B,I,I,D,D,B)}}else if(M!==void 0){const C=M.array;w=M.version;for(let R=0,T=C.length/3-1;R<T;R+=3){const B=R+0,I=R+1,D=R+2;g.push(B,I,I,D,D,B)}}else return;const S=new(xv(g)?Tv:wv)(g,1);S.version=w;const y=a.get(v);y&&e.remove(y),a.set(v,S)}function p(v){const g=a.get(v);if(g){const _=v.index;_!==null&&g.version<_.version&&h(v)}else h(v);return a.get(v)}return{get:u,update:d,getWireframeAttribute:p}}function YE(i,e,t){let r;function o(g){r=g}let a,c;function u(g){a=g.type,c=g.bytesPerElement}function d(g,_){i.drawElements(r,_,a,g*c),t.update(_,r,1)}function h(g,_,M){M!==0&&(i.drawElementsInstanced(r,_,a,g*c,M),t.update(_,r,M))}function p(g,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,a,g,0,M);let S=0;for(let y=0;y<M;y++)S+=_[y];t.update(S,r,1)}function v(g,_,M,w){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<g.length;y++)h(g[y]/c,_[y],w[y]);else{S.multiDrawElementsInstancedWEBGL(r,_,0,a,g,0,w,0,M);let y=0;for(let C=0;C<M;C++)y+=_[C]*w[C];t.update(y,r,1)}}this.setMode=o,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=p,this.renderMultiDrawInstances=v}function $E(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,c,u){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=u*(a/3);break;case i.LINES:t.lines+=u*(a/2);break;case i.LINE_STRIP:t.lines+=u*(a-1);break;case i.LINE_LOOP:t.lines+=u*a;break;case i.POINTS:t.points+=u*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function KE(i,e,t){const r=new WeakMap,o=new Qt;function a(c,u,d){const h=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=p!==void 0?p.length:0;let g=r.get(u);if(g===void 0||g.count!==v){let E=function(){F.dispose(),r.delete(u),u.removeEventListener("dispose",E)};var _=E;g!==void 0&&g.texture.dispose();const M=u.morphAttributes.position!==void 0,w=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],C=u.morphAttributes.normal||[],R=u.morphAttributes.color||[];let T=0;M===!0&&(T=1),w===!0&&(T=2),S===!0&&(T=3);let B=u.attributes.position.count*T,I=1;B>e.maxTextureSize&&(I=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const D=new Float32Array(B*I*4*v),F=new Sv(D,B,I,v);F.type=ir,F.needsUpdate=!0;const b=T*4;for(let N=0;N<v;N++){const G=y[N],H=C[N],X=R[N],ae=B*I*4*N;for(let Q=0;Q<G.count;Q++){const J=Q*b;M===!0&&(o.fromBufferAttribute(G,Q),D[ae+J+0]=o.x,D[ae+J+1]=o.y,D[ae+J+2]=o.z,D[ae+J+3]=0),w===!0&&(o.fromBufferAttribute(H,Q),D[ae+J+4]=o.x,D[ae+J+5]=o.y,D[ae+J+6]=o.z,D[ae+J+7]=0),S===!0&&(o.fromBufferAttribute(X,Q),D[ae+J+8]=o.x,D[ae+J+9]=o.y,D[ae+J+10]=o.z,D[ae+J+11]=X.itemSize===4?o.w:1)}}g={count:v,texture:F,size:new Fe(B,I)},r.set(u,g),u.addEventListener("dispose",E)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let S=0;S<h.length;S++)M+=h[S];const w=u.morphTargetsRelative?1:1-M;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",h)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:a}}function JE(i,e,t,r){let o=new WeakMap;function a(d){const h=r.render.frame,p=d.geometry,v=e.get(d,p);if(o.get(v)!==h&&(e.update(v),o.set(v,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==h&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const g=d.skeleton;o.get(g)!==h&&(g.update(),o.set(g,h))}return v}function c(){o=new WeakMap}function u(d){const h=d.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}const Hv=new Rn,Kg=new Pv(1,1),Gv=new Sv,Wv=new qx,Xv=new Rv,Jg=[],Zg=[],Qg=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function Do(i,e,t){const r=i[0];if(r<=0||r>0)return i;const o=e*t;let a=Jg[o];if(a===void 0&&(a=new Float32Array(o),Jg[o]=a),e!==0){r.toArray(a,0);for(let c=1,u=0;c!==e;++c)u+=t,i[c].toArray(a,u)}return a}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,r=i.length;t<r;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,r=e.length;t<r;t++)i[t]=e[t]}function Rc(i,e){let t=Zg[e];t===void 0&&(t=new Int32Array(e),Zg[e]=t);for(let r=0;r!==e;++r)t[r]=i.allocateTextureUnit();return t}function ZE(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function QE(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function ew(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function tw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function nw(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,r))return;t0.set(r),i.uniformMatrix2fv(this.addr,!1,t0),cn(t,r)}}function iw(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,r))return;e0.set(r),i.uniformMatrix3fv(this.addr,!1,e0),cn(t,r)}}function rw(i,e){const t=this.cache,r=e.elements;if(r===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,r))return;Qg.set(r),i.uniformMatrix4fv(this.addr,!1,Qg),cn(t,r)}}function sw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ow(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function aw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function lw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function cw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function fw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function dw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function hw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o);let a;this.type===i.SAMPLER_2D_SHADOW?(Kg.compareFunction=yv,a=Kg):a=Hv,t.setTexture2D(e||a,o)}function pw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Wv,o)}function mw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||Xv,o)}function gw(i,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(i.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||Gv,o)}function vw(i){switch(i){case 5126:return ZE;case 35664:return QE;case 35665:return ew;case 35666:return tw;case 35674:return nw;case 35675:return iw;case 35676:return rw;case 5124:case 35670:return sw;case 35667:case 35671:return ow;case 35668:case 35672:return aw;case 35669:case 35673:return lw;case 5125:return cw;case 36294:return uw;case 36295:return fw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function _w(i,e){i.uniform1fv(this.addr,e)}function yw(i,e){const t=Do(e,this.size,2);i.uniform2fv(this.addr,t)}function xw(i,e){const t=Do(e,this.size,3);i.uniform3fv(this.addr,t)}function Sw(i,e){const t=Do(e,this.size,4);i.uniform4fv(this.addr,t)}function Mw(i,e){const t=Do(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ew(i,e){const t=Do(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ww(i,e){const t=Do(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tw(i,e){i.uniform1iv(this.addr,e)}function Cw(i,e){i.uniform2iv(this.addr,e)}function Aw(i,e){i.uniform3iv(this.addr,e)}function Rw(i,e){i.uniform4iv(this.addr,e)}function bw(i,e){i.uniform1uiv(this.addr,e)}function Pw(i,e){i.uniform2uiv(this.addr,e)}function Nw(i,e){i.uniform3uiv(this.addr,e)}function Lw(i,e){i.uniform4uiv(this.addr,e)}function Dw(i,e,t){const r=this.cache,o=e.length,a=Rc(t,o);ln(r,a)||(i.uniform1iv(this.addr,a),cn(r,a));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||Hv,a[c])}function Iw(i,e,t){const r=this.cache,o=e.length,a=Rc(t,o);ln(r,a)||(i.uniform1iv(this.addr,a),cn(r,a));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||Wv,a[c])}function Uw(i,e,t){const r=this.cache,o=e.length,a=Rc(t,o);ln(r,a)||(i.uniform1iv(this.addr,a),cn(r,a));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||Xv,a[c])}function Fw(i,e,t){const r=this.cache,o=e.length,a=Rc(t,o);ln(r,a)||(i.uniform1iv(this.addr,a),cn(r,a));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||Gv,a[c])}function Ow(i){switch(i){case 5126:return _w;case 35664:return yw;case 35665:return xw;case 35666:return Sw;case 35674:return Mw;case 35675:return Ew;case 35676:return ww;case 5124:case 35670:return Tw;case 35667:case 35671:return Cw;case 35668:case 35672:return Aw;case 35669:case 35673:return Rw;case 5125:return bw;case 36294:return Pw;case 36295:return Nw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Uw;case 36289:case 36303:case 36311:case 36292:return Fw}}class kw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=vw(t.type)}}class Bw{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ow(t.type)}}class zw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let a=0,c=o.length;a!==c;++a){const u=o[a];u.setValue(e,t[u.id],r)}}}const Hf=/(\w+)(\])?(\[|\.)?/g;function n0(i,e){i.seq.push(e),i.map[e.id]=e}function Vw(i,e,t){const r=i.name,o=r.length;for(Hf.lastIndex=0;;){const a=Hf.exec(r),c=Hf.lastIndex;let u=a[1];const d=a[2]==="]",h=a[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===o){n0(t,h===void 0?new kw(u,i,e):new Bw(u,i,e));break}else{let v=t.map[u];v===void 0&&(v=new zw(u),n0(t,v)),t=v}}}class pc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Vw(a,c,this)}}setValue(e,t,r,o){const a=this.map[t];a!==void 0&&a.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let a=0,c=t.length;a!==c;++a){const u=t[a],d=r[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,a=e.length;o!==a;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function i0(i,e,t){const r=i.createShader(e);return i.shaderSource(r,t),i.compileShader(r),r}const Hw=37297;let Gw=0;function Ww(i,e){const t=i.split(`
`),r=[],o=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let c=o;c<a;c++){const u=c+1;r.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return r.join(`
`)}const r0=new Mt;function Xw(i){It._getMatrix(r0,It.workingColorSpace,i);const e=`mat3( ${r0.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case yc:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function s0(i,e,t){const r=i.getShaderParameter(e,i.COMPILE_STATUS),o=i.getShaderInfoLog(e).trim();if(r&&o==="")return"";const a=/ERROR: 0:(\d+)/.exec(o);if(a){const c=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+Ww(i.getShaderSource(e),c)}else return o}function jw(i,e){const t=Xw(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qw(i,e){let t;switch(e){case xx:t="Linear";break;case Sx:t="Reinhard";break;case Mx:t="Cineon";break;case Ex:t="ACESFilmic";break;case Tx:t="AgX";break;case ov:t="Neutral";break;case wx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oc=new q;function Yw(){It.getLuminanceCoefficients(oc);const i=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $w(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function Kw(i){const e=[];for(const t in i){const r=i[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function Jw(i,e){const t={},r=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const a=i.getActiveAttrib(e,o),c=a.name;let u=1;a.type===i.FLOAT_MAT2&&(u=2),a.type===i.FLOAT_MAT3&&(u=3),a.type===i.FLOAT_MAT4&&(u=4),t[c]={type:a.type,location:i.getAttribLocation(e,c),locationSize:u}}return t}function _a(i){return i!==""}function o0(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function a0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zw=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(Zw,eT)}const Qw=new Map;function eT(i,e){let t=wt[e];if(t===void 0){const r=Qw.get(e);if(r!==void 0)t=wt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return ph(t)}const tT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(tT,nT)}function nT(i,e,t,r){let o="";for(let a=parseInt(e);a<parseInt(t);a++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return o}function c0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iT(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rv?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qy?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===nr&&(e="SHADOWMAP_TYPE_VSM"),e}function rT(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case To:case Co:e="ENVMAP_TYPE_CUBE";break;case wc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sT(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Co:e="ENVMAP_MODE_REFRACTION";break}return e}function oT(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sv:e="ENVMAP_BLENDING_MULTIPLY";break;case _x:e="ENVMAP_BLENDING_MIX";break;case yx:e="ENVMAP_BLENDING_ADD";break}return e}function aT(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function lT(i,e,t,r){const o=i.getContext(),a=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=iT(t),h=rT(t),p=sT(t),v=oT(t),g=aT(t),_=$w(t),M=Kw(a),w=o.createProgram();let S,y,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(_a).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(_a).join(`
`),y.length>0&&(y+=`
`)):(S=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),y=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vr?"#define TONE_MAPPING":"",t.toneMapping!==Vr?wt.tonemapping_pars_fragment:"",t.toneMapping!==Vr?qw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,jw("linearToOutputTexel",t.outputColorSpace),Yw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),c=ph(c),c=o0(c,t),c=a0(c,t),u=ph(u),u=o0(u,t),u=a0(u,t),c=l0(c),u=l0(u),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,S=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===gg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=C+S+c,T=C+y+u,B=i0(o,o.VERTEX_SHADER,R),I=i0(o,o.FRAGMENT_SHADER,T);o.attachShader(w,B),o.attachShader(w,I),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function D(N){if(i.debug.checkShaderErrors){const G=o.getProgramInfoLog(w).trim(),H=o.getShaderInfoLog(B).trim(),X=o.getShaderInfoLog(I).trim();let ae=!0,Q=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(ae=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,w,B,I);else{const J=s0(o,B,"vertex"),W=s0(o,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+G+`
`+J+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||X==="")&&(Q=!1);Q&&(N.diagnostics={runnable:ae,programLog:G,vertexShader:{log:H,prefix:S},fragmentShader:{log:X,prefix:y}})}o.deleteShader(B),o.deleteShader(I),F=new pc(o,w),b=Jw(o,w)}let F;this.getUniforms=function(){return F===void 0&&D(this),F};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=o.getProgramParameter(w,Hw)),E},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gw++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=B,this.fragmentShader=I,this}let cT=0;class uT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),a=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(a)===!1&&(c.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new fT(e),t.set(e,r)),r}}class fT{constructor(e){this.id=cT++,this.code=e,this.usedTimes=0}}function dT(i,e,t,r,o,a,c){const u=new Rh,d=new uT,h=new Set,p=[],v=o.logarithmicDepthBuffer,g=o.vertexTextures;let _=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return h.add(b),b===0?"uv":`uv${b}`}function S(b,E,N,G,H){const X=G.fog,ae=H.geometry,Q=b.isMeshStandardMaterial?G.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||Q),W=J&&J.mapping===wc?J.image.height:null,se=M[b.type];b.precision!==null&&(_=o.getMaxPrecision(b.precision),_!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",_,"instead."));const le=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,z=le!==void 0?le.length:0;let ne=0;ae.morphAttributes.position!==void 0&&(ne=1),ae.morphAttributes.normal!==void 0&&(ne=2),ae.morphAttributes.color!==void 0&&(ne=3);let De,ie,ve,Me;if(se){const Pt=Ui[se];De=Pt.vertexShader,ie=Pt.fragmentShader}else De=b.vertexShader,ie=b.fragmentShader,d.update(b),ve=d.getVertexShaderID(b),Me=d.getFragmentShaderID(b);const pe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),$e=H.isInstancedMesh===!0,Oe=H.isBatchedMesh===!0,_t=!!b.map,Ae=!!b.matcap,ye=!!J,O=!!b.aoMap,Je=!!b.lightMap,we=!!b.bumpMap,je=!!b.normalMap,Ne=!!b.displacementMap,at=!!b.emissiveMap,Ie=!!b.metalnessMap,U=!!b.roughnessMap,P=b.anisotropy>0,re=b.clearcoat>0,me=b.dispersion>0,xe=b.iridescence>0,he=b.sheen>0,Qe=b.transmission>0,ge=P&&!!b.anisotropyMap,We=re&&!!b.clearcoatMap,mt=re&&!!b.clearcoatNormalMap,Re=re&&!!b.clearcoatRoughnessMap,Ke=xe&&!!b.iridescenceMap,ot=xe&&!!b.iridescenceThicknessMap,tt=he&&!!b.sheenColorMap,Ve=he&&!!b.sheenRoughnessMap,vt=!!b.specularMap,ht=!!b.specularColorMap,bt=!!b.specularIntensityMap,$=Qe&&!!b.transmissionMap,Ue=Qe&&!!b.thicknessMap,de=!!b.gradientMap,_e=!!b.alphaMap,ze=b.alphaTest>0,Be=!!b.alphaHash,ct=!!b.extensions;let kt=Vr;b.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(kt=i.toneMapping);const Kt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:De,fragmentShader:ie,defines:b.defines,customVertexShaderID:ve,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:_,batching:Oe,batchingColor:Oe&&H._colorsTexture!==null,instancing:$e,instancingColor:$e&&H.instanceColor!==null,instancingMorph:$e&&H.morphTexture!==null,supportsVertexTextures:g,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:bo,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:Ae,envMap:ye,envMapMode:ye&&J.mapping,envMapCubeUVHeight:W,aoMap:O,lightMap:Je,bumpMap:we,normalMap:je,displacementMap:g&&Ne,emissiveMap:at,normalMapObjectSpace:je&&b.normalMapType===bx,normalMapTangentSpace:je&&b.normalMapType===_v,metalnessMap:Ie,roughnessMap:U,anisotropy:P,anisotropyMap:ge,clearcoat:re,clearcoatMap:We,clearcoatNormalMap:mt,clearcoatRoughnessMap:Re,dispersion:me,iridescence:xe,iridescenceMap:Ke,iridescenceThicknessMap:ot,sheen:he,sheenColorMap:tt,sheenRoughnessMap:Ve,specularMap:vt,specularColorMap:ht,specularIntensityMap:bt,transmission:Qe,transmissionMap:$,thicknessMap:Ue,gradientMap:de,opaque:b.transparent===!1&&b.blending===xo&&b.alphaToCoverage===!1,alphaMap:_e,alphaTest:ze,alphaHash:Be,combine:b.combine,mapUv:_t&&w(b.map.channel),aoMapUv:O&&w(b.aoMap.channel),lightMapUv:Je&&w(b.lightMap.channel),bumpMapUv:we&&w(b.bumpMap.channel),normalMapUv:je&&w(b.normalMap.channel),displacementMapUv:Ne&&w(b.displacementMap.channel),emissiveMapUv:at&&w(b.emissiveMap.channel),metalnessMapUv:Ie&&w(b.metalnessMap.channel),roughnessMapUv:U&&w(b.roughnessMap.channel),anisotropyMapUv:ge&&w(b.anisotropyMap.channel),clearcoatMapUv:We&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:mt&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ke&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&w(b.sheenRoughnessMap.channel),specularMapUv:vt&&w(b.specularMap.channel),specularColorMapUv:ht&&w(b.specularColorMap.channel),specularIntensityMapUv:bt&&w(b.specularIntensityMap.channel),transmissionMapUv:$&&w(b.transmissionMap.channel),thicknessMapUv:Ue&&w(b.thicknessMap.channel),alphaMapUv:_e&&w(b.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(je||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ae.attributes.uv&&(_t||_e),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Ce,skinning:H.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:ne,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:kt,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===Bt,decodeVideoTextureEmissive:at&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===Bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wi,flipSided:b.side===qn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&b.extensions.multiDraw===!0||Oe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Kt.vertexUv1s=h.has(1),Kt.vertexUv2s=h.has(2),Kt.vertexUv3s=h.has(3),h.clear(),Kt}function y(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)E.push(N),E.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(C(E,b),R(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function C(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function R(b,E){u.disableAll(),E.supportsVertexTextures&&u.enable(0),E.instancing&&u.enable(1),E.instancingColor&&u.enable(2),E.instancingMorph&&u.enable(3),E.matcap&&u.enable(4),E.envMap&&u.enable(5),E.normalMapObjectSpace&&u.enable(6),E.normalMapTangentSpace&&u.enable(7),E.clearcoat&&u.enable(8),E.iridescence&&u.enable(9),E.alphaTest&&u.enable(10),E.vertexColors&&u.enable(11),E.vertexAlphas&&u.enable(12),E.vertexUv1s&&u.enable(13),E.vertexUv2s&&u.enable(14),E.vertexUv3s&&u.enable(15),E.vertexTangents&&u.enable(16),E.anisotropy&&u.enable(17),E.alphaHash&&u.enable(18),E.batching&&u.enable(19),E.dispersion&&u.enable(20),E.batchingColor&&u.enable(21),b.push(u.mask),u.disableAll(),E.fog&&u.enable(0),E.useFog&&u.enable(1),E.flatShading&&u.enable(2),E.logarithmicDepthBuffer&&u.enable(3),E.reverseDepthBuffer&&u.enable(4),E.skinning&&u.enable(5),E.morphTargets&&u.enable(6),E.morphNormals&&u.enable(7),E.morphColors&&u.enable(8),E.premultipliedAlpha&&u.enable(9),E.shadowMapEnabled&&u.enable(10),E.doubleSided&&u.enable(11),E.flipSided&&u.enable(12),E.useDepthPacking&&u.enable(13),E.dithering&&u.enable(14),E.transmission&&u.enable(15),E.sheen&&u.enable(16),E.opaque&&u.enable(17),E.pointsUvs&&u.enable(18),E.decodeVideoTexture&&u.enable(19),E.decodeVideoTextureEmissive&&u.enable(20),E.alphaToCoverage&&u.enable(21),b.push(u.mask)}function T(b){const E=M[b.type];let N;if(E){const G=Ui[E];N=oS.clone(G.uniforms)}else N=b.uniforms;return N}function B(b,E){let N;for(let G=0,H=p.length;G<H;G++){const X=p[G];if(X.cacheKey===E){N=X,++N.usedTimes;break}}return N===void 0&&(N=new lT(i,E,b,a),p.push(N)),N}function I(b){if(--b.usedTimes===0){const E=p.indexOf(b);p[E]=p[p.length-1],p.pop(),b.destroy()}}function D(b){d.remove(b)}function F(){d.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:T,acquireProgram:B,releaseProgram:I,releaseShaderCache:D,programs:p,dispose:F}}function hT(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let u=i.get(c);return u===void 0&&(u={},i.set(c,u)),u}function r(c){i.delete(c)}function o(c,u,d){i.get(c)[u]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:a}}function pT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function u0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function f0(){const i=[];let e=0;const t=[],r=[],o=[];function a(){e=0,t.length=0,r.length=0,o.length=0}function c(v,g,_,M,w,S){let y=i[e];return y===void 0?(y={id:v.id,object:v,geometry:g,material:_,groupOrder:M,renderOrder:v.renderOrder,z:w,group:S},i[e]=y):(y.id=v.id,y.object=v,y.geometry=g,y.material=_,y.groupOrder=M,y.renderOrder=v.renderOrder,y.z=w,y.group=S),e++,y}function u(v,g,_,M,w,S){const y=c(v,g,_,M,w,S);_.transmission>0?r.push(y):_.transparent===!0?o.push(y):t.push(y)}function d(v,g,_,M,w,S){const y=c(v,g,_,M,w,S);_.transmission>0?r.unshift(y):_.transparent===!0?o.unshift(y):t.unshift(y)}function h(v,g){t.length>1&&t.sort(v||pT),r.length>1&&r.sort(g||u0),o.length>1&&o.sort(g||u0)}function p(){for(let v=e,g=i.length;v<g;v++){const _=i[v];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:r,transparent:o,init:a,push:u,unshift:d,finish:p,sort:h}}function mT(){let i=new WeakMap;function e(r,o){const a=i.get(r);let c;return a===void 0?(c=new f0,i.set(r,[c])):o>=a.length?(c=new f0,a.push(c)):c=a[o],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function gT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Rt};break;case"SpotLight":t={position:new q,direction:new q,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":t={color:new Rt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function vT(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _T=0;function yT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xT(i){const e=new gT,t=vT(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new q);const o=new q,a=new Xt,c=new Xt;function u(h){let p=0,v=0,g=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let _=0,M=0,w=0,S=0,y=0,C=0,R=0,T=0,B=0,I=0,D=0;h.sort(yT);for(let b=0,E=h.length;b<E;b++){const N=h[b],G=N.color,H=N.intensity,X=N.distance,ae=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)p+=G.r*H,v+=G.g*H,g+=G.b*H;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)r.probe[Q].addScaledVector(N.sh.coefficients[Q],H);D++}else if(N.isDirectionalLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const J=N.shadow,W=t.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,r.directionalShadow[_]=W,r.directionalShadowMap[_]=ae,r.directionalShadowMatrix[_]=N.shadow.matrix,C++}r.directional[_]=Q,_++}else if(N.isSpotLight){const Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(G).multiplyScalar(H),Q.distance=X,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,r.spot[w]=Q;const J=N.shadow;if(N.map&&(r.spotLightMap[B]=N.map,B++,J.updateMatrices(N),N.castShadow&&I++),r.spotLightMatrix[w]=J.matrix,N.castShadow){const W=t.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,r.spotShadow[w]=W,r.spotShadowMap[w]=ae,T++}w++}else if(N.isRectAreaLight){const Q=e.get(N);Q.color.copy(G).multiplyScalar(H),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),r.rectArea[S]=Q,S++}else if(N.isPointLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){const J=N.shadow,W=t.get(N);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,r.pointShadow[M]=W,r.pointShadowMap[M]=ae,r.pointShadowMatrix[M]=N.shadow.matrix,R++}r.point[M]=Q,M++}else if(N.isHemisphereLight){const Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(H),Q.groundColor.copy(N.groundColor).multiplyScalar(H),r.hemi[y]=Q,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ge.LTC_FLOAT_1,r.rectAreaLTC2=Ge.LTC_FLOAT_2):(r.rectAreaLTC1=Ge.LTC_HALF_1,r.rectAreaLTC2=Ge.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=v,r.ambient[2]=g;const F=r.hash;(F.directionalLength!==_||F.pointLength!==M||F.spotLength!==w||F.rectAreaLength!==S||F.hemiLength!==y||F.numDirectionalShadows!==C||F.numPointShadows!==R||F.numSpotShadows!==T||F.numSpotMaps!==B||F.numLightProbes!==D)&&(r.directional.length=_,r.spot.length=w,r.rectArea.length=S,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=C,r.directionalShadowMap.length=C,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=C,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=T+B-I,r.spotLightMap.length=B,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=D,F.directionalLength=_,F.pointLength=M,F.spotLength=w,F.rectAreaLength=S,F.hemiLength=y,F.numDirectionalShadows=C,F.numPointShadows=R,F.numSpotShadows=T,F.numSpotMaps=B,F.numLightProbes=D,r.version=_T++)}function d(h,p){let v=0,g=0,_=0,M=0,w=0;const S=p.matrixWorldInverse;for(let y=0,C=h.length;y<C;y++){const R=h[y];if(R.isDirectionalLight){const T=r.directional[v];T.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),v++}else if(R.isSpotLight){const T=r.spot[_];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(R.matrixWorld),o.setFromMatrixPosition(R.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),_++}else if(R.isRectAreaLight){const T=r.rectArea[M];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(S),c.identity(),a.copy(R.matrixWorld),a.premultiply(S),c.extractRotation(a),T.halfWidth.set(R.width*.5,0,0),T.halfHeight.set(0,R.height*.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),M++}else if(R.isPointLight){const T=r.point[g];T.position.setFromMatrixPosition(R.matrixWorld),T.position.applyMatrix4(S),g++}else if(R.isHemisphereLight){const T=r.hemi[w];T.direction.setFromMatrixPosition(R.matrixWorld),T.direction.transformDirection(S),w++}}}return{setup:u,setupView:d,state:r}}function d0(i){const e=new xT(i),t=[],r=[];function o(p){h.camera=p,t.length=0,r.length=0}function a(p){t.push(p)}function c(p){r.push(p)}function u(){e.setup(t)}function d(p){e.setupView(t,p)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:u,setupLightsView:d,pushLight:a,pushShadow:c}}function ST(i){let e=new WeakMap;function t(o,a=0){const c=e.get(o);let u;return c===void 0?(u=new d0(i),e.set(o,[u])):a>=c.length?(u=new d0(i),c.push(u)):u=c[a],u}function r(){e=new WeakMap}return{get:t,dispose:r}}const MT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`;function wT(i,e,t){let r=new Ph;const o=new Fe,a=new Fe,c=new Qt,u=new qS({depthPacking:Rx}),d=new YS,h={},p=t.maxTextureSize,v={[Wr]:qn,[qn]:Wr,[wi]:wi},g=new jr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:MT,fragmentShader:ET}),_=g.clone();_.defines.HORIZONTAL_PASS=1;const M=new Ri;M.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Sn(M,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rv;let y=this.type;this.render=function(I,D,F){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||I.length===0)return;const b=i.getRenderTarget(),E=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(zr),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const H=y!==nr&&this.type===nr,X=y===nr&&this.type!==nr;for(let ae=0,Q=I.length;ae<Q;ae++){const J=I[ae],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const se=W.getFrameExtents();if(o.multiply(se),a.copy(W.mapSize),(o.x>p||o.y>p)&&(o.x>p&&(a.x=Math.floor(p/se.x),o.x=a.x*se.x,W.mapSize.x=a.x),o.y>p&&(a.y=Math.floor(p/se.y),o.y=a.y*se.y,W.mapSize.y=a.y)),W.map===null||H===!0||X===!0){const z=this.type!==nr?{minFilter:ni,magFilter:ni}:{};W.map!==null&&W.map.dispose(),W.map=new Ms(o.x,o.y,z),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const le=W.getViewportCount();for(let z=0;z<le;z++){const ne=W.getViewport(z);c.set(a.x*ne.x,a.y*ne.y,a.x*ne.z,a.y*ne.w),G.viewport(c),W.updateMatrices(J,z),r=W.getFrustum(),T(D,F,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===nr&&C(W,F),W.needsUpdate=!1}y=this.type,S.needsUpdate=!1,i.setRenderTarget(b,E,N)};function C(I,D){const F=e.update(w);g.defines.VSM_SAMPLES!==I.blurSamples&&(g.defines.VSM_SAMPLES=I.blurSamples,_.defines.VSM_SAMPLES=I.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ms(o.x,o.y)),g.uniforms.shadow_pass.value=I.map.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(D,null,F,g,w,null),_.uniforms.shadow_pass.value=I.mapPass.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(D,null,F,_,w,null)}function R(I,D,F,b){let E=null;const N=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)E=N;else if(E=F.isPointLight===!0?d:u,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const G=E.uuid,H=D.uuid;let X=h[G];X===void 0&&(X={},h[G]=X);let ae=X[H];ae===void 0&&(ae=E.clone(),X[H]=ae,D.addEventListener("dispose",B)),E=ae}if(E.visible=D.visible,E.wireframe=D.wireframe,b===nr?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:v[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,F.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const G=i.properties.get(E);G.light=F}return E}function T(I,D,F,b,E){if(I.visible===!1)return;if(I.layers.test(D.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&E===nr)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);const H=e.update(I),X=I.material;if(Array.isArray(X)){const ae=H.groups;for(let Q=0,J=ae.length;Q<J;Q++){const W=ae[Q],se=X[W.materialIndex];if(se&&se.visible){const le=R(I,se,b,E);I.onBeforeShadow(i,I,D,F,H,le,W),i.renderBufferDirect(F,null,H,le,I,W),I.onAfterShadow(i,I,D,F,H,le,W)}}}else if(X.visible){const ae=R(I,X,b,E);I.onBeforeShadow(i,I,D,F,H,ae,null),i.renderBufferDirect(F,null,H,ae,I,null),I.onAfterShadow(i,I,D,F,H,ae,null)}}const G=I.children;for(let H=0,X=G.length;H<X;H++)T(G[H],D,F,b,E)}function B(I){I.target.removeEventListener("dispose",B);for(const F in h){const b=h[F],E=I.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const TT={[wd]:Td,[Cd]:bd,[Ad]:Pd,[wo]:Rd,[Td]:wd,[bd]:Cd,[Pd]:Ad,[Rd]:wo};function CT(i,e){function t(){let $=!1;const Ue=new Qt;let de=null;const _e=new Qt(0,0,0,0);return{setMask:function(ze){de!==ze&&!$&&(i.colorMask(ze,ze,ze,ze),de=ze)},setLocked:function(ze){$=ze},setClear:function(ze,Be,ct,kt,Kt){Kt===!0&&(ze*=kt,Be*=kt,ct*=kt),Ue.set(ze,Be,ct,kt),_e.equals(Ue)===!1&&(i.clearColor(ze,Be,ct,kt),_e.copy(Ue))},reset:function(){$=!1,de=null,_e.set(-1,0,0,0)}}}function r(){let $=!1,Ue=!1,de=null,_e=null,ze=null;return{setReversed:function(Be){if(Ue!==Be){const ct=e.get("EXT_clip_control");Ue?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const kt=ze;ze=null,this.setClear(kt)}Ue=Be},getReversed:function(){return Ue},setTest:function(Be){Be?pe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Be){de!==Be&&!$&&(i.depthMask(Be),de=Be)},setFunc:function(Be){if(Ue&&(Be=TT[Be]),_e!==Be){switch(Be){case wd:i.depthFunc(i.NEVER);break;case Td:i.depthFunc(i.ALWAYS);break;case Cd:i.depthFunc(i.LESS);break;case wo:i.depthFunc(i.LEQUAL);break;case Ad:i.depthFunc(i.EQUAL);break;case Rd:i.depthFunc(i.GEQUAL);break;case bd:i.depthFunc(i.GREATER);break;case Pd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Be}},setLocked:function(Be){$=Be},setClear:function(Be){ze!==Be&&(Ue&&(Be=1-Be),i.clearDepth(Be),ze=Be)},reset:function(){$=!1,de=null,_e=null,ze=null,Ue=!1}}}function o(){let $=!1,Ue=null,de=null,_e=null,ze=null,Be=null,ct=null,kt=null,Kt=null;return{setTest:function(Pt){$||(Pt?pe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Pt){Ue!==Pt&&!$&&(i.stencilMask(Pt),Ue=Pt)},setFunc:function(Pt,mn,gn){(de!==Pt||_e!==mn||ze!==gn)&&(i.stencilFunc(Pt,mn,gn),de=Pt,_e=mn,ze=gn)},setOp:function(Pt,mn,gn){(Be!==Pt||ct!==mn||kt!==gn)&&(i.stencilOp(Pt,mn,gn),Be=Pt,ct=mn,kt=gn)},setLocked:function(Pt){$=Pt},setClear:function(Pt){Kt!==Pt&&(i.clearStencil(Pt),Kt=Pt)},reset:function(){$=!1,Ue=null,de=null,_e=null,ze=null,Be=null,ct=null,kt=null,Kt=null}}}const a=new t,c=new r,u=new o,d=new WeakMap,h=new WeakMap;let p={},v={},g=new WeakMap,_=[],M=null,w=!1,S=null,y=null,C=null,R=null,T=null,B=null,I=null,D=new Rt(0,0,0),F=0,b=!1,E=null,N=null,G=null,H=null,X=null;const ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,J=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),Q=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Q=J>=2);let se=null,le={};const z=i.getParameter(i.SCISSOR_BOX),ne=i.getParameter(i.VIEWPORT),De=new Qt().fromArray(z),ie=new Qt().fromArray(ne);function ve($,Ue,de,_e){const ze=new Uint8Array(4),Be=i.createTexture();i.bindTexture($,Be),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ct=0;ct<de;ct++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Ue,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(Ue+ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return Be}const Me={};Me[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),c.setClear(1),u.setClear(0),pe(i.DEPTH_TEST),c.setFunc(wo),we(!1),je(ug),pe(i.CULL_FACE),O(zr);function pe($){p[$]!==!0&&(i.enable($),p[$]=!0)}function Ce($){p[$]!==!1&&(i.disable($),p[$]=!1)}function $e($,Ue){return v[$]!==Ue?(i.bindFramebuffer($,Ue),v[$]=Ue,$===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Ue),$===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Ue),!0):!1}function Oe($,Ue){let de=_,_e=!1;if($){de=g.get(Ue),de===void 0&&(de=[],g.set(Ue,de));const ze=$.textures;if(de.length!==ze.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,ct=ze.length;Be<ct;Be++)de[Be]=i.COLOR_ATTACHMENT0+Be;de.length=ze.length,_e=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,_e=!0);_e&&i.drawBuffers(de)}function _t($){return M!==$?(i.useProgram($),M=$,!0):!1}const Ae={[ys]:i.FUNC_ADD,[tx]:i.FUNC_SUBTRACT,[nx]:i.FUNC_REVERSE_SUBTRACT};Ae[ix]=i.MIN,Ae[rx]=i.MAX;const ye={[sx]:i.ZERO,[ox]:i.ONE,[ax]:i.SRC_COLOR,[Md]:i.SRC_ALPHA,[hx]:i.SRC_ALPHA_SATURATE,[fx]:i.DST_COLOR,[cx]:i.DST_ALPHA,[lx]:i.ONE_MINUS_SRC_COLOR,[Ed]:i.ONE_MINUS_SRC_ALPHA,[dx]:i.ONE_MINUS_DST_COLOR,[ux]:i.ONE_MINUS_DST_ALPHA,[px]:i.CONSTANT_COLOR,[mx]:i.ONE_MINUS_CONSTANT_COLOR,[gx]:i.CONSTANT_ALPHA,[vx]:i.ONE_MINUS_CONSTANT_ALPHA};function O($,Ue,de,_e,ze,Be,ct,kt,Kt,Pt){if($===zr){w===!0&&(Ce(i.BLEND),w=!1);return}if(w===!1&&(pe(i.BLEND),w=!0),$!==ex){if($!==S||Pt!==b){if((y!==ys||T!==ys)&&(i.blendEquation(i.FUNC_ADD),y=ys,T=ys),Pt)switch($){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fg:i.blendFunc(i.ONE,i.ONE);break;case dg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hg:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fg:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dg:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hg:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}C=null,R=null,B=null,I=null,D.set(0,0,0),F=0,S=$,b=Pt}return}ze=ze||Ue,Be=Be||de,ct=ct||_e,(Ue!==y||ze!==T)&&(i.blendEquationSeparate(Ae[Ue],Ae[ze]),y=Ue,T=ze),(de!==C||_e!==R||Be!==B||ct!==I)&&(i.blendFuncSeparate(ye[de],ye[_e],ye[Be],ye[ct]),C=de,R=_e,B=Be,I=ct),(kt.equals(D)===!1||Kt!==F)&&(i.blendColor(kt.r,kt.g,kt.b,Kt),D.copy(kt),F=Kt),S=$,b=!1}function Je($,Ue){$.side===wi?Ce(i.CULL_FACE):pe(i.CULL_FACE);let de=$.side===qn;Ue&&(de=!de),we(de),$.blending===xo&&$.transparent===!1?O(zr):O($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),c.setFunc($.depthFunc),c.setTest($.depthTest),c.setMask($.depthWrite),a.setMask($.colorWrite);const _e=$.stencilWrite;u.setTest(_e),_e&&(u.setMask($.stencilWriteMask),u.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),u.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),at($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function we($){E!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),E=$)}function je($){$!==Jy?(pe(i.CULL_FACE),$!==N&&($===ug?i.cullFace(i.BACK):$===Zy?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),N=$}function Ne($){$!==G&&(Q&&i.lineWidth($),G=$)}function at($,Ue,de){$?(pe(i.POLYGON_OFFSET_FILL),(H!==Ue||X!==de)&&(i.polygonOffset(Ue,de),H=Ue,X=de)):Ce(i.POLYGON_OFFSET_FILL)}function Ie($){$?pe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function U($){$===void 0&&($=i.TEXTURE0+ae-1),se!==$&&(i.activeTexture($),se=$)}function P($,Ue,de){de===void 0&&(se===null?de=i.TEXTURE0+ae-1:de=se);let _e=le[de];_e===void 0&&(_e={type:void 0,texture:void 0},le[de]=_e),(_e.type!==$||_e.texture!==Ue)&&(se!==de&&(i.activeTexture(de),se=de),i.bindTexture($,Ue||Me[$]),_e.type=$,_e.texture=Ue)}function re(){const $=le[se];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qe(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Re(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ke(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ot(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt($){De.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),De.copy($))}function Ve($){ie.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),ie.copy($))}function vt($,Ue){let de=h.get(Ue);de===void 0&&(de=new WeakMap,h.set(Ue,de));let _e=de.get($);_e===void 0&&(_e=i.getUniformBlockIndex(Ue,$.name),de.set($,_e))}function ht($,Ue){const _e=h.get(Ue).get($);d.get(Ue)!==_e&&(i.uniformBlockBinding(Ue,_e,$.__bindingPointIndex),d.set(Ue,_e))}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},se=null,le={},v={},g=new WeakMap,_=[],M=null,w=!1,S=null,y=null,C=null,R=null,T=null,B=null,I=null,D=new Rt(0,0,0),F=0,b=!1,E=null,N=null,G=null,H=null,X=null,De.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),u.reset()}return{buffers:{color:a,depth:c,stencil:u},enable:pe,disable:Ce,bindFramebuffer:$e,drawBuffers:Oe,useProgram:_t,setBlending:O,setMaterial:Je,setFlipSided:we,setCullFace:je,setLineWidth:Ne,setPolygonOffset:at,setScissorTest:Ie,activeTexture:U,bindTexture:P,unbindTexture:re,compressedTexImage2D:me,compressedTexImage3D:xe,texImage2D:Ke,texImage3D:ot,updateUBOMapping:vt,uniformBlockBinding:ht,texStorage2D:mt,texStorage3D:Re,texSubImage2D:he,texSubImage3D:Qe,compressedTexSubImage2D:ge,compressedTexSubImage3D:We,scissor:tt,viewport:Ve,reset:bt}}function AT(i,e,t,r,o,a,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Fe,p=new WeakMap;let v;const g=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,P){return _?new OffscreenCanvas(U,P):Sc("canvas")}function w(U,P,re){let me=1;const xe=Ie(U);if((xe.width>re||xe.height>re)&&(me=re/Math.max(xe.width,xe.height)),me<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const he=Math.floor(me*xe.width),Qe=Math.floor(me*xe.height);v===void 0&&(v=M(he,Qe));const ge=P?M(he,Qe):v;return ge.width=he,ge.height=Qe,ge.getContext("2d").drawImage(U,0,0,he,Qe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+he+"x"+Qe+")."),ge}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),U;return U}function S(U){return U.generateMipmaps}function y(U){i.generateMipmap(U)}function C(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(U,P,re,me,xe=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let he=P;if(P===i.RED&&(re===i.FLOAT&&(he=i.R32F),re===i.HALF_FLOAT&&(he=i.R16F),re===i.UNSIGNED_BYTE&&(he=i.R8)),P===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(he=i.R8UI),re===i.UNSIGNED_SHORT&&(he=i.R16UI),re===i.UNSIGNED_INT&&(he=i.R32UI),re===i.BYTE&&(he=i.R8I),re===i.SHORT&&(he=i.R16I),re===i.INT&&(he=i.R32I)),P===i.RG&&(re===i.FLOAT&&(he=i.RG32F),re===i.HALF_FLOAT&&(he=i.RG16F),re===i.UNSIGNED_BYTE&&(he=i.RG8)),P===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(he=i.RG8UI),re===i.UNSIGNED_SHORT&&(he=i.RG16UI),re===i.UNSIGNED_INT&&(he=i.RG32UI),re===i.BYTE&&(he=i.RG8I),re===i.SHORT&&(he=i.RG16I),re===i.INT&&(he=i.RG32I)),P===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(he=i.RGB8UI),re===i.UNSIGNED_SHORT&&(he=i.RGB16UI),re===i.UNSIGNED_INT&&(he=i.RGB32UI),re===i.BYTE&&(he=i.RGB8I),re===i.SHORT&&(he=i.RGB16I),re===i.INT&&(he=i.RGB32I)),P===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),re===i.UNSIGNED_INT&&(he=i.RGBA32UI),re===i.BYTE&&(he=i.RGBA8I),re===i.SHORT&&(he=i.RGBA16I),re===i.INT&&(he=i.RGBA32I)),P===i.RGB&&re===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),P===i.RGBA){const Qe=xe?yc:It.getTransfer(me);re===i.FLOAT&&(he=i.RGBA32F),re===i.HALF_FLOAT&&(he=i.RGBA16F),re===i.UNSIGNED_BYTE&&(he=Qe===Bt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function T(U,P){let re;return U?P===null||P===Ss||P===Ao?re=i.DEPTH24_STENCIL8:P===ir?re=i.DEPTH32F_STENCIL8:P===wa&&(re=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ss||P===Ao?re=i.DEPTH_COMPONENT24:P===ir?re=i.DEPTH_COMPONENT32F:P===wa&&(re=i.DEPTH_COMPONENT16),re}function B(U,P){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==ni&&U.minFilter!==Ci?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function I(U){const P=U.target;P.removeEventListener("dispose",I),F(P),P.isVideoTexture&&p.delete(P)}function D(U){const P=U.target;P.removeEventListener("dispose",D),E(P)}function F(U){const P=r.get(U);if(P.__webglInit===void 0)return;const re=U.source,me=g.get(re);if(me){const xe=me[P.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&b(U),Object.keys(me).length===0&&g.delete(re)}r.remove(U)}function b(U){const P=r.get(U);i.deleteTexture(P.__webglTexture);const re=U.source,me=g.get(re);delete me[P.__cacheKey],c.memory.textures--}function E(U){const P=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(P.__webglFramebuffer[me]))for(let xe=0;xe<P.__webglFramebuffer[me].length;xe++)i.deleteFramebuffer(P.__webglFramebuffer[me][xe]);else i.deleteFramebuffer(P.__webglFramebuffer[me]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[me])}else{if(Array.isArray(P.__webglFramebuffer))for(let me=0;me<P.__webglFramebuffer.length;me++)i.deleteFramebuffer(P.__webglFramebuffer[me]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let me=0;me<P.__webglColorRenderbuffer.length;me++)P.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[me]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const re=U.textures;for(let me=0,xe=re.length;me<xe;me++){const he=r.get(re[me]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),c.memory.textures--),r.remove(re[me])}r.remove(U)}let N=0;function G(){N=0}function H(){const U=N;return U>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+o.maxTextures),N+=1,U}function X(U){const P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function ae(U,P){const re=r.get(U);if(U.isVideoTexture&&Ne(U),U.isRenderTargetTexture===!1&&U.version>0&&re.__version!==U.version){const me=U.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(re,U,P);return}}t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+P)}function Q(U,P){const re=r.get(U);if(U.version>0&&re.__version!==U.version){ie(re,U,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+P)}function J(U,P){const re=r.get(U);if(U.version>0&&re.__version!==U.version){ie(re,U,P);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+P)}function W(U,P){const re=r.get(U);if(U.version>0&&re.__version!==U.version){ve(re,U,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+P)}const se={[Xr]:i.REPEAT,[kr]:i.CLAMP_TO_EDGE,[Dd]:i.MIRRORED_REPEAT},le={[ni]:i.NEAREST,[Cx]:i.NEAREST_MIPMAP_NEAREST,[Fl]:i.NEAREST_MIPMAP_LINEAR,[Ci]:i.LINEAR,[cf]:i.LINEAR_MIPMAP_NEAREST,[Br]:i.LINEAR_MIPMAP_LINEAR},z={[Px]:i.NEVER,[Fx]:i.ALWAYS,[Nx]:i.LESS,[yv]:i.LEQUAL,[Lx]:i.EQUAL,[Ux]:i.GEQUAL,[Dx]:i.GREATER,[Ix]:i.NOTEQUAL};function ne(U,P){if(P.type===ir&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Ci||P.magFilter===cf||P.magFilter===Fl||P.magFilter===Br||P.minFilter===Ci||P.minFilter===cf||P.minFilter===Fl||P.minFilter===Br)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,se[P.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,se[P.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,se[P.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,le[P.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,le[P.minFilter]),P.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,z[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ni||P.minFilter!==Fl&&P.minFilter!==Br||P.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||r.get(P).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),r.get(P).__currentAnisotropy=P.anisotropy}}}function De(U,P){let re=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",I));const me=P.source;let xe=g.get(me);xe===void 0&&(xe={},g.set(me,xe));const he=X(P);if(he!==U.__cacheKey){xe[he]===void 0&&(xe[he]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,re=!0),xe[he].usedTimes++;const Qe=xe[U.__cacheKey];Qe!==void 0&&(xe[U.__cacheKey].usedTimes--,Qe.usedTimes===0&&b(P)),U.__cacheKey=he,U.__webglTexture=xe[he].texture}return re}function ie(U,P,re){let me=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(me=i.TEXTURE_3D);const xe=De(U,P),he=P.source;t.bindTexture(me,U.__webglTexture,i.TEXTURE0+re);const Qe=r.get(he);if(he.version!==Qe.__version||xe===!0){t.activeTexture(i.TEXTURE0+re);const ge=It.getPrimaries(It.workingColorSpace),We=P.colorSpace===Or?null:It.getPrimaries(P.colorSpace),mt=P.colorSpace===Or||ge===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Re=w(P.image,!1,o.maxTextureSize);Re=at(P,Re);const Ke=a.convert(P.format,P.colorSpace),ot=a.convert(P.type);let tt=R(P.internalFormat,Ke,ot,P.colorSpace,P.isVideoTexture);ne(me,P);let Ve;const vt=P.mipmaps,ht=P.isVideoTexture!==!0,bt=Qe.__version===void 0||xe===!0,$=he.dataReady,Ue=B(P,Re);if(P.isDepthTexture)tt=T(P.format===Ro,P.type),bt&&(ht?t.texStorage2D(i.TEXTURE_2D,1,tt,Re.width,Re.height):t.texImage2D(i.TEXTURE_2D,0,tt,Re.width,Re.height,0,Ke,ot,null));else if(P.isDataTexture)if(vt.length>0){ht&&bt&&t.texStorage2D(i.TEXTURE_2D,Ue,tt,vt[0].width,vt[0].height);for(let de=0,_e=vt.length;de<_e;de++)Ve=vt[de],ht?$&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ve.width,Ve.height,Ke,ot,Ve.data):t.texImage2D(i.TEXTURE_2D,de,tt,Ve.width,Ve.height,0,Ke,ot,Ve.data);P.generateMipmaps=!1}else ht?(bt&&t.texStorage2D(i.TEXTURE_2D,Ue,tt,Re.width,Re.height),$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re.width,Re.height,Ke,ot,Re.data)):t.texImage2D(i.TEXTURE_2D,0,tt,Re.width,Re.height,0,Ke,ot,Re.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ht&&bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,tt,vt[0].width,vt[0].height,Re.depth);for(let de=0,_e=vt.length;de<_e;de++)if(Ve=vt[de],P.format!==Ai)if(Ke!==null)if(ht){if($)if(P.layerUpdates.size>0){const ze=Gg(Ve.width,Ve.height,P.format,P.type);for(const Be of P.layerUpdates){const ct=Ve.data.subarray(Be*ze/Ve.data.BYTES_PER_ELEMENT,(Be+1)*ze/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Be,Ve.width,Ve.height,1,Ke,ct)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ve.width,Ve.height,Re.depth,Ke,Ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,tt,Ve.width,Ve.height,Re.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ve.width,Ve.height,Re.depth,Ke,ot,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,tt,Ve.width,Ve.height,Re.depth,0,Ke,ot,Ve.data)}else{ht&&bt&&t.texStorage2D(i.TEXTURE_2D,Ue,tt,vt[0].width,vt[0].height);for(let de=0,_e=vt.length;de<_e;de++)Ve=vt[de],P.format!==Ai?Ke!==null?ht?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ve.width,Ve.height,Ke,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,de,tt,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?$&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ve.width,Ve.height,Ke,ot,Ve.data):t.texImage2D(i.TEXTURE_2D,de,tt,Ve.width,Ve.height,0,Ke,ot,Ve.data)}else if(P.isDataArrayTexture)if(ht){if(bt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,tt,Re.width,Re.height,Re.depth),$)if(P.layerUpdates.size>0){const de=Gg(Re.width,Re.height,P.format,P.type);for(const _e of P.layerUpdates){const ze=Re.data.subarray(_e*de/Re.data.BYTES_PER_ELEMENT,(_e+1)*de/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,Re.width,Re.height,1,Ke,ot,ze)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,Ke,ot,Re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Re.width,Re.height,Re.depth,0,Ke,ot,Re.data);else if(P.isData3DTexture)ht?(bt&&t.texStorage3D(i.TEXTURE_3D,Ue,tt,Re.width,Re.height,Re.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,Ke,ot,Re.data)):t.texImage3D(i.TEXTURE_3D,0,tt,Re.width,Re.height,Re.depth,0,Ke,ot,Re.data);else if(P.isFramebufferTexture){if(bt)if(ht)t.texStorage2D(i.TEXTURE_2D,Ue,tt,Re.width,Re.height);else{let de=Re.width,_e=Re.height;for(let ze=0;ze<Ue;ze++)t.texImage2D(i.TEXTURE_2D,ze,tt,de,_e,0,Ke,ot,null),de>>=1,_e>>=1}}else if(vt.length>0){if(ht&&bt){const de=Ie(vt[0]);t.texStorage2D(i.TEXTURE_2D,Ue,tt,de.width,de.height)}for(let de=0,_e=vt.length;de<_e;de++)Ve=vt[de],ht?$&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ke,ot,Ve):t.texImage2D(i.TEXTURE_2D,de,tt,Ke,ot,Ve);P.generateMipmaps=!1}else if(ht){if(bt){const de=Ie(Re);t.texStorage2D(i.TEXTURE_2D,Ue,tt,de.width,de.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ke,ot,Re)}else t.texImage2D(i.TEXTURE_2D,0,tt,Ke,ot,Re);S(P)&&y(me),Qe.__version=he.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function ve(U,P,re){if(P.image.length!==6)return;const me=De(U,P),xe=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+re);const he=r.get(xe);if(xe.version!==he.__version||me===!0){t.activeTexture(i.TEXTURE0+re);const Qe=It.getPrimaries(It.workingColorSpace),ge=P.colorSpace===Or?null:It.getPrimaries(P.colorSpace),We=P.colorSpace===Or||Qe===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);const mt=P.isCompressedTexture||P.image[0].isCompressedTexture,Re=P.image[0]&&P.image[0].isDataTexture,Ke=[];for(let _e=0;_e<6;_e++)!mt&&!Re?Ke[_e]=w(P.image[_e],!0,o.maxCubemapSize):Ke[_e]=Re?P.image[_e].image:P.image[_e],Ke[_e]=at(P,Ke[_e]);const ot=Ke[0],tt=a.convert(P.format,P.colorSpace),Ve=a.convert(P.type),vt=R(P.internalFormat,tt,Ve,P.colorSpace),ht=P.isVideoTexture!==!0,bt=he.__version===void 0||me===!0,$=xe.dataReady;let Ue=B(P,ot);ne(i.TEXTURE_CUBE_MAP,P);let de;if(mt){ht&&bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,vt,ot.width,ot.height);for(let _e=0;_e<6;_e++){de=Ke[_e].mipmaps;for(let ze=0;ze<de.length;ze++){const Be=de[ze];P.format!==Ai?tt!==null?ht?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,0,0,Be.width,Be.height,tt,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,vt,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ht?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,0,0,Be.width,Be.height,tt,Ve,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze,vt,Be.width,Be.height,0,tt,Ve,Be.data)}}}else{if(de=P.mipmaps,ht&&bt){de.length>0&&Ue++;const _e=Ie(Ke[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,vt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Re){ht?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ke[_e].width,Ke[_e].height,tt,Ve,Ke[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,vt,Ke[_e].width,Ke[_e].height,0,tt,Ve,Ke[_e].data);for(let ze=0;ze<de.length;ze++){const ct=de[ze].image[_e].image;ht?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,0,0,ct.width,ct.height,tt,Ve,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,vt,ct.width,ct.height,0,tt,Ve,ct.data)}}else{ht?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,tt,Ve,Ke[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,vt,tt,Ve,Ke[_e]);for(let ze=0;ze<de.length;ze++){const Be=de[ze];ht?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,0,0,tt,Ve,Be.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ze+1,vt,tt,Ve,Be.image[_e])}}}S(P)&&y(i.TEXTURE_CUBE_MAP),he.__version=xe.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Me(U,P,re,me,xe,he){const Qe=a.convert(re.format,re.colorSpace),ge=a.convert(re.type),We=R(re.internalFormat,Qe,ge,re.colorSpace),mt=r.get(P),Re=r.get(re);if(Re.__renderTarget=P,!mt.__hasExternalTextures){const Ke=Math.max(1,P.width>>he),ot=Math.max(1,P.height>>he);xe===i.TEXTURE_3D||xe===i.TEXTURE_2D_ARRAY?t.texImage3D(xe,he,We,Ke,ot,P.depth,0,Qe,ge,null):t.texImage2D(xe,he,We,Ke,ot,0,Qe,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),je(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,xe,Re.__webglTexture,0,we(P)):(xe===i.TEXTURE_2D||xe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,xe,Re.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(U,P,re){if(i.bindRenderbuffer(i.RENDERBUFFER,U),P.depthBuffer){const me=P.depthTexture,xe=me&&me.isDepthTexture?me.type:null,he=T(P.stencilBuffer,xe),Qe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=we(P);je(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge,he,P.width,P.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,he,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,he,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Qe,i.RENDERBUFFER,U)}else{const me=P.textures;for(let xe=0;xe<me.length;xe++){const he=me[xe],Qe=a.convert(he.format,he.colorSpace),ge=a.convert(he.type),We=R(he.internalFormat,Qe,ge,he.colorSpace),mt=we(P);re&&je(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,We,P.width,P.height):je(P)?u.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,We,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,We,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(U,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(P.depthTexture);me.__renderTarget=P,(!me.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),ae(P.depthTexture,0);const xe=me.__webglTexture,he=we(P);if(P.depthTexture.format===So)je(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,xe,0);else if(P.depthTexture.format===Ro)je(P)?u.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function $e(U){const P=r.get(U),re=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){const me=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),me){const xe=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,me.removeEventListener("dispose",xe)};me.addEventListener("dispose",xe),P.__depthDisposeCallback=xe}P.__boundDepthTexture=me}if(U.depthTexture&&!P.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");Ce(P.__webglFramebuffer,U)}else if(re){P.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[me]),P.__webglDepthbuffer[me]===void 0)P.__webglDepthbuffer[me]=i.createRenderbuffer(),pe(P.__webglDepthbuffer[me],U,!1);else{const xe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=P.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,he)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),pe(P.__webglDepthbuffer,U,!1);else{const me=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(U,P,re){const me=r.get(U);P!==void 0&&Me(me.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&$e(U)}function _t(U){const P=U.texture,re=r.get(U),me=r.get(P);U.addEventListener("dispose",D);const xe=U.textures,he=U.isWebGLCubeRenderTarget===!0,Qe=xe.length>1;if(Qe||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=P.version,c.memory.textures++),he){re.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(P.mipmaps&&P.mipmaps.length>0){re.__webglFramebuffer[ge]=[];for(let We=0;We<P.mipmaps.length;We++)re.__webglFramebuffer[ge][We]=i.createFramebuffer()}else re.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){re.__webglFramebuffer=[];for(let ge=0;ge<P.mipmaps.length;ge++)re.__webglFramebuffer[ge]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Qe)for(let ge=0,We=xe.length;ge<We;ge++){const mt=r.get(xe[ge]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),c.memory.textures++)}if(U.samples>0&&je(U)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let ge=0;ge<xe.length;ge++){const We=xe[ge];re.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[ge]);const mt=a.convert(We.format,We.colorSpace),Re=a.convert(We.type),Ke=R(We.internalFormat,mt,Re,We.colorSpace,U.isXRRenderTarget===!0),ot=we(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,Ke,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,re.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),pe(re.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),ne(i.TEXTURE_CUBE_MAP,P);for(let ge=0;ge<6;ge++)if(P.mipmaps&&P.mipmaps.length>0)for(let We=0;We<P.mipmaps.length;We++)Me(re.__webglFramebuffer[ge][We],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,We);else Me(re.__webglFramebuffer[ge],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);S(P)&&y(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Qe){for(let ge=0,We=xe.length;ge<We;ge++){const mt=xe[ge],Re=r.get(mt);t.bindTexture(i.TEXTURE_2D,Re.__webglTexture),ne(i.TEXTURE_2D,mt),Me(re.__webglFramebuffer,U,mt,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,0),S(mt)&&y(i.TEXTURE_2D)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ge=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,me.__webglTexture),ne(ge,P),P.mipmaps&&P.mipmaps.length>0)for(let We=0;We<P.mipmaps.length;We++)Me(re.__webglFramebuffer[We],U,P,i.COLOR_ATTACHMENT0,ge,We);else Me(re.__webglFramebuffer,U,P,i.COLOR_ATTACHMENT0,ge,0);S(P)&&y(ge),t.unbindTexture()}U.depthBuffer&&$e(U)}function Ae(U){const P=U.textures;for(let re=0,me=P.length;re<me;re++){const xe=P[re];if(S(xe)){const he=C(U),Qe=r.get(xe).__webglTexture;t.bindTexture(he,Qe),y(he),t.unbindTexture()}}}const ye=[],O=[];function Je(U){if(U.samples>0){if(je(U)===!1){const P=U.textures,re=U.width,me=U.height;let xe=i.COLOR_BUFFER_BIT;const he=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Qe=r.get(U),ge=P.length>1;if(ge)for(let We=0;We<P.length;We++)t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let We=0;We<P.length;We++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(xe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(xe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[We]);const mt=r.get(P[We]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,mt,0)}i.blitFramebuffer(0,0,re,me,0,0,re,me,xe,i.NEAREST),d===!0&&(ye.length=0,O.length=0,ye.push(i.COLOR_ATTACHMENT0+We),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ye.push(he),O.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let We=0;We<P.length;We++){t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.RENDERBUFFER,Qe.__webglColorRenderbuffer[We]);const mt=r.get(P[We]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Qe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+We,i.TEXTURE_2D,mt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Qe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&d){const P=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function we(U){return Math.min(o.maxSamples,U.samples)}function je(U){const P=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ne(U){const P=c.render.frame;p.get(U)!==P&&(p.set(U,P),U.update())}function at(U,P){const re=U.colorSpace,me=U.format,xe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||re!==bo&&re!==Or&&(It.getTransfer(re)===Bt?(me!==Ai||xe!==or)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),P}function Ie(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=ae,this.setTexture2DArray=Q,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=Oe,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=je}function RT(i,e){function t(r,o=Or){let a;const c=It.getTransfer(o);if(r===or)return i.UNSIGNED_BYTE;if(r===Sh)return i.UNSIGNED_SHORT_4_4_4_4;if(r===Mh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===uv)return i.UNSIGNED_INT_5_9_9_9_REV;if(r===lv)return i.BYTE;if(r===cv)return i.SHORT;if(r===wa)return i.UNSIGNED_SHORT;if(r===xh)return i.INT;if(r===Ss)return i.UNSIGNED_INT;if(r===ir)return i.FLOAT;if(r===Ra)return i.HALF_FLOAT;if(r===fv)return i.ALPHA;if(r===dv)return i.RGB;if(r===Ai)return i.RGBA;if(r===hv)return i.LUMINANCE;if(r===pv)return i.LUMINANCE_ALPHA;if(r===So)return i.DEPTH_COMPONENT;if(r===Ro)return i.DEPTH_STENCIL;if(r===mv)return i.RED;if(r===Eh)return i.RED_INTEGER;if(r===gv)return i.RG;if(r===wh)return i.RG_INTEGER;if(r===Th)return i.RGBA_INTEGER;if(r===cc||r===uc||r===fc||r===dc)if(c===Bt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===cc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===cc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===uc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Id||r===Ud||r===Fd||r===Od)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Id)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ud)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Fd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Od)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kd||r===Bd||r===zd)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===kd||r===Bd)return c===Bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===zd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Vd||r===Hd||r===Gd||r===Wd||r===Xd||r===jd||r===qd||r===Yd||r===$d||r===Kd||r===Jd||r===Zd||r===Qd||r===eh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Vd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Xd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===qd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$d)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qd)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===eh)return c===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===hc||r===th||r===nh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===hc)return c===Bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===th)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vv||r===ih||r===rh||r===sh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===hc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===ih)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===rh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ao?i.UNSIGNED_INT_24_8:i[r]!==void 0?i[r]:null}return{convert:t}}const bT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class NT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Rn,a=e.properties.get(o);a.__webglTexture=t.texture,(t.depthNear!==r.depthNear||t.depthFar!==r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new jr({vertexShader:bT,fragmentShader:PT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Sn(new La(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LT extends No{constructor(e,t){super();const r=this;let o=null,a=1,c=null,u="local-floor",d=1,h=null,p=null,v=null,g=null,_=null,M=null;const w=new NT,S=t.getContextAttributes();let y=null,C=null;const R=[],T=[],B=new Fe;let I=null;const D=new di;D.viewport=new Qt;const F=new di;F.viewport=new Qt;const b=[D,F],E=new ZS;let N=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ve=R[ie];return ve===void 0&&(ve=new Nf,R[ie]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(ie){let ve=R[ie];return ve===void 0&&(ve=new Nf,R[ie]=ve),ve.getGripSpace()},this.getHand=function(ie){let ve=R[ie];return ve===void 0&&(ve=new Nf,R[ie]=ve),ve.getHandSpace()};function H(ie){const ve=T.indexOf(ie.inputSource);if(ve===-1)return;const Me=R[ve];Me!==void 0&&(Me.update(ie.inputSource,ie.frame,h||c),Me.dispatchEvent({type:ie.type,data:ie.inputSource}))}function X(){o.removeEventListener("select",H),o.removeEventListener("selectstart",H),o.removeEventListener("selectend",H),o.removeEventListener("squeeze",H),o.removeEventListener("squeezestart",H),o.removeEventListener("squeezeend",H),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",ae);for(let ie=0;ie<R.length;ie++){const ve=T[ie];ve!==null&&(T[ie]=null,R[ie].disconnect(ve))}N=null,G=null,w.reset(),e.setRenderTarget(y),_=null,g=null,v=null,o=null,C=null,De.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){u=ie,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ie){h=ie},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return v},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ie){if(o=ie,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",H),o.addEventListener("selectstart",H),o.addEventListener("selectend",H),o.addEventListener("squeeze",H),o.addEventListener("squeezestart",H),o.addEventListener("squeezeend",H),o.addEventListener("end",X),o.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,pe=null,Ce=null;S.depth&&(Ce=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=S.stencil?Ro:So,pe=S.stencil?Ao:Ss);const $e={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};v=new XRWebGLBinding(o,t),g=v.createProjectionLayer($e),o.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new Ms(g.textureWidth,g.textureHeight,{format:Ai,type:or,depthTexture:new Pv(g.textureWidth,g.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const Me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new Ms(_.framebufferWidth,_.framebufferHeight,{format:Ai,type:or,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(u),De.setContext(o),De.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ae(ie){for(let ve=0;ve<ie.removed.length;ve++){const Me=ie.removed[ve],pe=T.indexOf(Me);pe>=0&&(T[pe]=null,R[pe].disconnect(Me))}for(let ve=0;ve<ie.added.length;ve++){const Me=ie.added[ve];let pe=T.indexOf(Me);if(pe===-1){for(let $e=0;$e<R.length;$e++)if($e>=T.length){T.push(Me),pe=$e;break}else if(T[$e]===null){T[$e]=Me,pe=$e;break}if(pe===-1)break}const Ce=R[pe];Ce&&Ce.connect(Me)}}const Q=new q,J=new q;function W(ie,ve,Me){Q.setFromMatrixPosition(ve.matrixWorld),J.setFromMatrixPosition(Me.matrixWorld);const pe=Q.distanceTo(J),Ce=ve.projectionMatrix.elements,$e=Me.projectionMatrix.elements,Oe=Ce[14]/(Ce[10]-1),_t=Ce[14]/(Ce[10]+1),Ae=(Ce[9]+1)/Ce[5],ye=(Ce[9]-1)/Ce[5],O=(Ce[8]-1)/Ce[0],Je=($e[8]+1)/$e[0],we=Oe*O,je=Oe*Je,Ne=pe/(-O+Je),at=Ne*-O;if(ve.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(at),ie.translateZ(Ne),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Ce[10]===-1)ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const Ie=Oe+Ne,U=_t+Ne,P=we-at,re=je+(pe-at),me=Ae*_t/U*Ie,xe=ye*_t/U*Ie;ie.projectionMatrix.makePerspective(P,re,me,xe,Ie,U),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function se(ie,ve){ve===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ve.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(o===null)return;let ve=ie.near,Me=ie.far;w.texture!==null&&(w.depthNear>0&&(ve=w.depthNear),w.depthFar>0&&(Me=w.depthFar)),E.near=F.near=D.near=ve,E.far=F.far=D.far=Me,(N!==E.near||G!==E.far)&&(o.updateRenderState({depthNear:E.near,depthFar:E.far}),N=E.near,G=E.far),D.layers.mask=ie.layers.mask|2,F.layers.mask=ie.layers.mask|4,E.layers.mask=D.layers.mask|F.layers.mask;const pe=ie.parent,Ce=E.cameras;se(E,pe);for(let $e=0;$e<Ce.length;$e++)se(Ce[$e],pe);Ce.length===2?W(E,D,F):E.projectionMatrix.copy(D.projectionMatrix),le(ie,E,pe)};function le(ie,ve,Me){Me===null?ie.matrix.copy(ve.matrixWorld):(ie.matrix.copy(Me.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ve.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ve.projectionMatrix),ie.projectionMatrixInverse.copy(ve.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=oh*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(g===null&&_===null))return d},this.setFoveation=function(ie){d=ie,g!==null&&(g.fixedFoveation=ie),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=ie)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(E)};let z=null;function ne(ie,ve){if(p=ve.getViewerPose(h||c),M=ve,p!==null){const Me=p.views;_!==null&&(e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C));let pe=!1;Me.length!==E.cameras.length&&(E.cameras.length=0,pe=!0);for(let Oe=0;Oe<Me.length;Oe++){const _t=Me[Oe];let Ae=null;if(_!==null)Ae=_.getViewport(_t);else{const O=v.getViewSubImage(g,_t);Ae=O.viewport,Oe===0&&(e.setRenderTargetTextures(C,O.colorTexture,g.ignoreDepthValues?void 0:O.depthStencilTexture),e.setRenderTarget(C))}let ye=b[Oe];ye===void 0&&(ye=new di,ye.layers.enable(Oe),ye.viewport=new Qt,b[Oe]=ye),ye.matrix.fromArray(_t.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(_t.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Oe===0&&(E.matrix.copy(ye.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),pe===!0&&E.cameras.push(ye)}const Ce=o.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&v){const Oe=v.getDepthInformation(Me[0]);Oe&&Oe.isValid&&Oe.texture&&w.init(e,Oe,o.renderState)}}for(let Me=0;Me<R.length;Me++){const pe=T[Me],Ce=R[Me];pe!==null&&Ce!==void 0&&Ce.update(pe,ve,h||c)}z&&z(ie,ve),ve.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ve}),M=null}const De=new Vv;De.setAnimationLoop(ne),this.setAnimationLoop=function(ie){z=ie},this.dispose=function(){}}}const ps=new Fi,DT=new Xt;function IT(i,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,Cv(i)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,C,R,T){y.isMeshBasicMaterial||y.isMeshLambertMaterial?a(S,y):y.isMeshToonMaterial?(a(S,y),v(S,y)):y.isMeshPhongMaterial?(a(S,y),p(S,y)):y.isMeshStandardMaterial?(a(S,y),g(S,y),y.isMeshPhysicalMaterial&&_(S,y,T)):y.isMeshMatcapMaterial?(a(S,y),M(S,y)):y.isMeshDepthMaterial?a(S,y):y.isMeshDistanceMaterial?(a(S,y),w(S,y)):y.isMeshNormalMaterial?a(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&u(S,y)):y.isPointsMaterial?d(S,y,C,R):y.isSpriteMaterial?h(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===qn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===qn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const C=e.get(y),R=C.envMap,T=C.envMapRotation;R&&(S.envMap.value=R,ps.copy(T),ps.x*=-1,ps.y*=-1,ps.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),S.envMapRotation.value.setFromMatrix4(DT.makeRotationFromEuler(ps)),S.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function u(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,C,R){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*C,S.scale.value=R*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function p(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function g(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function _(S,y,C){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===qn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=C.texture,S.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function w(S,y){const C=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(C.matrixWorld),S.nearDistance.value=C.shadow.camera.near,S.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function UT(i,e,t,r){let o={},a={},c=[];const u=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function d(C,R){const T=R.program;r.uniformBlockBinding(C,T)}function h(C,R){let T=o[C.id];T===void 0&&(M(C),T=p(C),o[C.id]=T,C.addEventListener("dispose",S));const B=R.program;r.updateUBOMapping(C,B);const I=e.render.frame;a[C.id]!==I&&(g(C),a[C.id]=I)}function p(C){const R=v();C.__bindingPointIndex=R;const T=i.createBuffer(),B=C.__size,I=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,B,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,T),T}function v(){for(let C=0;C<u;C++)if(c.indexOf(C)===-1)return c.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(C){const R=o[C.id],T=C.uniforms,B=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let I=0,D=T.length;I<D;I++){const F=Array.isArray(T[I])?T[I]:[T[I]];for(let b=0,E=F.length;b<E;b++){const N=F[b];if(_(N,I,b,B)===!0){const G=N.__offset,H=Array.isArray(N.value)?N.value:[N.value];let X=0;for(let ae=0;ae<H.length;ae++){const Q=H[ae],J=w(Q);typeof Q=="number"||typeof Q=="boolean"?(N.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,G+X,N.__data)):Q.isMatrix3?(N.__data[0]=Q.elements[0],N.__data[1]=Q.elements[1],N.__data[2]=Q.elements[2],N.__data[3]=0,N.__data[4]=Q.elements[3],N.__data[5]=Q.elements[4],N.__data[6]=Q.elements[5],N.__data[7]=0,N.__data[8]=Q.elements[6],N.__data[9]=Q.elements[7],N.__data[10]=Q.elements[8],N.__data[11]=0):(Q.toArray(N.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(C,R,T,B){const I=C.value,D=R+"_"+T;if(B[D]===void 0)return typeof I=="number"||typeof I=="boolean"?B[D]=I:B[D]=I.clone(),!0;{const F=B[D];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return B[D]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function M(C){const R=C.uniforms;let T=0;const B=16;for(let D=0,F=R.length;D<F;D++){const b=Array.isArray(R[D])?R[D]:[R[D]];for(let E=0,N=b.length;E<N;E++){const G=b[E],H=Array.isArray(G.value)?G.value:[G.value];for(let X=0,ae=H.length;X<ae;X++){const Q=H[X],J=w(Q),W=T%B,se=W%J.boundary,le=W+se;T+=se,le!==0&&B-le<J.storage&&(T+=B-le),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=T,T+=J.storage}}}const I=T%B;return I>0&&(T+=B-I),C.__size=T,C.__cache={},this}function w(C){const R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=48,R.storage=48):C.isMatrix4?(R.boundary=64,R.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),R}function S(C){const R=C.target;R.removeEventListener("dispose",S);const T=c.indexOf(R.__bindingPointIndex);c.splice(T,1),i.deleteBuffer(o[R.id]),delete o[R.id],delete a[R.id]}function y(){for(const C in o)i.deleteBuffer(o[C]);c=[],o={},a={}}return{bind:d,update:h,dispose:y}}class FT{constructor(e={}){const{canvas:t=kx(),context:r=null,depth:o=!0,stencil:a=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:g=!1}=e;this.isWebGLRenderer=!0;let _;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=r.getContextAttributes().alpha}else _=c;const M=new Uint32Array(4),w=new Int32Array(4);let S=null,y=null;const C=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=Vr,this.toneMappingExposure=1;const T=this;let B=!1,I=0,D=0,F=null,b=-1,E=null;const N=new Qt,G=new Qt;let H=null;const X=new Rt(0);let ae=0,Q=t.width,J=t.height,W=1,se=null,le=null;const z=new Qt(0,0,Q,J),ne=new Qt(0,0,Q,J);let De=!1;const ie=new Ph;let ve=!1,Me=!1;this.transmissionResolutionScale=1;const pe=new Xt,Ce=new Xt,$e=new q,Oe=new Qt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function ye(){return F===null?W:1}let O=r;function Je(L,K){return t.getContext(L,K)}try{const L={alpha:!0,depth:o,stencil:a,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yh}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Be,!1),O===null){const K="webgl2";if(O=Je(K,L),O===null)throw Je(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let we,je,Ne,at,Ie,U,P,re,me,xe,he,Qe,ge,We,mt,Re,Ke,ot,tt,Ve,vt,ht,bt,$;function Ue(){we=new jE(O),we.init(),ht=new RT(O,we),je=new BE(O,we,e,ht),Ne=new CT(O,we),je.reverseDepthBuffer&&g&&Ne.buffers.depth.setReversed(!0),at=new $E(O),Ie=new hT,U=new AT(O,we,Ne,Ie,je,ht,at),P=new VE(T),re=new XE(T),me=new tM(O),bt=new OE(O,me),xe=new qE(O,me,at,bt),he=new JE(O,xe,me,at),tt=new KE(O,je,U),Re=new zE(Ie),Qe=new dT(T,P,re,we,je,bt,Re),ge=new IT(T,Ie),We=new mT,mt=new ST(we),ot=new FE(T,P,re,Ne,he,_,d),Ke=new wT(T,he,je),$=new UT(O,at,je,Ne),Ve=new kE(O,we,at),vt=new YE(O,we,at),at.programs=Qe.programs,T.capabilities=je,T.extensions=we,T.properties=Ie,T.renderLists=We,T.shadowMap=Ke,T.state=Ne,T.info=at}Ue();const de=new LT(T,O);this.xr=de,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const L=we.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=we.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(L){L!==void 0&&(W=L,this.setSize(Q,J,!1))},this.getSize=function(L){return L.set(Q,J)},this.setSize=function(L,K,ce=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=L,J=K,t.width=Math.floor(L*W),t.height=Math.floor(K*W),ce===!0&&(t.style.width=L+"px",t.style.height=K+"px"),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(Q*W,J*W).floor()},this.setDrawingBufferSize=function(L,K,ce){Q=L,J=K,W=ce,t.width=Math.floor(L*ce),t.height=Math.floor(K*ce),this.setViewport(0,0,L,K)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(z)},this.setViewport=function(L,K,ce,ee){L.isVector4?z.set(L.x,L.y,L.z,L.w):z.set(L,K,ce,ee),Ne.viewport(N.copy(z).multiplyScalar(W).round())},this.getScissor=function(L){return L.copy(ne)},this.setScissor=function(L,K,ce,ee){L.isVector4?ne.set(L.x,L.y,L.z,L.w):ne.set(L,K,ce,ee),Ne.scissor(G.copy(ne).multiplyScalar(W).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(L){Ne.setScissorTest(De=L)},this.setOpaqueSort=function(L){se=L},this.setTransparentSort=function(L){le=L},this.getClearColor=function(L){return L.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,ce=!0){let ee=0;if(L){let Z=!1;if(F!==null){const be=F.texture.format;Z=be===Th||be===wh||be===Eh}if(Z){const be=F.texture.type,ke=be===or||be===Ss||be===wa||be===Ao||be===Sh||be===Mh,Xe=ot.getClearColor(),Ze=ot.getClearAlpha(),dt=Xe.r,ue=Xe.g,Se=Xe.b;ke?(M[0]=dt,M[1]=ue,M[2]=Se,M[3]=Ze,O.clearBufferuiv(O.COLOR,0,M)):(w[0]=dt,w[1]=ue,w[2]=Se,w[3]=Ze,O.clearBufferiv(O.COLOR,0,w))}else ee|=O.COLOR_BUFFER_BIT}K&&(ee|=O.DEPTH_BUFFER_BIT),ce&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ot.dispose(),We.dispose(),mt.dispose(),Ie.dispose(),P.dispose(),re.dispose(),he.dispose(),bt.dispose(),$.dispose(),Qe.dispose(),de.dispose(),de.removeEventListener("sessionstart",ki),de.removeEventListener("sessionend",Fn),Yn.stop()};function _e(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const L=at.autoReset,K=Ke.enabled,ce=Ke.autoUpdate,ee=Ke.needsUpdate,Z=Ke.type;Ue(),at.autoReset=L,Ke.enabled=K,Ke.autoUpdate=ce,Ke.needsUpdate=ee,Ke.type=Z}function Be(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ct(L){const K=L.target;K.removeEventListener("dispose",ct),kt(K)}function kt(L){Kt(L),Ie.remove(L)}function Kt(L){const K=Ie.get(L).programs;K!==void 0&&(K.forEach(function(ce){Qe.releaseProgram(ce)}),L.isShaderMaterial&&Qe.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,ce,ee,Z,be){K===null&&(K=_t);const ke=Z.isMesh&&Z.matrixWorld.determinant()<0,Xe=qr(L,K,ce,ee,Z);Ne.setMaterial(ee,ke);let Ze=ce.index,dt=1;if(ee.wireframe===!0){if(Ze=xe.getWireframeAttribute(ce),Ze===void 0)return;dt=2}const ue=ce.drawRange,Se=ce.attributes.position;let qe=ue.start*dt,He=(ue.start+ue.count)*dt;be!==null&&(qe=Math.max(qe,be.start*dt),He=Math.min(He,(be.start+be.count)*dt)),Ze!==null?(qe=Math.max(qe,0),He=Math.min(He,Ze.count)):Se!=null&&(qe=Math.max(qe,0),He=Math.min(He,Se.count));const Tt=He-qe;if(Tt<0||Tt===1/0)return;bt.setup(Z,ee,Xe,ce,Ze);let Et,gt=Ve;if(Ze!==null&&(Et=me.get(Ze),gt=vt,gt.setIndex(Et)),Z.isMesh)ee.wireframe===!0?(Ne.setLineWidth(ee.wireframeLinewidth*ye()),gt.setMode(O.LINES)):gt.setMode(O.TRIANGLES);else if(Z.isLine){let it=ee.linewidth;it===void 0&&(it=1),Ne.setLineWidth(it*ye()),Z.isLineSegments?gt.setMode(O.LINES):Z.isLineLoop?gt.setMode(O.LINE_LOOP):gt.setMode(O.LINE_STRIP)}else Z.isPoints?gt.setMode(O.POINTS):Z.isSprite&&gt.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))gt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const it=Z._multiDrawStarts,yt=Z._multiDrawCounts,xt=Z._multiDrawCount,en=Ze?me.get(Ze).bytesPerElement:1,ri=Ie.get(ee).currentProgram.getUniforms();for(let vn=0;vn<xt;vn++)ri.setValue(O,"_gl_DrawID",vn),gt.render(it[vn]/en,yt[vn])}else if(Z.isInstancedMesh)gt.renderInstances(qe,Tt,Z.count);else if(ce.isInstancedBufferGeometry){const it=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,yt=Math.min(ce.instanceCount,it);gt.renderInstances(qe,Tt,yt)}else gt.render(qe,Tt)};function Pt(L,K,ce){L.transparent===!0&&L.side===wi&&L.forceSinglePass===!1?(L.side=qn,L.needsUpdate=!0,zi(L,K,ce),L.side=Wr,L.needsUpdate=!0,zi(L,K,ce),L.side=wi):zi(L,K,ce)}this.compile=function(L,K,ce=null){ce===null&&(ce=L),y=mt.get(ce),y.init(K),R.push(y),ce.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),L!==ce&&L.traverseVisible(function(Z){Z.isLight&&Z.layers.test(K.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights();const ee=new Set;return L.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const be=Z.material;if(be)if(Array.isArray(be))for(let ke=0;ke<be.length;ke++){const Xe=be[ke];Pt(Xe,ce,Z),ee.add(Xe)}else Pt(be,ce,Z),ee.add(be)}),y=R.pop(),ee},this.compileAsync=function(L,K,ce=null){const ee=this.compile(L,K,ce);return new Promise(Z=>{function be(){if(ee.forEach(function(ke){Ie.get(ke).currentProgram.isReady()&&ee.delete(ke)}),ee.size===0){Z(L);return}setTimeout(be,10)}we.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let mn=null;function gn(L){mn&&mn(L)}function ki(){Yn.stop()}function Fn(){Yn.start()}const Yn=new Vv;Yn.setAnimationLoop(gn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(L){mn=L,de.setAnimationLoop(L),L===null?Yn.stop():Yn.start()},de.addEventListener("sessionstart",ki),de.addEventListener("sessionend",Fn),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(K),K=de.getCamera()),L.isScene===!0&&L.onBeforeRender(T,L,K,F),y=mt.get(L,R.length),y.init(K),R.push(y),Ce.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ie.setFromProjectionMatrix(Ce),Me=this.localClippingEnabled,ve=Re.init(this.clippingPlanes,Me),S=We.get(L,C.length),S.init(),C.push(S),de.enabled===!0&&de.isPresenting===!0){const be=T.xr.getDepthSensingMesh();be!==null&&hi(be,K,-1/0,T.sortObjects)}hi(L,K,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(se,le),Ae=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ae&&ot.addToRenderList(S,L),this.info.render.frame++,ve===!0&&Re.beginShadows();const ce=y.state.shadowsArray;Ke.render(ce,L,K),ve===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=S.opaque,Z=S.transmissive;if(y.setupLights(),K.isArrayCamera){const be=K.cameras;if(Z.length>0)for(let ke=0,Xe=be.length;ke<Xe;ke++){const Ze=be[ke];Bi(ee,Z,L,Ze)}Ae&&ot.render(L);for(let ke=0,Xe=be.length;ke<Xe;ke++){const Ze=be[ke];Pn(S,L,Ze,Ze.viewport)}}else Z.length>0&&Bi(ee,Z,L,K),Ae&&ot.render(L),Pn(S,L,K);F!==null&&D===0&&(U.updateMultisampleRenderTarget(F),U.updateRenderTargetMipmap(F)),L.isScene===!0&&L.onAfterRender(T,L,K),bt.resetDefaultState(),b=-1,E=null,R.pop(),R.length>0?(y=R[R.length-1],ve===!0&&Re.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,C.pop(),C.length>0?S=C[C.length-1]:S=null};function hi(L,K,ce,ee){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)ce=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)y.pushLight(L),L.castShadow&&y.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ie.intersectsSprite(L)){ee&&Oe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ce);const ke=he.update(L),Xe=L.material;Xe.visible&&S.push(L,ke,Xe,ce,Oe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ie.intersectsObject(L))){const ke=he.update(L),Xe=L.material;if(ee&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Oe.copy(L.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Oe.copy(ke.boundingSphere.center)),Oe.applyMatrix4(L.matrixWorld).applyMatrix4(Ce)),Array.isArray(Xe)){const Ze=ke.groups;for(let dt=0,ue=Ze.length;dt<ue;dt++){const Se=Ze[dt],qe=Xe[Se.materialIndex];qe&&qe.visible&&S.push(L,ke,qe,ce,Oe.z,Se)}}else Xe.visible&&S.push(L,ke,Xe,ce,Oe.z,null)}}const be=L.children;for(let ke=0,Xe=be.length;ke<Xe;ke++)hi(be[ke],K,ce,ee)}function Pn(L,K,ce,ee){const Z=L.opaque,be=L.transmissive,ke=L.transparent;y.setupLightsView(ce),ve===!0&&Re.setGlobalState(T.clippingPlanes,ce),ee&&Ne.viewport(N.copy(ee)),Z.length>0&&pi(Z,K,ce),be.length>0&&pi(be,K,ce),ke.length>0&&pi(ke,K,ce),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Bi(L,K,ce,ee){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ee.id]===void 0&&(y.state.transmissionRenderTarget[ee.id]=new Ms(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?Ra:or,minFilter:Br,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const be=y.state.transmissionRenderTarget[ee.id],ke=ee.viewport||N;be.setSize(ke.z*T.transmissionResolutionScale,ke.w*T.transmissionResolutionScale);const Xe=T.getRenderTarget();T.setRenderTarget(be),T.getClearColor(X),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Ae&&ot.render(ce);const Ze=T.toneMapping;T.toneMapping=Vr;const dt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),y.setupLightsView(ee),ve===!0&&Re.setGlobalState(T.clippingPlanes,ee),pi(L,ce,ee),U.updateMultisampleRenderTarget(be),U.updateRenderTargetMipmap(be),we.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let Se=0,qe=K.length;Se<qe;Se++){const He=K[Se],Tt=He.object,Et=He.geometry,gt=He.material,it=He.group;if(gt.side===wi&&Tt.layers.test(ee.layers)){const yt=gt.side;gt.side=qn,gt.needsUpdate=!0,Cs(Tt,ce,ee,Et,gt,it),gt.side=yt,gt.needsUpdate=!0,ue=!0}}ue===!0&&(U.updateMultisampleRenderTarget(be),U.updateRenderTargetMipmap(be))}T.setRenderTarget(Xe),T.setClearColor(X,ae),dt!==void 0&&(ee.viewport=dt),T.toneMapping=Ze}function pi(L,K,ce){const ee=K.isScene===!0?K.overrideMaterial:null;for(let Z=0,be=L.length;Z<be;Z++){const ke=L[Z],Xe=ke.object,Ze=ke.geometry,dt=ee===null?ke.material:ee,ue=ke.group;Xe.layers.test(ce.layers)&&Cs(Xe,K,ce,Ze,dt,ue)}}function Cs(L,K,ce,ee,Z,be){L.onBeforeRender(T,K,ce,ee,Z,be),L.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),Z.onBeforeRender(T,K,ce,ee,L,be),Z.transparent===!0&&Z.side===wi&&Z.forceSinglePass===!1?(Z.side=qn,Z.needsUpdate=!0,T.renderBufferDirect(ce,K,ee,Z,L,be),Z.side=Wr,Z.needsUpdate=!0,T.renderBufferDirect(ce,K,ee,Z,L,be),Z.side=wi):T.renderBufferDirect(ce,K,ee,Z,L,be),L.onAfterRender(T,K,ce,ee,Z,be)}function zi(L,K,ce){K.isScene!==!0&&(K=_t);const ee=Ie.get(L),Z=y.state.lights,be=y.state.shadowsArray,ke=Z.state.version,Xe=Qe.getParameters(L,Z.state,be,K,ce),Ze=Qe.getProgramCacheKey(Xe);let dt=ee.programs;ee.environment=L.isMeshStandardMaterial?K.environment:null,ee.fog=K.fog,ee.envMap=(L.isMeshStandardMaterial?re:P).get(L.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,dt===void 0&&(L.addEventListener("dispose",ct),dt=new Map,ee.programs=dt);let ue=dt.get(Ze);if(ue!==void 0){if(ee.currentProgram===ue&&ee.lightsStateVersion===ke)return On(L,Xe),ue}else Xe.uniforms=Qe.getUniforms(L),L.onBeforeCompile(Xe,T),ue=Qe.acquireProgram(Xe,Ze),dt.set(Ze,ue),ee.uniforms=Xe.uniforms;const Se=ee.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Se.clippingPlanes=Re.uniform),On(L,Xe),ee.needsLights=Yr(L),ee.lightsStateVersion=ke,ee.needsLights&&(Se.ambientLightColor.value=Z.state.ambient,Se.lightProbe.value=Z.state.probe,Se.directionalLights.value=Z.state.directional,Se.directionalLightShadows.value=Z.state.directionalShadow,Se.spotLights.value=Z.state.spot,Se.spotLightShadows.value=Z.state.spotShadow,Se.rectAreaLights.value=Z.state.rectArea,Se.ltc_1.value=Z.state.rectAreaLTC1,Se.ltc_2.value=Z.state.rectAreaLTC2,Se.pointLights.value=Z.state.point,Se.pointLightShadows.value=Z.state.pointShadow,Se.hemisphereLights.value=Z.state.hemi,Se.directionalShadowMap.value=Z.state.directionalShadowMap,Se.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Se.spotShadowMap.value=Z.state.spotShadowMap,Se.spotLightMatrix.value=Z.state.spotLightMatrix,Se.spotLightMap.value=Z.state.spotLightMap,Se.pointShadowMap.value=Z.state.pointShadowMap,Se.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.currentProgram=ue,ee.uniformsList=null,ue}function $n(L){if(L.uniformsList===null){const K=L.currentProgram.getUniforms();L.uniformsList=pc.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function On(L,K){const ce=Ie.get(L);ce.outputColorSpace=K.outputColorSpace,ce.batching=K.batching,ce.batchingColor=K.batchingColor,ce.instancing=K.instancing,ce.instancingColor=K.instancingColor,ce.instancingMorph=K.instancingMorph,ce.skinning=K.skinning,ce.morphTargets=K.morphTargets,ce.morphNormals=K.morphNormals,ce.morphColors=K.morphColors,ce.morphTargetsCount=K.morphTargetsCount,ce.numClippingPlanes=K.numClippingPlanes,ce.numIntersection=K.numClipIntersection,ce.vertexAlphas=K.vertexAlphas,ce.vertexTangents=K.vertexTangents,ce.toneMapping=K.toneMapping}function qr(L,K,ce,ee,Z){K.isScene!==!0&&(K=_t),U.resetTextureUnits();const be=K.fog,ke=ee.isMeshStandardMaterial?K.environment:null,Xe=F===null?T.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:bo,Ze=(ee.isMeshStandardMaterial?re:P).get(ee.envMap||ke),dt=ee.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,ue=!!ce.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Se=!!ce.morphAttributes.position,qe=!!ce.morphAttributes.normal,He=!!ce.morphAttributes.color;let Tt=Vr;ee.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Tt=T.toneMapping);const Et=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,gt=Et!==void 0?Et.length:0,it=Ie.get(ee),yt=y.state.lights;if(ve===!0&&(Me===!0||L!==E)){const St=L===E&&ee.id===b;Re.setState(ee,L,St)}let xt=!1;ee.version===it.__version?(it.needsLights&&it.lightsStateVersion!==yt.state.version||it.outputColorSpace!==Xe||Z.isBatchedMesh&&it.batching===!1||!Z.isBatchedMesh&&it.batching===!0||Z.isBatchedMesh&&it.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&it.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&it.instancing===!1||!Z.isInstancedMesh&&it.instancing===!0||Z.isSkinnedMesh&&it.skinning===!1||!Z.isSkinnedMesh&&it.skinning===!0||Z.isInstancedMesh&&it.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&it.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&it.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&it.instancingMorph===!1&&Z.morphTexture!==null||it.envMap!==Ze||ee.fog===!0&&it.fog!==be||it.numClippingPlanes!==void 0&&(it.numClippingPlanes!==Re.numPlanes||it.numIntersection!==Re.numIntersection)||it.vertexAlphas!==dt||it.vertexTangents!==ue||it.morphTargets!==Se||it.morphNormals!==qe||it.morphColors!==He||it.toneMapping!==Tt||it.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,it.__version=ee.version);let en=it.currentProgram;xt===!0&&(en=zi(ee,K,Z));let ri=!1,vn=!1,_n=!1;const Ut=en.getUniforms(),Ot=it.uniforms;if(Ne.useProgram(en.program)&&(ri=!0,vn=!0,_n=!0),ee.id!==b&&(b=ee.id,vn=!0),ri||E!==L){Ne.buffers.depth.getReversed()?(pe.copy(L.projectionMatrix),zx(pe),Vx(pe),Ut.setValue(O,"projectionMatrix",pe)):Ut.setValue(O,"projectionMatrix",L.projectionMatrix),Ut.setValue(O,"viewMatrix",L.matrixWorldInverse);const Vt=Ut.map.cameraPosition;Vt!==void 0&&Vt.setValue(O,$e.setFromMatrixPosition(L.matrixWorld)),je.logarithmicDepthBuffer&&Ut.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ut.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,vn=!0,_n=!0)}if(Z.isSkinnedMesh){Ut.setOptional(O,Z,"bindMatrix"),Ut.setOptional(O,Z,"bindMatrixInverse");const St=Z.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Ut.setValue(O,"boneTexture",St.boneTexture,U))}Z.isBatchedMesh&&(Ut.setOptional(O,Z,"batchingTexture"),Ut.setValue(O,"batchingTexture",Z._matricesTexture,U),Ut.setOptional(O,Z,"batchingIdTexture"),Ut.setValue(O,"batchingIdTexture",Z._indirectTexture,U),Ut.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ut.setValue(O,"batchingColorTexture",Z._colorsTexture,U));const zt=ce.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&tt.update(Z,ce,en),(vn||it.receiveShadow!==Z.receiveShadow)&&(it.receiveShadow=Z.receiveShadow,Ut.setValue(O,"receiveShadow",Z.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Ot.envMap.value=Ze,Ot.flipEnvMap.value=Ze.isCubeTexture&&Ze.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&K.environment!==null&&(Ot.envMapIntensity.value=K.environmentIntensity),vn&&(Ut.setValue(O,"toneMappingExposure",T.toneMappingExposure),it.needsLights&&lr(Ot,_n),be&&ee.fog===!0&&ge.refreshFogUniforms(Ot,be),ge.refreshMaterialUniforms(Ot,ee,W,J,y.state.transmissionRenderTarget[L.id]),pc.upload(O,$n(it),Ot,U)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(pc.upload(O,$n(it),Ot,U),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ut.setValue(O,"center",Z.center),Ut.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Ut.setValue(O,"normalMatrix",Z.normalMatrix),Ut.setValue(O,"modelMatrix",Z.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const St=ee.uniformsGroups;for(let Vt=0,Nt=St.length;Vt<Nt;Vt++){const kn=St[Vt];$.update(kn,en),$.bind(kn,en)}}return en}function lr(L,K){L.ambientLightColor.needsUpdate=K,L.lightProbe.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Yr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(L,K,ce){Ie.get(L.texture).__webglTexture=K,Ie.get(L.depthTexture).__webglTexture=ce;const ee=Ie.get(L);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=ce===void 0,ee.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,K){const ce=Ie.get(L);ce.__webglFramebuffer=K,ce.__useDefaultFramebuffer=K===void 0};const cr=O.createFramebuffer();this.setRenderTarget=function(L,K=0,ce=0){F=L,I=K,D=ce;let ee=!0,Z=null,be=!1,ke=!1;if(L){const Ze=Ie.get(L);if(Ze.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Ze.__webglFramebuffer===void 0)U.setupRenderTarget(L);else if(Ze.__hasExternalTextures)U.rebindTextures(L,Ie.get(L.texture).__webglTexture,Ie.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Se=L.depthTexture;if(Ze.__boundDepthTexture!==Se){if(Se!==null&&Ie.has(Se)&&(L.width!==Se.image.width||L.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(L)}}const dt=L.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(ke=!0);const ue=Ie.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ue[K])?Z=ue[K][ce]:Z=ue[K],be=!0):L.samples>0&&U.useMultisampledRTT(L)===!1?Z=Ie.get(L).__webglMultisampledFramebuffer:Array.isArray(ue)?Z=ue[ce]:Z=ue,N.copy(L.viewport),G.copy(L.scissor),H=L.scissorTest}else N.copy(z).multiplyScalar(W).floor(),G.copy(ne).multiplyScalar(W).floor(),H=De;if(ce!==0&&(Z=cr),Ne.bindFramebuffer(O.FRAMEBUFFER,Z)&&ee&&Ne.drawBuffers(L,Z),Ne.viewport(N),Ne.scissor(G),Ne.setScissorTest(H),be){const Ze=Ie.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ze.__webglTexture,ce)}else if(ke){const Ze=Ie.get(L.texture),dt=K;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ze.__webglTexture,ce,dt)}else if(L!==null&&ce!==0){const Ze=Ie.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ze.__webglTexture,ce)}b=-1},this.readRenderTargetPixels=function(L,K,ce,ee,Z,be,ke){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Xe=Xe[ke]),Xe){Ne.bindFramebuffer(O.FRAMEBUFFER,Xe);try{const Ze=L.texture,dt=Ze.format,ue=Ze.type;if(!je.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-ee&&ce>=0&&ce<=L.height-Z&&O.readPixels(K,ce,ee,Z,ht.convert(dt),ht.convert(ue),be)}finally{const Ze=F!==null?Ie.get(F).__webglFramebuffer:null;Ne.bindFramebuffer(O.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(L,K,ce,ee,Z,be,ke){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ie.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&ke!==void 0&&(Xe=Xe[ke]),Xe){const Ze=L.texture,dt=Ze.format,ue=Ze.type;if(!je.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=L.width-ee&&ce>=0&&ce<=L.height-Z){Ne.bindFramebuffer(O.FRAMEBUFFER,Xe);const Se=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Se),O.bufferData(O.PIXEL_PACK_BUFFER,be.byteLength,O.STREAM_READ),O.readPixels(K,ce,ee,Z,ht.convert(dt),ht.convert(ue),0);const qe=F!==null?Ie.get(F).__webglFramebuffer:null;Ne.bindFramebuffer(O.FRAMEBUFFER,qe);const He=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bx(O,He,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Se),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,be),O.deleteBuffer(Se),O.deleteSync(He),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,K=null,ce=0){L.isTexture!==!0&&(gs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,L=arguments[1]);const ee=Math.pow(2,-ce),Z=Math.floor(L.image.width*ee),be=Math.floor(L.image.height*ee),ke=K!==null?K.x:0,Xe=K!==null?K.y:0;U.setTexture2D(L,0),O.copyTexSubImage2D(O.TEXTURE_2D,ce,0,0,ke,Xe,Z,be),Ne.unbindTexture()};const As=O.createFramebuffer(),$r=O.createFramebuffer();this.copyTextureToTexture=function(L,K,ce=null,ee=null,Z=0,be=null){L.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,L=arguments[1],K=arguments[2],be=arguments[3]||0,ce=null),be===null&&(Z!==0?(gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),be=Z,Z=0):be=0);let ke,Xe,Ze,dt,ue,Se,qe,He,Tt;const Et=L.isCompressedTexture?L.mipmaps[be]:L.image;if(ce!==null)ke=ce.max.x-ce.min.x,Xe=ce.max.y-ce.min.y,Ze=ce.isBox3?ce.max.z-ce.min.z:1,dt=ce.min.x,ue=ce.min.y,Se=ce.isBox3?ce.min.z:0;else{const zt=Math.pow(2,-Z);ke=Math.floor(Et.width*zt),Xe=Math.floor(Et.height*zt),L.isDataArrayTexture?Ze=Et.depth:L.isData3DTexture?Ze=Math.floor(Et.depth*zt):Ze=1,dt=0,ue=0,Se=0}ee!==null?(qe=ee.x,He=ee.y,Tt=ee.z):(qe=0,He=0,Tt=0);const gt=ht.convert(K.format),it=ht.convert(K.type);let yt;K.isData3DTexture?(U.setTexture3D(K,0),yt=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(U.setTexture2DArray(K,0),yt=O.TEXTURE_2D_ARRAY):(U.setTexture2D(K,0),yt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);const xt=O.getParameter(O.UNPACK_ROW_LENGTH),en=O.getParameter(O.UNPACK_IMAGE_HEIGHT),ri=O.getParameter(O.UNPACK_SKIP_PIXELS),vn=O.getParameter(O.UNPACK_SKIP_ROWS),_n=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,dt),O.pixelStorei(O.UNPACK_SKIP_ROWS,ue),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Se);const Ut=L.isDataArrayTexture||L.isData3DTexture,Ot=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){const zt=Ie.get(L),St=Ie.get(K),Vt=Ie.get(zt.__renderTarget),Nt=Ie.get(St.__renderTarget);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let kn=0;kn<Ze;kn++)Ut&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(L).__webglTexture,Z,Se+kn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.get(K).__webglTexture,be,Tt+kn)),O.blitFramebuffer(dt,ue,ke,Xe,qe,He,ke,Xe,O.DEPTH_BUFFER_BIT,O.NEAREST);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||L.isRenderTargetTexture||Ie.has(L)){const zt=Ie.get(L),St=Ie.get(K);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,As),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,$r);for(let Vt=0;Vt<Ze;Vt++)Ut?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,zt.__webglTexture,Z,Se+Vt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,zt.__webglTexture,Z),Ot?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,be,Tt+Vt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,be),Z!==0?O.blitFramebuffer(dt,ue,ke,Xe,qe,He,ke,Xe,O.COLOR_BUFFER_BIT,O.NEAREST):Ot?O.copyTexSubImage3D(yt,be,qe,He,Tt+Vt,dt,ue,ke,Xe):O.copyTexSubImage2D(yt,be,qe,He,dt,ue,ke,Xe);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ot?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(yt,be,qe,He,Tt,ke,Xe,Ze,gt,it,Et.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(yt,be,qe,He,Tt,ke,Xe,Ze,gt,Et.data):O.texSubImage3D(yt,be,qe,He,Tt,ke,Xe,Ze,gt,it,Et):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,be,qe,He,ke,Xe,gt,it,Et.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,be,qe,He,Et.width,Et.height,gt,Et.data):O.texSubImage2D(O.TEXTURE_2D,be,qe,He,ke,Xe,gt,it,Et);O.pixelStorei(O.UNPACK_ROW_LENGTH,xt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,en),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ri),O.pixelStorei(O.UNPACK_SKIP_ROWS,vn),O.pixelStorei(O.UNPACK_SKIP_IMAGES,_n),be===0&&K.generateMipmaps&&O.generateMipmap(yt),Ne.unbindTexture()},this.copyTextureToTexture3D=function(L,K,ce=null,ee=null,Z=0){return L.isTexture!==!0&&(gs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ce=arguments[0]||null,ee=arguments[1]||null,L=arguments[2],K=arguments[3],Z=arguments[4]||0),gs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,K,ce,ee,Z)},this.initRenderTarget=function(L){Ie.get(L).__webglFramebuffer===void 0&&U.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),Ne.unbindTexture()},this.resetState=function(){I=0,D=0,F=null,Ne.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}const OT=i=>i==="back"?Math.PI:0,jv=i=>{const e=Math.abs(i%(Math.PI*2));return e>Math.PI/2&&e<3*Math.PI/2?"back":"front"},kT=(i,e)=>{const t=jv(i),r=OT(e);return t===e?{shouldFlip:!1,nextTurn:i,direction:i>0?1:-1}:e==="back"?{shouldFlip:!0,nextTurn:r,direction:1}:{shouldFlip:!0,nextTurn:r,direction:i>0?-1:1}},BT=(i=6)=>{const e=new Map;return{get:t=>e.get(t),set:(t,r)=>{for(e.has(t)&&e.delete(t),e.set(t,r);e.size>i;){const o=e.keys().next().value;if(o===void 0)break;e.delete(o)}},delete:t=>e.delete(t),clear:()=>e.clear(),size:()=>e.size}},h0={portrait:[1.6,2.25],landscape:[2.25,1.6]},zT={left:.27,center:.5,right:.73},Ec=.018,jn=.007,sn=4,p0=1/.05,VT=1/960,HT=2,er=72,m0=24,Gf=.36,qv=.095,GT=.0135,ac=.036,Ma=.15,g0=1024,v0={glossy:{roughness:.42,metalness:0,clearcoat:1,clearcoatRoughness:.06,foil:0,anisotropy:0},matte:{roughness:.85,metalness:0,clearcoat:0,clearcoatRoughness:.6,foil:0,anisotropy:0},holographic:{roughness:.3,metalness:0,clearcoat:1,clearcoatRoughness:.04,foil:1,anisotropy:0},metallic:{roughness:.36,metalness:.75,clearcoat:.5,clearcoatRoughness:.18,foil:0,anisotropy:.7}},mc=[0,.07,.93,1],WT=[-.95,-.28,.28,.95],_0=9,XT=`
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;
`,jT=`
vFoilUv = uv;
vFoilX = normalize((modelViewMatrix * vec4(1.0, 0.0, 0.0, 0.0)).xyz);
vFoilY = normalize((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
`,qT=`
uniform float foilStrength;
uniform float foilAspect;
uniform vec3 foilKey;
uniform vec3 foilFill;
uniform vec3 foilTop;
varying vec2 vFoilUv;
varying vec3 vFoilX;
varying vec3 vFoilY;

float foilHash(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float foilBump(float t, float center, float width) {
  float x = (t - center) / width;
  return max(0.0, 1.0 - x * x);
}

vec3 foilSpectrum(float t) {
  return vec3(
    foilBump(t, 0.82, 0.32) + 0.4 * foilBump(t, 0.02, 0.12),
    foilBump(t, 0.5, 0.26),
    foilBump(t, 0.18, 0.24)
  );
}

vec3 foilGrating(float u, float spacing) {
  vec3 color = vec3(0.0);
  for (int m = 1; m <= 2; m++) {
    float order = float(m);
    float t = (spacing * abs(u) / order - 0.38) / 0.32;
    color += foilSpectrum(t) / order;
  }
  return color;
}

vec3 foilShard(vec2 p) {
  vec2 base = floor(p);
  float best = 9.0;
  float edge = 9.0;
  vec2 id = base;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec2 site = cell + vec2(foilHash(cell), foilHash(cell + 7.31)) * 0.9 + 0.05;
      float d = length(site - p);
      if (d < best) {
        edge = best;
        best = d;
        id = cell;
      } else if (d < edge) {
        edge = d;
      }
    }
  }
  return vec3(foilHash(id + 3.17), foilHash(id + 11.73), edge - best);
}
`,YT=`
if (foilStrength > 0.0) {
  vec3 foilView = normalize(vViewPosition);
  vec3 foilNormal = normalize(normal);
  vec2 foilP = vec2(vFoilUv.x, vFoilUv.y * foilAspect);
  vec3 shard = foilShard(foilP * 26.0);
  vec2 ray = foilP - vec2(-1.6, 2.6 * foilAspect);
  float angle = atan(ray.y, ray.x) + (shard.x - 0.5) * 0.16;
  vec3 grating = normalize(vFoilX * cos(angle) + vFoilY * sin(angle));
  float spacing = 1.7 * (0.95 + shard.y * 0.1);
  vec3 rainbow = foilGrating(dot(foilKey + foilView, grating), spacing);
  rainbow += 0.6 * foilGrating(dot(foilTop + foilView, grating), spacing);
  rainbow *= 0.8 + 0.2 * smoothstep(0.0, 0.04, shard.z);
  rainbow = max(rainbow - 0.35 * min(rainbow.r, min(rainbow.g, rainbow.b)), 0.0);
  vec2 grid = foilP * 64.0;
  vec2 cell = floor(grid);
  vec2 jitter = vec2(foilHash(cell + 1.7), foilHash(cell + 9.2));
  float flake = smoothstep(0.32, 0.06, length(fract(grid) - jitter * 0.6 - 0.2)) * step(0.45, foilHash(cell + 4.4));
  vec3 facet = normalize(foilNormal + (vFoilX * (jitter.x - 0.5) + vFoilY * (jitter.y - 0.5)) * 0.8);
  float glint = pow(max(dot(reflect(-foilKey, facet), foilView), 0.0), 28.0);
  glint += 0.7 * pow(max(dot(reflect(-foilTop, facet), foilView), 0.0), 28.0);
  float fine = 1.0 - smoothstep(0.35, 0.9, max(fwidth(grid.x), fwidth(grid.y)));
  vec3 sparkle = flake * glint * fine * (vec3(0.7) + foilGrating(dot(foilKey + foilView, grating) + jitter.x * 0.4, spacing));
  float ink = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  float foil = foilStrength * (0.08 + 0.92 * smoothstep(0.04, 0.7, ink));
  float facing = clamp(dot(foilNormal, foilView), 0.0, 1.0);
  float tint = clamp(dot(rainbow, vec3(0.4)), 0.0, 1.0);
  outgoingLight = outgoingLight * (1.0 - foil * (0.3 + 0.32 * tint)) + (rainbow * 0.62 * (0.4 + 0.6 * facing) + sparkle * 1.6) * foil;
}
`,y0={silver:{color:"#d9dce2",roughness:.16},gold:{color:"#e4b965",roughness:.2},graphite:{color:"#4d4f55",roughness:.28}},Fr=(i,e,t)=>Math.min(t,Math.max(e,i)),ya=(i,e,t)=>i+(e-i)*t,Wf=(i,e)=>{try{const t=document.createElement("canvas").getContext("2d");if(!t)return e;t.fillStyle="#000000",t.fillStyle=i;const r=t.fillStyle;if(r.startsWith("#")){const a=parseInt(r.slice(1),16);return[(a>>16&255)/255,(a>>8&255)/255,(a&255)/255]}const o=r.match(/[\d.]+/g);return!o||o.length<3?e:[Number(o[0])/255,Number(o[1])/255,Number(o[2])/255]}catch{return e}},$T=i=>.2126*i[0]+.7152*i[1]+.0722*i[2],gc=(i,e=1)=>`rgba(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)}, ${e})`,Yv=i=>{let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}},mh=(i,e,t,r,o,a)=>{const c=Math.max(0,Math.min(a,r/2,o/2)),u=c*.4477;i.moveTo(e+c,t),i.lineTo(e+r-c,t),i.bezierCurveTo(e+r-u,t,e+r,t+u,e+r,t+c),i.lineTo(e+r,t+o-c),i.bezierCurveTo(e+r,t+o-u,e+r-u,t+o,e+r-c,t+o),i.lineTo(e+c,t+o),i.bezierCurveTo(e+u,t+o,e,t+o-u,e,t+o-c),i.lineTo(e,t+c),i.bezierCurveTo(e,t+u,e+u,t,e+c,t)},Xf=(i,e)=>{if(!e)return Promise.resolve(null);const t=i.get(e);if(t)return t;const r=new Promise(o=>{const a=new Image;a.crossOrigin="anonymous",a.decoding="async",a.onload=()=>o(a),a.onerror=()=>{i.delete(e),o(null)},a.src=e});return i.set(e,r),r},x0=(i,e)=>{const[t,r]=h0[i]||h0.portrait,o=ya(.03,Math.min(t,r)*.2,Fr(e,0,1)),a={width:.34,height:.07,y:r/2-.13},c=r/2-.055;return{width:t,height:r,radius:o,slot:a,ringY:c,hangY:c+qv}},KT=i=>{const{width:e,height:t,radius:r,slot:o}=i,a=new Tc;mh(a,-e/2+jn,-t/2+jn,e-jn*2,t-jn*2,Math.max(r-jn,.005));const c=new ch;mh(c,-o.width/2-jn,o.y-o.height/2-jn,o.width+jn*2,o.height+jn*2,o.height/2+jn),a.holes.push(c);const u=new Ac(a,{depth:Ec,bevelEnabled:!0,bevelThickness:jn,bevelSize:jn,bevelSegments:5,curveSegments:24});u.translate(0,0,-Ec/2);const d=new Dh(a,24),h=d.getAttribute("position"),p=d.getAttribute("uv");for(let v=0;v<h.count;v++)p.setXY(v,(h.getX(v)+e/2)/e,(h.getY(v)+t/2)/t);return p.needsUpdate=!0,{body:u,face:d}},S0=i=>{const e=new Tc,t=i*1.16;mh(e,-t/2+.014,-Ma/2+.014,t-.028,Ma-.028,.024);const r=new Ac(e,{depth:.02,bevelEnabled:!0,bevelThickness:.014,bevelSize:.014,bevelSegments:6,curveSegments:10});return r.translate(0,0,-.01),r},JT=i=>{const e=mc.length,t=new Ri;t.setAttribute("position",new ii(new Float32Array(i*e*3),3)),t.setAttribute("normal",new ii(new Float32Array(i*e*3),3)),t.setAttribute("uv",new ii(new Float32Array(i*e*2),2));const r=[];for(let o=0;o<i-1;o++)for(let a=0;a<e-1;a++){const c=o*e+a;r.push(c,c+e,c+1,c+1,c+e,c+e+1)}return t.setIndex(r),t},ZT=i=>{const e=new bv;e.background=new Rt(.035,.035,.04);const t=new La(1,1),r=[],o=(u,d,h,p=0)=>{const v=new bh({color:new Rt(u,u,u),side:wi});r.push(v);const g=new Sn(t,v);g.position.set(...d),g.scale.set(h[0],h[1],1),g.lookAt(0,0,0),g.rotateZ(p),e.add(g)};o(2.6,[0,4.5,8],[9,4]),o(6,[-5.5,.5,7],[.9,14]),o(4,[5,-.5,8],[.6,14]),o(3.5,[0,-1,9],[24,.35],Math.PI/3),o(2.5,[1,2.5,9],[24,.2],Math.PI/3),o(1.4,[0,6,-6],[12,4]),o(.5,[0,-7,1],[16,6]),o(.9,[8,0,-2],[4,10]);const a=new hh(i),c=a.fromScene(e,.035);return a.dispose(),t.dispose(),r.forEach(u=>u.dispose()),c},jf=(i,e)=>{const t=new ah(i);return t.colorSpace=In,t.anisotropy=e,t},QT=()=>{const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");if(!t)return new ah(e);const r=Yv(7),o=Float32Array.from({length:16384},()=>r()),a=(d,h)=>{let p=0;for(let v=-1;v<=1;v++)for(let g=-1;g<=1;g++)p+=o[(h+v+128)%128*128+(d+g+128)%128];return p/9*1.6},c=t.createImageData(128,128);for(let d=0;d<128;d++)for(let h=0;h<128;h++){const p=a((h-1+128)%128,d)-a((h+1)%128,d),v=a(h,(d-1+128)%128)-a(h,(d+1)%128),g=Math.hypot(p,v,1),_=(d*128+h)*4;c.data[_]=(p/g*.5+.5)*255,c.data[_+1]=(v/g*.5+.5)*255,c.data[_+2]=(1/g*.5+.5)*255,c.data[_+3]=255}t.putImageData(c,0,0);const u=new ah(e);return u.wrapS=Xr,u.wrapT=Xr,u.repeat.set(5,7),u},eC=()=>{const t=Yv(19),r=Float32Array.from({length:16384},()=>t()),o=d=>Math.sqrt(Math.max(0,1-4*d*d)),a=(d,h)=>{const p=(d%128+128)%128,v=(h%128+128)%128,g=p/128*8,_=v/128*8,M=Math.floor(g),w=Math.floor(_),S=g-M-.5,y=_-w-.5,C=(M+w)%2===0,R=o(S)*(.55+.45*Math.cos(y*Math.PI*(C?1:.6))),T=o(y)*(.55+.45*Math.cos(S*Math.PI*(C?.6:1)));return(C?Math.max(R,T*.7):Math.max(T,R*.7))+r[v*128+p]*.08},c=new Uint8Array(16384*4);for(let d=0;d<128;d++)for(let h=0;h<128;h++){const p=(a(h-1,d)-a(h+1,d))*1.6,v=(a(h,d-1)-a(h,d+1))*1.6,g=Math.hypot(p,v,1),_=(d*128+h)*4;c[_]=(p/g*.5+.5)*255,c[_+1]=(v/g*.5+.5)*255,c[_+2]=(1/g*.5+.5)*255,c[_+3]=255}const u=new dS(c,128,128);return u.wrapS=Xr,u.wrapT=Xr,u.magFilter=Ci,u.minFilter=Br,u.generateMipmaps=!0,u.needsUpdate=!0,u},tC=(i,e,t,r,o)=>{const a=(o==="contain"?Math.min:Math.max)(t/e.width,r/e.height),c=e.width*a,u=e.height*a;i.drawImage(e,(t-c)/2,(r-u)/2,c,u)},M0=(i,e,t,r)=>{const o=i.getContext("2d");o&&(o.fillStyle=gc(t),o.fillRect(0,0,i.width,i.height),e&&tC(o,e,i.width,i.height,r))},nC=(i,e,t)=>{const o=e?Math.max(64,Math.round(e.width/e.height*192)):384;i.width=192,i.height=o;const a=i.getContext("2d");if(!a)return o/192;if(a.fillStyle=gc(t),a.fillRect(0,0,192,o),e)return a.save(),a.translate(192,0),a.rotate(Math.PI/2),a.drawImage(e,0,0,o,192),a.restore(),o/192;const c=$T(t)>.5?[0,0,0]:[1,1,1];a.fillStyle=gc(c,.05);for(let u=0;u<o;u+=4)a.fillRect(0,u,192,1);a.fillStyle=gc(c,.2);for(let u=0;u<o;u+=14)a.fillRect(192*.075,u,2,8),a.fillRect(192*.925-2,u,2,8);return o/192},iC=()=>{const i=()=>Array.from({length:sn+1},()=>new q);return{nodes:i(),previous:i(),velocities:i(),lengths:new Float64Array(sn),impulses:new Float64Array(sn),rest:1,anchor:new q,body:{position:new q,previous:new q,velocity:new q,quaternion:new ar,previousQuaternion:new ar,angular:new q,mass:1,inverseInertia:new q(1,1,1),hang:new q},grab:null,turn:0,twist:0,twistRaw:0,calm:0}},Ft={a:new q,b:new q,c:new q,d:new q,e:new q,f:new q,g:new q,pin:new q,q:new ar,r:new ar},Uh=(i,e,t)=>(Ft.r.copy(i.quaternion).invert(),t.copy(e).applyQuaternion(Ft.r),t.set(t.x*i.inverseInertia.x,t.y*i.inverseInertia.y,t.z*i.inverseInertia.z),t.applyQuaternion(i.quaternion)),$v=(i,e)=>{const{x:t,y:r,z:o,w:a}=i;i.x+=.5*(e.x*a+e.y*o-e.z*r),i.y+=.5*(e.y*a+e.z*t-e.x*o),i.z+=.5*(e.z*a+e.x*r-e.y*t),i.w+=.5*(-e.x*t-e.y*r-e.z*o),i.normalize()},Kv=(i,e,t)=>{const r=Ft.c.crossVectors(e,t);return 1/i.mass+r.dot(Uh(i,r,Ft.d))},Jv=(i,e,t)=>{i.position.addScaledVector(t,1/i.mass),$v(i.quaternion,Uh(i,Ft.e.crossVectors(e,t),Ft.f))},rC=(i,e,t,r)=>{const{nodes:o,body:a}=i,c=o[e],u=e===0?0:p0,d=e===sn-1,h=Ft.g;let p=o[e+1];d&&(h.copy(a.hang).applyQuaternion(a.quaternion),p=Ft.b.copy(a.position).add(h));const v=Ft.a.subVectors(p,c),g=v.length(),_=g-i.rest;if(_<=0||g<1e-9)return;const M=v.divideScalar(g),w=d?Kv(a,h,M):p0,S=(g-i.lengths[e])/t,C=(r.hold*Math.tanh(r.stiffness*_/r.hold)+r.spring*_+r.bandDamping*Math.max(0,S))*t*t-i.impulses[e];if(C<=0)return;const R=Math.min(_/(u+w),C);i.impulses[e]+=R,u&&c.addScaledVector(M,R*u),d?Jv(a,h,M.multiplyScalar(-R)):p.addScaledVector(M,-R*w)},sC=(i,e,t)=>{const r=Ft.g.copy(e.local).applyQuaternion(i.quaternion),o=Ft.a.copy(t).sub(i.position).sub(r),a=o.length();if(a<1e-9)return;const c=o.divideScalar(a),u=a/Kv(i,r,c);Jv(i,r,c.multiplyScalar(u))},qf=(i,e,t)=>{const{nodes:r,previous:o,velocities:a,body:c,anchor:u}=i;r[0].copy(u);for(let h=1;h<=sn;h++)r[h].copy(r[h-1]),t?r[h].x+=i.rest:r[h].y-=i.rest;c.quaternion.identity(),t&&c.quaternion.setFromAxisAngle(new q(0,0,1),Math.PI/2),c.hang.set(0,e.hangY,0);const d=Ft.a.copy(c.hang).applyQuaternion(c.quaternion);c.position.copy(r[sn]).sub(d),c.previous.copy(c.position),c.previousQuaternion.copy(c.quaternion),c.velocity.set(0,0,0),c.angular.set(0,0,0);for(let h=0;h<=sn;h++)o[h].copy(r[h]),a[h].set(0,0,0);i.lengths.fill(i.rest),i.turn=0,i.twist=0,i.twistRaw=0,i.calm=0},oC=(i,e,t)=>{i.rest=t/sn;const{width:r,height:o}=e,a=i.body,c=Ec+jn*2;a.mass=1,a.inverseInertia.set(12/(o*o+c*c),12/(r*r+c*c),12/(r*r+o*o)),a.hang.set(0,e.hangY,0)},aC=(i,e,t,r)=>{const o=Math.max(1,Math.ceil(e/VT-1e-6)),a=e/o,{nodes:c,previous:u,velocities:d,body:h}=i,p=t.breeze*(Math.sin(r*.53)*.7+Math.sin(r*1.31+1.7)*.3)*3,v=t.breeze*Math.sin(r*.37+.6)*2,g=i.grab,_=Ft.pin,M=Math.exp(-2*a),w=Math.exp(-t.linearDrag*a),S=Math.exp(-t.angularDrag*a);for(let C=0;C<o;C++){for(let E=1;E<sn;E++){const N=d[E];N.y-=t.gravity*a,N.x+=p*a,N.z+=v*a,u[E].copy(c[E]),c[E].addScaledVector(N,a)}h.previous.copy(h.position),h.previousQuaternion.copy(h.quaternion);const R=h.quaternion;if(g){const E=Ft.q.copy(g.rotation).multiply(Ft.r.copy(R).invert());E.w<0&&E.set(-E.x,-E.y,-E.z,-E.w);const N=Ft.a.set(E.x,E.y,E.z).multiplyScalar(2*t.grip);N.addScaledVector(h.angular,-6),h.angular.addScaledVector(Uh(h,N,Ft.b),a)}const T=Ft.a.set(0,1,0).applyQuaternion(R),B=Ft.b.set(-T.x*T.z,-T.y*T.z,1-T.z*T.z);if(B.lengthSq()>.001){const E=Ft.d.set(0,0,1).applyQuaternion(R),N=Math.atan2(Ft.e.crossVectors(B,E).dot(T),B.dot(E));let G=N-i.twistRaw;G>Math.PI?G-=Math.PI*2:G<-Math.PI&&(G+=Math.PI*2),i.twist+=G,i.twistRaw=N}if(!g){const E=h.angular.dot(T);h.angular.addScaledVector(T,(t.twist*(i.turn-i.twist)-t.twistDamping*E)*a)}h.velocity.y-=t.gravity*a,h.velocity.x+=p*.35*a,h.velocity.z+=v*.35*a,h.position.addScaledVector(h.velocity,a),$v(h.quaternion,Ft.f.copy(h.angular).multiplyScalar(a)),i.impulses.fill(0),g&&_.lerpVectors(g.from,g.target,(C+1)/o);for(let E=0;E<HT;E++){for(let N=0;N<sn;N++)rC(i,N,a,t);g&&sC(h,g,_)}for(let E=1;E<sn;E++){const N=d[E].subVectors(c[E],u[E]).divideScalar(a).multiplyScalar(M);N.multiplyScalar(1/(1+t.nodeAir*N.length()*a))}h.velocity.subVectors(h.position,h.previous).divideScalar(a);const I=Ft.q.copy(h.previousQuaternion).invert().premultiply(h.quaternion);h.angular.set(I.x,I.y,I.z).multiplyScalar(2/a*(I.w<0?-1:1));const D=Ft.a.set(0,0,1).applyQuaternion(h.quaternion),F=h.velocity.dot(D),b=Ft.b.copy(h.velocity).addScaledVector(D,-F);b.multiplyScalar(1/(1+t.air*b.length()*a)),h.velocity.copy(b).addScaledVector(D,F/(1+t.broadside*Math.abs(F)*a)).multiplyScalar(w),h.angular.multiplyScalar(S/(1+t.spinAir*h.angular.length()*a)),h.velocity.lengthSq()>3600&&h.velocity.setLength(60),h.angular.lengthSq()>1600&&h.angular.setLength(40),c[sn].copy(h.hang).applyQuaternion(h.quaternion).add(h.position);for(let E=0;E<sn;E++)i.lengths[E]=c[E].distanceTo(c[E+1])}g&&g.from.copy(g.target);let y=h.velocity.lengthSq()+h.angular.lengthSq()*.3;for(let C=1;C<sn;C++)y+=d[C].lengthSq()*.05;i.calm=y<2e-4?i.calm+e:0},lC=({frontImage:i,backImage:e,imageFit:t="cover",cardColor:r="#ffffff",orientation:o="portrait",finish:a="glossy",cornerRadius:c=.3,size:u=.6,anchor:d="center",strapLength:h=.5,strapImage:p,strapColor:v="#111111",strapWidth:g=.65,metal:_="silver",gravity:M=1,damping:w=.5,elasticity:S=.5,breeze:y=.5,interactive:C=!0,intro:R=!0,side:T,onSideChange:B,onWebGLError:I,className:D="",style:F})=>{const b=lt.useRef(null),E=lt.useRef(null),N=lt.useRef(null);return E.current={frontImage:i,backImage:e,imageFit:t==="contain"?"contain":"cover",cardColor:r,orientation:o==="landscape"?"landscape":"portrait",finish:a,cornerRadius:c,size:u,anchor:d,strapLength:h,strapImage:p,strapColor:v,strapWidth:g,metal:_,gravity:M,damping:w,elasticity:S,breeze:y,interactive:C,intro:R,side:T,onSideChange:B,onWebGLError:I},lt.useEffect(()=>{var G;(G=N.current)==null||G.call(N)}),lt.useEffect(()=>{var Xe,Ze,dt;const G=b.current;if(!G)return;let H;try{H=new FT({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{(Ze=(Xe=E.current).onWebGLError)==null||Ze.call(Xe);return}H.setClearColor(0,0),H.outputColorSpace=In,H.toneMapping=ov,H.toneMappingExposure=1;const X=H.domElement;X.className="lanyard-canvas",X.setAttribute("aria-hidden","true"),G.appendChild(X);const ae=Math.min(8,H.capabilities.getMaxAnisotropy()),Q=new bv,J=ZT(H);Q.environment=J.texture;const W=new di(m0,1,.1,200),se=new zg(16777215,1.6);se.position.set(-2.5,4,6);const le=new zg(16777215,.35);le.position.set(3,-1,4),Q.add(se,le);const z=BT(6),ne={front:null,back:null,strap:null},De=document.createElement("canvas"),ie=document.createElement("canvas"),ve=document.createElement("canvas"),Me=jf(De,ae),pe=jf(ie,ae),Ce=jf(ve,ae);Ce.wrapS=kr,Ce.wrapT=Xr;const $e=QT(),Oe=eC(),_t={foilStrength:{value:0},foilAspect:{value:1.4},foilKey:{value:new q},foilFill:{value:new q},foilTop:{value:new q}},Ae=ue=>{Object.assign(ue.uniforms,_t),ue.vertexShader=ue.vertexShader.replace("#include <common>",`#include <common>
${XT}`).replace("#include <project_vertex>",`#include <project_vertex>
${jT}`),ue.fragmentShader=ue.fragmentShader.replace("#include <common>",`#include <common>
${qT}`).replace("#include <opaque_fragment>",`${YT}
#include <opaque_fragment>`)},ye=new ic({map:Me,normalMap:$e,normalScale:new Fe(.06,.06)}),O=new ic({map:pe,normalMap:$e,normalScale:new Fe(.06,.06)});ye.onBeforeCompile=Ae,O.onBeforeCompile=Ae;const Je=new ic,we=new Bv({metalness:1}),je=new ic({map:Ce,normalMap:Oe,normalScale:new Fe(.7,.7),roughness:.68,sheen:1,sheenRoughness:.42,sheenColor:new Rt(.32,.32,.34),side:wi}),Ne=new vo,at=new Sn(void 0,Je),Ie=new Sn(void 0,ye),U=new Sn(void 0,O),P=new Sn(new Mc(qv,GT,18,72),we);P.rotation.y=Math.PI/2-.7,Ne.add(at,Ie,U,P),Q.add(Ne);const re=JT(er),me=new Sn(re,je);me.frustumCulled=!1,Q.add(me);const xe=new vo,he=new Sn(S0(Gf),we);he.position.y=ac+Ma/2-.004;const Qe=new Sn(new Mc(ac,.0105,14,40),we);xe.add(he,Qe),Q.add(xe);const ge=iC(),We=[],mt=new q,Re=new q,Ke=new Nv(We,!1,"centripetal"),ot={width:1,height:1};let tt=x0("portrait",.3),Ve={},vt=Gf,ht=2,bt=0,$=performance.now(),Ue=0,de=!0,_e=!0,ze=!1,Be=!1,ct=null,kt=0;const Kt=((dt=window.matchMedia)==null?void 0:dt.call(window,"(prefers-reduced-motion: reduce)").matches)??!1,Pt=()=>{const ue=E.current,Se=Wf(ue.cardColor,[1,1,1]),qe=g0,He=Math.round(g0*tt.height/tt.width);(De.width!==qe||De.height!==He)&&(De.width=qe,De.height=He,ie.width=qe,ie.height=He,Me.dispose(),pe.dispose()),M0(De,ne.front,Se,ue.imageFit),M0(ie,ne.back||ne.front,Se,ue.imageFit),Me.needsUpdate=!0,pe.needsUpdate=!0,$n()},mn=()=>{const ue=E.current;ht=nC(ve,ne.strap,Wf(ue.strapColor,[.07,.07,.07])),Oe.repeat.set(2,2*ht),Ce.dispose(),Ce.needsUpdate=!0,$n()},gn=()=>{const ue=E.current,Se=ot.width/ot.height;let qe=tt.height/Fr(ue.size,.15,.9);const He=tt.width/.72;qe*Se<He&&(qe=He/Se);const Tt=qe*Se;W.aspect=Se,W.position.set(0,0,qe/2/Math.tan(m0*Math.PI/360)),W.lookAt(0,0,0),W.updateProjectionMatrix(),W.updateMatrixWorld(),_t.foilKey.value.set(-2.5,4,6).normalize().transformDirection(W.matrixWorldInverse),_t.foilFill.value.set(3,-1,4).normalize().transformDirection(W.matrixWorldInverse),_t.foilTop.value.set(.5,4.5,8).normalize().transformDirection(W.matrixWorldInverse);const Et=((zT[ue.anchor]??.5)-.5)*Tt,gt=qe/2+.2,yt=qe/2-qe*ya(.12,.42,Fr(ue.strapLength,0,1))+(tt.hangY-tt.height/2);ge.anchor.set(Et,gt,0),oC(ge,tt,gt-yt),ge.nodes[0].copy(ge.anchor),ge.previous[0].copy(ge.anchor)},ki=()=>{const ue=E.current,Se=`${ue.orientation}|${ue.cornerRadius}`;if(Se!==Ve.layoutKey){tt=x0(ue.orientation,ue.cornerRadius);const yt=KT(tt);at.geometry.dispose(),Ie.geometry.dispose(),U.geometry.dispose(),at.geometry=yt.body,Ie.geometry=yt.face,U.geometry=yt.face.clone(),Ie.position.z=Ec/2+jn+6e-4,U.rotation.y=Math.PI,U.position.z=-.0166,P.position.set(0,tt.ringY,0),Ve.framingKey=""}const qe=`${Se}|${ue.size}|${ue.anchor}|${ue.strapLength}|${ot.width}|${ot.height}`;if(qe!==Ve.framingKey&&(gn(),ze?Se!==Ve.layoutKey&&qf(ge,tt,!1):(qf(ge,tt,ue.intro&&!Kt),ze=!0)),ze&&(ue.side==="front"||ue.side==="back")){const yt=kT(ge.turn,ue.side);if(yt.shouldFlip){ge.turn=yt.nextTurn;const xt=Ft.a.set(0,1,0).applyQuaternion(ge.body.quaternion);ge.body.angular.addScaledVector(xt,_0*yt.direction)}}const He=`${ue.frontImage}|${ue.backImage}|${ue.strapImage}`;if(He!==Ve.imageKey){const yt=++kt;Promise.all([Xf(z,ue.frontImage),Xf(z,ue.backImage),Xf(z,ue.strapImage)]).then(([xt,en,ri])=>{!_e||yt!==kt||(ne.front=xt,ne.back=en,ne.strap=ri,Pt(),mn())})}const Tt=`${Se}|${ue.cardColor}|${ue.imageFit}`;Tt!==Ve.faceKey&&Pt(),ue.strapColor!==Ve.strapColor&&mn();const Et=v0[ue.finish]||v0.glossy,gt=Wf(ue.cardColor,[1,1,1]);[ye,O].forEach(yt=>{yt.roughness=Et.roughness,yt.metalness=Et.metalness,yt.clearcoat=Et.clearcoat,yt.clearcoatRoughness=Et.clearcoatRoughness,yt.anisotropy=Et.anisotropy}),_t.foilStrength.value=Et.foil,_t.foilAspect.value=tt.height/tt.width,Je.color.setRGB(gt[0]*.92,gt[1]*.92,gt[2]*.92,In),Je.roughness=Math.min(Et.roughness,.35),Je.metalness=Et.metalness,Je.clearcoat=1,Je.clearcoatRoughness=.08;const it=y0[ue.metal]||y0.silver;we.color.set(it.color),we.roughness=it.roughness,vt=Gf*Fr(ue.strapWidth,.4,2),vt!==Ve.strapScale&&(he.geometry.dispose(),he.geometry=S0(vt)),X.style.touchAction=ue.interactive?"pan-y":"auto",Ve={layoutKey:Se,framingKey:qe,imageKey:He,faceKey:Tt,strapColor:ue.strapColor,strapScale:vt},$n()},Fn=Array.from({length:er},()=>new q),Yn=Array.from({length:er},()=>new q),hi=WT.map(ue=>[Math.cos(ue),Math.sin(ue)]),Pn={tangent:new q,toCamera:new q,basis:new Xt,up:new q,across:new q,facing:new q,end:new q},Bi=()=>{const ue=ge.nodes[sn],Se=ac+Ma+.05;let qe=sn-1;for(;qe>0&&ge.nodes[qe].distanceTo(ue)<Se*1.1;)qe--;const He=Pn.up.subVectors(ge.nodes[qe],ue);He.lengthSq()<1e-8&&He.set(0,1,0).applyQuaternion(ge.body.quaternion),He.normalize(),mt.copy(ue).addScaledVector(He,Se),Re.copy(ue).addScaledVector(He,ac+Ma*.35),We.length=0;for(let St=0;St<=qe;St++)We.push(ge.nodes[St]);We.push(mt,Re),Ke.updateArcLengths();for(let St=0;St<er;St++)Ke.getPointAt(St/(er-1),Fn[St]);const Tt=Ke.getLength(),Et=1-mt.distanceTo(Re)/Math.max(Tt,.001),gt=re.getAttribute("position"),it=re.getAttribute("normal"),yt=re.getAttribute("uv"),xt=mc.length,en=ge.rest*sn,ri=en/(vt*ht),vn=vt/Math.pow(Math.max(1,Tt/Math.max(en,.001)),.35),{tangent:_n,toCamera:Ut,across:Ot,facing:zt}=Pn;for(let St=0;St<er;St++){_n.subVectors(Fn[Math.min(er-1,St+1)],Fn[Math.max(0,St-1)]),_n.lengthSq()<1e-12&&_n.set(0,-1,0),_n.normalize(),Ut.subVectors(W.position,Fn[St]).normalize();const Vt=Yn[St].crossVectors(Ut,_n);Vt.lengthSq()<1e-10&&Vt.copy(St>0?Yn[St-1]:Ft.a.set(1,0,0)),Vt.normalize(),St>0&&Vt.dot(Yn[St-1])<0&&Vt.negate();const Nt=-ge.twist*Math.pow(Math.min(1,St/(er-1)/Et),1.3);zt.crossVectors(_n,Vt),Ot.copy(Vt).multiplyScalar(Math.cos(Nt)).addScaledVector(zt,Math.sin(Nt)),zt.crossVectors(_n,Ot);const kn=Fn[St],Ia=(1-St/(er-1))*ri;for(let bi=0;bi<xt;bi++){const Rs=St*xt+bi,bs=(mc[bi]-.5)*vn,[Ps,Kr]=hi[bi];gt.setXYZ(Rs,kn.x+Ot.x*bs,kn.y+Ot.y*bs,kn.z+Ot.z*bs),it.setXYZ(Rs,zt.x*Ps+Ot.x*Kr,zt.y*Ps+Ot.y*Kr,zt.z*Ps+Ot.z*Kr),yt.setXY(Rs,mc[bi],Ia)}}Pn.end.copy(Ot),gt.needsUpdate=!0,it.needsUpdate=!0,yt.needsUpdate=!0,Ot.copy(Pn.end).addScaledVector(He,-Pn.end.dot(He)).normalize(),zt.crossVectors(Ot,He).normalize(),Pn.basis.makeBasis(Ot,He,zt),xe.quaternion.setFromRotationMatrix(Pn.basis),xe.position.copy(ue)},pi=()=>{Ne.position.copy(ge.body.position),Ne.quaternion.copy(ge.body.quaternion),Bi(),H.render(Q,W)},Cs=()=>{const ue=E.current,Se=40*Fr(ue.gravity,0,3),qe=Math.max(Se,20),He=Fr(ue.elasticity,0,1),Tt=Fr(ue.damping,0,1);return{gravity:Se,hold:qe*ya(2.2,5.5,He),stiffness:qe*10*sn,spring:qe*ya(.1,.4,He)*sn,bandDamping:qe*ya(.3,.08,He)*sn,linearDrag:.25*Math.pow(16,Tt),angularDrag:.5*Math.pow(12,Tt),air:.15,broadside:.5,spinAir:.03,nodeDrag:2,nodeAir:.2,twist:30,twistDamping:3,grip:40,gripDamping:6,breeze:Kt?0:Fr(ue.breeze,0,1)}},zi=ue=>{if(bt=0,!_e)return;const Se=Math.min(1/30,Math.max(1/240,(ue-$)/1e3));$=ue,Ue+=Se;const qe=Cs();aC(ge,Se,qe,Ue);const He=ge.body;Number.isFinite(He.position.x+He.position.y+He.position.z+He.quaternion.w)||(ge.grab=null,qf(ge,tt,!1)),pi();const Tt=ge.calm>1.2&&!ge.grab&&qe.breeze===0;de&&!Tt&&(bt=requestAnimationFrame(zi))},$n=()=>{bt||!de||!_e||(ge.calm=0,$=performance.now(),bt=requestAnimationFrame(zi))},On=new QS,qr=new Fe,lr=ue=>{const Se=X.getBoundingClientRect();qr.set((ue.clientX-Se.left)/Se.width*2-1,-((ue.clientY-Se.top)/Se.height)*2+1),On.setFromCamera(qr,W)},Yr=()=>(Ne.updateMatrixWorld(),On.intersectObjects([at,Ie,U],!1)[0]||null),cr=ue=>{X.style.cursor!==ue&&(X.style.cursor=ue)},As=ue=>{var Tt,Et;const Se=ge.body,qe=Ft.a.set(0,1,0).applyQuaternion(Se.quaternion);let He=ge.turn>0?-1:1;if(ge.turn===0){const gt=Ft.c.subVectors(ue,W.position).normalize();He=Ft.b.subVectors(ue,Se.position).cross(gt).dot(qe)<0?-1:1}ge.turn=ge.turn===0?Math.PI*He:0,Se.angular.addScaledVector(qe,_0*He),(Et=(Tt=E.current).onSideChange)==null||Et.call(Tt,jv(ge.turn))},$r=ue=>{var qe;if(!E.current.interactive||ue.button>0)return;lr(ue);const Se=Yr();Se&&(ge.grab={local:Se.point.clone().sub(ge.body.position).applyQuaternion(ge.body.quaternion.clone().invert()),rotation:ge.body.quaternion.clone(),reach:Se.distance,from:Se.point.clone(),target:Se.point.clone()},ct={x:ue.clientX,y:ue.clientY,time:performance.now(),point:Se.point.clone()},(qe=X.setPointerCapture)==null||qe.call(X,ue.pointerId),cr("grabbing"),ue.preventDefault(),$n())},L=ue=>{if(E.current.interactive){if(lr(ue),ge.grab){ct&&Math.hypot(ue.clientX-ct.x,ue.clientY-ct.y)>6&&(ct=null),On.ray.at(ge.grab.reach,ge.grab.target),$n();return}ue.pointerType!=="touch"&&(Be=!!Yr(),cr(Be?"grab":""))}},K=ue=>{var Se;ge.grab&&(ge.grab=null,ct&&ue.type==="pointerup"&&performance.now()-ct.time<450&&As(ct.point),ct=null,(Se=X.releasePointerCapture)==null||Se.call(X,ue.pointerId),cr(Be&&ue.pointerType!=="touch"?"grab":""),$n())},ce=ue=>{!E.current.interactive||ue.touches.length!==1||(lr(ue.touches[0]),Yr()&&ue.preventDefault())};X.addEventListener("pointerdown",$r),X.addEventListener("pointermove",L),X.addEventListener("pointerup",K),X.addEventListener("pointercancel",K),X.addEventListener("lostpointercapture",K),X.addEventListener("touchstart",ce,{passive:!1});const ee=()=>{ot.width=Math.max(1,G.clientWidth),ot.height=Math.max(1,G.clientHeight),H.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),H.setSize(ot.width,ot.height,!1),ki(),pi()},Z=new ResizeObserver(ee);Z.observe(G);const be=new IntersectionObserver(([ue])=>{de=ue.isIntersecting,de&&$n()});be.observe(G);const ke=()=>{document.hidden||$n()};return document.addEventListener("visibilitychange",ke),N.current=ki,ee(),()=>{_e=!1,cancelAnimationFrame(bt),N.current=null,Z.disconnect(),be.disconnect(),document.removeEventListener("visibilitychange",ke),X.removeEventListener("pointerdown",$r),X.removeEventListener("pointermove",L),X.removeEventListener("pointerup",K),X.removeEventListener("pointercancel",K),X.removeEventListener("lostpointercapture",K),X.removeEventListener("touchstart",ce),[at,Ie,U,P,he,Qe,me].forEach(ue=>{var Se;return(Se=ue.geometry)==null?void 0:Se.dispose()}),[ye,O,Je,we,je].forEach(ue=>ue.dispose()),[Me,pe,Ce,$e,Oe].forEach(ue=>ue.dispose()),z.clear(),J.dispose(),H.dispose(),X.parentNode&&X.parentNode.removeChild(X)}},[]),k.jsx("div",{ref:b,className:`lanyard ${D}`.trim(),style:F})},cC=i=>/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i)?i:(i.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase();function uC(i,e,t=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:cC(i),size:24,node:e,...t.length>0?{aliases:t}:{}}}const fC=i=>{let e="",t=!1;for(const r of i){if(r==="-"||r==="_"||r<=" "){t=e.length>0;continue}e.length===0?e+=r.toLowerCase():e+=t?r.toUpperCase():r,t=!1}return e},dC=i=>{const e=fC(i);return e.charAt(0).toUpperCase()+e.slice(1)},gh=(...i)=>{const e=new Set;for(const t of i)if(typeof t=="string")for(const r of t.split(/\s+/))r&&e.add(r);return[...e].join(" ")},po={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Yf(i){return i!=null}function hC(i,e={}){var g,_;const t=e.attributeNames??{},r=M=>t[M]??M,o=i.size??i.width??po.width,a=i.size??i.height??po.height,c=((g=i.aliases)==null?void 0:g.filter(M=>typeof M=="string"&&M.trim()!=="").map(M=>`lucide-${M}`))??[],u=[...i.name?[`lucide-${i.name}`]:[],...c],d=((_=e.className)==null?void 0:_.split(" ").filter(Boolean))??[],h=e.includeDefaultClasses===!1?gh(...d):gh("lucide",...u,...d);let p=e.strokeWidth??po["stroke-width"];if(e.absoluteStrokeWidth){const M=Number(p)*Number(i.size??i.width??po.width)/Number(e.size??e.width??po.width);Number.isFinite(M)&&(p=M)}return["svg",{...Object.entries(po).reduce((M,[w,S])=>(M[r(w)]=S,M),{}),..."color"in e&&e.color&&{[r("stroke")]:e.color},..."size"in e&&Yf(e.size)&&{[r("width")]:e.size,[r("height")]:e.size},..."width"in e&&Yf(e.width)&&{[r("width")]:e.width},..."height"in e&&Yf(e.height)&&{[r("height")]:e.height},[r("stroke-width")]:p,...h&&{[r("class")]:h},[r("viewBox")]:`0 0 ${o} ${a}`,...e.hasA11yProp===!1?{[r("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},i.node.map(M=>{const[w,S,y]=M,C=e.nonScalingStroke?{[r("vector-effect")]:"non-scaling-stroke",...S}:S;return y?[w,C,y]:[w,C]})]}function pC(i,e={}){return hC(i,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}const mC=i=>{if(i==null||typeof i!="object")return!1;for(const e in i)if(Object.prototype.hasOwnProperty.call(i,e)&&(e.startsWith("aria-")||e==="role"||e==="title")&&i[e]!=null)return!0;return!1},gC=lt.createContext({}),vC=()=>lt.useContext(gC),_C=lt.forwardRef(({color:i,size:e,width:t,height:r,strokeWidth:o,absoluteStrokeWidth:a,nonScalingStroke:c,className:u="",children:d,iconNode:h=[],icon:p={node:h,aliases:[],size:24},...v},g)=>{const{size:_=24,strokeWidth:M=2,absoluteStrokeWidth:w=!1,nonScalingStroke:S=!1,color:y="currentColor",className:C=""}=vC()??{},R=mC(v),[T,B,I=[]]=pC(p,{color:i??y,width:t??e??_,height:r??e??_,strokeWidth:o??M,absoluteStrokeWidth:a??w,nonScalingStroke:c??S,className:gh(C,u),hasA11yProp:R,attributes:v});return lt.createElement(T,{ref:g,...B},[...I.map(([D,F])=>lt.createElement(D,F)),...Array.isArray(d)?d:[d]])});function Da(i,e=[],t=[]){const r=typeof i=="string"?uC(i,e,t):i,o=lt.forwardRef(({className:a,...c},u)=>lt.createElement(_C,{ref:u,icon:r,className:a,...c}));return r.name&&(o.displayName=dC(r.name)),o}const Zv={name:"download",size:24,node:[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]]};Zv.node;const E0=Da(Zv),Qv={name:"file-archive",size:24,node:[["path",{d:"M13.659 22H18a2 2 0 0 0 2-2V8a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v11.5",key:"4pqfef"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M8 12v-1",key:"1ej8lb"}],["path",{d:"M8 18v-2",key:"qcmpov"}],["path",{d:"M8 7V6",key:"1nbb54"}],["circle",{cx:"8",cy:"20",r:"2",key:"ckkr5m"}]]};Qv.node;const yC=Da(Qv),e_={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};e_.node;const xC=Da(e_),t_={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};t_.node;const SC=Da(t_),n_={name:"upload",size:24,node:[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]};n_.node;const MC=Da(n_),Gr=(i,e,t)=>Math.min(t,Math.max(e,i)),Eo=(i,e,t)=>i+(e-i)*t,EC=(i,e,t,r,o)=>{const a=new Float32Array(r*o),c=e/r,u=t/o,d=new Uint32Array(256);for(let h=0;h<o;h++){const p=Math.floor(h*u),v=Math.min(t,Math.ceil((h+1)*u));for(let g=0;g<r;g++){const _=Math.floor(g*c),M=Math.min(e,Math.ceil((g+1)*c));d.fill(0);let w=0;for(let R=p;R<v;R++){const T=R*e;for(let B=_;B<M;B++){const I=Math.round(Gr(i[T+B],0,255));d[I]++,w++}}if(w===0){a[h*r+g]=240;continue}const S=Math.floor(w*.6);let y=0,C=240;for(let R=0;R<256;R++)if(y+=d[R],y>=S){C=R;break}a[h*r+g]=Math.max(C,90)}}return a},wC=(i,e,t,r,o)=>{const a=Gr(r*e-.5,0,e-1),c=Gr(o*t-.5,0,t-1),u=Math.floor(a),d=Math.floor(c),h=Math.min(e-1,u+1),p=Math.min(t-1,d+1),v=a-u,g=c-d,_=Eo(i[d*e+u],i[d*e+h],v),M=Eo(i[p*e+u],i[p*e+h],v);return Eo(_,M,g)},TC=(i,e,t)=>{const r=new Uint8ClampedArray(i);for(let o=0;o<t;o++){const a=o*e;for(let c=0;c<e;c++){const u=a+c;if(i[u]<=24)continue;let d=0;for(let h=-1;h<=1;h++){const p=o+h;if(p<0||p>=t)continue;const v=p*e;for(let g=-1;g<=1;g++){if(g===0&&h===0)continue;const _=c+g;_<0||_>=e||i[v+_]>24&&d++}}d<2&&(r[u]=0)}}return r},CC=(i,e,t,r)=>{if(r<=0)return i;const o=r>=1.5?2:1,a=Gr(r,0,2),c=new Uint8ClampedArray(i.length);for(let u=0;u<t;u++){const d=u*e;for(let h=0;h<e;h++){let p=i[d+h];for(let v=-o;v<=o;v++){const g=u+v;if(g<0||g>=t)continue;const _=g*e;for(let M=-o;M<=o;M++){const w=h+M;if(w<0||w>=e)continue;const S=Math.hypot(M,v);if(S===0||S>o+.25)continue;const y=Gr(1-(S-.5)/(a+.65),0,1),C=Math.round(i[_+w]*y);C>p&&(p=C)}}c[d+h]=p}}return c},AC=(i,e,t)=>{let r=0,o=0,a=0;for(let y=0;y<t;y++){const C=y*e;for(let R=0;R<e;R++){const T=i[(C+R)*4+3];if(T>32){const B=T/255;r+=B,o+=B*R,a+=B*y}}}if(r<20)return 0;const c=o/r,u=a/r;let d=0,h=0,p=0;for(let y=0;y<t;y++){const C=y-u,R=y*e;for(let T=0;T<e;T++){const B=i[(R+T)*4+3];if(B>32){const I=B/255,D=T-c;d+=I*D*D,h+=I*C*C,p+=I*D*C}}}const v=d-h,g=Math.hypot(v,2*p),_=(d+h+g)/2,M=Math.max(1e-6,(d+h-g)/2);if(_/M<1.8||d<=h)return 0;const S=.5*Math.atan2(2*p,v)*180/Math.PI;return Math.abs(S)>28?0:S},i_=(i,e,t,r=10)=>{let o=e,a=t,c=-1,u=-1;for(let p=0;p<t;p++){const v=p*e;for(let g=0;g<e;g++)i[(v+g)*4+3]>24&&(g<o&&(o=g),p<a&&(a=p),g>c&&(c=g),p>u&&(u=p))}const d=c>=o&&u>=a,h=d?{x:Math.max(0,o-r),y:Math.max(0,a-r),width:Math.min(e,c+r+1)-Math.max(0,o-r),height:Math.min(t,u+r+1)-Math.max(0,a-r)}:{x:0,y:0,width:e,height:t};return{hasInk:d,crop:h}},RC=(i,e={})=>{const{width:t,height:r,data:o}=i,a=Gr(e.sensitivity??.62,0,1),c=Gr(e.boldness??.9,0,2),u=e.inkColor||[16,16,16],d=e.padding??8,h=t*r,p=new Float32Array(h);for(let D=0;D<h;D++){const F=D*4;o[F+3]<20?p[D]=255:p[D]=.299*o[F]+.587*o[F+1]+.114*o[F+2]}const v=Math.max(4,Math.min(16,Math.round(t/16))),g=Math.max(4,Math.min(16,Math.round(r/16))),_=EC(p,t,r,v,g),M=Eo(68,22,a),w=M+Eo(38,18,a),S=Eo(155,212,a),y=new Uint8ClampedArray(h);for(let D=0;D<r;D++){const F=(D+.5)/r,b=D*t;for(let E=0;E<t;E++){const N=b+E,G=N*4,H=o[G+3];if(H<20)continue;const X=p[N];if(X>S)continue;const Q=wC(_,v,g,(E+.5)/t,F)-X;if(Q>M){const J=Gr((Q-M)/Math.max(1,w-M),0,1),W=J*J*(3-2*J),se=Math.pow(W,.58);y[N]=Math.round(se*H)}}}const C=TC(y,t,r),R=CC(C,t,r,c),T=new Uint8ClampedArray(h*4);for(let D=0;D<h;D++){const F=R[D];if(F>0){const b=D*4;T[b]=u[0],T[b+1]=u[1],T[b+2]=u[2],T[b+3]=F}}const{hasInk:B,crop:I}=i_(T,t,r,d);return{width:t,height:r,data:T,crop:I,hasInk:B}},bC=i=>new Promise(e=>{const t=new Image;t.crossOrigin="anonymous",t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i}),PC=async(i,e={})=>{if(!i||typeof document>"u")return null;const{removeBg:t=!0,sensitivity:r=.62,boldness:o=.9,autoStraighten:a=!0}=e;if(!t)return i;const c=await bC(i);if(!c||!c.width||!c.height)return i;const d=Math.min(1,960/Math.max(c.width,c.height)),h=Math.max(1,Math.round(c.width*d)),p=Math.max(1,Math.round(c.height*d)),v=document.createElement("canvas");v.width=h,v.height=p;const g=v.getContext("2d");if(!g)return i;g.drawImage(c,0,0,h,p);const _=g.getImageData(0,0,h,p),M=RC(_,{sensitivity:r,boldness:o});if(!M.hasInk)return i;const w=g.createImageData(h,p);w.data.set(M.data),g.putImageData(w,0,0);const S=document.createElement("canvas");S.width=Math.max(1,M.crop.width),S.height=Math.max(1,M.crop.height);const y=S.getContext("2d");if(!y)return v.toDataURL("image/png");if(y.drawImage(v,M.crop.x,M.crop.y,M.crop.width,M.crop.height,0,0,S.width,S.height),!a)return S.toDataURL("image/png");const C=y.getImageData(0,0,S.width,S.height),R=AC(C.data,S.width,S.height);if(Math.abs(R)<1.5)return S.toDataURL("image/png");const T=-R*Math.PI/180,B=Math.abs(Math.cos(T)),I=Math.abs(Math.sin(T)),D=Math.ceil(S.width*B+S.height*I)+16,F=Math.ceil(S.width*I+S.height*B)+16,b=document.createElement("canvas");b.width=D,b.height=F;const E=b.getContext("2d");if(!E)return S.toDataURL("image/png");E.translate(D/2,F/2),E.rotate(T),E.drawImage(S,-S.width/2,-S.height/2);const N=E.getImageData(0,0,D,F),G=i_(N.data,D,F,8);if(!G.hasInk)return S.toDataURL("image/png");const H=document.createElement("canvas");H.width=Math.max(1,G.crop.width),H.height=Math.max(1,G.crop.height);const X=H.getContext("2d");return X?(X.drawImage(b,G.crop.x,G.crop.y,G.crop.width,G.crop.height,0,0,H.width,H.height),H.toDataURL("image/png")):b.toDataURL("image/png")},NC=({title:i="Capture signature",onCapture:e,onClose:t})=>{const r=lt.useRef(null),o=lt.useRef(null),[a,c]=lt.useState(""),[u,d]=lt.useState(!1);lt.useEffect(()=>{let p=!0;return(async()=>{var g;if(typeof navigator>"u"||!((g=navigator.mediaDevices)!=null&&g.getUserMedia)){c("Camera is not available on this device or browser. You can upload a photo instead.");return}try{const _=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1});if(!p){_.getTracks().forEach(M=>M.stop());return}o.current=_,r.current&&(r.current.srcObject=_,await r.current.play().catch(()=>{})),d(!0)}catch{p&&c("Could not access camera. Please allow camera permission or upload a photo instead.")}})(),()=>{var g;p=!1,(g=o.current)==null||g.getTracks().forEach(_=>_.stop()),o.current=null}},[]);const h=()=>{const p=r.current;if(!p||!p.videoWidth||!p.videoHeight)return;const v=p.videoWidth,g=p.videoHeight,_=Math.round(v*.8),M=Math.round(g*.44),w=Math.round((v-_)/2),S=Math.round((g-M)/2),y=document.createElement("canvas");y.width=_,y.height=M;const C=y.getContext("2d");if(!C)return;C.drawImage(p,w,S,_,M,0,0,_,M);const R=y.toDataURL("image/png");e==null||e(R)};return k.jsx("div",{className:"cam-backdrop",role:"presentation",onClick:t,children:k.jsxs("div",{className:"cam-modal",role:"dialog","aria-modal":"true","aria-label":i,onClick:p=>p.stopPropagation(),children:[k.jsxs("header",{className:"cam-header",children:[k.jsx("span",{className:"cam-title",children:i}),k.jsx("button",{type:"button",className:"cam-close",onClick:t,"aria-label":"Close camera",children:"✕"})]}),k.jsx("div",{className:"cam-viewport",children:a?k.jsx("p",{className:"cam-error",children:a}):k.jsxs(k.Fragment,{children:[k.jsx("video",{ref:r,playsInline:!0,muted:!0,className:"cam-video"}),k.jsx("div",{className:"cam-guide","aria-hidden":"true",children:k.jsx("span",{children:"Center signature on white paper"})})]})}),k.jsxs("footer",{className:"cam-footer",children:[k.jsx("button",{type:"button",className:"cam-btn",onClick:t,children:"Cancel"}),k.jsx("button",{type:"button",className:"cam-btn cam-btn-primary",disabled:!u,onClick:h,children:"Capture & Extract"})]})]})})},tr={scale:1.15,rotation:0,offsetY:0},vc=({label:i="Signature",value:e,adjustment:t=tr,onChange:r,onAdjustmentChange:o,compact:a=!1})=>{const[c,u]=lt.useState(null),[d,h]=lt.useState(!0),[p,v]=lt.useState(!0),[g,_]=lt.useState(.62),[M,w]=lt.useState(.9),[S,y]=lt.useState(!1),[C,R]=lt.useState(!1),T=(t==null?void 0:t.scale)??tr.scale,B=(t==null?void 0:t.rotation)??tr.rotation,I=(t==null?void 0:t.offsetY)??tr.offsetY;lt.useEffect(()=>{e||u(null)},[e]);const D=async(J,W)=>{y(!0);try{const se=await PC(J,W);r==null||r(se)}finally{y(!1)}},F=J=>{var le;const W=(le=J.target.files)==null?void 0:le[0];if(!W)return;const se=new FileReader;se.onload=()=>{typeof se.result=="string"&&(u(se.result),o==null||o({...tr}),D(se.result,{removeBg:d,sensitivity:g,boldness:M,autoStraighten:p}))},se.readAsDataURL(W),J.target.value=""},b=J=>{R(!1),u(J),o==null||o({...tr}),D(J,{removeBg:d,sensitivity:g,boldness:M,autoStraighten:p})},E=J=>{h(J),c&&D(c,{removeBg:J,sensitivity:g,boldness:M,autoStraighten:p})},N=J=>{v(J),c&&d&&D(c,{removeBg:!0,sensitivity:g,boldness:M,autoStraighten:J})},G=J=>{_(J),c&&d&&D(c,{removeBg:!0,sensitivity:J,boldness:M,autoStraighten:p})},H=J=>{w(J),c&&d&&D(c,{removeBg:!0,sensitivity:g,boldness:J,autoStraighten:p})},X=J=>{o==null||o({scale:T,rotation:B,offsetY:I,...J})},ae=()=>{u(null),o==null||o({...tr}),r==null||r(null)},Q=Math.abs(T-tr.scale)>.01||B!==0||I!==0;return k.jsxs("div",{className:`sig-uploader ${a?"is-compact":""}`,children:[k.jsx("div",{className:"sig-uploader-box",children:e?k.jsx("img",{src:e,alt:`${i} preview`,className:"sig-uploader-preview",style:{transform:`rotate(${B}deg) scale(${Math.min(1.35,Math.max(.65,T/1.15))})`}}):k.jsx("span",{className:"sig-uploader-empty",children:S?"Extracting signature…":"Upload photo or scan via camera"})}),k.jsxs("div",{className:"sig-uploader-toolbar",children:[k.jsxs("div",{className:"sig-uploader-btns",children:[k.jsxs("label",{className:"sig-action-btn",children:[e?"Replace photo":"Upload photo",k.jsx("input",{type:"file",accept:"image/*","aria-label":`Upload ${i}`,className:"sr-only",onChange:F})]}),k.jsx("button",{type:"button",className:"sig-action-btn",onClick:()=>R(!0),children:"Camera"})]}),e&&k.jsx("button",{type:"button",className:"sig-remove-btn",onClick:ae,children:"Remove"})]}),k.jsxs("div",{className:"sig-uploader-toggles",children:[k.jsxs("label",{className:"sig-bg-toggle",children:[k.jsx("input",{type:"checkbox",checked:d,onChange:J=>E(J.target.checked)}),k.jsx("span",{children:"Remove background"})]}),d&&k.jsxs("label",{className:"sig-bg-toggle",children:[k.jsx("input",{type:"checkbox",checked:p,onChange:J=>N(J.target.checked)}),k.jsx("span",{children:"Auto-straighten"})]})]}),e&&k.jsxs("div",{className:"sig-adjust-panel",children:[k.jsxs("div",{className:"sig-slider-row",children:[k.jsx("span",{className:"sig-slider-label",children:"Size"}),k.jsx("input",{type:"range",min:"0.5",max:"2.2",step:"0.05","aria-label":`${i} size`,value:T,onChange:J=>X({scale:Number(J.target.value)})}),k.jsxs("span",{className:"sig-slider-val",children:[Math.round(T*100),"%"]})]}),k.jsxs("div",{className:"sig-slider-row",children:[k.jsx("span",{className:"sig-slider-label",children:"Tilt"}),k.jsx("input",{type:"range",min:"-25",max:"25",step:"1","aria-label":`${i} tilt`,value:B,onChange:J=>X({rotation:Number(J.target.value)})}),k.jsx("span",{className:"sig-slider-val",children:B>0?`+${B}°`:`${B}°`})]}),k.jsxs("div",{className:"sig-slider-row",children:[k.jsx("span",{className:"sig-slider-label",children:"Position"}),k.jsx("input",{type:"range",min:"-40",max:"40",step:"2","aria-label":`${i} vertical position`,value:I,onChange:J=>X({offsetY:Number(J.target.value)})}),k.jsx("span",{className:"sig-slider-val",children:I>0?`+${I}`:`${I}`})]}),d&&c&&k.jsxs(k.Fragment,{children:[k.jsxs("div",{className:"sig-slider-row",children:[k.jsx("span",{className:"sig-slider-label",children:"Ink Bold"}),k.jsx("input",{type:"range",min:"0",max:"2",step:"0.2","aria-label":`${i} ink boldness`,value:M,onChange:J=>H(Number(J.target.value))}),k.jsx("span",{className:"sig-slider-val",children:M===0?"Thin":M>=1.4?"Bold":"Med"})]}),k.jsxs("div",{className:"sig-slider-row",children:[k.jsx("span",{className:"sig-slider-label",children:"Clarity"}),k.jsx("input",{type:"range",min:"0.2",max:"0.95",step:"0.05","aria-label":`${i} ink clarity`,value:g,onChange:J=>G(Number(J.target.value))}),k.jsxs("span",{className:"sig-slider-val",children:[Math.round(g*100),"%"]})]})]}),Q&&k.jsx("button",{type:"button",className:"sig-reset-adjust",onClick:()=>o==null?void 0:o({...tr}),children:"Reset size & tilt"})]}),C&&k.jsx(NC,{title:`Capture signature — ${i}`,onCapture:b,onClose:()=>R(!1)})]})},LC=(i,e)=>{if(!i)return;const t=new FileReader;t.onload=()=>{typeof t.result=="string"&&e(t.result)},t.readAsDataURL(i)},DC=({templateName:i="JRMSU Classic",side:e,data:t,assets:r,onSideChange:o,onDataChange:a,onAssetChange:c,onSignatureAdjust:u,onOpenSettings:d,onReset:h,onDownload:p,onDownloadZip:v})=>{var _;const g=M=>{var S;const w=(S=M.target.files)==null?void 0:S[0];w&&LC(w,y=>c("photo",y)),M.target.value=""};return k.jsxs("aside",{className:"editor-panel","aria-label":"ID card editor",children:[k.jsxs("header",{className:"editor-header",children:[k.jsxs("div",{className:"editor-brand",children:[k.jsx("span",{className:"editor-title",children:"ID Maker"}),k.jsx("span",{className:"editor-subtitle",children:i})]}),k.jsxs("div",{className:"editor-header-actions",children:[k.jsxs("button",{type:"button",className:"header-action-btn",onClick:d,children:[k.jsx(SC,{size:12,strokeWidth:2,"aria-hidden":"true"}),k.jsx("span",{children:"Settings"})]}),k.jsxs("button",{type:"button",className:"reset-btn",onClick:h,children:[k.jsx(xC,{size:12,strokeWidth:2,"aria-hidden":"true"}),k.jsx("span",{children:"Reset"})]})]})]}),k.jsxs("div",{className:"editor-tabs",role:"tablist","aria-label":"ID card side",children:[k.jsx("button",{type:"button",role:"tab","aria-selected":e==="front",className:`editor-tab ${e==="front"?"is-active":""}`,onClick:()=>o("front"),children:"Front"}),k.jsx("button",{type:"button",role:"tab","aria-selected":e==="back",className:`editor-tab ${e==="back"?"is-active":""}`,onClick:()=>o("back"),children:"Back"})]}),k.jsx("div",{className:"editor-scroll",children:e==="front"?k.jsxs("section",{className:"editor-section","aria-label":"Front ID details",children:[k.jsxs("div",{className:"photo-uploader",children:[k.jsx("div",{className:"photo-thumb",children:r.photo?k.jsx("img",{src:r.photo,alt:"Student portrait preview"}):k.jsx("span",{className:"photo-placeholder-dot","aria-hidden":"true",children:"2×2"})}),k.jsxs("div",{className:"photo-meta",children:[k.jsx("span",{className:"field-label",children:"Student Photo"}),k.jsxs("div",{className:"photo-actions",children:[k.jsxs("label",{className:"subtle-btn",children:[k.jsx(MC,{size:12,strokeWidth:2,"aria-hidden":"true"}),k.jsx("span",{children:r.photo?"Change photo":"Upload photo"}),k.jsx("input",{type:"file",accept:"image/*","aria-label":"Upload student photo",className:"sr-only",onChange:g})]}),r.photo&&k.jsx("button",{type:"button",className:"text-btn text-btn-muted",onClick:()=>c("photo",null),children:"Remove"})]})]})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"ID Number"}),k.jsx("input",{type:"text",value:t.idNumber,onChange:M=>a("idNumber",M.target.value),placeholder:"TC-23-A-00921"})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Full Name"}),k.jsx("input",{type:"text",value:t.fullName,onChange:M=>a("fullName",M.target.value),placeholder:"ROLDAN J. TURTOR"})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Course / Program"}),k.jsx("input",{type:"text",value:t.course,onChange:M=>a("course",M.target.value),placeholder:"BSIS"})]})]}):k.jsxs("section",{className:"editor-section","aria-label":"Back ID details",children:[k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Contact Person"}),k.jsx("input",{type:"text",value:t.emergencyName,onChange:M=>a("emergencyName",M.target.value),placeholder:"Emergency contact name"})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Address"}),k.jsx("textarea",{rows:2,value:t.emergencyAddress,onChange:M=>a("emergencyAddress",M.target.value),placeholder:"Barangay, Municipality, Province"})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Phone Number"}),k.jsx("input",{type:"tel",value:t.emergencyPhone,onChange:M=>a("emergencyPhone",M.target.value),placeholder:"09171234567"})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Student Signature"}),k.jsx(vc,{label:"Student Signature",value:r.studentSignature||null,adjustment:(_=t.signatureAdjustments)==null?void 0:_.studentSignature,onChange:M=>c("studentSignature",M),onAdjustmentChange:M=>u==null?void 0:u("studentSignature",M)})]})]})}),k.jsxs("footer",{className:"editor-footer",children:[k.jsxs("button",{type:"button",className:"export-btn",onClick:()=>p("front"),children:[k.jsx(E0,{size:13,strokeWidth:2,"aria-hidden":"true"}),k.jsx("span",{children:"Download Front"})]}),k.jsxs("button",{type:"button",className:"export-btn",onClick:()=>p("back"),children:[k.jsx(E0,{size:13,strokeWidth:2,"aria-hidden":"true"}),k.jsx("span",{children:"Download Back"})]}),k.jsxs("button",{type:"button",className:"export-btn export-btn-primary export-btn-full",onClick:v,children:[k.jsx(yC,{size:13,strokeWidth:2.2,"aria-hidden":"true"}),k.jsx("span",{children:"Download ZIP"})]})]})]})},w0="jrmsu_id_maker_device_counted_v1",_c="jrmsu_id_maker_device_count_cache_v1",IC=[{hit:"https://abacus.jasoncameron.dev/hit/bsiscourse-jrmsu-id-maker/unique-devices",get:"https://abacus.jasoncameron.dev/get/bsiscourse-jrmsu-id-maker/unique-devices"},{hit:"https://countapi.mileshilliard.com/api/v1/hit/bsiscourse-jrmsu-id-maker-unique-devices",get:"https://countapi.mileshilliard.com/api/v1/get/bsiscourse-jrmsu-id-maker-unique-devices"}];let $f=null;const vh=i=>{try{return typeof localStorage<"u"?localStorage.getItem(i):null}catch{return null}},Kf=(i,e)=>{try{typeof localStorage<"u"&&localStorage.setItem(i,String(e))}catch{}},T0=async i=>{const e=await fetch(i,{method:"GET",cache:"no-store"});if(!e.ok)throw new Error(`HTTP ${e.status}`);const t=await e.json(),r=Number(t==null?void 0:t.value);if(!Number.isFinite(r)||r<0)throw new Error("Invalid counter payload");return r},UC=async()=>{const i=vh(w0)==="1",e=i?"get":"hit";for(const r of IC)try{const o=await T0(r[e]);return i||Kf(w0,"1"),Kf(_c,o),o}catch{if(e==="get")try{const o=await T0(r.hit);return Kf(_c,o),o}catch{}}const t=Number(vh(_c));return Number.isFinite(t)&&t>0?t:null},FC=()=>{const i=(()=>{const a=Number(vh(_c));return Number.isFinite(a)&&a>0?a:null})(),[e,t]=lt.useState(i),[r,o]=lt.useState(!0);return lt.useEffect(()=>{let a=!0;if(typeof fetch!="function"){o(!1);return}return $f||($f=UC()),$f.then(c=>{a&&(c!==null&&t(c),o(!1))}),()=>{a=!1}},[]),{count:e,loading:r}},OC=()=>{const{count:i,loading:e}=FC();if(i===null&&!e)return null;const t=i===null?"—":`${i.toLocaleString()} ${i===1?"device":"devices"}`;return k.jsxs("div",{className:"device-counter","aria-label":i===null?"Loading device visits":`${t} visited`,title:"Unique devices that have visited this ID Maker",children:[k.jsx("span",{className:"device-counter-dot","aria-hidden":"true"}),k.jsxs("svg",{className:"device-counter-icon",viewBox:"0 0 20 20",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[k.jsx("rect",{x:"2.5",y:"3.5",width:"11",height:"9",rx:"1.5"}),k.jsx("path",{d:"M5.5 15.5h5",strokeLinecap:"round"}),k.jsx("rect",{x:"13",y:"7.5",width:"4.5",height:"8",rx:"1",fill:"#191a1a"})]}),k.jsx("span",{className:"device-counter-text",children:t})]})},kC=[{id:"glossy",label:"Glossy"},{id:"matte",label:"Matte"},{id:"holographic",label:"Holographic"},{id:"metallic",label:"Metallic"}],BC=[{id:"silver",label:"Silver"},{id:"gold",label:"Gold"},{id:"graphite",label:"Graphite"}],zC=[{id:"school",label:"JRMSU Lace"},{id:"solid",label:"Solid Color"},{id:"custom",label:"Custom Image"}],VC=["#0b3b75","#0a4a9e","#111111","#1f4e3d","#9e262c","#3d4551"],C0=(i,e)=>{if(!i)return;const t=new FileReader;t.onload=()=>{typeof t.result=="string"&&e(t.result)},t.readAsDataURL(i)},HC=({open:i,template:e,data:t,assets:r,lanyardStyle:o,onDataChange:a,onAssetChange:c,onSignatureAdjust:u,onLanyardChange:d,onClose:h})=>{var w,S,y;const[p,v]=lt.useState("officials");if(!i)return null;const g=r.seal||e.defaultSealUrl||"",_=C=>{var T;const R=(T=C.target.files)==null?void 0:T[0];R&&C0(R,B=>c("seal",B)),C.target.value=""},M=C=>{var T;const R=(T=C.target.files)==null?void 0:T[0];R&&C0(R,B=>{c("strapImage",B),d("laceMode","custom")}),C.target.value=""};return k.jsx("div",{className:"settings-backdrop",role:"presentation",onClick:h,children:k.jsxs("div",{className:"settings-drawer",role:"dialog","aria-modal":"true","aria-label":"ID Settings",onClick:C=>C.stopPropagation(),children:[k.jsxs("header",{className:"settings-header",children:[k.jsxs("div",{children:[k.jsx("h2",{className:"settings-title",children:"ID Settings"}),k.jsx("p",{className:"settings-desc",children:"Edit school details, officials, signatures, and ID lace"})]}),k.jsx("button",{type:"button",className:"settings-close",onClick:h,"aria-label":"Close settings",children:"✕"})]}),k.jsxs("div",{className:"settings-nav",role:"tablist","aria-label":"Settings sections",children:[k.jsx("button",{type:"button",role:"tab","aria-selected":p==="officials",className:`settings-nav-btn ${p==="officials"?"is-active":""}`,onClick:()=>v("officials"),children:"Officials"}),k.jsx("button",{type:"button",role:"tab","aria-selected":p==="about",className:`settings-nav-btn ${p==="about"?"is-active":""}`,onClick:()=>v("about"),children:"About ID"}),k.jsx("button",{type:"button",role:"tab","aria-selected":p==="card",className:`settings-nav-btn ${p==="card"?"is-active":""}`,onClick:()=>v("card"),children:"Card & Lace"})]}),k.jsxs("div",{className:"settings-body",children:[p==="officials"&&k.jsxs("div",{className:"settings-stack",children:[k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"Front — University President"}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"President Name"}),k.jsx("input",{type:"text",value:t.presidentName,onChange:C=>a("presidentName",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"President Title"}),k.jsx("input",{type:"text",value:t.presidentTitle,onChange:C=>a("presidentTitle",C.target.value)})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"President Signature"}),k.jsx(vc,{label:"President Signature",compact:!0,value:r.presidentSignature||null,adjustment:(w=t.signatureAdjustments)==null?void 0:w.presidentSignature,onChange:C=>c("presidentSignature",C),onAdjustmentChange:C=>u==null?void 0:u("presidentSignature",C)})]})]}),k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"Back — Official Signatory 1"}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signatory 1 Name"}),k.jsx("input",{type:"text",value:t.officialOneName,onChange:C=>a("officialOneName",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signatory 1 Title"}),k.jsx("input",{type:"text",value:t.officialOneTitle,onChange:C=>a("officialOneTitle",C.target.value)})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signatory 1 Signature"}),k.jsx(vc,{label:"Signatory 1 Signature",compact:!0,value:r.officialOneSignature||null,adjustment:(S=t.signatureAdjustments)==null?void 0:S.officialOneSignature,onChange:C=>c("officialOneSignature",C),onAdjustmentChange:C=>u==null?void 0:u("officialOneSignature",C)})]})]}),k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"Back — Official Signatory 2"}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signatory 2 Name"}),k.jsx("input",{type:"text",value:t.officialTwoName,onChange:C=>a("officialTwoName",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signatory 2 Title"}),k.jsx("input",{type:"text",value:t.officialTwoTitle,onChange:C=>a("officialTwoTitle",C.target.value)})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signatory 2 Signature"}),k.jsx(vc,{label:"Signatory 2 Signature",compact:!0,value:r.officialTwoSignature||null,adjustment:(y=t.signatureAdjustments)==null?void 0:y.officialTwoSignature,onChange:C=>c("officialTwoSignature",C),onAdjustmentChange:C=>u==null?void 0:u("officialTwoSignature",C)})]})]})]}),p==="about"&&k.jsxs("div",{className:"settings-stack",children:[k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"University Logo & Header"}),k.jsxs("div",{className:"seal-row",children:[k.jsx("div",{className:"seal-thumb",children:g&&k.jsx("img",{src:g,alt:"University logo preview"})}),k.jsxs("div",{className:"seal-actions",children:[k.jsxs("label",{className:"subtle-btn",children:["Change logo",k.jsx("input",{type:"file",accept:"image/*","aria-label":"Upload university logo",className:"sr-only",onChange:_})]}),r.seal&&k.jsx("button",{type:"button",className:"text-btn text-btn-muted",onClick:()=>c("seal",null),children:"Use default JRMSU logo"})]})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Republic Header"}),k.jsx("input",{type:"text",value:t.republic,onChange:C=>a("republic",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"University Name"}),k.jsx("input",{type:"text",value:t.university,onChange:C=>a("university",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Campus"}),k.jsx("input",{type:"text",value:t.campus,onChange:C=>a("campus",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"University Motto"}),k.jsx("input",{type:"text",value:t.motto,onChange:C=>a("motto",C.target.value)})]})]}),k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"Back Card Labels & Notice"}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Emergency Banner Text"}),k.jsx("input",{type:"text",value:t.emergencyHeader,onChange:C=>a("emergencyHeader",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Signature Line Label"}),k.jsx("input",{type:"text",value:t.studentSignatureLabel,onChange:C=>a("studentSignatureLabel",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Footer Notice Title"}),k.jsx("input",{type:"text",value:t.noticeTitle,onChange:C=>a("noticeTitle",C.target.value)})]}),k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Footer Notice Subtitle"}),k.jsx("input",{type:"text",value:t.noticeSubtitle,onChange:C=>a("noticeSubtitle",C.target.value)})]}),k.jsxs("label",{className:"sig-bg-toggle",children:[k.jsx("input",{type:"checkbox",checked:t.showQr!==!1,onChange:C=>a("showQr",C.target.checked)}),k.jsx("span",{children:"Show scannable QR code on back"})]}),t.showQr!==!1&&k.jsxs("label",{className:"field",children:[k.jsx("span",{className:"field-label",children:"QR Code Value (optional)"}),k.jsx("input",{type:"text",value:t.qrValue||"",onChange:C=>a("qrValue",C.target.value),placeholder:`Defaults to ID Number (${t.idNumber||"TC-23-A-00921"})`})]})]})]}),p==="card"&&k.jsxs("div",{className:"settings-stack",children:[k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"ID Card Material & Shape"}),k.jsxs("div",{className:"field",children:[k.jsxs("div",{className:"range-label-row",children:[k.jsx("span",{className:"field-label",children:"Corner Roundness"}),k.jsxs("span",{className:"range-val",children:[Math.round((o.cornerRadius??.12)*100),"%"]})]}),k.jsx("input",{type:"range",min:"0.04",max:"0.32",step:"0.02","aria-label":"Corner roundness",className:"settings-range",value:o.cornerRadius??.12,onChange:C=>d("cornerRadius",Number(C.target.value))})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Card Finish"}),k.jsx("div",{className:"pill-grid",children:kC.map(C=>k.jsx("button",{type:"button","aria-pressed":o.finish===C.id,className:`pill-btn ${o.finish===C.id?"is-active":""}`,onClick:()=>d("finish",C.id),children:C.label},C.id))})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Clamp Hardware"}),k.jsx("div",{className:"pill-row",children:BC.map(C=>k.jsx("button",{type:"button","aria-pressed":o.metal===C.id,className:`pill-btn ${o.metal===C.id?"is-active":""}`,onClick:()=>d("metal",C.id),children:C.label},C.id))})]})]}),k.jsxs("div",{className:"settings-card",children:[k.jsx("span",{className:"settings-card-heading",children:"ID Lace Design"}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Lace Style"}),k.jsx("div",{className:"pill-row",children:zC.map(C=>k.jsx("button",{type:"button","aria-pressed":(o.laceMode||"school")===C.id,className:`pill-btn ${(o.laceMode||"school")===C.id?"is-active":""}`,onClick:()=>d("laceMode",C.id),children:C.label},C.id))})]}),k.jsxs("div",{className:"field",children:[k.jsx("span",{className:"field-label",children:"Lace Base Color"}),k.jsxs("div",{className:"swatch-row",children:[VC.map(C=>k.jsx("button",{type:"button","aria-label":`Lace color ${C}`,"aria-pressed":o.strapColor===C,className:`swatch ${o.strapColor===C?"is-active":""}`,style:{backgroundColor:C},onClick:()=>d("strapColor",C)},C)),k.jsx("label",{className:"swatch-picker",title:"Custom lace color",children:k.jsx("input",{type:"color","aria-label":"Custom lace color",value:o.strapColor,onChange:C=>d("strapColor",C.target.value)})})]})]}),o.laceMode==="custom"&&k.jsxs("div",{className:"file-row",children:[k.jsx("span",{className:"file-row-label",children:"Custom Lace Image"}),k.jsxs("div",{className:"file-row-actions",children:[k.jsxs("label",{className:"text-btn",children:[r.strapImage?"Replace":"Upload",k.jsx("input",{type:"file",accept:"image/*","aria-label":"Upload custom lace image",className:"sr-only",onChange:M})]}),r.strapImage&&k.jsx("button",{type:"button",className:"text-btn text-btn-muted",onClick:()=>c("strapImage",null),children:"Remove"})]})]})]})]})]})]})})},GC=({side:i,onSideChange:e})=>k.jsxs("div",{className:"stage-controls",children:[k.jsxs("div",{className:"side-switch",role:"group","aria-label":"Switch ID card side",children:[k.jsx("button",{type:"button","aria-pressed":i==="front",className:`side-switch-btn ${i==="front"?"is-active":""}`,onClick:()=>e("front"),children:"Front"}),k.jsx("button",{type:"button","aria-pressed":i==="back",className:`side-switch-btn ${i==="back"?"is-active":""}`,onClick:()=>e("back"),children:"Back"})]}),k.jsx("p",{className:"stage-hint",children:"Drag to swing · Click card to flip"})]});var mo={},Jf,A0;function WC(){return A0||(A0=1,Jf=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),Jf}var Zf={},Ur={},R0;function ws(){if(R0)return Ur;R0=1;let i;const e=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return Ur.getSymbolSize=function(r){if(!r)throw new Error('"version" cannot be null or undefined');if(r<1||r>40)throw new Error('"version" should be in range from 1 to 40');return r*4+17},Ur.getSymbolTotalCodewords=function(r){return e[r]},Ur.getBCHDigit=function(t){let r=0;for(;t!==0;)r++,t>>>=1;return r},Ur.setToSJISFunction=function(r){if(typeof r!="function")throw new Error('"toSJISFunc" is not a valid function.');i=r},Ur.isKanjiModeEnabled=function(){return typeof i<"u"},Ur.toSJIS=function(r){return i(r)},Ur}var Qf={},b0;function Fh(){return b0||(b0=1,(function(i){i.L={bit:1},i.M={bit:0},i.Q={bit:3},i.H={bit:2};function e(t){if(typeof t!="string")throw new Error("Param is not a string");switch(t.toLowerCase()){case"l":case"low":return i.L;case"m":case"medium":return i.M;case"q":case"quartile":return i.Q;case"h":case"high":return i.H;default:throw new Error("Unknown EC Level: "+t)}}i.isValid=function(r){return r&&typeof r.bit<"u"&&r.bit>=0&&r.bit<4},i.from=function(r,o){if(i.isValid(r))return r;try{return e(r)}catch{return o}}})(Qf)),Qf}var ed,P0;function XC(){if(P0)return ed;P0=1;function i(){this.buffer=[],this.length=0}return i.prototype={get:function(e){const t=Math.floor(e/8);return(this.buffer[t]>>>7-e%8&1)===1},put:function(e,t){for(let r=0;r<t;r++)this.putBit((e>>>t-r-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(e){const t=Math.floor(this.length/8);this.buffer.length<=t&&this.buffer.push(0),e&&(this.buffer[t]|=128>>>this.length%8),this.length++}},ed=i,ed}var td,N0;function jC(){if(N0)return td;N0=1;function i(e){if(!e||e<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=e,this.data=new Uint8Array(e*e),this.reservedBit=new Uint8Array(e*e)}return i.prototype.set=function(e,t,r,o){const a=e*this.size+t;this.data[a]=r,o&&(this.reservedBit[a]=!0)},i.prototype.get=function(e,t){return this.data[e*this.size+t]},i.prototype.xor=function(e,t,r){this.data[e*this.size+t]^=r},i.prototype.isReserved=function(e,t){return this.reservedBit[e*this.size+t]},td=i,td}var nd={},L0;function qC(){return L0||(L0=1,(function(i){const e=ws().getSymbolSize;i.getRowColCoords=function(r){if(r===1)return[];const o=Math.floor(r/7)+2,a=e(r),c=a===145?26:Math.ceil((a-13)/(2*o-2))*2,u=[a-7];for(let d=1;d<o-1;d++)u[d]=u[d-1]-c;return u.push(6),u.reverse()},i.getPositions=function(r){const o=[],a=i.getRowColCoords(r),c=a.length;for(let u=0;u<c;u++)for(let d=0;d<c;d++)u===0&&d===0||u===0&&d===c-1||u===c-1&&d===0||o.push([a[u],a[d]]);return o}})(nd)),nd}var id={},D0;function YC(){if(D0)return id;D0=1;const i=ws().getSymbolSize,e=7;return id.getPositions=function(r){const o=i(r);return[[0,0],[o-e,0],[0,o-e]]},id}var rd={},I0;function $C(){return I0||(I0=1,(function(i){i.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const e={N1:3,N2:3,N3:40,N4:10};i.isValid=function(o){return o!=null&&o!==""&&!isNaN(o)&&o>=0&&o<=7},i.from=function(o){return i.isValid(o)?parseInt(o,10):void 0},i.getPenaltyN1=function(o){const a=o.size;let c=0,u=0,d=0,h=null,p=null;for(let v=0;v<a;v++){u=d=0,h=p=null;for(let g=0;g<a;g++){let _=o.get(v,g);_===h?u++:(u>=5&&(c+=e.N1+(u-5)),h=_,u=1),_=o.get(g,v),_===p?d++:(d>=5&&(c+=e.N1+(d-5)),p=_,d=1)}u>=5&&(c+=e.N1+(u-5)),d>=5&&(c+=e.N1+(d-5))}return c},i.getPenaltyN2=function(o){const a=o.size;let c=0;for(let u=0;u<a-1;u++)for(let d=0;d<a-1;d++){const h=o.get(u,d)+o.get(u,d+1)+o.get(u+1,d)+o.get(u+1,d+1);(h===4||h===0)&&c++}return c*e.N2},i.getPenaltyN3=function(o){const a=o.size;let c=0,u=0,d=0;for(let h=0;h<a;h++){u=d=0;for(let p=0;p<a;p++)u=u<<1&2047|o.get(h,p),p>=10&&(u===1488||u===93)&&c++,d=d<<1&2047|o.get(p,h),p>=10&&(d===1488||d===93)&&c++}return c*e.N3},i.getPenaltyN4=function(o){let a=0;const c=o.data.length;for(let d=0;d<c;d++)a+=o.data[d];return Math.abs(Math.ceil(a*100/c/5)-10)*e.N4};function t(r,o,a){switch(r){case i.Patterns.PATTERN000:return(o+a)%2===0;case i.Patterns.PATTERN001:return o%2===0;case i.Patterns.PATTERN010:return a%3===0;case i.Patterns.PATTERN011:return(o+a)%3===0;case i.Patterns.PATTERN100:return(Math.floor(o/2)+Math.floor(a/3))%2===0;case i.Patterns.PATTERN101:return o*a%2+o*a%3===0;case i.Patterns.PATTERN110:return(o*a%2+o*a%3)%2===0;case i.Patterns.PATTERN111:return(o*a%3+(o+a)%2)%2===0;default:throw new Error("bad maskPattern:"+r)}}i.applyMask=function(o,a){const c=a.size;for(let u=0;u<c;u++)for(let d=0;d<c;d++)a.isReserved(d,u)||a.xor(d,u,t(o,d,u))},i.getBestMask=function(o,a){const c=Object.keys(i.Patterns).length;let u=0,d=1/0;for(let h=0;h<c;h++){a(h),i.applyMask(h,o);const p=i.getPenaltyN1(o)+i.getPenaltyN2(o)+i.getPenaltyN3(o)+i.getPenaltyN4(o);i.applyMask(h,o),p<d&&(d=p,u=h)}return u}})(rd)),rd}var lc={},U0;function r_(){if(U0)return lc;U0=1;const i=Fh(),e=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],t=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return lc.getBlocksCount=function(o,a){switch(a){case i.L:return e[(o-1)*4+0];case i.M:return e[(o-1)*4+1];case i.Q:return e[(o-1)*4+2];case i.H:return e[(o-1)*4+3];default:return}},lc.getTotalCodewordsCount=function(o,a){switch(a){case i.L:return t[(o-1)*4+0];case i.M:return t[(o-1)*4+1];case i.Q:return t[(o-1)*4+2];case i.H:return t[(o-1)*4+3];default:return}},lc}var sd={},va={},F0;function KC(){if(F0)return va;F0=1;const i=new Uint8Array(512),e=new Uint8Array(256);return(function(){let r=1;for(let o=0;o<255;o++)i[o]=r,e[r]=o,r<<=1,r&256&&(r^=285);for(let o=255;o<512;o++)i[o]=i[o-255]})(),va.log=function(r){if(r<1)throw new Error("log("+r+")");return e[r]},va.exp=function(r){return i[r]},va.mul=function(r,o){return r===0||o===0?0:i[e[r]+e[o]]},va}var O0;function JC(){return O0||(O0=1,(function(i){const e=KC();i.mul=function(r,o){const a=new Uint8Array(r.length+o.length-1);for(let c=0;c<r.length;c++)for(let u=0;u<o.length;u++)a[c+u]^=e.mul(r[c],o[u]);return a},i.mod=function(r,o){let a=new Uint8Array(r);for(;a.length-o.length>=0;){const c=a[0];for(let d=0;d<o.length;d++)a[d]^=e.mul(o[d],c);let u=0;for(;u<a.length&&a[u]===0;)u++;a=a.slice(u)}return a},i.generateECPolynomial=function(r){let o=new Uint8Array([1]);for(let a=0;a<r;a++)o=i.mul(o,new Uint8Array([1,e.exp(a)]));return o}})(sd)),sd}var od,k0;function ZC(){if(k0)return od;k0=1;const i=JC();function e(t){this.genPoly=void 0,this.degree=t,this.degree&&this.initialize(this.degree)}return e.prototype.initialize=function(r){this.degree=r,this.genPoly=i.generateECPolynomial(this.degree)},e.prototype.encode=function(r){if(!this.genPoly)throw new Error("Encoder not initialized");const o=new Uint8Array(r.length+this.degree);o.set(r);const a=i.mod(o,this.genPoly),c=this.degree-a.length;if(c>0){const u=new Uint8Array(this.degree);return u.set(a,c),u}return a},od=e,od}var ad={},ld={},cd={},B0;function s_(){return B0||(B0=1,cd.isValid=function(e){return!isNaN(e)&&e>=1&&e<=40}),cd}var Ii={},z0;function o_(){if(z0)return Ii;z0=1;const i="[0-9]+",e="[A-Z $%*+\\-./:]+";let t="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";t=t.replace(/u/g,"\\u");const r="(?:(?![A-Z0-9 $%*+\\-./:]|"+t+`)(?:.|[\r
]))+`;Ii.KANJI=new RegExp(t,"g"),Ii.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),Ii.BYTE=new RegExp(r,"g"),Ii.NUMERIC=new RegExp(i,"g"),Ii.ALPHANUMERIC=new RegExp(e,"g");const o=new RegExp("^"+t+"$"),a=new RegExp("^"+i+"$"),c=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return Ii.testKanji=function(d){return o.test(d)},Ii.testNumeric=function(d){return a.test(d)},Ii.testAlphanumeric=function(d){return c.test(d)},Ii}var V0;function Ts(){return V0||(V0=1,(function(i){const e=s_(),t=o_();i.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},i.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},i.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},i.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},i.MIXED={bit:-1},i.getCharCountIndicator=function(a,c){if(!a.ccBits)throw new Error("Invalid mode: "+a);if(!e.isValid(c))throw new Error("Invalid version: "+c);return c>=1&&c<10?a.ccBits[0]:c<27?a.ccBits[1]:a.ccBits[2]},i.getBestModeForData=function(a){return t.testNumeric(a)?i.NUMERIC:t.testAlphanumeric(a)?i.ALPHANUMERIC:t.testKanji(a)?i.KANJI:i.BYTE},i.toString=function(a){if(a&&a.id)return a.id;throw new Error("Invalid mode")},i.isValid=function(a){return a&&a.bit&&a.ccBits};function r(o){if(typeof o!="string")throw new Error("Param is not a string");switch(o.toLowerCase()){case"numeric":return i.NUMERIC;case"alphanumeric":return i.ALPHANUMERIC;case"kanji":return i.KANJI;case"byte":return i.BYTE;default:throw new Error("Unknown mode: "+o)}}i.from=function(a,c){if(i.isValid(a))return a;try{return r(a)}catch{return c}}})(ld)),ld}var H0;function QC(){return H0||(H0=1,(function(i){const e=ws(),t=r_(),r=Fh(),o=Ts(),a=s_(),c=7973,u=e.getBCHDigit(c);function d(g,_,M){for(let w=1;w<=40;w++)if(_<=i.getCapacity(w,M,g))return w}function h(g,_){return o.getCharCountIndicator(g,_)+4}function p(g,_){let M=0;return g.forEach(function(w){const S=h(w.mode,_);M+=S+w.getBitsLength()}),M}function v(g,_){for(let M=1;M<=40;M++)if(p(g,M)<=i.getCapacity(M,_,o.MIXED))return M}i.from=function(_,M){return a.isValid(_)?parseInt(_,10):M},i.getCapacity=function(_,M,w){if(!a.isValid(_))throw new Error("Invalid QR Code version");typeof w>"u"&&(w=o.BYTE);const S=e.getSymbolTotalCodewords(_),y=t.getTotalCodewordsCount(_,M),C=(S-y)*8;if(w===o.MIXED)return C;const R=C-h(w,_);switch(w){case o.NUMERIC:return Math.floor(R/10*3);case o.ALPHANUMERIC:return Math.floor(R/11*2);case o.KANJI:return Math.floor(R/13);case o.BYTE:default:return Math.floor(R/8)}},i.getBestVersionForData=function(_,M){let w;const S=r.from(M,r.M);if(Array.isArray(_)){if(_.length>1)return v(_,S);if(_.length===0)return 1;w=_[0]}else w=_;return d(w.mode,w.getLength(),S)},i.getEncodedBits=function(_){if(!a.isValid(_)||_<7)throw new Error("Invalid QR Code version");let M=_<<12;for(;e.getBCHDigit(M)-u>=0;)M^=c<<e.getBCHDigit(M)-u;return _<<12|M}})(ad)),ad}var ud={},G0;function eA(){if(G0)return ud;G0=1;const i=ws(),e=1335,t=21522,r=i.getBCHDigit(e);return ud.getEncodedBits=function(a,c){const u=a.bit<<3|c;let d=u<<10;for(;i.getBCHDigit(d)-r>=0;)d^=e<<i.getBCHDigit(d)-r;return(u<<10|d)^t},ud}var fd={},dd,W0;function tA(){if(W0)return dd;W0=1;const i=Ts();function e(t){this.mode=i.NUMERIC,this.data=t.toString()}return e.getBitsLength=function(r){return 10*Math.floor(r/3)+(r%3?r%3*3+1:0)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(r){let o,a,c;for(o=0;o+3<=this.data.length;o+=3)a=this.data.substr(o,3),c=parseInt(a,10),r.put(c,10);const u=this.data.length-o;u>0&&(a=this.data.substr(o),c=parseInt(a,10),r.put(c,u*3+1))},dd=e,dd}var hd,X0;function nA(){if(X0)return hd;X0=1;const i=Ts(),e=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function t(r){this.mode=i.ALPHANUMERIC,this.data=r}return t.getBitsLength=function(o){return 11*Math.floor(o/2)+6*(o%2)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(o){let a;for(a=0;a+2<=this.data.length;a+=2){let c=e.indexOf(this.data[a])*45;c+=e.indexOf(this.data[a+1]),o.put(c,11)}this.data.length%2&&o.put(e.indexOf(this.data[a]),6)},hd=t,hd}var pd,j0;function iA(){if(j0)return pd;j0=1;const i=Ts();function e(t){this.mode=i.BYTE,typeof t=="string"?this.data=new TextEncoder().encode(t):this.data=new Uint8Array(t)}return e.getBitsLength=function(r){return r*8},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(t){for(let r=0,o=this.data.length;r<o;r++)t.put(this.data[r],8)},pd=e,pd}var md,q0;function rA(){if(q0)return md;q0=1;const i=Ts(),e=ws();function t(r){this.mode=i.KANJI,this.data=r}return t.getBitsLength=function(o){return o*13},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(r){let o;for(o=0;o<this.data.length;o++){let a=e.toSJIS(this.data[o]);if(a>=33088&&a<=40956)a-=33088;else if(a>=57408&&a<=60351)a-=49472;else throw new Error("Invalid SJIS character: "+this.data[o]+`
Make sure your charset is UTF-8`);a=(a>>>8&255)*192+(a&255),r.put(a,13)}},md=t,md}var gd={exports:{}},Y0;function sA(){return Y0||(Y0=1,(function(i){var e={single_source_shortest_paths:function(t,r,o){var a={},c={};c[r]=0;var u=e.PriorityQueue.make();u.push(r,0);for(var d,h,p,v,g,_,M,w,S;!u.empty();){d=u.pop(),h=d.value,v=d.cost,g=t[h]||{};for(p in g)g.hasOwnProperty(p)&&(_=g[p],M=v+_,w=c[p],S=typeof c[p]>"u",(S||w>M)&&(c[p]=M,u.push(p,M),a[p]=h))}if(typeof o<"u"&&typeof c[o]>"u"){var y=["Could not find a path from ",r," to ",o,"."].join("");throw new Error(y)}return a},extract_shortest_path_from_predecessor_list:function(t,r){for(var o=[],a=r;a;)o.push(a),t[a],a=t[a];return o.reverse(),o},find_path:function(t,r,o){var a=e.single_source_shortest_paths(t,r,o);return e.extract_shortest_path_from_predecessor_list(a,o)},PriorityQueue:{make:function(t){var r=e.PriorityQueue,o={},a;t=t||{};for(a in r)r.hasOwnProperty(a)&&(o[a]=r[a]);return o.queue=[],o.sorter=t.sorter||r.default_sorter,o},default_sorter:function(t,r){return t.cost-r.cost},push:function(t,r){var o={value:t,cost:r};this.queue.push(o),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};i.exports=e})(gd)),gd.exports}var $0;function oA(){return $0||($0=1,(function(i){const e=Ts(),t=tA(),r=nA(),o=iA(),a=rA(),c=o_(),u=ws(),d=sA();function h(y){return unescape(encodeURIComponent(y)).length}function p(y,C,R){const T=[];let B;for(;(B=y.exec(R))!==null;)T.push({data:B[0],index:B.index,mode:C,length:B[0].length});return T}function v(y){const C=p(c.NUMERIC,e.NUMERIC,y),R=p(c.ALPHANUMERIC,e.ALPHANUMERIC,y);let T,B;return u.isKanjiModeEnabled()?(T=p(c.BYTE,e.BYTE,y),B=p(c.KANJI,e.KANJI,y)):(T=p(c.BYTE_KANJI,e.BYTE,y),B=[]),C.concat(R,T,B).sort(function(D,F){return D.index-F.index}).map(function(D){return{data:D.data,mode:D.mode,length:D.length}})}function g(y,C){switch(C){case e.NUMERIC:return t.getBitsLength(y);case e.ALPHANUMERIC:return r.getBitsLength(y);case e.KANJI:return a.getBitsLength(y);case e.BYTE:return o.getBitsLength(y)}}function _(y){return y.reduce(function(C,R){const T=C.length-1>=0?C[C.length-1]:null;return T&&T.mode===R.mode?(C[C.length-1].data+=R.data,C):(C.push(R),C)},[])}function M(y){const C=[];for(let R=0;R<y.length;R++){const T=y[R];switch(T.mode){case e.NUMERIC:C.push([T,{data:T.data,mode:e.ALPHANUMERIC,length:T.length},{data:T.data,mode:e.BYTE,length:T.length}]);break;case e.ALPHANUMERIC:C.push([T,{data:T.data,mode:e.BYTE,length:T.length}]);break;case e.KANJI:C.push([T,{data:T.data,mode:e.BYTE,length:h(T.data)}]);break;case e.BYTE:C.push([{data:T.data,mode:e.BYTE,length:h(T.data)}])}}return C}function w(y,C){const R={},T={start:{}};let B=["start"];for(let I=0;I<y.length;I++){const D=y[I],F=[];for(let b=0;b<D.length;b++){const E=D[b],N=""+I+b;F.push(N),R[N]={node:E,lastCount:0},T[N]={};for(let G=0;G<B.length;G++){const H=B[G];R[H]&&R[H].node.mode===E.mode?(T[H][N]=g(R[H].lastCount+E.length,E.mode)-g(R[H].lastCount,E.mode),R[H].lastCount+=E.length):(R[H]&&(R[H].lastCount=E.length),T[H][N]=g(E.length,E.mode)+4+e.getCharCountIndicator(E.mode,C))}}B=F}for(let I=0;I<B.length;I++)T[B[I]].end=0;return{map:T,table:R}}function S(y,C){let R;const T=e.getBestModeForData(y);if(R=e.from(C,T),R!==e.BYTE&&R.bit<T.bit)throw new Error('"'+y+'" cannot be encoded with mode '+e.toString(R)+`.
 Suggested mode is: `+e.toString(T));switch(R===e.KANJI&&!u.isKanjiModeEnabled()&&(R=e.BYTE),R){case e.NUMERIC:return new t(y);case e.ALPHANUMERIC:return new r(y);case e.KANJI:return new a(y);case e.BYTE:return new o(y)}}i.fromArray=function(C){return C.reduce(function(R,T){return typeof T=="string"?R.push(S(T,null)):T.data&&R.push(S(T.data,T.mode)),R},[])},i.fromString=function(C,R){const T=v(C,u.isKanjiModeEnabled()),B=M(T),I=w(B,R),D=d.find_path(I.map,"start","end"),F=[];for(let b=1;b<D.length-1;b++)F.push(I.table[D[b]].node);return i.fromArray(_(F))},i.rawSplit=function(C){return i.fromArray(v(C,u.isKanjiModeEnabled()))}})(fd)),fd}var K0;function aA(){if(K0)return Zf;K0=1;const i=ws(),e=Fh(),t=XC(),r=jC(),o=qC(),a=YC(),c=$C(),u=r_(),d=ZC(),h=QC(),p=eA(),v=Ts(),g=oA();function _(I,D){const F=I.size,b=a.getPositions(D);for(let E=0;E<b.length;E++){const N=b[E][0],G=b[E][1];for(let H=-1;H<=7;H++)if(!(N+H<=-1||F<=N+H))for(let X=-1;X<=7;X++)G+X<=-1||F<=G+X||(H>=0&&H<=6&&(X===0||X===6)||X>=0&&X<=6&&(H===0||H===6)||H>=2&&H<=4&&X>=2&&X<=4?I.set(N+H,G+X,!0,!0):I.set(N+H,G+X,!1,!0))}}function M(I){const D=I.size;for(let F=8;F<D-8;F++){const b=F%2===0;I.set(F,6,b,!0),I.set(6,F,b,!0)}}function w(I,D){const F=o.getPositions(D);for(let b=0;b<F.length;b++){const E=F[b][0],N=F[b][1];for(let G=-2;G<=2;G++)for(let H=-2;H<=2;H++)G===-2||G===2||H===-2||H===2||G===0&&H===0?I.set(E+G,N+H,!0,!0):I.set(E+G,N+H,!1,!0)}}function S(I,D){const F=I.size,b=h.getEncodedBits(D);let E,N,G;for(let H=0;H<18;H++)E=Math.floor(H/3),N=H%3+F-8-3,G=(b>>H&1)===1,I.set(E,N,G,!0),I.set(N,E,G,!0)}function y(I,D,F){const b=I.size,E=p.getEncodedBits(D,F);let N,G;for(N=0;N<15;N++)G=(E>>N&1)===1,N<6?I.set(N,8,G,!0):N<8?I.set(N+1,8,G,!0):I.set(b-15+N,8,G,!0),N<8?I.set(8,b-N-1,G,!0):N<9?I.set(8,15-N-1+1,G,!0):I.set(8,15-N-1,G,!0);I.set(b-8,8,1,!0)}function C(I,D){const F=I.size;let b=-1,E=F-1,N=7,G=0;for(let H=F-1;H>0;H-=2)for(H===6&&H--;;){for(let X=0;X<2;X++)if(!I.isReserved(E,H-X)){let ae=!1;G<D.length&&(ae=(D[G]>>>N&1)===1),I.set(E,H-X,ae),N--,N===-1&&(G++,N=7)}if(E+=b,E<0||F<=E){E-=b,b=-b;break}}}function R(I,D,F){const b=new t;F.forEach(function(X){b.put(X.mode.bit,4),b.put(X.getLength(),v.getCharCountIndicator(X.mode,I)),X.write(b)});const E=i.getSymbolTotalCodewords(I),N=u.getTotalCodewordsCount(I,D),G=(E-N)*8;for(b.getLengthInBits()+4<=G&&b.put(0,4);b.getLengthInBits()%8!==0;)b.putBit(0);const H=(G-b.getLengthInBits())/8;for(let X=0;X<H;X++)b.put(X%2?17:236,8);return T(b,I,D)}function T(I,D,F){const b=i.getSymbolTotalCodewords(D),E=u.getTotalCodewordsCount(D,F),N=b-E,G=u.getBlocksCount(D,F),H=b%G,X=G-H,ae=Math.floor(b/G),Q=Math.floor(N/G),J=Q+1,W=ae-Q,se=new d(W);let le=0;const z=new Array(G),ne=new Array(G);let De=0;const ie=new Uint8Array(I.buffer);for(let $e=0;$e<G;$e++){const Oe=$e<X?Q:J;z[$e]=ie.slice(le,le+Oe),ne[$e]=se.encode(z[$e]),le+=Oe,De=Math.max(De,Oe)}const ve=new Uint8Array(b);let Me=0,pe,Ce;for(pe=0;pe<De;pe++)for(Ce=0;Ce<G;Ce++)pe<z[Ce].length&&(ve[Me++]=z[Ce][pe]);for(pe=0;pe<W;pe++)for(Ce=0;Ce<G;Ce++)ve[Me++]=ne[Ce][pe];return ve}function B(I,D,F,b){let E;if(Array.isArray(I))E=g.fromArray(I);else if(typeof I=="string"){let ae=D;if(!ae){const Q=g.rawSplit(I);ae=h.getBestVersionForData(Q,F)}E=g.fromString(I,ae||40)}else throw new Error("Invalid data");const N=h.getBestVersionForData(E,F);if(!N)throw new Error("The amount of data is too big to be stored in a QR Code");if(!D)D=N;else if(D<N)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+N+`.
`);const G=R(D,F,E),H=i.getSymbolSize(D),X=new r(H);return _(X,D),M(X),w(X,D),y(X,F,0),D>=7&&S(X,D),C(X,G),isNaN(b)&&(b=c.getBestMask(X,y.bind(null,X,F))),c.applyMask(b,X),y(X,F,b),{modules:X,version:D,errorCorrectionLevel:F,maskPattern:b,segments:E}}return Zf.create=function(D,F){if(typeof D>"u"||D==="")throw new Error("No input text");let b=e.M,E,N;return typeof F<"u"&&(b=e.from(F.errorCorrectionLevel,e.M),E=h.from(F.version),N=c.from(F.maskPattern),F.toSJISFunc&&i.setToSJISFunction(F.toSJISFunc)),B(D,E,b,N)},Zf}var vd={},_d={},J0;function a_(){return J0||(J0=1,(function(i){function e(t){if(typeof t=="number"&&(t=t.toString()),typeof t!="string")throw new Error("Color should be defined as hex string");let r=t.slice().replace("#","").split("");if(r.length<3||r.length===5||r.length>8)throw new Error("Invalid hex color: "+t);(r.length===3||r.length===4)&&(r=Array.prototype.concat.apply([],r.map(function(a){return[a,a]}))),r.length===6&&r.push("F","F");const o=parseInt(r.join(""),16);return{r:o>>24&255,g:o>>16&255,b:o>>8&255,a:o&255,hex:"#"+r.slice(0,6).join("")}}i.getOptions=function(r){r||(r={}),r.color||(r.color={});const o=typeof r.margin>"u"||r.margin===null||r.margin<0?4:r.margin,a=r.width&&r.width>=21?r.width:void 0,c=r.scale||4;return{width:a,scale:a?4:c,margin:o,color:{dark:e(r.color.dark||"#000000ff"),light:e(r.color.light||"#ffffffff")},type:r.type,rendererOpts:r.rendererOpts||{}}},i.getScale=function(r,o){return o.width&&o.width>=r+o.margin*2?o.width/(r+o.margin*2):o.scale},i.getImageWidth=function(r,o){const a=i.getScale(r,o);return Math.floor((r+o.margin*2)*a)},i.qrToImageData=function(r,o,a){const c=o.modules.size,u=o.modules.data,d=i.getScale(c,a),h=Math.floor((c+a.margin*2)*d),p=a.margin*d,v=[a.color.light,a.color.dark];for(let g=0;g<h;g++)for(let _=0;_<h;_++){let M=(g*h+_)*4,w=a.color.light;if(g>=p&&_>=p&&g<h-p&&_<h-p){const S=Math.floor((g-p)/d),y=Math.floor((_-p)/d);w=v[u[S*c+y]?1:0]}r[M++]=w.r,r[M++]=w.g,r[M++]=w.b,r[M]=w.a}}})(_d)),_d}var Z0;function lA(){return Z0||(Z0=1,(function(i){const e=a_();function t(o,a,c){o.clearRect(0,0,a.width,a.height),a.style||(a.style={}),a.height=c,a.width=c,a.style.height=c+"px",a.style.width=c+"px"}function r(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}i.render=function(a,c,u){let d=u,h=c;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),c||(h=r()),d=e.getOptions(d);const p=e.getImageWidth(a.modules.size,d),v=h.getContext("2d"),g=v.createImageData(p,p);return e.qrToImageData(g.data,a,d),t(v,h,p),v.putImageData(g,0,0),h},i.renderToDataURL=function(a,c,u){let d=u;typeof d>"u"&&(!c||!c.getContext)&&(d=c,c=void 0),d||(d={});const h=i.render(a,c,d),p=d.type||"image/png",v=d.rendererOpts||{};return h.toDataURL(p,v.quality)}})(vd)),vd}var yd={},Q0;function cA(){if(Q0)return yd;Q0=1;const i=a_();function e(o,a){const c=o.a/255,u=a+'="'+o.hex+'"';return c<1?u+" "+a+'-opacity="'+c.toFixed(2).slice(1)+'"':u}function t(o,a,c){let u=o+a;return typeof c<"u"&&(u+=" "+c),u}function r(o,a,c){let u="",d=0,h=!1,p=0;for(let v=0;v<o.length;v++){const g=Math.floor(v%a),_=Math.floor(v/a);!g&&!h&&(h=!0),o[v]?(p++,v>0&&g>0&&o[v-1]||(u+=h?t("M",g+c,.5+_+c):t("m",d,0),d=0,h=!1),g+1<a&&o[v+1]||(u+=t("h",p),p=0)):d++}return u}return yd.render=function(a,c,u){const d=i.getOptions(c),h=a.modules.size,p=a.modules.data,v=h+d.margin*2,g=d.color.light.a?"<path "+e(d.color.light,"fill")+' d="M0 0h'+v+"v"+v+'H0z"/>':"",_="<path "+e(d.color.dark,"stroke")+' d="'+r(p,h,d.margin)+'"/>',M='viewBox="0 0 '+v+" "+v+'"',S='<svg xmlns="http://www.w3.org/2000/svg" '+(d.width?'width="'+d.width+'" height="'+d.width+'" ':"")+M+' shape-rendering="crispEdges">'+g+_+`</svg>
`;return typeof u=="function"&&u(null,S),S},yd}var ev;function uA(){if(ev)return mo;ev=1;const i=WC(),e=aA(),t=lA(),r=cA();function o(a,c,u,d,h){const p=[].slice.call(arguments,1),v=p.length,g=typeof p[v-1]=="function";if(!g&&!i())throw new Error("Callback required as last argument");if(g){if(v<2)throw new Error("Too few arguments provided");v===2?(h=u,u=c,c=d=void 0):v===3&&(c.getContext&&typeof h>"u"?(h=d,d=void 0):(h=d,d=u,u=c,c=void 0))}else{if(v<1)throw new Error("Too few arguments provided");return v===1?(u=c,c=d=void 0):v===2&&!c.getContext&&(d=u,u=c,c=void 0),new Promise(function(_,M){try{const w=e.create(u,d);_(a(w,c,d))}catch(w){M(w)}})}try{const _=e.create(u,d);h(null,a(_,c,d))}catch(_){h(_)}}return mo.create=e.create,mo.toCanvas=o.bind(null,t.render),mo.toDataURL=o.bind(null,t.renderToDataURL),mo.toString=o.bind(null,function(a,c,u){return r.render(a,u)}),mo}var fA=uA();const dA=Vy(fA),hA=(i,e,t,r,o,a)=>{const c=Math.max(0,Math.min(a,r/2,o/2));i.beginPath(),i.moveTo(e+c,t),i.lineTo(e+r-c,t),i.quadraticCurveTo(e+r,t,e+r,t+c),i.lineTo(e+r,t+o-c),i.quadraticCurveTo(e+r,t+o,e+r-c,t+o),i.lineTo(e+c,t+o),i.quadraticCurveTo(e,t+o,e,t+o-c),i.lineTo(e,t+c),i.quadraticCurveTo(e,t,e+c,t),i.closePath()},pn=(i,e,t,r,o,a)=>{const c=String(e??"").trim();if(!c)return r;let u=r;for(;u>o;){if(i.font=a(u),i.measureText(c).width<=t)return u;u-=1}return o},pA=(i,e,t,r=2)=>{const o=String(e??"").trim().replace(/\s+/g," ");if(!o)return[];const a=o.split(" "),c=[];let u="";for(let d=0;d<a.length;d++){const h=a[d],p=u?`${u} ${h}`:h;if(i.measureText(p).width<=t||!u)u=p;else if(c.push(u),u=h,c.length===r-1){let v=a.slice(d).join(" ");if(i.measureText(v).width>t){for(;v.length>1&&i.measureText(`${v}…`).width>t;)v=v.slice(0,-1).trimEnd();v=`${v}…`}return c.push(v),c}}return u&&c.push(u),c.slice(0,r)},l_=(i,e,t,r,o,a,c=.28)=>{if(!e||!e.width||!e.height)return;const u=Math.max(o/e.width,a/e.height),d=e.width*u,h=e.height*u,p=t+(o-d)/2,v=r+(a-h)*c;i.save(),i.beginPath(),i.rect(t,r,o,a),i.clip(),i.drawImage(e,p,v,d,h),i.restore()},xd=(i,e,t,r,o,a,c={})=>{if(!e||!e.width||!e.height)return;const u=Math.min(2.4,Math.max(.4,(c==null?void 0:c.scale)??1.15)),d=Math.min(35,Math.max(-35,(c==null?void 0:c.rotation)??0)),h=Math.min(60,Math.max(-60,(c==null?void 0:c.offsetY)??0)),p=o*u,v=a*u,g=Math.min(p/e.width,v/e.height),_=e.width*g,M=e.height*g;i.save(),i.translate(t,r+h),d!==0&&i.rotate(d*Math.PI/180),i.drawImage(e,-_/2,-M/2,_,M),i.restore()},mA=(i,e,t,r,o)=>{i.save();const a=i.createLinearGradient(e,t,e,t+o);a.addColorStop(0,"#eef2f7"),a.addColorStop(1,"#dce4ee"),i.fillStyle=a,i.fillRect(e,t,r,o),i.beginPath(),i.rect(e,t,r,o),i.clip();const c=e+r/2;i.fillStyle="#b9c6d6",i.beginPath(),i.arc(c,t+o*.37,r*.19,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(c,t+o*.94,r*.36,o*.31,0,Math.PI,Math.PI*2),i.fill(),i.restore()},gA=(i,e,t,r,o={})=>{const{watermark:a=!1,alpha:c=1}=o;i.save(),i.globalAlpha=c,i.translate(e,t);const u=a?"#0a3e7d":"#e6bc32",d=a?"#104e98":"#f2cf4e",h=a?"#0b4487":"#256b3a",p=a?"#093970":"#0f56a8",v=a?"#ffffff":"#faf7ea";if(i.beginPath(),i.arc(0,0,r,0,Math.PI*2),i.fillStyle=u,i.fill(),i.beginPath(),i.arc(0,0,r*.93,0,Math.PI*2),i.fillStyle=d,i.fill(),i.strokeStyle=a?"rgba(255,255,255,0.4)":"#8d6c12",i.lineWidth=Math.max(1.5,r*.025),i.beginPath(),i.arc(0,0,r*.92,0,Math.PI*2),i.stroke(),!a){i.fillStyle="#5c4508";const g=24;for(let _=0;_<g;_++){const M=_/g*Math.PI*2;i.beginPath(),i.arc(Math.cos(M)*r*.81,Math.sin(M)*r*.81,Math.max(1,r*.02),0,Math.PI*2),i.fill()}}i.beginPath(),i.arc(0,0,r*.69,0,Math.PI*2),i.fillStyle=h,i.fill(),i.beginPath(),i.arc(0,0,r*.61,0,Math.PI*2),i.fillStyle=p,i.fill(),i.beginPath(),i.moveTo(-r*.34,-r*.36),i.lineTo(r*.34,-r*.36),i.lineTo(r*.34,r*.08),i.quadraticCurveTo(r*.34,r*.4,0,r*.5),i.quadraticCurveTo(-r*.34,r*.4,-r*.34,r*.08),i.closePath(),i.fillStyle=a?"rgba(255,255,255,0.35)":"#1a4229",i.fill(),i.fillStyle=v,i.beginPath(),i.arc(0,-r*.12,r*.145,0,Math.PI*2),i.fill(),i.beginPath(),i.ellipse(0,r*.2,r*.23,r*.17,0,Math.PI,Math.PI*2),i.fill(),i.fillStyle=a?"rgba(255,255,255,0.75)":"#f8d85a",i.fillRect(-r*.16,r*.24,r*.32,r*.11),i.restore()},tv=(i,e,t,r,o,a=0)=>{i.save(),i.translate(e-r/2,t-o/2),i.strokeStyle="rgba(24, 24, 24, 0.86)",i.lineWidth=3.2,i.lineCap="round",i.lineJoin="round",i.beginPath(),a===0?(i.moveTo(r*.06,o*.64),i.bezierCurveTo(r*.18,o*.22,r*.3,o*.84,r*.34,o*.46),i.bezierCurveTo(r*.38,o*.14,r*.46,o*.82,r*.52,o*.44),i.bezierCurveTo(r*.58,o*.12,r*.62,o*.92,r*.68,o*.52),i.bezierCurveTo(r*.74,o*.3,r*.82,o*.68,r*.94,o*.46),i.moveTo(r*.14,o*.52),i.quadraticCurveTo(r*.52,o*.36,r*.92,o*.34)):a===1?(i.moveTo(r*.18,o*.76),i.bezierCurveTo(r*.16,o*.12,r*.34,o*.12,r*.28,o*.78),i.bezierCurveTo(r*.36,o*.42,r*.46,o*.78,r*.52,o*.44),i.bezierCurveTo(r*.58,o*.2,r*.68,o*.76,r*.82,o*.48)):(i.moveTo(r*.22,o*.74),i.bezierCurveTo(r*.26,o*.18,r*.44,o*.82,r*.48,o*.34),i.bezierCurveTo(r*.52,o*.08,r*.58,o*.82,r*.66,o*.48),i.bezierCurveTo(r*.72,o*.26,r*.78,o*.64,r*.84,o*.42)),i.stroke(),i.restore()},vA=(i,e,t,r,o,a,c={})=>{const u=String(e??"").trim();if(!u)return!1;let d;try{d=dA.create(u,{errorCorrectionLevel:"H"})}catch{return!1}const h=d.modules.size,p=2,v=o/(h+p*2),g=c.color||"#1a3f78";i.save(),i.fillStyle="#ffffff",i.fillRect(t,r,o,o),i.fillStyle=g;for(let _=0;_<h;_++)for(let M=0;M<h;M++)if(d.modules.get(_,M)){const w=t+(M+p)*v,S=r+(_+p)*v;i.fillRect(w,S,Math.ceil(v),Math.ceil(v))}if(typeof a=="function"){const _=t+o/2,M=r+o/2,w=o*.122,S=o*.106;i.beginPath(),i.arc(_,M,w,0,Math.PI*2),i.fillStyle="#ffffff",i.fill(),a(_,M,S)}return i.restore(),!0},Zt=i=>i==null?"":String(i).trim(),go=(i,e,t,r,o,a={})=>{const{watermark:c=!1,alpha:u=1}=a;if(e&&e.width&&e.height){i.save(),i.globalAlpha=u,i.beginPath(),i.arc(t,r,o,0,Math.PI*2),i.clip(),l_(i,e,t-o,r-o,o*2,o*2,.5),i.restore();return}gA(i,t,r,o,{watermark:c,alpha:u})},_A=(i,e,t,r,o,a)=>{const c=Math.max(0,Math.min(a,r/2,o/2));i.beginPath(),i.moveTo(e,t),i.lineTo(e+r-c,t),i.quadraticCurveTo(e+r,t,e+r,t+c),i.lineTo(e+r,t+o-c),i.quadraticCurveTo(e+r,t+o,e+r-c,t+o),i.lineTo(e,t+o),i.closePath()},Oh={id:"jrmsu-classic",name:"JRMSU Classic",orientation:"portrait",width:1024,height:1440,defaultSealUrl:"./jrmsu-logo.png",defaultLanyard:{finish:"glossy",metal:"silver",strapColor:"#0b3b75",cornerRadius:.12,laceMode:"school"},defaultData:{republic:"Republic of the Philippines",university:"JOSE RIZAL MEMORIAL STATE UNIVERSITY",campus:"Tampilisan Campus",motto:"The Premier University in Zamboanga del Norte",idNumber:"TC-23-A-00921",fullName:"ROLDAN J. TURTOR",course:"BSIS",presidentName:"MARIA RIO ABDON-NAGUIT, Ph. D.",presidentTitle:"University President",emergencyHeader:"In case of emergency, please contact:",emergencyName:"Maria Dela Cruz",emergencyAddress:"Poblacion, Tampilisan, Zamboanga del Norte",emergencyPhone:"09171234567",studentSignatureLabel:"Student's Signature",officialOneName:"GEMARIE B. BAQUILLER, E.M.D",officialOneTitle:"Asso. Dean, Student Affairs & Services",officialTwoName:"DANA FAYE TALAMISAN SALUNDAGUIT, Ed. D",officialTwoTitle:"Campus Director",noticeTitle:"NON-TRANSFERABLE",noticeSubtitle:"VALID ONLY FOR THE SEMESTER AS INITIALED",showQr:!0,qrValue:""},renderFront(i,e={},t={},r={width:1024,height:1440}){var E;const{width:o,height:a}=r,c=o/2,u=i.createLinearGradient(0,0,0,180);u.addColorStop(0,"#0a88e8"),u.addColorStop(1,"#0472cf"),i.fillStyle=u,i.fillRect(0,0,o,180),i.save(),i.beginPath(),i.rect(0,0,o,180),i.clip();for(let N=0;N<7;N++)go(i,t.seal,N*164+68,90,52,{watermark:!0,alpha:.06});i.restore(),i.fillStyle="#ffffff",i.fillRect(0,180,o,10);const d=i.createLinearGradient(0,190,0,436);d.addColorStop(0,"#fee238"),d.addColorStop(.6,"#f8d41f"),d.addColorStop(1,"#f0c512"),i.fillStyle=d,i.fillRect(0,190,o,246),i.save(),i.shadowColor="rgba(0, 24, 68, 0.2)",i.shadowBlur=10,i.shadowOffsetY=3,go(i,t.seal,c,114,104,{watermark:!1,alpha:1}),i.restore(),i.textAlign="center",i.textBaseline="middle";const h=Zt(e.republic);if(h){const N=pn(i,h,900,35,22,G=>`700 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#534510",i.fillText(h,c,250)}const p=Zt(e.university);if(p){const N=pn(i,p,960,42,24,G=>`700 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3d330b",i.fillText(p,c,298)}const v=Zt(e.campus);if(v){const N=pn(i,v,880,36,22,G=>`700 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#4e4110",i.fillText(v,c,346)}const g=Zt(e.motto);if(g){const N=pn(i,g,920,38,22,G=>`400 ${G}px "UnifrakturMaguntia", Georgia, serif`);i.font=`400 ${N}px "UnifrakturMaguntia", Georgia, serif`,i.fillStyle="#d1342c",i.fillText(g,c,396)}i.fillStyle="#ffffff",i.fillRect(0,436,o,10);const _=i.createLinearGradient(0,446,0,1202);_.addColorStop(0,"#0786e6"),_.addColorStop(.55,"#0572ce"),_.addColorStop(1,"#0462b8"),i.fillStyle=_,i.fillRect(0,446,o,756),i.save(),i.beginPath(),i.rect(0,446,o,756),i.clip();const M=164,w=160;for(let N=0;N<5;N++)for(let G=0;G<7;G++){const H=G*M+68,X=514+N*w;go(i,t.seal,H,X,56,{watermark:!0,alpha:.08})}i.restore();const S=486,y=490,C=Math.round((o-S)/2),R=474;i.fillStyle="#ffffff",i.fillRect(C,R,S,y),t.photo&&t.photo.width&&t.photo.height?l_(i,t.photo,C,R,S,y,.25):mA(i,C,R,S,y),i.save(),i.shadowColor="rgba(0, 32, 84, 0.25)",i.shadowBlur=6,i.shadowOffsetY=2;const T=Zt(e.idNumber);if(T){const N=pn(i,T,900,42,24,G=>`700 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(T,c,1012)}const B=Zt(e.fullName).toUpperCase();if(B){const N=pn(i,B,920,48,26,G=>`700 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(B,c,1072)}const I=Zt(e.course).toUpperCase();if(I){const N=pn(i,I,860,46,24,G=>`700 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(I,c,1132)}i.restore(),i.fillStyle="#ffffff",i.fillRect(0,1202,o,16),i.fillStyle="#066bc4",i.fillRect(0,1218,o,10),i.fillStyle="#ffffff",i.fillRect(0,1228,o,8);const D=i.createLinearGradient(0,1236,0,a);D.addColorStop(0,"#fee238"),D.addColorStop(.6,"#f8d41f"),D.addColorStop(1,"#efc210"),i.fillStyle=D,i.fillRect(0,1236,o,a-1236);const F=Zt(e.presidentName);if(F){const N=pn(i,F,950,42,22,G=>`400 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`400 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3b320d",i.fillText(F,c,1344)}const b=Zt(e.presidentTitle);if(b){const N=pn(i,b,880,36,20,G=>`400 ${G}px "Libre Baskerville", Georgia, serif`);i.font=`400 ${N}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3b320d",i.fillText(b,c,1396)}t.presidentSignature&&t.presidentSignature.width&&t.presidentSignature.height?xd(i,t.presidentSignature,c,1292,540,148,(E=e.signatureAdjustments)==null?void 0:E.presidentSignature):F&&tv(i,c,1290,500,126,0)},renderBack(i,e={},t={},r={width:1024,height:1440}){var G,H,X;const{width:o,height:a}=r,c=o/2;i.fillStyle="#fafaf8",i.fillRect(0,0,o,a),go(i,t.seal,c,780,360,{watermark:!0,alpha:.065});const u=656,d=68,h=(o-u)/2,p=42;hA(i,h,p,u,d,10),i.fillStyle="#d1333b",i.fill(),i.textAlign="center",i.textBaseline="middle";const v=Zt(e.emergencyHeader);if(v){const ae=pn(i,v,616,30,19,Q=>`700 ${Q}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${ae}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(v,c,p+d/2+1)}const g=Zt(e.emergencyName),_=Zt(e.emergencyAddress),M=Zt(e.emergencyPhone);let w=148;if(g){const ae=pn(i,g,840,30,20,Q=>`600 ${Q}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`600 ${ae}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#2d2d2a",i.fillText(g,c,w),w+=42}if(_&&(i.font='500 28px "Plus Jakarta Sans", Inter, sans-serif',i.fillStyle="#333330",pA(i,_,840,2).forEach(Q=>{i.fillText(Q,c,w),w+=38})),M){const ae=pn(i,M,780,29,20,Q=>`500 ${Q}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`500 ${ae}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#2f2f2c",i.fillText(M,c,w+2)}const S=640;i.strokeStyle="#383835",i.lineWidth=2.4,i.beginPath(),i.moveTo(112,S),i.lineTo(o-112,S),i.stroke();const y=Zt(e.studentSignatureLabel);y&&(i.font='400 33px "Libre Baskerville", Georgia, serif',i.fillStyle="#333330",i.fillText(y,c,S+40)),t.studentSignature&&t.studentSignature.width&&t.studentSignature.height&&xd(i,t.studentSignature,c,S-36,580,164,(G=e.signatureAdjustments)==null?void 0:G.studentSignature);const C=(ae,Q,J,W,se,le)=>{const z=Zt(ae),ne=Zt(Q);if(z){const De=pn(i,z,920,33,20,ie=>`700 ${ie}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${De}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#222220",i.fillText(z,c,se+12)}if(ne){const De=pn(i,ne,900,31,19,ie=>`italic 400 ${ie}px "Libre Baskerville", Georgia, serif`);i.font=`italic 400 ${De}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#3a3a36",i.fillText(ne,c,se+56)}J&&J.width&&J.height?xd(i,J,c,se-40,440,140,W):z&&tv(i,c,se-40,320,102,le)};C(e.officialOneName,e.officialOneTitle,t.officialOneSignature,(H=e.signatureAdjustments)==null?void 0:H.officialOneSignature,844,1),C(e.officialTwoName,e.officialTwoTitle,t.officialTwoSignature,(X=e.signatureAdjustments)==null?void 0:X.officialTwoSignature,1060,2);const R=0,T=1266,B=720;_A(i,R,T,B,128,14),i.fillStyle="#d1333b",i.fill();const D=B/2,F=Zt(e.noticeTitle);if(F){const ae=pn(i,F,B-36,46,24,Q=>`700 ${Q}px "Libre Baskerville", Georgia, serif`);i.font=`700 ${ae}px "Libre Baskerville", Georgia, serif`,i.fillStyle="#ffffff",i.fillText(F,D,T+50)}const b=Zt(e.noticeSubtitle);if(b){const ae=pn(i,b,B-36,22,14,Q=>`600 ${Q}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`600 ${ae}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="rgba(255, 255, 255, 0.94)",i.fillText(b,D,T+96)}const E=e.showQr!==!1,N=Zt(e.qrValue)||Zt(e.idNumber);E&&N&&vA(i,N,742,1154,252,(ae,Q,J)=>go(i,t.seal,ae,Q,J,{watermark:!1,alpha:1}),{color:"#1a3f78"})},renderStrap(i,e={},t={},r={width:840,height:192,strapColor:"#0b3b75"}){const o=r.width||840,a=r.height||192,c=r.strapColor||"#0b3b75";i.fillStyle=c,i.fillRect(0,0,o,a);const u=i.createLinearGradient(0,0,0,a);u.addColorStop(0,"rgba(255, 255, 255, 0.08)"),u.addColorStop(.5,"rgba(255, 255, 255, 0.02)"),u.addColorStop(1,"rgba(0, 0, 0, 0.18)"),i.fillStyle=u,i.fillRect(0,0,o,a),i.save(),i.fillStyle="rgba(255, 255, 255, 0.045)";for(let y=-a;y<o+a;y+=64)i.beginPath(),i.moveTo(y,0),i.lineTo(y+22,0),i.lineTo(y+22-a*.45,a),i.lineTo(y-a*.45,a),i.closePath(),i.fill();i.restore(),i.fillStyle="#f4ca26",i.fillRect(0,10,o,10),i.fillRect(0,a-20,o,10),i.fillStyle="rgba(255, 255, 255, 0.85)",i.fillRect(0,23,o,3),i.fillRect(0,a-26,o,3),i.save(),i.fillStyle="#f4ca26",i.beginPath(),i.moveTo(o-74,28),i.lineTo(o-54,28),i.lineTo(o-80,a-28),i.lineTo(o-100,a-28),i.closePath(),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.85)",i.beginPath(),i.moveTo(o-42,28),i.lineTo(o-32,28),i.lineTo(o-58,a-28),i.lineTo(o-68,a-28),i.closePath(),i.fill(),i.restore();const d=104,h=a/2;i.save(),i.beginPath(),i.arc(d,h,54,0,Math.PI*2),i.fillStyle="#ffffff",i.fill(),i.restore(),go(i,t.seal,d,h,51,{watermark:!1,alpha:1});const p=186,v=o-p-118,g=(Zt(e.university)||"JOSE RIZAL MEMORIAL STATE UNIVERSITY").toUpperCase(),_=(Zt(e.campus)||"TAMPILISAN CAMPUS").toUpperCase();i.textAlign="left",i.textBaseline="middle";const M=pn(i,g,v,36,22,y=>`800 ${y}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`800 ${M}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#ffffff",i.fillText(g,p,a*.4);const w=`${_}  •  THE PREMIER UNIVERSITY`,S=pn(i,w,v,23,15,y=>`700 ${y}px "Plus Jakarta Sans", Inter, sans-serif`);i.font=`700 ${S}px "Plus Jakarta Sans", Inter, sans-serif`,i.fillStyle="#fae054",i.fillText(w,p,a*.69)}},yA=[Oh],xA=Oh.id,SA=i=>yA.find(e=>e.id===i)||Oh,MA=(()=>{const i=new Uint32Array(256);for(let e=0;e<256;e+=1){let t=e;for(let r=0;r<8;r+=1)t=t&1?3988292384^t>>>1:t>>>1;i[e]=t>>>0}return i})(),EA=i=>{let e=4294967295;for(let t=0;t<i.length;t+=1)e=MA[(e^i[t])&255]^e>>>8;return(e^4294967295)>>>0},wA=(i=new Date)=>{const e=Math.max(1980,Math.min(2107,i.getFullYear())),t=i.getMonth()+1,r=i.getDate(),o=i.getHours(),a=i.getMinutes(),c=Math.floor(i.getSeconds()/2),u=(o&31)<<11|(a&63)<<5|c&31,d=(e-1980&127)<<9|(t&15)<<5|r&31;return{dosTime:u,dosDate:d}},TA=i=>{if(typeof TextEncoder<"u")return new TextEncoder().encode(i);const e=unescape(encodeURIComponent(i)),t=new Uint8Array(e.length);for(let r=0;r<e.length;r+=1)t[r]=e.charCodeAt(r);return t},nv=i=>{if(!i||typeof i!="string")return null;const e=i.indexOf(",");if(e===-1)return null;const t=i.slice(e+1).trim();if(!t)return null;try{const r=atob(t),o=new Uint8Array(r.length);for(let a=0;a<r.length;a+=1)o[a]=r.charCodeAt(a);return o}catch{return null}},iv=i=>String(i||"").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,""),CA=(i,e)=>{const t=[iv(i),iv(e)].filter(Boolean);return`${t.length>0?t.join("-"):"student-id"}.zip`},AA=(i,e=new Date)=>{const{dosTime:t,dosDate:r}=wA(e),o=i.map(_=>{const M=TA(_.name),w=_.data instanceof Uint8Array?_.data:new Uint8Array(_.data);return{nameBytes:M,data:w,crc:EA(w)}});let a=0,c=0;for(const _ of o)a+=30+_.nameBytes.length+_.data.length,c+=46+_.nameBytes.length;const u=a+c+22,d=new Uint8Array(u),h=new DataView(d.buffer);let p=0;const v=[];for(const _ of o)v.push(p),h.setUint32(p,67324752,!0),h.setUint16(p+4,20,!0),h.setUint16(p+6,2048,!0),h.setUint16(p+8,0,!0),h.setUint16(p+10,t,!0),h.setUint16(p+12,r,!0),h.setUint32(p+14,_.crc,!0),h.setUint32(p+18,_.data.length,!0),h.setUint32(p+22,_.data.length,!0),h.setUint16(p+26,_.nameBytes.length,!0),h.setUint16(p+28,0,!0),d.set(_.nameBytes,p+30),p+=30+_.nameBytes.length,d.set(_.data,p),p+=_.data.length;const g=p;for(let _=0;_<o.length;_+=1){const M=o[_];h.setUint32(p,33639248,!0),h.setUint16(p+4,20,!0),h.setUint16(p+6,20,!0),h.setUint16(p+8,2048,!0),h.setUint16(p+10,0,!0),h.setUint16(p+12,t,!0),h.setUint16(p+14,r,!0),h.setUint32(p+16,M.crc,!0),h.setUint32(p+20,M.data.length,!0),h.setUint32(p+24,M.data.length,!0),h.setUint16(p+28,M.nameBytes.length,!0),h.setUint16(p+30,0,!0),h.setUint16(p+32,0,!0),h.setUint16(p+34,0,!0),h.setUint16(p+36,0,!0),h.setUint32(p+38,0,!0),h.setUint32(p+42,v[_],!0),d.set(M.nameBytes,p+46),p+=46+M.nameBytes.length}return h.setUint32(p,101010256,!0),h.setUint16(p+4,0,!0),h.setUint16(p+6,0,!0),h.setUint16(p+8,o.length,!0),h.setUint16(p+10,o.length,!0),h.setUint32(p+12,c,!0),h.setUint32(p+16,g,!0),h.setUint16(p+20,0,!0),d},RA=(i,e=new Date)=>new Blob([AA(i,e)],{type:"application/zip"}),ms=new Map,Ea=new Map,bA=i=>{if(!i)return Promise.resolve(null);if(ms.has(i))return ms.get(i);const e=new Promise(t=>{const r=new Image;r.crossOrigin="anonymous",r.decoding="async",r.onload=()=>{Ea.set(i,r),t(r)},r.onerror=()=>{ms.delete(i),Ea.delete(i),t(null)},r.src=i});if(ms.size>40){const t=ms.keys().next().value;t&&(ms.delete(t),Ea.delete(t))}return ms.set(i,e),e},Sd=["photo","seal","studentSignature","presidentSignature","officialOneSignature","officialTwoSignature"],PA=['400 32px "Libre Baskerville"','700 36px "Libre Baskerville"','italic 400 28px "Libre Baskerville"','600 30px "Plus Jakarta Sans"','700 38px "Plus Jakarta Sans"','800 48px "Plus Jakarta Sans"','400 36px "UnifrakturMaguntia"'],NA=(i,e,t={},r={})=>{var S;const[o,a]=lt.useState({frontUrl:"",backUrl:"",strapUrl:""}),[c,u]=lt.useState(0),d=lt.useRef(null),h=lt.useRef(null),p=lt.useRef(null),v=lt.useRef(o);v.current=o;const g=(r==null?void 0:r.laceMode)||"school",_=(r==null?void 0:r.strapColor)||((S=i==null?void 0:i.defaultLanyard)==null?void 0:S.strapColor)||"#0b3b75";lt.useEffect(()=>{var T,B;let y=!0;const C=typeof document<"u"?document.fonts:null;if(!C)return;const R=()=>{y&&u(I=>I+1)};return typeof C.load=="function"&&Promise.allSettled(PA.map(I=>C.load(I))).then(R),(T=C.ready)==null||T.then(R),(B=C.addEventListener)==null||B.call(C,"loadingdone",R),()=>{var I;y=!1,(I=C.removeEventListener)==null||I.call(C,"loadingdone",R)}},[]),lt.useEffect(()=>{if(!i||typeof document>"u")return;let y=!1,C=0;const R=(t==null?void 0:t.seal)||i.defaultSealUrl||null,T=Object.fromEntries(Sd.map(F=>[F,F==="seal"?R:(t==null?void 0:t[F])||null])),B=F=>{if(y)return;C&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(C);const b=()=>{if(y)return;const E=i.width||1024,N=i.height||1440;d.current||(d.current=document.createElement("canvas")),h.current||(h.current=document.createElement("canvas"));const G=d.current,H=h.current;(G.width!==E||G.height!==N)&&(G.width=E,G.height=N),(H.width!==E||H.height!==N)&&(H.width=E,H.height=N);const X=G.getContext("2d"),ae=H.getContext("2d");if(!X||!ae)return;X.clearRect(0,0,E,N),ae.clearRect(0,0,E,N),i.renderFront(X,e,F,{width:E,height:N}),i.renderBack(ae,e,F,{width:E,height:N});const Q=G.toDataURL("image/png"),J=H.toDataURL("image/png");let W="";if(g==="custom"&&(t!=null&&t.strapImage))W=t.strapImage;else if(g==="school"&&typeof i.renderStrap=="function"){p.current||(p.current=document.createElement("canvas"));const se=p.current,le=840,z=192;(se.width!==le||se.height!==z)&&(se.width=le,se.height=z);const ne=se.getContext("2d");ne&&(ne.clearRect(0,0,le,z),i.renderStrap(ne,e,F,{width:le,height:z,strapColor:_}),W=se.toDataURL("image/png"))}a(se=>se.frontUrl===Q&&se.backUrl===J&&se.strapUrl===W?se:{frontUrl:Q,backUrl:J,strapUrl:W})};typeof requestAnimationFrame=="function"?C=requestAnimationFrame(b):b()},I=Object.fromEntries(Sd.map(F=>[F,T[F]&&Ea.get(T[F])||null]));B(I);const D=Sd.filter(F=>T[F]&&!Ea.has(T[F]));return D.length>0&&Promise.all(D.map(async F=>[F,await bA(T[F])])).then(F=>{if(y)return;const b={...I,...Object.fromEntries(F)};B(b)}),()=>{y=!0,C&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(C)}},[i,e,t,g,_,c]);const M=lt.useCallback((y="front",C)=>{const R=y==="back"?v.current.backUrl:v.current.frontUrl;if(!R||typeof document>"u")return;const T=document.createElement("a");T.href=R,T.download=C||`student-id-${y}.png`,document.body.appendChild(T),T.click(),document.body.removeChild(T)},[]),w=lt.useCallback((y="student-id.zip")=>{if(typeof document>"u"||typeof URL>"u")return;const{frontUrl:C,backUrl:R}=v.current,T=String(y||"student-id.zip").replace(/\.zip$/i,"")||"student-id",B=/\.zip$/i.test(y)?y:`${T}.zip`,I=[],D=nv(C);D&&I.push({name:`${T}-front.png`,data:D});const F=nv(R);if(F&&I.push({name:`${T}-back.png`,data:F}),I.length===0)return;const b=RA(I),E=URL.createObjectURL(b),N=document.createElement("a");N.href=E,N.download=B,document.body.appendChild(N),N.click(),document.body.removeChild(N),setTimeout(()=>URL.revokeObjectURL(E),1e3)},[]);return{frontUrl:o.frontUrl,backUrl:o.backUrl,strapUrl:o.strapUrl,downloadFace:M,downloadZip:w}},LA=i=>String(i||"student-id").trim().toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"student-id",DA=()=>{const[i]=lt.useState(xA),e=lt.useMemo(()=>SA(i),[i]),[t,r]=lt.useState(()=>({...e.defaultData})),[o,a]=lt.useState({}),[c,u]=lt.useState(()=>({...e.defaultLanyard})),[d,h]=lt.useState("front"),[p,v]=lt.useState(!1),[g,_]=lt.useState(!1),{frontUrl:M,backUrl:w,strapUrl:S,downloadFace:y,downloadZip:C}=NA(e,t,o,c),R=lt.useCallback((G,H)=>{r(X=>({...X,[G]:H}))},[]),T=lt.useCallback((G,H)=>{a(X=>({...X,[G]:H}))},[]),B=lt.useCallback((G,H)=>{r(X=>({...X,signatureAdjustments:{...X.signatureAdjustments||{},[G]:H}}))},[]),I=lt.useCallback((G,H)=>{u(X=>({...X,[G]:H}))},[]),D=lt.useCallback(()=>{r({...e.defaultData}),a({}),u({...e.defaultLanyard}),h("front")},[e]),F=lt.useCallback(G=>{const H=LA(t.idNumber||t.fullName);y(G,`${H}-${G}.png`)},[t.idNumber,t.fullName,y]),b=lt.useCallback(()=>{const G=CA(t.fullName,t.course);C(G)},[t.fullName,t.course,C]),E=lt.useCallback(()=>{_(!0)},[]),N=d==="back"?w:M;return k.jsxs("div",{className:"studio-shell",children:[k.jsx(DC,{templateName:e.name,side:d,data:t,assets:o,onSideChange:h,onDataChange:R,onAssetChange:T,onSignatureAdjust:B,onOpenSettings:()=>v(!0),onReset:D,onDownload:F,onDownloadZip:b}),k.jsxs("main",{className:"studio-stage","aria-label":"3D ID card preview",children:[k.jsx("div",{className:"stage-grid-bg","aria-hidden":"true"}),k.jsx(OC,{}),g?k.jsx("div",{className:"stage-fallback",children:N&&k.jsx("img",{src:N,alt:`Student ID ${d} preview`,className:"stage-fallback-card"})}):k.jsx(lC,{className:"stage-lanyard",frontImage:M||void 0,backImage:w||void 0,orientation:e.orientation,finish:c.finish,metal:c.metal,strapColor:c.strapColor,strapImage:S||void 0,cornerRadius:c.cornerRadius??.12,size:.6,strapLength:.35,side:d,onSideChange:h,onWebGLError:E}),k.jsx(GC,{side:d,onSideChange:h})]}),k.jsx(HC,{open:p,template:e,data:t,assets:o,lanyardStyle:c,onDataChange:R,onAssetChange:T,onSignatureAdjust:B,onLanyardChange:I,onClose:()=>v(!1)})]})};Ky.createRoot(document.getElementById("root")).render(k.jsx(lt.StrictMode,{children:k.jsx(DA,{})}));
